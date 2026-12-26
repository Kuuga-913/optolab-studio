import { test, expect, type Locator, type Page } from '@playwright/test';
import fs from 'node:fs';

async function moveRangeSlider(slider: Locator, fraction = 0.75): Promise<void> {
  const minStr = (await slider.getAttribute('min')) ?? '0';
  const maxStr = (await slider.getAttribute('max')) ?? '100';
  const currentStr = await slider.inputValue();
  const min = Number(minStr);
  const max = Number(maxStr);
  const current = Number(currentStr);

  let target = min + (max - min) * fraction;
  if (Math.abs(target - current) < (max - min) * 0.1) {
    target = min + (max - min) * (fraction > 0.5 ? 0.2 : 0.85);
  }
  const stepStr = await slider.getAttribute('step');
  const step = stepStr && Number(stepStr) > 0 ? Number(stepStr) : 1;
  const snapped = Math.round(target / step) * step;
  const clamped = Math.min(max, Math.max(min, snapped));
  await slider.fill(String(clamped));
}

async function ensureSimulatorVisible(
  page: Page,
  targetTestId: string,
  chapterIdHint: string,
  subjectBtnTestId: string,
  buttonRegex: RegExp,
): Promise<void> {
  if (await page.getByTestId(targetTestId).isVisible().catch(() => false)) {
    return;
  }

  // Try clicking a simulator switcher button inside SimulatorHub if present
  const simButton = page.locator('button', { hasText: buttonRegex }).first();
  if (await simButton.isVisible().catch(() => false)) {
    await simButton.click();
    if (await page.getByTestId(targetTestId).isVisible().catch(() => false)) {
      return;
    }
  }

  // Otherwise navigate to the corresponding subject/chapter and use jump-to-sim-btn
  await page.getByTestId(subjectBtnTestId).click();
  await page.getByTestId('mode-btn-comprehensive').click();
  await page.getByTestId('tab-btn-learn').click();
  await page.getByTestId(`chapter-item-${chapterIdHint}`).click();

  const kpSimBtn = page.getByTestId('jump-to-sim-btn').first();
  if (await kpSimBtn.isVisible().catch(() => false)) {
    await kpSimBtn.click();
  } else {
    await page.getByTestId('tab-btn-practice').click();
    await page.getByTestId('jump-to-sim-btn').first().click();
  }

  await expect(page.getByTestId(targetTestId)).toBeVisible();
}

