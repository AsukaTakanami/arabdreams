import { GameState, WorldCountry } from '../types/game';

/**
 * Historical & alt-history flag overrides using direct Wikimedia Commons SVG URLs
 * accurate to the 1954–1970 Cold War era.
 */
export const HISTORICAL_FLAGS: Record<string, string> = {
  // User-specified & Cold War divided / alt-history flags
  south_vietnam:
    'https://upload.wikimedia.org/wikipedia/commons/e/e9/Flag_of_South_Vietnam.svg',
  east_germany:
    'https://upload.wikimedia.org/wikipedia/commons/a/a1/Flag_of_East_Germany.svg',
  uar:
    'https://upload.wikimedia.org/wikipedia/commons/e/e1/Flag_of_the_United_Arab_Republic_%281958%E2%80%931971%29%2C_Flag_of_Syria_%281980%E2%80%932024%29.svg',
  uar_3stars:
    'https://upload.wikimedia.org/wikipedia/commons/b/b4/Flag_of_Iraq_%281963%E2%80%931991%29.svg',
  iraq_panarab:
    'https://upload.wikimedia.org/wikipedia/commons/b/b4/Flag_of_Iraq_%281963%E2%80%931991%29.svg',
  north_yemen_kingdom:
    'https://upload.wikimedia.org/wikipedia/commons/b/b6/Flag_of_the_Mutawakkilite_Kingdom_of_Yemen.svg',
  north_yemen_republic:
    'https://upload.wikimedia.org/wikipedia/commons/3/38/Flag_of_the_Yemen_Arab_Republic.svg',
  south_yemen:
    'https://upload.wikimedia.org/wikipedia/commons/d/db/Flag_of_South_Yemen.svg',
  libya_kingdom:
    'https://upload.wikimedia.org/wikipedia/commons/0/05/Flag_of_Libya.svg',
  libya_republic:
    'https://upload.wikimedia.org/wikipedia/commons/c/c4/Flag_of_Libya_%281969%E2%80%931972%29.svg',
  arab_liberation:
    'https://upload.wikimedia.org/wikipedia/commons/2/28/Flag_of_Egypt_%281952%E2%80%931958%29.svg',
  ghana_uas:
    'https://upload.wikimedia.org/wikipedia/commons/1/1e/Flag_of_the_Union_of_African_States_%281961%E2%80%931962%29.svg',
  east_african_federation:
    'https://upload.wikimedia.org/wikipedia/commons/b/bd/Flag_of_the_East_African_Community_%281967-1977%29.svg',

  // Egypt / Arab World historical variants
  egypt_republic:
    'https://upload.wikimedia.org/wikipedia/commons/2/28/Flag_of_Egypt_%281952%E2%80%931958%29.svg',
  egypt_kingdom:
    'https://upload.wikimedia.org/wikipedia/commons/3/38/Flag_of_Egypt_%281922-1958%29.svg',
  egypt_far:
    'https://upload.wikimedia.org/wikipedia/commons/d/db/Flag_of_Egypt_%281972%E2%80%931984%29.svg',
  syria_1932:
    'https://upload.wikimedia.org/wikipedia/commons/b/b8/Flag_of_Syria_%281930%E2%80%931958%2C_1961%E2%80%931963%29.svg',
  syria_1963:
    'https://upload.wikimedia.org/wikipedia/commons/8/8c/Flag_of_Syria_%281963%E2%80%931972%29.svg',
  iraq_kingdom:
    'https://upload.wikimedia.org/wikipedia/commons/c/c6/Flag_of_Iraq_%281924%E2%80%931959%29.svg',
  iraq_qasim:
    'https://upload.wikimedia.org/wikipedia/commons/e/e7/Flag_of_Iraq_%281959%E2%80%931963%29.svg',
  libya_far:
    'https://upload.wikimedia.org/wikipedia/commons/c/c1/Flag_of_Libya_%281972%E2%80%931977%29.svg',
  south_yemen_aden:
    'https://upload.wikimedia.org/wikipedia/commons/4/48/Flag_of_Aden_%281937%E2%80%931963%29.svg',
  south_yemen_federation:
    'https://upload.wikimedia.org/wikipedia/commons/d/d7/Flag_of_the_Federation_of_South_Arabia.svg',
  sudan_1956:
    'https://upload.wikimedia.org/wikipedia/commons/b/bd/Flag_of_Sudan_%281956%E2%80%931970%29.svg',
  trucial_states:
    'https://upload.wikimedia.org/wikipedia/commons/d/d6/Flag_of_the_Trucial_States_%281968%E2%80%931971%29.svg',
  oman_sultanate:
    'https://upload.wikimedia.org/wikipedia/commons/6/6f/Flag_of_Muscat.svg',
  iran:
    'https://upload.wikimedia.org/wikipedia/commons/f/fd/State_flag_of_Iran_%281964%E2%80%931980%29.svg',
  iran_1933:
    'https://upload.wikimedia.org/wikipedia/commons/a/a8/State_flag_of_Iran_%281933%E2%80%931964%29.svg',
  iran_1964:
    'https://upload.wikimedia.org/wikipedia/commons/f/fd/State_flag_of_Iran_%281964%E2%80%931980%29.svg',

  // Superpowers & Cold War Blocs (1950s–1970s)
  ussr:
    'https://upload.wikimedia.org/wikipedia/commons/a/a9/Flag_of_the_Soviet_Union.svg',
  yugoslavia:
    'https://upload.wikimedia.org/wikipedia/commons/6/61/Flag_of_Yugoslavia_%281946-1992%29.svg',
  north_vietnam:
    'https://upload.wikimedia.org/wikipedia/commons/1/1b/Flag_of_North_Vietnam_%281955%E2%80%931976%29.svg',
  north_vietnam_1945:
    'https://upload.wikimedia.org/wikipedia/commons/b/b9/Flag_of_North_Vietnam_%281945%E2%80%931955%29.svg',
  romania_1952:
    'https://upload.wikimedia.org/wikipedia/commons/4/42/Flag_of_Romania_%281952%E2%80%931965%29.svg',
  romania_1965:
    'https://upload.wikimedia.org/wikipedia/commons/c/cb/Flag_of_Romania_%281965%E2%80%931989%29.svg',
  hungary_1949:
    'https://upload.wikimedia.org/wikipedia/commons/e/ec/Flag_of_Hungary_%281949-1956%29.svg',
  bulgaria_1948:
    'https://upload.wikimedia.org/wikipedia/commons/0/04/Flag_of_Bulgaria_%281948%E2%80%931967%29.svg',
  bulgaria_1967:
    'https://upload.wikimedia.org/wikipedia/commons/5/5f/Flag_of_Bulgaria_%281967%E2%80%931971%29.svg',
  albania_1946:
    'https://upload.wikimedia.org/wikipedia/commons/2/2a/Flag_of_Albania_%281946%E2%80%931992%29.svg',
  spain:
    'https://upload.wikimedia.org/wikipedia/commons/3/33/Flag_of_Spain_%281945%E2%80%931977%29.svg',
  greece_kingdom:
    'https://upload.wikimedia.org/wikipedia/commons/a/a5/State_Flag_of_Greece_%281863-1924_and_1935-1973%29.svg',
  canada_red_ensign:
    'https://upload.wikimedia.org/wikipedia/commons/e/e3/Flag_of_Canada_%281957%E2%80%931965%29.svg',

  // Asia & Americas (1950s–1970s)
  afghanistan:
    'https://upload.wikimedia.org/wikipedia/commons/8/8b/Flag_of_Afghanistan_%281931%E2%80%931973%29.svg',
  burma:
    'https://upload.wikimedia.org/wikipedia/commons/5/51/Flag_of_Burma_%281948%E2%80%931974%29.svg',
  laos_kingdom:
    'https://upload.wikimedia.org/wikipedia/commons/0/06/Flag_of_Laos_%281952%E2%80%931975%29.svg',
  malaya:
    'https://upload.wikimedia.org/wikipedia/commons/f/fb/Flag_of_Malaya_%281950%E2%80%931963%29.svg',
  taiwan:
    'https://upload.wikimedia.org/wikipedia/commons/7/72/Flag_of_the_Republic_of_China.svg',
  brazil_1960:
    'https://upload.wikimedia.org/wikipedia/commons/4/49/Flag_of_Brazil_%281960%E2%80%931968%29.svg',

  // Africa (1950s–1970s colonial & post-independence transitions)
  south_africa:
    'https://upload.wikimedia.org/wikipedia/commons/a/a6/Flag_of_South_Africa_%281928%E2%80%931994%2C_dark_colors%29.svg',
  ethiopia:
    'https://upload.wikimedia.org/wikipedia/commons/f/ff/Flag_of_Ethiopia_%281897%E2%80%931974%29.svg',
  belgian_congo:
    'https://upload.wikimedia.org/wikipedia/commons/7/7c/Flag_of_the_Congo_Free_State.svg',
  congo_1960:
    'https://upload.wikimedia.org/wikipedia/commons/9/9f/Flag_of_the_Republic_of_the_Congo_%28L%C3%A9opoldville%29_%281960%E2%80%931963%29.svg',
  congo_1963:
    'https://upload.wikimedia.org/wikipedia/commons/9/96/Flag_of_the_Republic_of_the_Congo_%28L%C3%A9opoldville%29_%281963%E2%80%931966%29.svg',
  congo_1966:
    'https://upload.wikimedia.org/wikipedia/commons/a/a2/Flag_of_the_Democratic_Republic_of_the_Congo_%281966%E2%80%931971%29.svg',
  gold_coast:
    'https://upload.wikimedia.org/wikipedia/commons/0/0f/Flag_of_the_Gold_Coast_%281877%E2%80%931957%29.svg',
  ghana_1964:
    'https://upload.wikimedia.org/wikipedia/commons/4/48/Flag_of_Ghana_%281964%E2%80%931966%29.svg',
  kenya_colony:
    'https://upload.wikimedia.org/wikipedia/commons/5/53/Flag_of_Kenya_%281921%E2%80%931963%29.svg',
  uganda_colony:
    'https://upload.wikimedia.org/wikipedia/commons/b/b7/Flag_of_the_Uganda_Protectorate.svg',
  tanganyika_1961:
    'https://upload.wikimedia.org/wikipedia/commons/1/16/Flag_of_Tanganyika_%281961%E2%80%931964%29.svg',
  northern_rhodesia:
    'https://upload.wikimedia.org/wikipedia/commons/5/56/Flag_of_Northern_Rhodesia_%281939%E2%80%931964%29.svg',
  southern_rhodesia:
    'https://upload.wikimedia.org/wikipedia/commons/d/d3/Flag_of_Southern_Rhodesia_%281924%E2%80%931964%29.svg',
  rhodesia_1964:
    'https://upload.wikimedia.org/wikipedia/commons/f/f2/Flag_of_Rhodesia_%281964%E2%80%931968%29.svg',
  nyasaland:
    'https://upload.wikimedia.org/wikipedia/commons/8/83/Flag_of_Nyasaland_%281925%E2%80%931964%29.svg',
  upper_volta:
    'https://upload.wikimedia.org/wikipedia/commons/4/4a/Flag_of_Upper_Volta.svg',
  mauritania_1959:
    'https://upload.wikimedia.org/wikipedia/commons/8/8f/Flag_of_Mauritania_%281959%E2%80%932017%29.svg',
  rwanda_1962:
    'https://upload.wikimedia.org/wikipedia/commons/1/18/Flag_of_Rwanda_%281962%E2%80%932001%29.svg',
  western_sahara:
    'https://upload.wikimedia.org/wikipedia/commons/2/26/Flag_of_the_Sahrawi_Arab_Democratic_Republic.svg',

  // Guerrilla & liberation fronts
  palestine:
    'https://upload.wikimedia.org/wikipedia/commons/0/00/Flag_of_Palestine.svg',
  kurdistan:
    'https://upload.wikimedia.org/wikipedia/commons/3/35/Flag_of_Kurdistan.svg',
  viet_cong:
    'https://upload.wikimedia.org/wikipedia/commons/9/9e/Flag_of_the_National_Liberation_Front_of_South_Vietnam%2C_Flag_of_South_Vietnam_%281975%E2%80%931976%29.svg',
  mpla:
    'https://upload.wikimedia.org/wikipedia/commons/c/c2/Flag_of_MPLA.svg',
  dhofar:
    'https://upload.wikimedia.org/wikipedia/commons/9/91/Flag_of_the_Dhofar_Liberation_Front.svg',
  frelimo:
    'https://upload.wikimedia.org/wikipedia/commons/1/1f/Flag_of_FRELIMO_%28until_2004%29.svg',
  eritrea_1952:
    'https://upload.wikimedia.org/wikipedia/commons/1/1e/Flag_of_Eritrea_%281952-1961%29.svg',

  // Colonial masters (when using historical SVG lookup)
  uk_flag:
    'https://upload.wikimedia.org/wikipedia/commons/8/83/Flag_of_the_United_Kingdom_%283-5%29.svg',
  france_flag:
    'https://upload.wikimedia.org/wikipedia/commons/c/c3/Flag_of_France.svg',
};

