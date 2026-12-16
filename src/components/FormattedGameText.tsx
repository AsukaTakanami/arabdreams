import React from 'react';
import { GameState } from '../types/game';

interface FormattedGameTextProps {
  text: string;
  className?: string;
  state?: GameState;
}

type Token =
  | { type: 'text'; content: string }
  | { type: 'br' }
  | { type: 'hr' }
  | { type: 'open'; tag: 'b' | 'i' | 's' }
  | { type: 'close'; tag: 'b' | 'i' | 's' };

/**
 * Resolves declarative runtime placeholders inside JSON-serializable event text:
 * - [LEADER_NAME]
 * - [IF_FLAG:flag]...[/IF_FLAG]
 * - [IF_NOT_FLAG:flag]...[/IF_NOT_FLAG]
 * - [IF_PROTECTORATE:countryId]...[/IF_PROTECTORATE]
 * - [IF_NOT_PROTECTORATE:countryId]...[/IF_NOT_PROTECTORATE]
 * - [IF_TRAIT:trait]...[/IF_TRAIT]
 * - [IF_FOREIGN:policyId]...[/IF_FOREIGN]
 * - [IF_MIN_MIL:n]...[/IF_MIN_MIL]
 */
export function resolveDynamicText(raw: string, state?: GameState): string {
  if (!state) return raw;

  let out = raw.replace(/\[LEADER_NAME\]/g, state.egypt.leaderName || 'Nasser');

  out = out.replace(/\[IF_FLAG:([^\]]+)\]([\s\S]*?)\[\/IF_FLAG\]/g, (_m, cond: string, body: string) => {
    const reqs = cond.split('&').map((s) => s.trim()).filter(Boolean);
    const ok = reqs.every((r) => state.flags.includes(r));
    return ok ? body : '';
  });

  out = out.replace(/\[IF_NOT_FLAG:([^\]]+)\]([\s\S]*?)\[\/IF_NOT_FLAG\]/g, (_m, cond: string, body: string) => {
    const reqs = cond.split('|').map((s) => s.trim()).filter(Boolean);
    const blocked = reqs.some((r) => state.flags.includes(r));
    return !blocked ? body : '';
  });

  out = out.replace(
    /\[IF_PROTECTORATE:([^\]]+)\]([\s\S]*?)\[\/IF_PROTECTORATE\]/g,
    (_m, cid: string, body: string) => {
      return state.countries[cid.trim()]?.isProtectorate ? body : '';
    }
  );

  out = out.replace(
    /\[IF_NOT_PROTECTORATE:([^\]]+)\]([\s\S]*?)\[\/IF_NOT_PROTECTORATE\]/g,
    (_m, cid: string, body: string) => {
      return !state.countries[cid.trim()]?.isProtectorate ? body : '';
    }
  );

  out = out.replace(/\[IF_TRAIT:([^\]]+)\]([\s\S]*?)\[\/IF_TRAIT\]/g, (_m, tr: string, body: string) => {
    return state.egypt.traits.includes(tr.trim()) ? body : '';
  });

  out = out.replace(/\[IF_FOREIGN:([^\]]+)\]([\s\S]*?)\[\/IF_FOREIGN\]/g, (_m, pol: string, body: string) => {
    return state.foreignPolicy === pol.trim() ? body : '';
  });

  out = out.replace(/\[IF_MIN_MIL:(\d+)\]([\s\S]*?)\[\/IF_MIN_MIL\]/g, (_m, num: string, body: string) => {
    return state.egypt.militaryCompetence >= Number(num) ? body : '';
  });

  const hasGulfProtectorate = ['uae', 'qatar', 'oman', 'kuwait', 'saudi', 'iraq'].some(
    (cid) => state.countries[cid]?.isProtectorate
  );
  out = out.replace(
    /\[IF_ANY_GULF_PROTECTORATE\]([\s\S]*?)\[\/IF_ANY_GULF_PROTECTORATE\]/g,
    (_m, body: string) => (hasGulfProtectorate ? body : '')
  );
  out = out.replace(
    /\[IF_NO_GULF_PROTECTORATE\]([\s\S]*?)\[\/IF_NO_GULF_PROTECTORATE\]/g,
    (_m, body: string) => (!hasGulfProtectorate ? body : '')
  );

  const hasLevantBorder = ['iraq', 'jordan', 'lebanon'].some(
    (cid) => state.countries[cid]?.isProtectorate
  );
  out = out.replace(
    /\[IF_UAR_LEVANT_BORDER\]([\s\S]*?)\[\/IF_UAR_LEVANT_BORDER\]/g,
    (_m, body: string) => (hasLevantBorder ? body : '')
  );
  out = out.replace(
    /\[IF_NO_UAR_LEVANT_BORDER\]([\s\S]*?)\[\/IF_NO_UAR_LEVANT_BORDER\]/g,
    (_m, body: string) => (!hasLevantBorder ? body : '')
  );

  out = out.replace(
    /\[IF_UK_IN_SOUTH_YEMEN\]([\s\S]*?)\[\/IF_UK_IN_SOUTH_YEMEN\]/g,
    (_m, body: string) => (state.countries.south_yemen?.government === 'Colony' ? body : '')
  );

  out = out.replace(
    /\[IF_SAUDI_OPPOSED\]([\s\S]*?)\[\/IF_SAUDI_OPPOSED\]/g,
    (_m, body: string) => {
      const saudi = state.countries.saudi;
      return saudi && !saudi.isProtectorate && saudi.relationWithEgypt < 0 ? body : '';
    }
  );

  out = out.replace(
    /\[IF_SAUDI_REL_OK\]([\s\S]*?)\[\/IF_SAUDI_REL_OK\]/g,
    (_m, body: string) => ((state.countries.saudi?.relationWithEgypt ?? 0) >= -20 ? body : '')
  );

  out = out.replace(
    /\[IF_COUNTRY_EXISTS:([^\]]+)\]([\s\S]*?)\[\/IF_COUNTRY_EXISTS\]/g,
    (_m, cid: string, body: string) => (state.countries[cid.trim()] ? body : '')
  );

  out = out.replace(
    /\[IF_GOV:([^:\]]+):([^\]]+)\]([\s\S]*?)\[\/IF_GOV\]/g,
    (_m, cid: string, gov: string, body: string) =>
      state.countries[cid.trim()]?.government === gov.trim() ? body : ''
  );

  out = out.replace(
    /\[IF_NOT_GOV:([^:\]]+):([^\]]+)\]([\s\S]*?)\[\/IF_NOT_GOV\]/g,
    (_m, cid: string, gov: string, body: string) =>
      state.countries[cid.trim()]?.government !== gov.trim() ? body : ''
  );

  return out;
}

function normalizeForDisplay(raw: string): string {
  const hasBr = /(?:<br(?:\s*\/?>|[.?<]|(?=\r?\n|$))|>br>)/i.test(raw);

  // Convert all <br> variants (including source typos like <br., <br?, <br<, >br>, or <br at EOL)
  // plus one optional trailing newline so <br>\n creates a single break rather than a double break.
  let out = raw.replace(/(?:<br(?:\s*\/?>|[.?<]|(?=\r?\n|$))|>br>)[ \t]*\r?\n?/gi, '\u0000BR\u0000');

  // Convert <hr> variants with optional adjacent line break padding
  out = out.replace(/[ \t]*<hr\s*\/?>[ \t]*\r?\n?/gi, '\u0000HR\u0000');

  // Preserve line breaks before arrow effect lines ("--> ..." or "---> ...")
  out = out.replace(/\r?\n(?=[ \t]*--?>)/g, '\u0000BR\u0000');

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
  state,
}) => {
  const resolved = resolveDynamicText(text, state);
  const tokens = tokenize(resolved);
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
