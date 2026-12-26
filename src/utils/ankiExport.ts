import { KnowledgePoint, SubjectId } from '../types/curriculum';

export type AnkiExportScope = 'chapter' | 'subject' | 'crash';
export type AnkiExportFormat = 'tsv' | 'csv';

/**
 * Converts Markdown-style LaTeX delimiters (`$$...$$` and `$...$`)
 * into Anki Desktop/Mobile native MathJax delimiters (`\[...\]` and `\(...\)`).
 */
export function convertLatexToAnkiMathJax(text: string): string {
  let out = '';
  let i = 0;
  const n = text.length;

  while (i < n) {
    const ch = text[i];

    // Preserve escaped characters (especially \$)
    if (ch === '\\' && i + 1 < n) {
      out += ch + text[i + 1];
      i += 2;
      continue;
    }

    // Display math $$...$$
    if (ch === '$' && i + 1 < n && text[i + 1] === '$') {
      let j = i + 2;
      let found = -1;
      while (j < n - 1) {
        if (text[j] === '\\' && j + 1 < n) {
          j += 2;
          continue;
        }
        if (text[j] === '$' && text[j + 1] === '$') {
          found = j;
          break;
        }
        j += 1;
      }
      if (found !== -1) {
        const inner = text.slice(i + 2, found);
        out += `\\[${inner}\\]`;
        i = found + 2;
        continue;
      }
      out += '$$';
      i += 2;
      continue;
    }

    // Inline math $...$
    if (ch === '$') {
      let j = i + 1;
      let found = -1;
      while (j < n) {
        if (text[j] === '\\' && j + 1 < n) {
          j += 2;
          continue;
        }
        if (text[j] === '$') {
          found = j;
          break;
        }
        j += 1;
      }
      if (found !== -1 && found > i + 1) {
        const inner = text.slice(i + 1, found);
        out += `\\(${inner}\\)`;
        i = found + 1;
        continue;
      }
      out += '$';
      i += 1;
      continue;
    }

    out += ch;
    i += 1;
  }

  return out;
}

export function selectAnkiKnowledgePoints(
  kps: KnowledgePoint[],
  scope: AnkiExportScope,
  subject: SubjectId,
  chapterId?: string
): KnowledgePoint[] {
  if (scope === 'chapter') {
    return kps
      .filter((kp) => kp.subject === subject && (!chapterId || kp.chapterId === chapterId))
      .sort((a, b) => a.order - b.order);
  }
  if (scope === 'crash') {
    return kps
      .filter((kp) => kp.subject === subject && kp.isCrashHighYield)
      .sort((a, b) => b.crashWeight - a.crashWeight || a.order - b.order);
  }
  return kps
    .filter((kp) => kp.subject === subject)
    .sort((a, b) => a.chapterId.localeCompare(b.chapterId) || a.order - b.order);
}

function sanitizeSingleLineField(raw: string): string {
  const mathConverted = convertLatexToAnkiMathJax(raw);
  return mathConverted
    .replace(/\r?\n/g, '<br>')
    .replace(/\t/g, ' ')
    .trim();
}

function formatTags(kp: KnowledgePoint): string {
  const tags = new Set<string>([`optolab::${kp.subject}::${kp.chapterId}`]);
  if (kp.isCrashHighYield) {
    tags.add('high-yield');
  }
  if (kp.ankiCard.extraTags) {
    for (const t of kp.ankiCard.extraTags) {
      const clean = t.trim().replace(/\s+/g, '_');
      if (clean.length > 0) {
        tags.add(clean);
      }
    }
  }
  return Array.from(tags).join(' ');
}

function escapeCsvCell(value: string): string {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function buildAnkiExportString(
  kps: KnowledgePoint[],
  format: AnkiExportFormat
): string {
  const bom = '\uFEFF';
  const lines = kps.map((kp) => {
    const front = sanitizeSingleLineField(kp.ankiCard.front);
    const back = sanitizeSingleLineField(kp.ankiCard.back);
    const tags = formatTags(kp).replace(/\r?\n/g, ' ').replace(/\t/g, ' ');

    if (format === 'csv') {
      return [escapeCsvCell(front), escapeCsvCell(back), escapeCsvCell(tags)].join(',');
    }
    return [front, back, tags].join('\t');
  });

  return bom + lines.join('\n');
}

export function triggerAnkiDownload(filename: string, content: string): void {
  if (typeof document === 'undefined' || typeof URL === 'undefined') return;
  const mime = filename.endsWith('.csv')
    ? 'text/csv;charset=utf-8'
    : 'text/tab-separated-values;charset=utf-8';
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}