/**
 * ISO 3166-1 alpha-2 codes for all game country IDs -> loads https://flagcdn.com/w80/{iso}.png
 */
export const COUNTRY_ISO_MAP: Record<string, string> = {
  canada: 'ca',
  greenland: 'gl',
  usa: 'us',
  mexico: 'mx',
  cuba: 'cu',
  haiti: 'ht',
  dominican_republic: 'do',
  jamaica: 'jm',
  bahamas: 'bs',
  puerto_rico: 'pr',
  trinidad_tobago: 'tt',
  guatemala: 'gt',
  belize: 'bz',
  honduras: 'hn',
  el_salvador: 'sv',
  nicaragua: 'ni',
  costa_rica: 'cr',
  panama: 'pa',
  colombia: 'co',
  venezuela: 've',
  guyana: 'gy',
  suriname: 'sr',
  ecuador: 'ec',
  peru: 'pe',
  bolivia: 'bo',
  brazil: 'br',
  paraguay: 'py',
  uruguay: 'uy',
  argentina: 'ar',
  chile: 'cl',
  falkland_islands: 'fk',
  uk: 'gb',
  ireland: 'ie',
  iceland: 'is',
  norway: 'no',
  sweden: 'se',
  finland: 'fi',
  denmark: 'dk',
  france: 'fr',
  spain: 'es',
  portugal: 'pt',
  netherlands: 'nl',
  belgium: 'be',
  luxembourg: 'lu',
  switzerland: 'ch',
  austria: 'at',
  west_germany: 'de',
  east_germany: 'de',
  italy: 'it',
  greece: 'gr',
  cyprus: 'cy',
  poland: 'pl',
  czechoslovakia: 'cz',
  hungary: 'hu',
  romania: 'ro',
  bulgaria: 'bg',
  albania: 'al',
  yugoslavia: 'rs',
  ussr: 'ru',
  turkey: 'tr',
  lebanon: 'lb',
  syria: 'sy',
  iraq: 'iq',
  kuwait: 'kw',
  iran: 'ir',
  israel: 'il',
  jordan: 'jo',
  egypt: 'eg',
  saudi: 'sa',
  qatar: 'qa',
  uae: 'ae',
  oman: 'om',
  north_yemen: 'ye',
  south_yemen: 'ye',
  libya: 'ly',
  tunisia: 'tn',
  algeria: 'dz',
  morocco: 'ma',
  western_sahara: 'eh',
  sudan: 'sd',
  mauritania: 'mr',
  mali: 'ml',
  niger: 'ne',
  chad: 'td',
  senegal: 'sn',
  gambia: 'gm',
  guinea_bissau: 'gw',
  guinea: 'gn',
  sierra_leone: 'sl',
  liberia: 'lr',
  ivory_coast: 'ci',
  burkina_faso: 'bf',
  ghana: 'gh',
  togo: 'tg',
  benin: 'bj',
  nigeria: 'ng',
  cameroon: 'cm',
  central_african_rep: 'cf',
  equatorial_guinea: 'gq',
  gabon: 'ga',
  congo_brazzaville: 'cg',
  congo: 'cd',
  ethiopia: 'et',
  djibouti: 'dj',
  somalia: 'so',
  kenya: 'ke',
  uganda: 'ug',
  rwanda: 'rw',
  burundi: 'bi',
  tanzania: 'tz',
  angola: 'ao',
  zambia: 'zm',
  malawi: 'mw',
  mozambique: 'mz',
  zimbabwe: 'zw',
  namibia: 'na',
  botswana: 'bw',
  south_africa: 'za',
  lesotho: 'ls',
  eswatini: 'sz',
  madagascar: 'mg',
  afghanistan: 'af',
  pakistan: 'pk',
  india: 'in',
  sri_lanka: 'lk',
  nepal: 'np',
  bhutan: 'bt',
  china: 'cn',
  mongolia: 'mn',
  north_korea: 'kp',
  south_korea: 'kr',
  japan: 'jp',
  taiwan: 'tw',
  burma: 'mm',
  thailand: 'th',
  laos: 'la',
  cambodia: 'kh',
  north_vietnam: 'vn',
  south_vietnam: 'vn',
  malaysia: 'my',
  brunei: 'bn',
  indonesia: 'id',
  timor_leste: 'tl',
  philippines: 'ph',
  papua_new_guinea: 'pg',
  australia: 'au',
  new_zealand: 'nz',
  fiji: 'fj',
  solomon_islands: 'sb',
  vanuatu: 'vu',
  new_caledonia: 'nc',
  palestine: 'ps',
  eritrea: 'er',
};

