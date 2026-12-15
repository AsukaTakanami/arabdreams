import React from 'react';

interface FormattedGameTextProps {
  text: string;
  className?: string;
}

type Token =
  | { type: 'text'; content: string }
  | { type: 'br' }
  | { type: 'hr' }
  | { type: 'open'; tag: 'b' | 'i' | 's' }
  | { type: 'close'; tag: 'b' | 'i' | 's' };

function normalizeForDisplay(raw: string): string {
  const hasBr = /<br(?:\s*\/?>|[.?<]|(?=\r?\n|$))/i.test(raw);

  // Convert all <br> variants (including source typos like <br., <br?, <br<, or <br at EOL)
  // plus one optional trailing newline so <br>\n creates a single break rather than a double break.
  let out = raw.replace(/<br(?:\s*\/?>|[.?<]|(?=\r?\n|$))[ \t]*\r?\n?/gi, '\u0000BR\u0000');

  // Convert <hr> variants with optional adjacent line break padding
  out = out.replace(/[ \t]*<hr\s*\/?>[ \t]*\r?\n?/gi, '\u0000HR\u0000');

  // Preserve line breaks before arrow effect lines ("---> ...")
  out = out.replace(/\r?\n(?=[ \t]*--->)/g, '\u0000BR\u0000');

  // Collapse remaining line-wrap newlines inside multiline strings cleanly
  if (hasBr) {
    out = out.replace(/\r?\n\s*\r?\n/g, '\u0000BR\u0000\u0000BR\u0000');
    out = out.replace(/\r?\n/g, ' ');
  } else {
    out = out.replace(/(?<=[.!?])\s*\r?\n/g, '\u0000BR\u0000');
    out = out.replace(/\r?\n/g, ' ');
  }

  return out;
}

function tokenize(raw: string): Token[] {
  const normalized = normalizeForDisplay(raw);
  const tokens: Token[] = [];
  const regex = /\u0000BR\u0000|\u0000HR\u0000|<\/?(?:b|i|s)>|<i\/>/gi;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(normalized)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', content: normalized.slice(lastIndex, match.index) });
    }
    const tokenStr = match[0];
    if (tokenStr === '\u0000BR\u0000') {
      tokens.push({ type: 'br' });
    } else if (tokenStr === '\u0000HR\u0000') {
      tokens.push({ type: 'hr' });
    } else {
      const lower = tokenStr.toLowerCase();
      if (lower === '<b>') tokens.push({ type: 'open', tag: 'b' });
      else if (lower === '</b>') tokens.push({ type: 'close', tag: 'b' });
      else if (lower === '<i>') tokens.push({ type: 'open', tag: 'i' });
      else if (lower === '</i>' || lower === '<i/>') tokens.push({ type: 'close', tag: 'i' });
      else if (lower === '<s>') tokens.push({ type: 'open', tag: 's' });
      else if (lower === '</s>') tokens.push({ type: 'close', tag: 's' });
    }
    lastIndex = match.index + tokenStr.length;
  }

  if (lastIndex < normalized.length) {
    tokens.push({ type: 'text', content: normalized.slice(lastIndex) });
  }

  return tokens;
}

export const FormattedGameText: React.FC<FormattedGameTextProps> = ({
  text,
  className = '',
}) => {
  const tokens = tokenize(text);
  let bold = false;
  let italic = false;
  let strike = false;

  return (
    <span className={className}>
      {tokens.map((tok, idx) => {
        if (tok.type === 'br') {
          return <br key={idx} />;
        }
        if (tok.type === 'hr') {
          return <hr key={idx} className="my-2.5 border-t border-[#475263]/80" />;
        }
        if (tok.type === 'open') {
          if (tok.tag === 'b') bold = true;
          if (tok.tag === 'i') italic = true;
          if (tok.tag === 's') strike = true;
          return null;
        }
        if (tok.type === 'close') {
          if (tok.tag === 'b') bold = false;
          if (tok.tag === 'i') italic = false;
          if (tok.tag === 's') strike = false;
          return null;
        }

        let node: React.ReactNode = tok.content;
        if (strike) {
          node = <s className="line-through opacity-75">{node}</s>;
        }
        if (italic) {
          node = <em className="italic">{node}</em>;
        }
        if (bold) {
          node = <strong className="font-bold text-[#f5f1e8]">{node}</strong>;
        }
        return <React.Fragment key={idx}>{node}</React.Fragment>;
      })}
    </span>
  );
};
