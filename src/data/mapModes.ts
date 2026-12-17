import React from 'react';
import { BlocStatus, GameState, WorldCountry } from '../types/game';

export type MapModeId =
  | 'political'
  | 'uar_neglect'
  | 'stability'
  | 'relations_egypt'
  | 'relations_usa'
  | 'relations_ussr'
  | 'economy'
  | 'wealth'
  | 'government'
  | 'treaties'
  | 'prestige'
  | 'oil';

export interface MapModeDefinition {
  id: MapModeId;
  label: string;
  shortLabel: string;
  description: string;
  legend: Array<{
    label: string;
    color: string;
    secondaryColor?: string;
    borderColor?: string;
    striped?: boolean;
    blended?: boolean;
  }>;
}

export const EGYPT_CORE_GREEN = '#228b3d';
export const EGYPT_SPHERE_COLOR = '#7ae086';
export const UAR_GOLD_OUTLINE = '#f5c542';

export const BLOC_FILL: Record<BlocStatus, string> = {
  USA_BLOC: '#3d63ad',
  USA_SPHERE: '#7fa6e8',
  USSR_BLOC: '#b53224',
  USSR_SPHERE: '#e07b6e',
  NON_ALIGNED: '#c9c5a8',
  PLAYER: EGYPT_CORE_GREEN,
};

export function isInUAR(country: WorldCountry): boolean {
  return country.id === 'egypt' || country.bloc === 'PLAYER' || Boolean(country.isProtectorate);
}

export function isInUSASphere(country: WorldCountry): boolean {
  return Boolean(country.inUSASphere || country.bloc === 'USA_SPHERE');
}

export function isInUSSRSphere(country: WorldCountry): boolean {
  return Boolean(country.inUSSRSphere || country.bloc === 'USSR_SPHERE');
}

export function isInEgyptSphere(country: WorldCountry): boolean {
  return Boolean(country.inEgyptSphere);
}

