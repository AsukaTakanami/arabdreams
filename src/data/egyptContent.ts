import { HistoricalEvent } from '../types/game';
import { CORE_EVENTS } from './events_core';
import { PANARAB_EVENTS } from './events_panarab';
import { PANAFRICAN_EVENTS } from './events_panafrican';
import { POLICY_EVENTS } from './events_policies';
import { MEGAPROJECT_EVENTS } from './megaprojects';

export const ARAB_GUERRILLA_NAMES = [
  'Arab Liberation Army',
  'Revolutionary Command Council',
  'Nasserist Unification Movement',
  'Popular Liberation Front',
  'Free Officers Movement',
];

export const PAN_AFRICAN_GUERRILLA_NAMES = [
  'Pan-African Liberation Front',
  'African Freedom Fighters',
  'African Unification Front',
  'All-African People’s Revolutionary Party',
];

export const EGYPT_ERRORS = {
  defenseAgreementError:
    "What could little Egypt ever do to protect a country from aggression? <br>\nWe will not be taken seriously by other nations if we try to offer them defensive agreements: we are simply not a great power.",
  monarchyError:
    'Nasser has very thoroughly alienated practically all monarchies in the Middle East. <br>\nUnderstandably, monarchies do not want to ally with him: why would you join forces with someone who advocates for your overthrow?',
  islamicError:
    "The powers of Nasser's secular Egypt and a hardline Islamic state combined? Definitely not! <br>\nNasser and Islamists are sworn enemies: they will never form a lasting alliance.",
  communistError:
    'Despite sometimes being very friendly with the Soviets, Nasser is definitely an anti-communist and those communist dissidents at home are quickly jailed. <br>\nAn alliance between a communist nation (who for all we know may be receiving its orders from Moscow) and an anti-communist one can only be called a farce.',
  invasionError:
    "You and what army? <br>\nEgypt's power-projection capabilities are minimal and beyond our immediate borders we have little means of supporting a large-scale invasion. <br>\nPerhaps our fortunes may yet change, but for now, our military capabilities are limited.",
  threatenError: 'The blustering Egyptian diplomats were laughed out of the room...',
  improveRelationsError:
    "Nasser is already in enough trouble as it is: it would be political suicide to attempt to try mending relations with a country that has seized Egypt's rightful territory!",
  militiaError: 'There is already a Nasserist militia present in the region!',
};

