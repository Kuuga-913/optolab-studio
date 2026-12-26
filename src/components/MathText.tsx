import React, { useMemo } from 'react';
import katex from 'katex';

interface MathSegment {
  type: 'text' | 'inline' | 'display';
  content: string;
}

function splitMathSegments(input: string): MathSegment[] {
  const segments: MathSegment[] = [];
  let i = 0;
  const n = input.length;
  let textBuf = '';

  const flushText = () => {
    if (textBuf.length > 0) {
      segments.push({ type: 'text', content: textBuf });
      textBuf = '';
    }
  };

  while (i < n) {
    const ch = input[i];

    // Escaped dollar sign \$ -> literal $
    if (ch === '\\' && i + 1 < n && input[i + 1] === '$') {
      textBuf += '$';
      i += 2;
      continue;
    }

    // Display math $$...$$
    if (ch === '$' && i + 1 < n && input[i + 1] === '$') {
      let j = i + 2;
      let found = -1;
      while (j < n - 1) {
        if (input[j] === '\\' && j + 1 < n) {
          j += 2;
          continue;
        }
        if (input[j] === '$' && input[j + 1] === '$') {
          found = j;
          break;
        }
        j += 1;
      }
      if (found !== -1) {
        flushText();
        segments.push({ type: 'display', content: input.slice(i + 2, found).trim() });
        i = found + 2;
        continue;
      }
      textBuf += '$$';
      i += 2;
      continue;
    }

    // Inline math $...$
    if (ch === '$') {
      let j = i + 1;
      let found = -1;
      while (j < n) {
        if (input[j] === '\\' && j + 1 < n) {
          j += 2;
          continue;
        }
        if (input[j] === '$') {
          found = j;
          break;
        }
        j += 1;
      }
      if (found !== -1 && found > i + 1) {
        flushText();
        segments.push({ type: 'inline', content: input.slice(i + 1, found).trim() });
        i = found + 1;
        continue;
      }
      textBuf += '$';
      i += 1;
      continue;
    }

    textBuf += ch;
    i += 1;
  }

  flushText();
  return segments;
}

function renderKatexSafe(latex: string, displayMode: boolean): string | null {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
      output: 'htmlAndMathml',
    });
  } catch {
    return null;
  }
}

export interface MathTextProps {
  text: string;
  className?: string;
}

export const MathText: React.FC<MathTextProps> = ({ text, className }) => {
  const segments = useMemo(() => splitMathSegments(text ?? ''), [text]);

  return (
    <span className={className ? `math-text ${className}` : 'math-text'}>
      {segments.map((seg, idx) => {
        if (seg.type === 'text') {
          return <React.Fragment key={idx}>{seg.content}</React.Fragment>;
        }
        const displayMode = seg.type === 'display';
        const html = renderKatexSafe(seg.content, displayMode);
        if (!html) {
          return (
            <code key={idx} className="math-fallback">
              {displayMode ? `$$${seg.content}$$` : `$${seg.content}$`}
            </code>
          );
        }
        return (
          <span
            key={idx}
            className={displayMode ? 'math-block' : 'math-inline'}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
};

export default MathText;