test.describe('OptoLab Studio E2E Verification (SPEC §5 & §7)', () => {
  let consoleErrors: string[] = [];
  let pageErrors: string[] = [];

  test.beforeEach(async ({ page }) => {
    consoleErrors = [];
    pageErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });

    await page.goto('/');
    await page.evaluate(() => window.localStorage.clear());
    await page.reload({ waitUntil: 'networkidle' });
  });

  test.afterEach(() => {
    expect(consoleErrors, `Unexpected console.error: ${consoleErrors.join('; ')}`).toEqual([]);
    expect(pageErrors, `Unexpected pageerror: ${pageErrors.join('; ')}`).toEqual([]);
  });

  test('a) Dual-subject and dual-mode switching (Comprehensive vs Crash Sprint)', async ({ page }) => {
    // Laser subject chapters
    await page.getByTestId('subject-btn-laser').click();
    await expect(page.getByTestId('chapter-item-laser-ch1')).toBeVisible();
    await expect(page.getByTestId('chapter-item-laser-ch8')).toBeVisible();

    // Thin Film subject chapters
    await page.getByTestId('subject-btn-thinfilm').click();
    await expect(page.getByTestId('chapter-item-tf-ch1')).toBeVisible();
    await expect(page.getByTestId('chapter-item-tf-ch5')).toBeVisible();

    // Switch to Comprehensive vs Crash Sprint and verify distinct rendering & prioritization
    await page.getByTestId('subject-btn-laser').click();
    await page.getByTestId('chapter-item-laser-ch4').click();
    await page.getByTestId('mode-btn-comprehensive').click();
    await page.getByTestId('tab-btn-learn').click();

    const compKpCount = await page.locator('[data-testid^="kp-card-"]').count();
    expect(compKpCount).toBeGreaterThan(0);

    // KaTeX math should render locally with zero CDN
    const katexCount = await page.locator('.katex').count();
    expect(katexCount).toBeGreaterThan(0);

    await page.getByTestId('mode-btn-crash').click();
    const crashKpCount = await page.locator('[data-testid^="kp-card-"]').count();
    expect(crashKpCount).toBeGreaterThan(0);

    // Visual/structural distinction between Comprehensive and Crash Sprint
    const crashBtnState = await page.getByTestId('mode-btn-crash').evaluate((el) => ({
      ariaPressed: el.getAttribute('aria-pressed'),
      className: el.className,
    }));
    const compBtnState = await page.getByTestId('mode-btn-comprehensive').evaluate((el) => ({
      ariaPressed: el.getAttribute('aria-pressed'),
      className: el.className,
    }));
    expect(
      crashBtnState.ariaPressed !== compBtnState.ariaPressed ||
        crashBtnState.className !== compBtnState.className,
    ).toBe(true);
  });

  test('b) Wrong exercise enters Mistake Bank and jumps cleanly to KP derivation & Simulator', async ({
    page,
  }) => {
    await page.getByTestId('subject-btn-laser').click();
    await page.getByTestId('chapter-item-laser-ch4').click();
    await page.getByTestId('tab-btn-practice').click();

    const cards = page.locator('[data-testid^="exercise-card-"]');
    const cardCount = await cards.count();
    expect(cardCount).toBeGreaterThan(0);

    let mistakeCardTestId: string | null = null;
    for (let i = 0; i < cardCount; i++) {
      const card = cards.nth(i);
      const opt0 = card.getByTestId('exercise-option-0');
      const opt1 = card.getByTestId('exercise-option-1');
      if ((await opt0.count()) === 0 || (await opt1.count()) === 0) {
        continue;
      }

      const id = await card.getAttribute('data-testid');
      // Try option 0, then check Mistake Bank; if option 0 was correct, try next card with option 1
      await (i % 2 === 0 ? opt0 : opt1).click();
      await card.getByTestId('exercise-submit-btn').click();

      await page.getByTestId('tab-btn-mistakes').click();
      if (id && (await page.getByTestId(id).isVisible().catch(() => false))) {
        mistakeCardTestId = id;
        break;
      }
      await page.getByTestId('tab-btn-practice').click();
    }

    expect(mistakeCardTestId, 'Expected at least one wrong answer to enter Mistake Bank').not.toBeNull();
    const mistakeCard = page.getByTestId(mistakeCardTestId!);
    await expect(mistakeCard).toBeVisible();

    // Jump to KP & verify derivation expands
    await mistakeCard.getByTestId('jump-to-kp-btn').click();
    await expect(page.locator('[data-testid^="kp-card-"]').first()).toBeVisible();
    const expandedToggle = page.locator('[data-testid^="formula-derivation-toggle-"]');
    if ((await expandedToggle.count()) > 0) {
      const anyExpanded = await expandedToggle.evaluateAll((els) =>
        els.some((el) => el.getAttribute('aria-expanded') === 'true'),
      );
      expect(anyExpanded).toBe(true);
    }

    // Jump to Simulator from an exercise with linkedSimulatorPreset
    await page.getByTestId('tab-btn-practice').click();
    const simJumpBtn = page.getByTestId('jump-to-sim-btn').first();
    await expect(simJumpBtn).toBeVisible();
    await simJumpBtn.click();
    await expect(page.getByTestId('sim-preset-select')).toBeVisible();
  });

  test('c) Interactive sliders update SVG curves and readouts in real time', async ({ page }) => {
    // 1. Thin Film Simulator
    await page.getByTestId('tab-btn-simulator').click();
    await ensureSimulatorVisible(
      page,
      'tf-angle-slider',
      'tf-ch1',
      'subject-btn-thinfilm',
      /薄膜|Thin\s*Film/i,
    );

    const tfPlotSvg = page.locator('main svg[viewBox]:not([viewBox="0 0 24 24"])').first();
    const tfRBefore = await page.getByTestId('tf-readout-R').innerText();
    const tfTBefore = await page.getByTestId('tf-readout-T').innerText();
    const tfSvgBefore = await tfPlotSvg.innerHTML();

    await moveRangeSlider(page.getByTestId('tf-angle-slider'), 0.7);
    await expect(page.getByTestId('tf-readout-R')).not.toHaveText(tfRBefore);
    const tfTAfter = await page.getByTestId('tf-readout-T').innerText();
    const tfSvgAfter = await tfPlotSvg.innerHTML();
    expect(tfTAfter !== tfTBefore || tfSvgAfter !== tfSvgBefore).toBe(true);

    // 2. Resonator Simulator
    await ensureSimulatorVisible(
      page,
      'res-length-slider',
      'laser-ch4',
      'subject-btn-laser',
      /谐振腔|Resonator/i,
    );

    const g1g2Before = await page.getByTestId('res-readout-g1g2').innerText();
    await expect(page.getByTestId('res-readout-status')).toBeVisible();
    await moveRangeSlider(page.getByTestId('res-length-slider'), 0.8);
    await expect(page.getByTestId('res-readout-g1g2')).not.toHaveText(g1g2Before);

    // 3. Gaussian Beam / Gain Simulator
    await ensureSimulatorVisible(
      page,
      'gauss-focal-slider',
      'laser-ch5',
      'subject-btn-laser',
      /高斯|Gaussian/i,
    );

    const gaussPlotSvg = page.locator('main svg[viewBox]:not([viewBox="0 0 24 24"])').first();
    const gaussSvgBefore = await gaussPlotSvg.innerHTML();
    await moveRangeSlider(page.getByTestId('gauss-focal-slider'), 0.25);
    const gaussSvgAfter = await gaussPlotSvg.innerHTML();
    expect(gaussSvgAfter).not.toBe(gaussSvgBefore);
  });

  test('d) Persistent progress survives page reload with exact location and mastery', async ({
    page,
  }) => {
    await page.getByTestId('subject-btn-thinfilm').click();
    await page.getByTestId('chapter-item-tf-ch3').click();
    await page.getByTestId('mode-btn-crash').click();
    await page.getByTestId('tab-btn-learn').click();

    const firstToggle = page.locator('[data-testid^="kp-complete-toggle-"]').first();
    await expect(firstToggle).toBeVisible();
    const toggleTestId = (await firstToggle.getAttribute('data-testid'))!;
    const kpId = toggleTestId.replace('kp-complete-toggle-', '');

    await firstToggle.click();

    const savedRaw = await page.evaluate(() =>
      window.localStorage.getItem('optolab_study_progress_v1'),
    );
    expect(savedRaw).not.toBeNull();
    const saved = JSON.parse(savedRaw!);
    expect(saved.lastLocation.subject).toBe('thinfilm');
    expect(saved.lastLocation.chapterId).toBe('tf-ch3');
    expect(saved.lastLocation.mode).toBe('crash');
    expect(saved.completedKpIds).toContain(kpId);

    // Reload and verify restoration
    await page.reload({ waitUntil: 'networkidle' });
    await expect(page.getByTestId('chapter-item-tf-ch3')).toBeVisible();
    await expect(page.getByTestId(toggleTestId)).toBeVisible();

    const restoredRaw = await page.evaluate(() =>
      window.localStorage.getItem('optolab_study_progress_v1'),
    );
    const restored = JSON.parse(restoredRaw!);
    expect(restored.lastLocation.subject).toBe('thinfilm');
    expect(restored.lastLocation.chapterId).toBe('tf-ch3');
    expect(restored.lastLocation.mode).toBe('crash');
    expect(restored.completedKpIds).toContain(kpId);
  });

  test('e) Anki export modal downloads valid UTF-8 BOM .tsv with MathJax delimiters', async ({
    page,
  }) => {
    await page.getByTestId('open-anki-modal-btn').click();
    await expect(page.getByTestId('anki-scope-select')).toBeVisible();
    await expect(page.getByTestId('anki-preview-count')).toBeVisible();

    await page.getByTestId('anki-scope-select').selectOption('subject');

    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByTestId('anki-download-tsv-btn').click(),
    ]);

    expect(download.suggestedFilename()).toMatch(/\.tsv$/i);
    const downloadPath = await download.path();
    expect(downloadPath).not.toBeNull();
    const content = fs.readFileSync(downloadPath!, 'utf8');

    expect(content.startsWith('\uFEFF')).toBe(true);
    const lines = content.slice(1).trimEnd().split('\n');
    expect(lines.length).toBeGreaterThan(3);
    for (const line of lines) {
      expect(line.split('\t').length).toBe(3);
      expect(line).toContain('optolab::');
    }
    expect(content).toMatch(/\\\(.*\\\)|\\\[.*\\\]/);
  });
});
