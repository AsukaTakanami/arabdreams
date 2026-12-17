import { GameState } from '../types/game';

export interface SuperpowerProfile {
  id: 'usa' | 'ussr';
  title: string;
  bannerBg: string;
  bannerAccent: string;
  prestige: number;
  leaderName: string;
  leaderTitle: string;
  leaderPortraitUrl: string;
  leaderGrayscale?: boolean;
  leaderTraits: string[];
  statusBullets: Array<{ text: string; colorClass: string }>;
  nationalPolicies: string[];
  traitDetails: Array<{ title: string; description: string }>;
}

const PORTRAIT_URLS = {
  nasser:
    'https://commons.wikimedia.org/wiki/Special:FilePath/President_Gamal_Abdel_Nasser.jpg?width=260',
  sadat:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Anwar_Sadat_in_1971.jpg?width=260',
  eisenhower:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Dwight_D._Eisenhower,_official_photo_portrait,_May_29,_1959.jpg?width=260',
  kennedy:
    'https://commons.wikimedia.org/wiki/Special:FilePath/John_F._Kennedy,_White_House_color_photo_portrait.jpg?width=260',
  johnson:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Lyndon_B._Johnson,_photo_portrait,_leaning_on_chair,_color.jpg?width=260',
  nixon:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Richard_M._Nixon,_ca._1935_-_1982_-_NARA_-_530679.jpg?width=260',
  khrushchev:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Bundesarchiv_Bild_183-B0628-0015-035,_Nikita_S._Chruschtschow.jpg?width=260',
  brezhnev:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Leonid_Brezhnev_1973.jpg?width=260',
};

export function getEgyptLeaderPortrait(leaderName: string): string {
  const lower = leaderName.toLowerCase();
  if (lower.includes('sadat')) return PORTRAIT_URLS.sadat;
  return PORTRAIT_URLS.nasser;
}