export const COLONIAL_MASTER_FLAG_KEYS: Record<
  string,
  { countryId: string; flagVariant?: string }
> = {
  'United Kingdom': { countryId: 'uk', flagVariant: 'modern' },
  France: { countryId: 'france', flagVariant: 'modern' },
  Belgium: { countryId: 'belgium', flagVariant: 'modern' },
  Portugal: { countryId: 'portugal', flagVariant: 'modern' },
  Spain: { countryId: 'spain' },
  Netherlands: { countryId: 'netherlands', flagVariant: 'modern' },
  Denmark: { countryId: 'denmark', flagVariant: 'modern' },
  'United States': { countryId: 'usa', flagVariant: 'modern' },
  Australia: { countryId: 'australia', flagVariant: 'modern' },
  'South Africa': { countryId: 'south_africa' },
  'Italy / UK': { countryId: 'italy', flagVariant: 'modern' },
  'UK / France': { countryId: 'uk', flagVariant: 'modern' },
};

/** Fallback mapping from legacy Unicode emoji flags (for older saved states & string telexes) */
export const EMOJI_TO_COUNTRY_ID: Record<string, string> = {
  '🇪🇬': 'egypt',
  '🇺🇸': 'usa',
  '🇷🇺': 'ussr',
  '🇬🇧': 'uk',
  '🇫🇷': 'france',
  '🇩🇪': 'west_germany',
  '🇨🇳': 'china',
  '🇮🇱': 'israel',
  '🇸🇾': 'syria',
  '🇮🇶': 'iraq',
  '🇯🇴': 'jordan',
  '🇱🇧': 'lebanon',
  '🇸🇦': 'saudi',
  '🇾🇪': 'north_yemen',
  '🇰🇼': 'kuwait',
  '🇶🇦': 'qatar',
  '🇦🇪': 'uae',
  '🇴🇲': 'oman',
  '🇮🇷': 'iran',
  '🇹🇷': 'turkey',
  '🇱🇾': 'libya',
  '🇹🇳': 'tunisia',
  '🇩🇿': 'algeria',
  '🇲🇦': 'morocco',
  '🇪🇭': 'western_sahara',
  '🇸🇩': 'sudan',
  '🇲🇷': 'mauritania',
  '🇲🇱': 'mali',
  '🇳🇪': 'niger',
  '🇹🇩': 'chad',
  '🇸🇳': 'senegal',
  '🇬🇲': 'gambia',
  '🇬🇼': 'guinea_bissau',
  '🇬🇳': 'guinea',
  '🇸🇱': 'sierra_leone',
  '🇱🇷': 'liberia',
  '🇨🇮': 'ivory_coast',
  '🇧🇫': 'burkina_faso',
  '🇬🇭': 'ghana',
  '🇹🇬': 'togo',
  '🇧🇯': 'benin',
  '🇳🇬': 'nigeria',
  '🇨🇲': 'cameroon',
  '🇨🇫': 'central_african_rep',
  '🇬🇶': 'equatorial_guinea',
  '🇬🇦': 'gabon',
  '🇨🇬': 'congo_brazzaville',
  '🇨🇩': 'congo',
  '🇪🇹': 'ethiopia',
  '🇩🇯': 'djibouti',
  '🇸🇴': 'somalia',
  '🇰🇪': 'kenya',
  '🇺🇬': 'uganda',
  '🇷🇼': 'rwanda',
  '🇧🇮': 'burundi',
  '🇹🇿': 'tanzania',
  '🇦🇴': 'angola',
  '🇿🇲': 'zambia',
  '🇲🇼': 'malawi',
  '🇲🇿': 'mozambique',
  '🇿🇼': 'zimbabwe',
  '🇳🇦': 'namibia',
  '🇧🇼': 'botswana',
  '🇿🇦': 'south_africa',
  '🇱🇸': 'lesotho',
  '🇸🇿': 'eswatini',
  '🇲🇬': 'madagascar',
  '🇵🇸': 'palestine',
  '🇪🇷': 'eritrea_1952',
  '☀️': 'kurdistan',
  '🇨🇺': 'cuba',
  '🇵🇦': 'panama',
  '🇨🇦': 'canada',
  '🇲🇽': 'mexico',
  '🇧🇷': 'brazil',
  '🇦🇷': 'argentina',
  '🇨🇱': 'chile',
  '🇵🇪': 'peru',
  '🇨🇴': 'colombia',
  '🇻🇪': 'venezuela',
  '🇬🇹': 'guatemala',
  '🇩🇴': 'dominican_republic',
  '🇭🇹': 'haiti',
  '🇷🇸': 'yugoslavia',
  '🇵🇱': 'poland',
  '🇨🇿': 'czechoslovakia',
  '🇭🇺': 'hungary',
  '🇷🇴': 'romania',
  '🇧🇬': 'bulgaria',
  '🇦🇱': 'albania',
  '🇬🇷': 'greece',
  '🇨🇾': 'cyprus',
  '🇮🇹': 'italy',
  '🇪🇸': 'spain',
  '🇵🇹': 'portugal',
  '🇧🇪': 'belgium',
  '🇳🇱': 'netherlands',
  '🇩🇰': 'denmark',
  '🇳🇴': 'norway',
  '🇸🇪': 'sweden',
  '🇫🇮': 'finland',
  '🇦🇹': 'austria',
  '🇨🇭': 'switzerland',
  '🇮🇪': 'ireland',
  '🇮🇸': 'iceland',
  '🇮🇳': 'india',
  '🇵🇰': 'pakistan',
  '🇦🇫': 'afghanistan',
  '🇮🇩': 'indonesia',
  '🇻🇳': 'north_vietnam',
  '🇱🇦': 'laos',
  '🇰🇭': 'cambodia',
  '🇹🇭': 'thailand',
  '🇲🇲': 'burma',
  '🇲🇾': 'malaysia',
  '🇵🇭': 'philippines',
  '🇰🇵': 'north_korea',
  '🇰🇷': 'south_korea',
  '🇯🇵': 'japan',
  '🇹🇼': 'taiwan',
  '🇲🇳': 'mongolia',
  '🇦🇺': 'australia',
  '🇳🇿': 'new_zealand',
  '🇱🇰': 'sri_lanka',
  '🇳🇵': 'nepal',
  '🇧🇹': 'bhutan',
  '🇬🇱': 'greenland',
  '🇵🇷': 'puerto_rico',
};