export const TRAIT_LABELS: Record<string, { label: string; description: string }> = {
  voice_of_arabs: {
    label: 'The Voice of the Arabs',
    description:
      'People across the Middle East are glued to the radio and its nationalistic messages! <br> <br>\n\n---> Prestige +50 <br>\n---> Bonus to alignment, threatening, and subversive actions in your sphere of influence',
  },
  unpredictable: {
    label: 'Unpredictable',
    description:
      "Nasser's bold geopolitical gambles make Cairo impossible for London, Washington, and Moscow to predict.",
  },
  nerves_of_steel: {
    label: 'Nerves of Steel',
    description:
      'Battle-tested resolve under existential pressure during superpower brinkmanship and crisis standoffs.',
  },
  hawk: {
    label: 'Hawk',
    description: 'Aggressive military posture in regional standoffs; increases tension with rivals.',
  },
  discredited: {
    label: 'Discredited',
    description:
      'Damaged prestige and credibility across the Arab World and the Third World following strategic setbacks.',
  },
  swaggering: {
    label: 'Swaggering',
    description: 'Fiery revolutionary rhetoric that alarms neighbors and strains diplomatic credibility.',
  },
  bluffer: {
    label: 'Bluffer',
    description: 'Credibility damaged after backing down in a major military brinkmanship crisis.',
  },
  baghdad_pact: {
    label: 'Baghdad Pact',
    description:
      'Although, to an outside observer, it may look as if Nasser has given away his dignity to throw his lot in with the imperialists, such assumptions cannot be further from the truth. <br>\nWe have been given special attention by the West as the leader of the Arabs in the hopes of drawing like-minded nations into the Pact. <br>\nIn the meantime, Jordan is looking to join the Baghdad Pact - if it does, Israel will be forced to back down from its threats and raids against the small Hashemite kingdom. <br>\nPerhaps it may be time to turn the seeming Egyptian humiliation into its greatest asset.',
  },
  anti_imperialist_beacon: {
    label: 'Anti-Imperialist Beacon',
    description:
      'The Suez victory has energized the people of the third world like never before.\nThere is real hope for liberation, and many, inspired by the Egyptian example, are taking up arms against the falling colonial empires.\nA large bonus is gained to subversive actions within colonies and protectorates, and the Egyptian player can now create armed movements without any maluses.',
  },
  non_aligned_leader: {
    label: 'Non-Aligned Leader',
    description:
      "With Nasser's selection as the leader of the Non-Aligned Movement, and his great achievements in spearheading anti-imperialism, he has become an inspiration for all third-world leaders. <br>\nA big bonus is gained for diplomatic actions with non-aligned nations, but consequently, the superpowers will feel more threatened by your actions. <br>\nYou can shift to the 'Aggressive Anti-Imperialism' and 'Positive Neutralism' foreign policies for free as long as this trait is active. <br>\nThis trait expires upon Nasser's death.",
  },
  soviet_base: {
    label: 'Soviet Military Bases',
    description:
      "Egypt has been drawn into the Soviet sphere and now hosts naval and military bases for the USSR: a bonus is given to improvement of relations with other nations in the Soviet sphere of influence,\nand the USSR will not act aggressively against countries allied to Egypt. However, the USA will be hostile to you no matter how low the Third World score is. In addition, you can now sign defense agreements with people's republics!",
  },
  soviet_client: {
    label: 'Soviet Client',
    description:
      'The balancing act is done for and the UAR has now taken the Soviet side: a bonus is given to improving relations with other nations in the Soviet sphere of influence,\nand the USSR will act less aggressively towards nations allied to the UAR. However, the USA will be more hostile to you.',
  },
  usa_client: {
    label: 'American Client',
    description:
      'The balancing act is done for and the FAR has now taken the American side: a bonus is given to improvement of relations with other nations in the American sphere of influence,\nand the USA will not act less aggressively towards nations allied to the FAR. However, the USSR will be more hostile to you.',
  },
  suez_occupied: {
    label: 'Anglo-French Suez Occupation',
    description: 'Foreign occupation of the Canal Zone severely drains Nasser’s domestic and regional standing.',
  },
  sinai_occupied: {
    label: 'Israeli Sinai Occupation',
    description: 'Israeli forces occupy the Sinai Peninsula; diplomatic reconciliation with Israel is blocked.',
  },
  egyptian_nukes: {
    label: 'An Arab Nuclear Bomb',
    description:
      "Back in 1961, our first nuclear reactor (ETRR-1) was built with Soviet assistance, and Nasser is now contacting the Soviets asking for help in advancing our nuclear research. <br>\nOur nation's best nuclear scientists and experts are working day and night to create the ultimate weapon: very soon, the Arabs will have the bomb!",
  },
  arab_united: {
    label: 'Unification of the Arabs',
    description:
      'The Arab homeland has united under one banner; Egypt projects power across the Middle East and North Africa.',
  },
  neglect: {
    label: 'Neglect:',
    description:
      "The neglect value is a measure of how much this province believes Cairo is involved in its affairs (and usually, this means taking its interests into account.) <br>\nNeglect increases over time, especially in poor and chaotic areas which are insecure and require more 'hands-on' management from the center. <br>\nHowever, there is a solution: patient investments in a region including economic aid will push away the feelings of neglect, for now...",
  },
  third_world_score: {
    label: 'The Third World',
    description:
      'The Third World Score is introduced, representing how close Egypt is to the nations of the Third World. <br>\nA high third world score will make it easier for you to sign economic agreements and improve relations with other nations, but the two superpowers will be less friendly to you. <br>\nA low third world score will have the opposite effects - take note, if the Third-World score is very low or very high (below -5 or above 7), you will gain an extra $5 to your budget!',
  },
  nasser_popularity: {
    label: "Nasser's popularity:",
    description:
      "The higher Nasser's popularity is among the Egyptian and Arab people, the easier it is for Egypt to subvert nations within its sphere, but the harder it is to undertake diplomatic actions in its sphere of influence (your Arab neighbors are beginning to fear Nasser's aura).\nRandom events will fire that may increase or decrease your prestige depending on your popularity.\nNasser's popularity decays by 2% every year, which means you might have to make some adventurous choices to avoid your popularity from falling to 0!",
  },
  enemy_invaders: {
    label: 'Enemy forces:',
    description:
      'The amount of enemy forces inside Egyptian lands. If the number goes down to zero,\nthe invaders will withdraw and Egypt will have won the war! However, if your popularity falls before they do, then the imperialists and Zionists will have subjugated Egypt and you will lose the war',
  },
  israel_gilead: {
    label: 'Israeli occupation of Aqaba and the Gilead Heights',
    description:
      'Israel has seized Jordanian land: its government will naturally join any war Egypt and Syria wages in order to reclaim these lost territories.',
  },
  islamist_appeasement_2: {
    label: 'CONCESSIONS TO ISLAMISTS (Stage II)',
    description:
      "With the rise of political Islam, it is prudent to adopt a more concillatory attitude towards the Muslim Brotherhood. All but the most sensitive political prisoners have been released and the government has stopped actively suppressing the Brothers. <br>\nTime will tell if this will be enough... <br>\n<b> Cost of changing policy: 400 prestige </b> <br>\n---> Muslim Brotherhood opposition: +10 <br>\n---> Social spendings: -$5/turn <br>\n---> Corruption: -$5 <br>\n---> Yearly popularity: -2 <br>\n---> <s>The Muslim Brotherhood will not cause troubles</s> <b>The Muslim Brotherhood can still cause troubles! </b> <br>\n---> You will receive no penalty to subverting countries influenced by the Radical Islam opposition",
  },
  islamist_appeasement_3: {
    label: 'CONCESSIONS TO ISLAMISTS (Stage III)',
    description:
      "Is the 'rise of Political Islam' a self-fulfilling prophecy? Do concessions to the Islamists, ostensibly to deal with their rise, only help them become more and more entrenched in Egyptian society? <br>\nTime will tell... <br>\n<b> Cost of changing policy: 500 prestige </b> <br>\n---> Muslim Brotherhood opposition: +10 <br>\n---> <b> Yearly Muslim Brotherhood opposition: +2 </b> <br>\n---> Social spendings: -$5/turn <br>\n---> Corruption: -$5 <br>\n---> <b> Yearly popularity: -4 </b> <br>\n---> The Muslim Brotherhood can still cause troubles! <br>\n---> You will receive no penalty to subverting countries influenced by the Radical Islam opposition",
  },
  islamist_appeasement_4: {
    label: 'CONCESSIONS TO ISLAMISTS (Stage IV)',
    description:
      "The Muslim Brotherhood is out of control and continues to branch out: they have formed Palestinian armed groups and are ready to got to battle against Israel (and secular Palestinians)!<br>\nThe supposed military feats of Hamas are firing the imagination of the Islamic World - and we have long ago faded into the background. <br>\n<b> Cost of changing policy: 750 prestige </b> <br>\n---> Muslim Brotherhood opposition: +10 <br>\n---> <b> Yearly Muslim Brotherhood opposition: +4 </b> <br>\n---> <b> Monthly Hamas strength: +1 </b> <br>\n---> Social spendings: -$5/turn <br>\n---> Corruption: -$5 <br>\n---> Yearly popularity: -4 <br>\n---> The Muslim Brotherhood can still cause troubles! <br>\n---> You will receive no penalty to subverting countries influenced by the Radical Islam opposition <br>\n---> <b> Whatever you do, do not, at any cost, negotiate with Israel </b>",
  },
  islamist_appeasement_5: {
    label: 'CONCESSIONS TO ISLAMISTS (Stage V)',
    description:
      'The Muslim Brotherhood is in control. <br>\nNothing more can be done. <br>\n<b> Cost of changing policy: 1500 prestige </b> <br>\n---> Muslim Brotherhood opposition: +10 <br>\n---> <b> Yearly Muslim Brotherhood opposition: +5 </b> <br>\n---> Monthly Hamas strength: +1 <br>\n---> Social spendings: -$5/turn <br>\n---> Corruption: -$5 <br>\n---> <b> Yearly popularity: -8 </b> <br>\n---> The Muslim Brotherhood can still cause troubles! <br>\n---> You will receive no penalty to subverting countries influenced by the Radical Islam opposition <br>\n---> <b> Whatever you do, do not, at any cost, negotiate with Israel </b>',
  },
};