export function getCountrySpheres(country: WorldCountry): Array<'USA' | 'USSR' | 'Egypt'> {
  if (isInUAR(country)) return [];
  const spheres: Array<'USA' | 'USSR' | 'Egypt'> = [];
  if (isInUSASphere(country)) spheres.push('USA');
  if (isInUSSRSphere(country)) spheres.push('USSR');
  if (isInEgyptSphere(country)) spheres.push('Egypt');
  return spheres;
}

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function blendHexColors(hexes: string[]): string {
  if (hexes.length === 0) return BLOC_FILL.NON_ALIGNED;
  if (hexes.length === 1) return hexes[0];
  let r = 0;
  let g = 0;
  let b = 0;
  for (const h of hexes) {
    const [cr, cg, cb] = parseHexRgb(h);
    r += cr;
    g += cg;
    b += cb;
  }
  const n = hexes.length;
  const toHex = (v: number) =>
    Math.max(0, Math.min(255, Math.round(v / n)))
      .toString(16)
      .padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

const COLONIAL_MASTER_TO_ID: Record<string, string> = {
  'United Kingdom': 'uk',
  France: 'france',
  Portugal: 'portugal',
  Belgium: 'belgium',
  Netherlands: 'netherlands',
  Denmark: 'denmark',
  'United States': 'usa',
  Australia: 'australia',
  Spain: 'spain',
  'South Africa': 'south_africa',
  'Italy / UK': 'uk',
  'UK / France': 'uk',
};

export function getColonialMasterAllianceColor(
  colonialMaster: string | undefined,
  countries: Record<string, WorldCountry>
): string {
  const masterId = colonialMaster ? COLONIAL_MASTER_TO_ID[colonialMaster] : undefined;
  const master = masterId ? countries[masterId] : undefined;
  if (!master) return BLOC_FILL.USA_BLOC;
  if (master.bloc === 'NON_ALIGNED') {
    const spheres: string[] = [];
    if (isInUSASphere(master)) spheres.push(BLOC_FILL.USA_SPHERE);
    if (isInUSSRSphere(master)) spheres.push(BLOC_FILL.USSR_SPHERE);
    if (isInEgyptSphere(master)) spheres.push(EGYPT_SPHERE_COLOR);
    if (spheres.length > 0) return blendHexColors(spheres);
    return '#8f8b70';
  }
  return BLOC_FILL[master.bloc];
}

export function getColonyPatternKey(primaryColor: string): string {
  return primaryColor.replace('#', '').toLowerCase();
}

export function getPoliticalCountryColorHex(
  country: WorldCountry,
  countries: Record<string, WorldCountry>
): string {
  if (isInUAR(country)) return EGYPT_CORE_GREEN;
  if (country.government === 'Colony') {
    return getColonialMasterAllianceColor(country.colonialMaster, countries);
  }
  if (country.bloc === 'USA_BLOC') return BLOC_FILL.USA_BLOC;
  if (country.bloc === 'USSR_BLOC') return BLOC_FILL.USSR_BLOC;

  const sphereColors: string[] = [];
  if (isInUSASphere(country)) sphereColors.push(BLOC_FILL.USA_SPHERE);
  if (isInUSSRSphere(country)) sphereColors.push(BLOC_FILL.USSR_SPHERE);
  if (isInEgyptSphere(country)) sphereColors.push(EGYPT_SPHERE_COLOR);

  if (sphereColors.length > 0) {
    return blendHexColors(sphereColors);
  }
  return BLOC_FILL.NON_ALIGNED;
}

export function getCountryBannerStyle(
  country: WorldCountry,
  state: GameState
): React.CSSProperties {
  if (isInUAR(country)) {
    return { backgroundColor: '#1d7534' };
  }
  if (country.government === 'Colony') {
    const masterColor = getColonialMasterAllianceColor(country.colonialMaster, state.countries);
    return {
      backgroundImage: `repeating-linear-gradient(-45deg, ${masterColor} 0px, ${masterColor} 16px, #9e9a82 16px, #9e9a82 32px)`,
    };
  }
  if (country.bloc === 'USSR_BLOC') return { backgroundColor: '#d93814' };
  if (country.bloc === 'USA_BLOC') return { backgroundColor: '#3d63ad' };

  const sphereColors: string[] = [];
  if (isInUSASphere(country)) sphereColors.push('#5c86cf');
  if (isInUSSRSphere(country)) sphereColors.push('#b5594e');
  if (isInEgyptSphere(country)) sphereColors.push('#3ea85c');

  if (sphereColors.length > 0) {
    return { backgroundColor: blendHexColors(sphereColors) };
  }
  return { backgroundColor: '#6f7378' };
}

const RELATION_LEGEND = [
  { label: 'Allied (60+)', color: '#15803d' },
  { label: 'Friendly (25–59)', color: '#65a30d' },
  { label: 'Warm (5–24)', color: '#859429' },
  { label: 'Neutral (-15–4)', color: '#d6d3c4' },
  { label: 'Strained (-54 to -16)', color: '#ea580c' },
  { label: 'Hostile (-55 or less)', color: '#991b1b' },
];

export const MAP_MODES: MapModeDefinition[] = [
  {
    id: 'political',
    label: 'Political',
    shortLabel: 'Political',
    description: 'Cold War blocs, overlapping spheres, colonies, and UAR union borders',
    legend: [
      { label: 'United States Bloc', color: BLOC_FILL.USA_BLOC },
      { label: 'United States Sphere', color: BLOC_FILL.USA_SPHERE },
      { label: 'USSR Bloc', color: BLOC_FILL.USSR_BLOC },
      { label: 'USSR Sphere', color: BLOC_FILL.USSR_SPHERE },
      { label: 'Egypt / UAR', color: EGYPT_CORE_GREEN, borderColor: UAR_GOLD_OUTLINE },
      { label: 'Egypt Sphere', color: EGYPT_SPHERE_COLOR },
      {
        label: 'Overlapping Spheres',
        color: BLOC_FILL.USA_SPHERE,
        secondaryColor: BLOC_FILL.USSR_SPHERE,
        blended: true,
      },
      {
        label: 'Colony (Power / Neutral)',
        color: BLOC_FILL.USA_BLOC,
        secondaryColor: BLOC_FILL.NON_ALIGNED,
        striped: true,
      },
      { label: 'Non-Aligned', color: BLOC_FILL.NON_ALIGNED },
    ],
  },
  {
    id: 'uar_neglect',
    label: 'UAR Neglect',
    shortLabel: 'UAR Neglect',
    description: 'Provincial neglect across United Arab Republic protectorates (0–100%)',
    legend: [
      { label: 'Cairo / UAR Core', color: EGYPT_CORE_GREEN, borderColor: UAR_GOLD_OUTLINE },
      { label: '0–20% Secure', color: '#16a34a' },
      { label: '21–45% Stable', color: '#84cc16' },
      { label: '46–69% Restive', color: '#eab308' },
      { label: '70–89% High Neglect', color: '#ea580c' },
      { label: '90–100% Revolt Risk', color: '#dc2626' },
      { label: 'Egypt Sphere', color: EGYPT_SPHERE_COLOR },
      { label: 'Outside UAR', color: '#2f3947' },
    ],
  },
  {
    id: 'stability',
    label: 'Countries stability',
    shortLabel: 'Stability',
    description: 'Internal regime stability from 1 (crisis) to 10 (rock-solid)',
    legend: [
      { label: 'Very High (9–10)', color: '#15803d' },
      { label: 'High (7–8)', color: '#65a30d' },
      { label: 'Average (5–6)', color: '#d9a416' },
      { label: 'Low (3–4)', color: '#ea580c' },
      { label: 'Critical (1–2)', color: '#991b1b' },
    ],
  },
  {
    id: 'relations_egypt',
    label: 'Relations with you',
    shortLabel: 'Egypt Rel.',
    description: 'Diplomatic relations toward Cairo and the UAR',
    legend: RELATION_LEGEND,
  },
  {
    id: 'relations_usa',
    label: 'Relations with the USA',
    shortLabel: 'USA Rel.',
    description: 'Diplomatic relations toward Washington',
    legend: RELATION_LEGEND,
  },
  {
    id: 'relations_ussr',
    label: 'Relations with the USSR',
    shortLabel: 'USSR Rel.',
    description: 'Diplomatic relations toward Moscow',
    legend: RELATION_LEGEND,
  },
  {
    id: 'economy',
    label: 'Economy Type',
    shortLabel: 'Economy',
    description: 'National economic organization and planning model',
    legend: [
      { label: 'Market Economy', color: '#6bb5e8' },
      { label: 'Mixed Economy', color: '#dfd6b8' },
      { label: 'Agrarian', color: '#4a8f5c' },
      { label: 'Planned Economy', color: '#b84a39' },
    ],
  },
  {
    id: 'wealth',
    label: 'Countries Wealth',
    shortLabel: 'Wealth',
    description: 'Industrial development and national prosperity tier',
    legend: [
      { label: 'Wealthy', color: '#2d8a5b' },
      { label: 'Average', color: '#d9a416' },
      { label: 'Developing', color: '#e87a24' },
      { label: 'Third World', color: '#dc3f1a' },
    ],
  },
  {
    id: 'government',
    label: 'Political regimes',
    shortLabel: 'Regimes',
    description: 'Constitutional and ruling system of each state or colony',
    legend: [
      { label: 'Democracy', color: '#68b0e3' },
      { label: 'Republic', color: '#2b8a88' },
      { label: 'Monarchy', color: '#6d28d9' },
      { label: 'Dictatorship', color: '#5c7a29' },
      { label: "People's Republic", color: '#d93814' },
      { label: 'Islamic State', color: '#065f46' },
      { label: 'Colony', color: '#cbd5e1' },
    ],
  },
  {
    id: 'treaties',
    label: 'Treaties & Alliances',
    shortLabel: 'Treaties',
    description: 'Bilateral defense, economic, and UAR protectorate ties with Egypt',
    legend: [
      { label: 'Egypt / UAR Core', color: EGYPT_CORE_GREEN, borderColor: UAR_GOLD_OUTLINE },
      { label: 'UAR Protectorate', color: '#10b981' },
      { label: 'Defense & Economic', color: '#2563eb' },
      { label: 'Defense Treaty', color: '#0ea5e9' },
      { label: 'Economic Treaty', color: '#eab308' },
      { label: 'Egypt Sphere', color: EGYPT_SPHERE_COLOR },
      { label: 'No Treaty', color: '#374151' },
    ],
  },
  {
    id: 'prestige',
    label: 'Prestige value',
    shortLabel: 'Prestige',
    description: 'Prestige reward gained by bringing a nation into your bloc or sphere',
    legend: [
      { label: '50+', color: '#8f3b2e' },
      { label: '30–45', color: '#d97706' },
      { label: '20–25', color: '#eab308' },
      { label: '10–15', color: '#dcd8c0' },
      { label: '0–5', color: '#9ca3af' },
      { label: 'Major Power (-)', color: '#6b7280' },
    ],
  },
  {
    id: 'oil',
    label: 'Oil economy',
    shortLabel: 'Oil Economy',
    description: 'Hydrocarbon production and industrial dependence on imported oil',
    legend: [
      { label: 'Oil producer', color: '#0d4745' },
      { label: 'High oil dependency', color: '#ea580c' },
      { label: 'Oil dependency', color: '#eab308' },
      { label: 'Minimal dependency', color: '#d6d6c2' },
    ],
  },
];

export function getMapModeDefinition(mode: MapModeId): MapModeDefinition {
  return MAP_MODES.find((m) => m.id === mode) ?? MAP_MODES[0];
}

function getRelationColor(value: number): string {
  if (value >= 60) return '#15803d';
  if (value >= 25) return '#65a30d';
  if (value >= 5) return '#859429';
  if (value >= -15) return '#d6d3c4';
  if (value >= -54) return '#ea580c';
  return '#991b1b';
}

function getDefaultSuperpowerRelation(country: WorldCountry, target: 'USA' | 'USSR'): number {
  if (target === 'USA') {
    if (typeof country.relationWithUSA === 'number') return country.relationWithUSA;
    if (country.bloc === 'USA_BLOC') return 75;
    if (isInUSASphere(country)) return 40;
    if (country.bloc === 'USSR_BLOC') return -65;
    if (isInUSSRSphere(country)) return -30;
    return 0;
  }
  if (typeof country.relationWithUSSR === 'number') return country.relationWithUSSR;
  if (country.bloc === 'USSR_BLOC') return 75;
  if (isInUSSRSphere(country)) return 40;
  if (country.bloc === 'USA_BLOC') return -65;
  if (isInUSASphere(country)) return -30;
  return 0;
}

function getResolvedEconomy(country: WorldCountry, state: GameState): NonNullable<WorldCountry['economy']> {
  if (country.id === 'egypt') {
    if (state.economicPolicy === 'heavy_industry' || state.economicPolicy === 'land_redistribution') {
      return 'Mixed Economy';
    }
    if (state.economicPolicy === 'infitah') {
      return 'Market Economy';
    }
  }
  if (country.economy) return country.economy;
  if (country.government === 'PeoplesRepublic') return 'Planned Economy';
  if (country.wealth === 'Third World') return 'Agrarian';
  return 'Market Economy';
}

function getOilTier(
  country: WorldCountry,
  state: GameState
): 'Oil producer' | 'High oil dependency' | 'Oil dependency' | 'Minimal dependency' {
  const isProducer =
    Boolean(country.isOilProducer) ||
    Boolean(country.traits?.includes('Oil Producer')) ||
    (country.id === 'egypt' && state.egypt.oilIncome > 0);
  if (isProducer) return 'Oil producer';

  if (country.wealth === 'Wealthy') return 'High oil dependency';
  const economy = getResolvedEconomy(country, state);
  if (country.wealth === 'Average' || economy === 'Market Economy' || economy === 'Mixed Economy') {
    return 'Oil dependency';
  }
  return 'Minimal dependency';
}

export function getCountryMapModeFill(
  country: WorldCountry,
  mode: MapModeId,
  state: GameState
): string {
  switch (mode) {
    case 'political': {
      if (isInUAR(country)) return EGYPT_CORE_GREEN;
      if (country.government === 'Colony') {
        const masterColor = getColonialMasterAllianceColor(
          country.colonialMaster,
          state.countries
        );
        return `url(#colony-stripe-${getColonyPatternKey(masterColor)})`;
      }
      return getPoliticalCountryColorHex(country, state.countries);
    }

    case 'uar_neglect': {
      if (country.id === 'egypt' || (country.bloc === 'PLAYER' && !country.isProtectorate)) {
        return EGYPT_CORE_GREEN;
      }
      if (country.isProtectorate) {
        if (country.neglect >= 90) return '#dc2626';
        if (country.neglect >= 70) return '#ea580c';
        if (country.neglect >= 46) return '#eab308';
        if (country.neglect >= 21) return '#84cc16';
        return '#16a34a';
      }
      if (country.inEgyptSphere) return EGYPT_SPHERE_COLOR;
      if (country.isArab) return '#4b5b6e';
      return '#2f3947';
    }

    case 'stability': {
      const stab = country.id === 'egypt' ? state.egypt.stability : country.stability;
      if (stab >= 9) return '#15803d';
      if (stab >= 7) return '#65a30d';
      if (stab >= 5) return '#d9a416';
      if (stab >= 3) return '#ea580c';
      return '#991b1b';
    }

    case 'relations_egypt': {
      if (country.id === 'egypt' || country.bloc === 'PLAYER') return '#d6d3c4';
      return getRelationColor(country.relationWithEgypt);
    }

    case 'relations_usa': {
      if (country.id === 'usa') return '#d6d3c4';
      return getRelationColor(getDefaultSuperpowerRelation(country, 'USA'));
    }

    case 'relations_ussr': {
      if (country.id === 'ussr') return '#d6d3c4';
      return getRelationColor(getDefaultSuperpowerRelation(country, 'USSR'));
    }

    case 'economy': {
      const econ = getResolvedEconomy(country, state);
      if (econ === 'Planned Economy') return '#b84a39';
      if (econ === 'Mixed Economy') return '#dfd6b8';
      if (econ === 'Agrarian') return '#4a8f5c';
      return '#6bb5e8';
    }

    case 'wealth': {
      if (country.wealth === 'Wealthy') return '#2d8a5b';
      if (country.wealth === 'Average') return '#d9a416';
      if (country.wealth === 'Developing') return '#e87a24';
      return '#dc3f1a';
    }

    case 'government': {
      switch (country.government) {
        case 'Democracy':
          return '#68b0e3';
        case 'Republic':
          return '#2b8a88';
        case 'Monarchy':
          return '#6d28d9';
        case 'Dictatorship':
          return '#5c7a29';
        case 'PeoplesRepublic':
          return '#d93814';
        case 'IslamicState':
          return '#065f46';
        case 'Colony':
          return '#cbd5e1';
      }
      return '#64748b';
    }

    case 'treaties': {
      if (country.id === 'egypt' || (country.bloc === 'PLAYER' && !country.isProtectorate)) {
        return EGYPT_CORE_GREEN;
      }
      if (country.isProtectorate) return '#10b981';
      if (country.hasDefenseTreaty && country.hasEconomicTreaty) return '#2563eb';
      if (country.hasDefenseTreaty) return '#0ea5e9';
      if (country.hasEconomicTreaty) return '#eab308';
      if (country.inEgyptSphere) return EGYPT_SPHERE_COLOR;
      return '#374151';
    }

    case 'prestige': {
      if (country.id === 'egypt' || country.id === 'usa' || country.id === 'ussr') {
        return '#6b7280';
      }
      if (country.prestigeValue >= 50) return '#8f3b2e';
      if (country.prestigeValue >= 30) return '#d97706';
      if (country.prestigeValue >= 20) return '#eab308';
      if (country.prestigeValue >= 10) return '#dcd8c0';
      return '#9ca3af';
    }

    case 'oil': {
      const tier = getOilTier(country, state);
      if (tier === 'Oil producer') return '#0d4745';
      if (tier === 'High oil dependency') return '#ea580c';
      if (tier === 'Oil dependency') return '#eab308';
      return '#d6d6c2';
    }
  }
}

export function getCountryMapModeStroke(
  country: WorldCountry | undefined,
  mode: MapModeId,
  isSelected: boolean
): { stroke: string; widthFactor: number } {
  if (isSelected) return { stroke: '#fde68a', widthFactor: 1.8 };
  if (!country) return { stroke: '#141d2b', widthFactor: 0.55 };

  if (mode === 'political') {
    if (isInUAR(country)) return { stroke: '#17662a', widthFactor: 0.65 };
    if (country.inEgyptSphere) return { stroke: '#4ec462', widthFactor: 0.75 };
    return { stroke: '#141d2b', widthFactor: 0.55 };
  }

  if (mode === 'uar_neglect') {
    if (country.id === 'egypt') return { stroke: UAR_GOLD_OUTLINE, widthFactor: 1.3 };
    if (country.isProtectorate) return { stroke: '#f8fafc', widthFactor: 1.05 };
    if (country.inEgyptSphere) return { stroke: '#4ec462', widthFactor: 0.8 };
    return { stroke: '#141d2b', widthFactor: 0.5 };
  }

  if (country.id === 'egypt') return { stroke: UAR_GOLD_OUTLINE, widthFactor: 1.0 };
  return { stroke: '#141d2b', widthFactor: 0.55 };
}

export function getCountryMapModeReadout(
  country: WorldCountry,
  mode: MapModeId,
  state: GameState
): string | null {
  switch (mode) {
    case 'political': {
      const spheres = getCountrySpheres(country);
      const tags: string[] = [];
      if (isInUAR(country)) {
        tags.push(country.id === 'egypt' ? 'UAR Core' : 'UAR Member');
      } else if (country.bloc === 'USA_BLOC') {
        tags.push('US Defense Treaty');
      } else if (country.bloc === 'USSR_BLOC') {
        tags.push('USSR Defense Treaty');
      }
      if (country.government === 'Colony' && country.colonialMaster) {
        tags.push(`Colony (${country.colonialMaster})`);
      }
      if (spheres.length > 0) {
        tags.push(
          `Sphere${spheres.length > 1 ? 's' : ''}: ${spheres.join(' + ')} (Prestige ×2)`
        );
      }
      return tags.length > 0 ? tags.join(' · ') : null;
    }
    case 'uar_neglect':
      if (country.id === 'egypt') return 'UAR Core Leadership';
      if (country.isProtectorate) return `UAR Neglect: ${country.neglect}%`;
      if (country.inEgyptSphere) return 'Egypt Sphere (0% Neglect)';
      return 'Not in UAR';
    case 'stability': {
      const stab = country.id === 'egypt' ? state.egypt.stability : country.stability;
      return `Stability: ${stab}/10`;
    }
    case 'relations_egypt':
      if (country.id === 'egypt') return 'Cairo / UAR';
      return `Relations w/ Egypt: ${
        country.relationWithEgypt > 0 ? `+${country.relationWithEgypt}` : country.relationWithEgypt
      }`;
    case 'relations_usa': {
      if (country.id === 'usa') return 'United States';
      const rel = getDefaultSuperpowerRelation(country, 'USA');
      return `Relations w/ USA: ${rel > 0 ? `+${rel}` : rel}`;
    }
    case 'relations_ussr': {
      if (country.id === 'ussr') return 'Soviet Union';
      const rel = getDefaultSuperpowerRelation(country, 'USSR');
      return `Relations w/ USSR: ${rel > 0 ? `+${rel}` : rel}`;
    }
    case 'economy':
      return `Economy: ${getResolvedEconomy(country, state)}`;
    case 'wealth':
      return `Wealth: ${country.wealth}`;
    case 'government':
      return country.government === 'Colony' && country.colonialMaster
        ? `Regime: Colony (${country.colonialMaster})`
        : `Regime: ${
            country.government === 'PeoplesRepublic'
              ? "People's Republic"
              : country.government === 'IslamicState'
                ? 'Islamic State'
                : country.government
          }`;
    case 'treaties': {
      if (country.id === 'egypt') return 'Cairo / UAR';
      const parts: string[] = [];
      if (country.isProtectorate) parts.push('UAR Protectorate');
      if (country.hasDefenseTreaty) parts.push('Defense Treaty');
      if (country.hasEconomicTreaty) parts.push('Economic Treaty');
      if (country.inEgyptSphere && !country.isProtectorate) parts.push('Egypt Sphere');
      return parts.length > 0 ? parts.join(' · ') : 'No Egyptian Treaties';
    }
    case 'prestige':
      if (country.id === 'egypt' || country.id === 'usa' || country.id === 'ussr') {
        return 'Prestige Value: Major Power (-)';
      }
      return `Prestige Value: +${country.prestigeValue}`;
    case 'oil':
      return `Oil Status: ${getOilTier(country, state)}`;
  }
}