export function getFlagCdnUrl(isoCode: string): string {
  return `https://flagcdn.com/w80/${isoCode.toLowerCase()}.png`;
}

/**
 * Computes the accurate 1950s–1970s / alt-history flagVariant for a country given
 * the current simulation date, political regime, and event flags.
 * Called silently on init, event resolution, and monthly progression.
 */
export function resolveHistoricalCountryVariant(
  countryId: string,
  country: WorldCountry,
  state: Pick<GameState, 'year' | 'month' | 'flags' | 'egypt'>
): string | undefined {
  const ym = state.year * 12 + state.month;
  const { flags } = state;

  switch (countryId) {
    case 'egypt': {
      if (country.flagVariant && ['far', 'egypt_far', 'uar_3stars', 'uar'].includes(country.flagVariant)) {
        // Allow explicit variant if still consistent with state
        if (country.flagVariant === 'egypt_far' && flags.includes('far_formed')) return 'egypt_far';
        if (country.flagVariant === 'uar_3stars' && (flags.includes('iraq_in_uar') || flags.includes('arab_unity_achieved'))) {
          return 'uar_3stars';
        }
      }
      if (flags.includes('far_formed') || state.egypt.nationName === 'Federation of Arab Republics') {
        return 'egypt_far';
      }
      if (flags.includes('iraq_in_uar') || flags.includes('arab_unity_achieved')) {
        return 'uar_3stars';
      }
      if (flags.includes('uar_formed') || state.egypt.nationName === 'United Arab Republic') {
        return 'uar';
      }
      return 'egypt_republic';
    }

    case 'syria': {
      if (flags.includes('far_formed') && country.isProtectorate) {
        return 'egypt_far';
      }
      if (country.isProtectorate) {
        return flags.includes('iraq_in_uar') ? 'uar_3stars' : 'uar';
      }
      if (ym >= 1958 * 12 + 2 && ym < 1961 * 12 + 10 && !flags.includes('syria_uar_collapsed')) {
        return 'uar';
      }
      if (ym >= 1963 * 12 + 3 || flags.includes('syria_baath_independent')) {
        return 'syria_1963';
      }
      return 'syria_1932';
    }

    case 'iraq': {
      if (flags.includes('iraq_in_uar') || (country.isProtectorate && flags.includes('uar_formed'))) {
        return 'iraq_panarab';
      }
      if (country.government === 'Monarchy' && !flags.includes('july_14_revolution_done') && ym < 1958 * 12 + 7) {
        return 'iraq_kingdom';
      }
      if (
        (ym >= 1963 * 12 + 2 && !flags.includes('qasim_survived_1963')) ||
        flags.includes('iraq_baath_1968') ||
        flags.includes('ramadan_revolution_done')
      ) {
        return 'iraq_panarab';
      }
      if (flags.includes('july_14_revolution_done') || flags.includes('qasim_in_iraq') || ym >= 1958 * 12 + 7) {
        return 'iraq_qasim';
      }
      return 'iraq_kingdom';
    }

    case 'north_yemen': {
      if (country.government === 'Republic' || flags.includes('yemen_war_active') || ym >= 1962 * 12 + 9) {
        return 'north_yemen_republic';
      }
      return 'north_yemen_kingdom';
    }

    case 'south_yemen': {
      if (country.government === 'Colony') {
        return ym >= 1963 * 12 + 1 ? 'south_yemen_federation' : 'south_yemen_aden';
      }
      return 'south_yemen';
    }

    case 'libya': {
      if (flags.includes('far_formed') && (country.isProtectorate || country.government === 'Republic')) {
        return 'libya_far';
      }
      if (
        country.government !== 'Monarchy' ||
        flags.includes('gaddafi_kept') ||
        flags.includes('libya_leaders_decided') ||
        ym >= 1969 * 12 + 9
      ) {
        return 'libya_republic';
      }
      return 'libya_kingdom';
    }

    case 'ghana': {
      if (country.government === 'Colony' || ym < 1957 * 12 + 3) {
        return 'gold_coast';
      }
      if (
        (ym >= 1961 * 12 + 5 && ym <= 1963 * 12 + 5) ||
        flags.includes('uas_economic_path') ||
        flags.includes('uas_total_integration')
      ) {
        return 'ghana_uas';
      }
      if (ym >= 1964 * 12 + 1 && ym <= 1966 * 12 + 2) {
        return 'ghana_1964';
      }
      return 'modern';
    }

    case 'tanzania': {
      if (flags.includes('eaf_formed') || country.name === 'East African Federation') {
        return 'east_african_federation';
      }
      if (country.government === 'Colony' || ym < 1961 * 12 + 12) {
        return 'tanganyika_1961';
      }
      if (ym < 1964 * 12 + 4) {
        return 'tanganyika_1961';
      }
      return 'modern';
    }

    case 'kenya':
      if (flags.includes('eaf_formed') && country.inEgyptSphere) return 'east_african_federation';
      return country.government === 'Colony' || ym < 1963 * 12 + 12 ? 'kenya_colony' : 'modern';

    case 'uganda':
      if (flags.includes('eaf_formed') && country.inEgyptSphere) return 'east_african_federation';
      return country.government === 'Colony' || ym < 1962 * 12 + 10 ? 'uganda_colony' : 'modern';

    case 'sudan':
      if (country.government === 'Colony' || ym < 1956 * 12 + 1) return 'uk_flag';
      if (ym < 1970 * 12 + 5) return 'sudan_1956';
      return 'modern';

    case 'canada':
      return ym < 1965 * 12 + 2 ? 'canada_red_ensign' : 'modern';

    case 'iran':
      return ym < 1964 * 12 + 1 ? 'iran_1933' : 'iran_1964';

    case 'congo':
      if (country.government === 'Colony' || ym < 1960 * 12 + 7) return 'belgian_congo';
      if (ym < 1963 * 12 + 8) return 'congo_1960';
      if (ym < 1966 * 12 + 11) return 'congo_1963';
      return 'congo_1966';

    case 'zambia':
      return country.government === 'Colony' || ym < 1964 * 12 + 10 ? 'northern_rhodesia' : 'modern';

    case 'zimbabwe':
      if (country.government === 'Colony' && ym < 1964 * 12 + 10) return 'southern_rhodesia';
      if (ym < 1968 * 12 + 11) return 'rhodesia_1964';
      return 'rhodesia_1964';

    case 'malawi':
      return country.government === 'Colony' || ym < 1964 * 12 + 7 ? 'nyasaland' : 'modern';

    case 'malaysia':
      return ym < 1963 * 12 + 9 ? 'malaya' : 'modern';

    case 'oman':
      return ym < 1970 * 12 + 7 ? 'oman_sultanate' : 'modern';

    case 'uae':
      return country.government === 'Colony' || ym < 1971 * 12 + 12 ? 'trucial_states' : 'modern';

    case 'romania':
      return ym < 1965 * 12 + 8 ? 'romania_1952' : 'romania_1965';

    case 'hungary':
      return ym < 1957 * 12 + 5 ? 'hungary_1949' : 'modern';

    case 'bulgaria':
      return ym < 1967 * 12 + 1 ? 'bulgaria_1948' : 'bulgaria_1967';

    case 'albania':
      return 'albania_1946';

    case 'north_vietnam':
      return ym < 1955 * 12 + 11 ? 'north_vietnam_1945' : 'north_vietnam';

    case 'burkina_faso':
      return country.government === 'Colony' ? 'france_flag' : 'upper_volta';

    case 'mauritania':
      return country.government === 'Colony' ? 'france_flag' : 'mauritania_1959';

    case 'rwanda':
      return country.government === 'Colony' ? 'modern' : 'rwanda_1962';

    case 'brazil':
      return ym >= 1960 * 12 + 4 && ym < 1968 * 12 + 5 ? 'brazil_1960' : 'modern';

    case 'greece':
      return country.government === 'Monarchy' || ym < 1973 * 12 + 6 ? 'greece_kingdom' : 'modern';

    case 'north_korea':
    case 'china':
      return 'modern';

    default:
      return country.flagVariant;
  }
}