export const EGYPT_EVENTS: HistoricalEvent[] = [
  ...CORE_EVENTS,
  ...PANARAB_EVENTS,
  ...PANAFRICAN_EVENTS,
  ...POLICY_EVENTS,
  ...MEGAPROJECT_EVENTS,
];

export const TELEX_POOLS = {
  highPop: [
    { flag: '🇪🇬', text: 'Egypt: large manifestation in favor of Nasser (prestige +10)', prestige: 10 },
    { flag: '🇪🇬', text: 'Egypt: pro-Nasser rallies (prestige +5)', prestige: 5 },
    { flag: '🇸🇾', text: 'Syria: local Arab leader praises Nasser', prestige: 5 },
    { flag: '🇪🇬', text: 'Egypt: the army is once again loyal to Nasser', prestige: 5 },
    { flag: '🇱🇾', text: 'Libya: Nasser is more popular than Saladin!', prestige: 5 },
  ],
  lowPop: [
    { flag: '🇪🇬', text: 'Egypt: anti-Nasser protests (prestige -5)', prestige: -5 },
    { flag: '🇪🇬', text: 'Egypt: communist rallies against Nasser! (prestige -5)', prestige: -5 },
    { flag: '🇪🇬', text: 'Egypt: Muslim Brotherhood rallies against Nasser! (prestige -5)', prestige: -5 },
  ],
  veryLowPop: [
    { flag: '🇯🇴', text: 'Jordan: local Arab leader criticizes Nasser', prestige: -5 },
    { flag: '🇪🇬', text: 'Egypt: rumors of disloyalty in the military', prestige: -10 },
    { flag: '🇪🇬', text: 'Egypt: assassination attempt against Nasser (prestige -10)', prestige: -10 },
  ],
  ikhwan: [
    { flag: '🇪🇬', text: 'Egypt: popular Muslim Brotherhood rallies' },
    { flag: '🇪🇬', text: "Egypt: the Muslim Brotherhood's popularity increases" },
    { flag: '🇸🇦', text: 'UAR: Wave of support to the Muslim Brotherhood from the USA, the Saudis, and Jordan' },
    { flag: '🇪🇬', text: 'Egypt: Muslim Brotherhood riots! (prestige -10)' },
  ],
  suezWarWin: [
    { flag: '🇪🇬', text: 'Egypt: Decisive battle won by Egyptian forces! (Egypt prestige +10)' },
    { flag: '🇪🇬', text: 'Egypt: Another battle won by Egyptian forces (Egypt prestige +5)' },
    { flag: '🇪🇬', text: 'Egypt: Nasser makes a rousing speech to the nation' },
    { flag: '🇬🇧', text: 'UK: the coalition withdraws some soldiers' },
    { flag: '🇷🇺', text: 'USSR: Khrushchev warns that he will launch missiles at France, Britain, and Israel!' },
    { flag: '🇺🇸', text: 'USA: Eisenhower warns that he will economically punish the French and British!' },
    { flag: '🇺🇸', text: 'USA: Selling of the pound sterling bonds, value of the pound collapses!' },
    { flag: '🇸🇦', text: 'World: total oil embargo against UK and France' },
  ],
  suezWarLose: [
    { flag: '🇬🇧', text: 'Egypt: Decisive battle lost by Egyptian forces! (Egypt prestige -10)' },
    { flag: '🇫🇷', text: 'Egypt: Another battle lost by Egyptian forces (Egypt prestige -5)' },
    { flag: '🇬🇧', text: 'Egypt: the coalition sends more soldiers' },
  ],
  attrition: [
    { flag: '🇪🇬', text: 'UAR: Air-to-air skirmishes end in Arab victory (prestige +5)' },
    { flag: '🇮🇱', text: 'UAR: Air-to-air skirmishes end in Israeli victory (prestige -5)' },
    { flag: '🇪🇬', text: 'UAR: massive bombardment of Israeli positions, many casualties reported (prestige +10)' },
    { flag: '🇮🇱', text: 'UAR: massive bombardment of Arab positions, many casualties reported (prestige -10)' },
    { flag: '🇮🇱', text: 'UAR: Israeli commandos conduct sabotage operations! (-$5)' },
    { flag: '🇪🇬', text: 'Israel: Arab commandos conduct sabotage operations! (prestige +15)' },
    { flag: '🇪🇬', text: 'UAR: Egyptian military boats sink the INS Eliat (prestige +5)' },
    { flag: '🇮🇱', text: 'UAR: Successful Israeli raid on an Egyptian radar station (prestige -10)' },
    { flag: '🇪🇬', text: 'UAR: An Israeli air raid is foiled, many planes are shot down (prestige +25)' },
    { flag: '🇷🇺', text: 'UAR: Soviet pilots shoot down Israeli planes! (USSR prestige +5)' },
  ],
  global: [
    { flag: '🇨🇳', text: 'Egypt: official recognization of the People\'s Republic of China' },
    { flag: '🇵🇦', text: 'Panama: the country is inspired by the Suez example!' },
    { flag: '🇪🇬', text: 'Egypt: Afro-Asian People\'s Solidarity Conference in Cairo (prestige +5)' },
    { flag: '🇮🇶', text: 'Iraq: riots against the Western presence' },
    { flag: '🇩🇿', text: 'Algeria: Massive Soviet aid to Algerian rebels' },
    { flag: '🇷🇺', text: "UAR: Khrushchev's visit to the country, more aid is promised to Egypt" },
    { flag: '🇷🇸', text: 'Yugoslavia: the UAR attended the first summit of the non-aligned movement (third world score +2)' },
    { flag: '🇮🇩', text: "Indonesia: The UAR becomes a member of Sukarno's CONEFO organization" },
    { flag: '🇪🇬', text: 'Egypt: economic growth benefits the people (popularity +1 / development +2)' },
    { flag: '🇪🇬', text: 'Egypt: industrial growth (prestige +5 / development +1)' },
    { flag: '🇪🇬', text: 'Egypt: nationalization of foreign-owned enterprises (prestige +5)' },
    { flag: '🇲🇦', text: 'Morocco: Islamic conference in Rabat after Al-Aqsa mosque set on fire' },
  ],
};