export function getSuperpowerProfile(id: 'usa' | 'ussr', state: GameState): SuperpowerProfile {
  const { year, month, turn } = state;

  if (id === 'usa') {
    let leaderName = 'Dwight Eisenhower';
    let leaderPortraitUrl = PORTRAIT_URLS.eisenhower;
    let leaderTraits = ['Hawk', 'Pragmatic'];
    let foreignDoctrine = 'Roll Back';
    let societyDoctrine = 'New Deal';

    if (year >= 1969) {
      leaderName = 'Richard Nixon';
      leaderPortraitUrl = PORTRAIT_URLS.nixon;
      leaderTraits = ['Realpolitik', 'Paranoid'];
      foreignDoctrine = 'Nixon Doctrine & Détente';
      societyDoctrine = 'Silent Majority';
    } else if (year > 1963 || (year === 1963 && month === 12)) {
      leaderName = 'Lyndon B. Johnson';
      leaderPortraitUrl = PORTRAIT_URLS.johnson;
      leaderTraits = ['Interventionist', 'Domestic Reformer'];
      foreignDoctrine = 'Containment & Escalation';
      societyDoctrine = 'Great Society';
    } else if (year >= 1961) {
      leaderName = 'John F. Kennedy';
      leaderPortraitUrl = PORTRAIT_URLS.kennedy;
      leaderTraits = ['Charismatic', 'Flexible Response'];
      foreignDoctrine = 'New Frontier & Containment';
      societyDoctrine = 'New Frontier';
    }

    const warsawFactor = (3.1 + Math.min(0.8, Math.max(0, state.ussrPrestige - state.usaPrestige) / 1000)).toFixed(1);

    return {
      id: 'usa',
      title: 'United States',
      bannerBg: '#6eb4eb',
      bannerAccent: '#0d2238',
      prestige: state.usaPrestige,
      leaderName,
      leaderTitle: 'President of the USA',
      leaderPortraitUrl,
      leaderTraits,
      statusBullets: [
        { text: 'Operation Paperclip', colorClass: 'text-[#e6e2d8]' },
        { text: 'Gehlen Organisation', colorClass: 'text-[#e6e2d8]' },
        { text: 'Voice of America', colorClass: 'text-[#67b7e1]' },
        { text: 'NATO & Free World Pact', colorClass: 'text-[#67b7e1]' },
        { text: `Soviet Power Ratio in Europe: ${warsawFactor}`, colorClass: 'text-[#cbd2dc]' },
      ],
      nationalPolicies: [
        foreignDoctrine,
        'Keynesian Compromise',
        societyDoctrine,
        `Economic development level: ${Math.floor(turn / 12)} / superpower industrial reserve`,
      ],
      traitDetails: [
        {
          title: 'Operation Paperclip',
          description:
            'Recruited former German aerospace and intelligence specialists accelerate American ballistic missile, jet propulsion, and space programs.',
        },
        {
          title: 'Gehlen Organisation',
          description:
            'West German intelligence network funded by Washington to monitor Warsaw Pact military deployments and Eastern European dissent.',
        },
        {
          title: 'Voice of America',
          description:
            'Global shortwave broadcasting network projecting Western diplomacy, liberal economics, and anti-communist messaging worldwide.',
        },
        {
          title: foreignDoctrine,
          description:
            'Core strategic doctrine guiding US alliances, covert CIA interventions, and economic aid across Europe, Latin America, and the Middle East.',
        },
      ],
    };
  }

  // USSR
  const isBrezhnev = year > 1964 || (year === 1964 && month >= 10);
  const leaderName = isBrezhnev ? 'Leonid Brezhnev' : 'Nikita Khrushchev';
  const leaderPortraitUrl = isBrezhnev ? PORTRAIT_URLS.brezhnev : PORTRAIT_URLS.khrushchev;
  const leaderTraits = isBrezhnev
    ? ['Collective Leadership', 'Bureaucratic']
    : ['Swaggering', 'Unpredictable'];
  const stalinismLevel = year < 1956 ? 5 : year < 1962 ? 3 : 2;
  const foreignDoctrine = year < 1956 ? 'Two Blocs World' : isBrezhnev ? 'Brezhnev Doctrine' : 'Peaceful Coexistence';
  const societyDoctrine = year < 1956 ? 'Against the enemies of the people' : isBrezhnev ? 'Developed Socialism' : 'Khrushchev Thaw';
  const econDoctrine = isBrezhnev ? 'Kosygin Reforms' : 'Forced Heavy Industrialization';
  const warsawFactor = (3.3 + Math.min(0.9, Math.max(0, state.ussrPrestige - state.usaPrestige) / 900)).toFixed(1);

  return {
    id: 'ussr',
    title: 'USSR',
    bannerBg: '#e63900',
    bannerAccent: '#1f0b05',
    prestige: state.ussrPrestige,
    leaderName,
    leaderTitle: 'General Secretary',
    leaderPortraitUrl,
    leaderGrayscale: true,
    leaderTraits,
    statusBullets: [
      { text: `Stalinism: ${stalinismLevel}`, colorClass: 'text-[#fb923c]' },
      {
        text: year < 1965 ? 'Lysenkoism' : 'Rehabilitated Genetics',
        colorClass: 'text-[#e6e2d8]',
      },
      { text: 'Warsaw Pact', colorClass: 'text-[#ef4444]' },
      { text: 'COMECON', colorClass: 'text-[#ef4444]' },
      { text: `Soviet Power Ratio in Europe: ${warsawFactor}`, colorClass: 'text-[#cbd2dc]' },
    ],
    nationalPolicies: [
      foreignDoctrine,
      societyDoctrine,
      econDoctrine,
      `Economic development level: ${Math.floor(turn / 12)} / Gosplan industrial output`,
    ],
    traitDetails: [
      {
        title: `Stalinism (${stalinismLevel})`,
        description:
          'Measures the entrenched strength of Stalinist state security apparatus and ideological orthodoxy inside the CPSU.',
      },
      {
        title: 'Warsaw Pact',
        description:
          'Collective defense organization binding the Soviet Union and Eastern European People’s Republics into a unified military command.',
      },
      {
        title: 'COMECON',
        description:
          'Council for Mutual Economic Assistance coordinating Five-Year Plans, heavy machinery credits, and bilateral trade across socialist states.',
      },
      {
        title: foreignDoctrine,
        description:
          'Guides Moscow’s readiness to back anti-colonial national liberation movements, supply weaponry to Cairo, and contest Western hegemony.',
      },
    ],
  };
}