export function resolveGuerrillaFlagVariant(
  guerrillaId: string | undefined,
  guerrillaName: string,
  countryId: string,
  parentVariant?: string
): string | undefined {
  const id = (guerrillaId ?? '').toLowerCase();
  const name = guerrillaName.toLowerCase();

  if (id === 'fatah_jordan' || id === 'hamas' || name.includes('fatah') || name.includes('hamas') || name.includes('palestin')) {
    return 'palestine';
  }
  if (id.includes('kurdish') || name.includes('kurd') || name.includes('peshmerga')) {
    return 'kurdistan';
  }
  if (id.includes('eritrea') || name.includes('eritrea')) {
    return 'eritrea_1952';
  }
  if (id === 'viet_cong' || name.includes('viet-cong') || name.includes('viet cong')) {
    return 'viet_cong';
  }
  if (id === 'mpla' || name.includes('mpla')) {
    return 'mpla';
  }
  if (id === 'dhofar' || name.includes('dhofar')) {
    return 'dhofar';
  }
  if (id === 'frelimo' || name.includes('frelimo')) {
    return 'frelimo';
  }
  if (id === 'mutawakkilite' || name.includes('mutawakkilite') || name.includes('royalist')) {
    return 'north_yemen_kingdom';
  }
  if (id === 'nlf_aden' || name.includes('national liberation front')) {
    return 'south_yemen';
  }
  if (countryId === 'south_vietnam' && name.includes('cong')) {
    return 'viet_cong';
  }
  if (countryId === 'congo') {
    return parentVariant ?? 'congo_1960';
  }
  if (countryId === 'algeria' && (id === 'fln' || id === 'mna')) {
    return 'modern';
  }
  return parentVariant;
}

