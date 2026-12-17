export function getTraitColor(trait: string): string {
  const t = trait.toLowerCase();

  // Terrain / Arid geography
  if (t === 'desert') return 'text-[#e5dcc5]';

  // Tribal / Clan / Confessional structure
  if (t.includes('tribal') || t.includes('confessional')) {
    return 'text-[#dfb28b]';
  }

  // Hydrocarbons & Strategic Mineral Extraction
  if (
    t.includes('oil') ||
    t.includes('aramco') ||
    t.includes('opec') ||
    t.includes('eni') ||
    t.includes('uranium') ||
    t.includes('copper') ||
    t.includes('bauxite') ||
    t.includes('phosphate') ||
    t.includes('gold &') ||
    t.includes('tin mines')
  ) {
    return 'text-[#2dd4bf]';
  }

  // Islamic Movements & Religious Heritage
  if (
    t.includes('islam') ||
    t.includes('muslim') ||
    t.includes('ikhwan') ||
    t.includes('hamas') ||
    t.includes('zaydi') ||
    t.includes('fundamentalist')
  ) {
    return 'text-[#22c55e]';
  }

  // Psychology / Leader Disposition / Internal Flaws (Yellow, matches China "Paranoia")
  if (
    t.includes('paranoi') ||
    t === 'discredited' ||
    t === 'bluffer' ||
    t === 'unpredictable' ||
    t === 'swaggering' ||
    t === 'hawk' ||
    t === 'nerves_of_steel' ||
    t.includes('corruption')
  ) {
    return 'text-[#facc15]';
  }

  // Pan-Arabism / Cairo Alignment / Egyptian Presence
  if (
    t.includes('arab') ||
    t.includes('nasser') ||
    t.includes('egypt') ||
    t.includes('free officers') ||
    t.includes('baath') ||
    t.includes('qasim') ||
    t === 'voice_of_arabs'
  ) {
    return 'text-[#f59e0b]';
  }

  // Pan-Africanism / Non-Alignment / Anti-Colonial Liberation
  if (
    t.includes('african') ||
    t.includes('bandung') ||
    t.includes('non-aligned') ||
    t.includes('non_aligned') ||
    t.includes('neutral') ||
    t.includes('anti-colonial') ||
    t.includes('anti_imperialist') ||
    t.includes('casablanca') ||
    t.includes('finlandized') ||
    t.includes('tito') ||
    t.includes('nehru') ||
    t.includes('nkrumah') ||
    t.includes('tanu') ||
    t.includes('third position') ||
    t.includes('fln republic') ||
    t.includes('neo-destour') ||
    t.includes('26th of july')
  ) {
    return 'text-[#a3e635]';
  }

  // Communist / Soviet / Nuclear / Conflict / Insurgency / Occupation
  if (
    t.includes('soviet') ||
    t.includes('warsaw') ||
    t.includes('sino-') ||
    t.includes('stasi') ||
    t.includes('marxist') ||
    t.includes('viet minh') ||
    t.includes('hoxha') ||
    t.includes('nuclear') ||
    t.includes('idf') ||
    t.includes('apartheid') ||
    t.includes('settler') ||
    t.includes('war') ||
    t.includes('insurgency') ||
    t.includes('emergency') ||
    t.includes('violencia') ||
    t.includes('occupied') ||
    t.includes('divided') ||
    t.includes('counterattack') ||
    t.includes('guerrilla') ||
    t.includes('question') ||
    t.includes('iran')
  ) {
    return 'text-[#f87171]';
  }

  // Western Alliances / Superpower Ties / Colonial Bases / Commonwealth
  if (
    t.includes('nato') ||
    t.includes('us ') ||
    t.includes('usa') ||
    t.includes('american') ||
    t.includes('baghdad pact') ||
    t.includes('seato') ||
    t.includes('anzus') ||
    t.includes('oas ') ||
    t.includes('commonwealth') ||
    t.includes('british') ||
    t.includes('french') ||
    t.includes('françafrique') ||
    t.includes('portuguese') ||
    t.includes('seventh fleet') ||
    t.includes('subic bay') ||
    t.includes('wheelus') ||
    t.includes('panama canal') ||
    t.includes('aden') ||
    t.includes('akrotiri') ||
    t.includes('giuk') ||
    t.includes('unef') ||
    t.includes('un force') ||
    t.includes('extraterritorial') ||
    t.includes('arctic') ||
    t.includes('armistice') ||
    t.includes('superpower') ||
    t.includes('saudi troops')
  ) {
    return 'text-[#60a5fa]';
  }

  // Monarchies / Dynasties / Right-Wing Autocracies
  if (
    t.includes('monarchy') ||
    t.includes('dynasty') ||
    t.includes('hashemite') ||
    t.includes('royalist') ||
    t.includes('regime') ||
    t.includes('estado novo') ||
    t.includes('imperial') ||
    t.includes('pri state') ||
    t.includes('peronism')
  ) {
    return 'text-[#c084fc]';
  }

  // Strategic Waterways, Regions, Industrial & Agricultural Economies
  return 'text-[#eab308]';
}
