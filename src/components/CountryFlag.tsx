import React, { useEffect, useState } from 'react';
import { Radiation } from 'lucide-react';
import { resolveFlagUrl } from '../data/flags';
import { GameState } from '../types/game';

export type CountryFlagSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface CountryFlagProps {
  countryId?: string;
  flagVariant?: string;
  emoji?: string;
  state?: GameState;
  alt?: string;
  title?: string;
  size?: CountryFlagSize;
  className?: string;
}

const SIZE_CLASSES: Record<CountryFlagSize, string> = {
  xs: 'w-4',
  sm: 'w-5',
  md: 'w-7',
  lg: 'w-10',
  xl: 'w-12',
};

export const CountryFlag: React.FC<CountryFlagProps> = ({
  countryId,
  flagVariant,
  emoji,
  state,
  alt,
  title,
  size = 'md',
  className = '',
}) => {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  const isHazardIcon = emoji === '☢️' && !countryId && !flagVariant;
  const url = isHazardIcon
    ? null
    : resolveFlagUrl({ countryId, flagVariant, emoji, state });
  const hasError = Boolean(url && failedUrl === url);

  useEffect(() => {
    setFailedUrl(null);
  }, [url]);

  // Special non-flag hazard symbol (e.g. Qattara radioactive fallout telex)
  if (isHazardIcon) {
    return (
      <span
        className={`inline-flex items-center justify-center aspect-[3/2] ${SIZE_CLASSES[size]} rounded-[1px] border border-amber-400/40 bg-[#2a2212] text-amber-400 shrink-0 ${className}`}
        title={title ?? alt ?? 'Nuclear Fallout'}
        aria-label={alt ?? 'Nuclear Fallout'}
      >
        <Radiation className="w-3/5 h-3/5" />
      </span>
    );
  }

  const sizeClass = SIZE_CLASSES[size];

  if (!url || hasError) {
    return (
      <span
        role="img"
        aria-label={alt ?? title ?? 'National flag placeholder'}
        title={title ?? alt}
        className={`inline-flex items-center justify-center aspect-[3/2] ${sizeClass} rounded-[1px] border border-white/20 bg-gradient-to-b from-[#2a3342] via-[#1f2733] to-[#171d27] shrink-0 overflow-hidden shadow-sm ${className}`}
      >
        <svg
          viewBox="0 0 24 16"
          className="w-full h-full opacity-45"
          aria-hidden="true"
        >
          <rect width="24" height="5.3" y="0" fill="#475569" />
          <rect width="24" height="5.4" y="5.3" fill="#64748b" />
          <rect width="24" height="5.3" y="10.7" fill="#334155" />
        </svg>
      </span>
    );
  }

  return (
    <img
      src={url}
      alt={alt ?? title ?? `${countryId ?? 'Country'} flag`}
      title={title}
      loading="lazy"
      decoding="async"
      onError={() => setFailedUrl(url)}
      className={`inline-block aspect-[3/2] ${sizeClass} object-fill rounded-[1px] border border-white/20 bg-[#141922] shrink-0 shadow-sm ${className}`}
    />
  );
};