export function resolveFlagUrl(params: {
  countryId?: string;
  flagVariant?: string;
  emoji?: string;
  state?: GameState;
}): string | null {
  const { countryId, flagVariant, emoji, state } = params;

  const inferredCountryId =
    countryId ?? (emoji ? EMOJI_TO_COUNTRY_ID[emoji] : undefined);

  // Derive live variant if state is passed and flagVariant wasn't explicitly forced
  let effectiveVariant = flagVariant;
  if (!effectiveVariant && inferredCountryId && state) {
    if (inferredCountryId === 'egypt') {
      effectiveVariant =
        state.egypt.flagVariant ??
        state.countries.egypt?.flagVariant;
    } else if (state.countries[inferredCountryId]) {
      effectiveVariant = state.countries[inferredCountryId].flagVariant;
    }
  }

  // 1. Explicit historical/alt-history variant override
  if (effectiveVariant && effectiveVariant !== 'modern' && HISTORICAL_FLAGS[effectiveVariant]) {
    return HISTORICAL_FLAGS[effectiveVariant];
  }

  // 2. Country ID historical override (unless explicitly marked 'modern')
  if (
    effectiveVariant !== 'modern' &&
    inferredCountryId &&
    HISTORICAL_FLAGS[inferredCountryId]
  ) {
    return HISTORICAL_FLAGS[inferredCountryId];
  }

  // 3. Standard FlagCDN lookup via ISO 2-letter code
  if (inferredCountryId) {
    const iso = COUNTRY_ISO_MAP[inferredCountryId];
    if (iso) {
      return getFlagCdnUrl(iso);
    }
  }

  return null;
}
