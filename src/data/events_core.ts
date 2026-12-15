import { HistoricalEvent } from '../types/game';

export const CORE_EVENTS: HistoricalEvent[] = [
  {
    id: 'evt_third_world_intro',
    title: 'THE THIRD WORLD',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954'],
    triggerTurnOffset: 0,
    description:
      'With the advancement of decolonization and the rise of new political movements like Arab nationalism, the Third World is rapidly rising between the First and Second worlds. It is now time for Egypt to choose whether to embrace or reject this movement—a decision that will deeply shape how Washington and Moscow view Cairo. High Third World standing aids Non-Aligned diplomacy; keeping the score very low (≤ -6) or very high (≥ 8) grants +$5/month in foreign backing or solidarity trade.',
    choices: [
      {
        id: 'embrace_third_world',
        label: 'Champion the emerging Third World (+2 Third World Score)',
        effectsText: [
          'Third World Score rises by +2 (toward Non-Aligned leadership).',
          'Egypt gains +15 Prestige.',
        ],
        ongoingEffectsText: [
          'Third World Score ≤ -6 or ≥ +8 grants +$5/month to Egypt’s budget.',
        ],
        effects: {
          thirdWorldDelta: 2,
          prestigeDelta: 15,
          triggerNextEventId: 'evt_muslim_brothers_1954',
        },
      },
      {
        id: 'pragmatic_superpowers',
        label: 'Stay pragmatic with the Superpowers (-1 Third World Score)',
        effectsText: [
          'Third World Score shifts by -1 (reaching -6 for +$5/mo pragmatic credits).',
          'USA Relations +5.',
        ],
        effects: {
          thirdWorldDelta: -1,
          usaPrestigeDelta: 5,
          triggerNextEventId: 'evt_muslim_brothers_1954',
        },
      },
    ],
  },
  {
    id: 'evt_muslim_brothers_1954',
    title: 'THE MUSLIM BROTHERS',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1954,
    triggerMonth: 1,
    description:
      'While they welcomed the July Revolution at first, any lasting support by the Muslim Brotherhood for the RCC has quickly evaporated. After their demand for cabinet seats was rejected, they denounced our land reform and the dissolution of political parties. With hundreds of thousands of members, the Ikhwan now stands as a dangerous domestic counterweight—unless Nasser’s popularity rises above 75 to shrink their appeal.',
    choices: [
      {
        id: 'evict_brothers',
        label: 'These troublemakers must be confronted! (Prestige -20)',
        effectsText: [
          'Prestige -20 · Muslim Brotherhood Strength set to 5.',
          'Brotherhood opposition drains Popularity & Prestige while high.',
        ],
        effects: {
          prestigeDelta: -20,
          setFlags: ['ikhwan_active'],
        },
      },
    ],
  },
  {
    id: 'evt_power_struggle',
    title: 'THE EGYPTIAN POWER STRUGGLE',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1954,
    triggerMonth: 2,
    description:
      'It may already be too late for the rule of General Mohamed Naguib, figurehead of the Egyptian revolution. His rival Colonel Gamal Abdel Nasser has been removing Naguib loyalists from government, and the Revolutionary Command Council even met without Naguib present. It is clear Nasser has outmaneuvered him, and Naguib is preparing to resign.',
    choices: [
      {
        id: 'naguib_must_go',
        label: 'Naguib must go! Let Nasser take the reins',
        effectsText: [
          'Gamal Abdel Nasser becomes Leader of Egypt.',
          'Nasser’s Popularity starts at 15 · Muslim Brotherhood protests mount.',
        ],
        effects: {
          newLeader: 'Gamal Abdel Nasser',
          setPopularity: 15,
          setFlags: ['nasser_in_charge', 'naguib_resigned'],
          triggerNextEventId: 'evt_nasser_popularity',
        },
      },
      {
        id: 'february_events',
        label: 'Naguib fights back: place Nasser under arrest! (Prestige -50)',
        prestigeReq: 0,
        effectsText: [
          'Mutinous pro-Nasser units free Nasser and force Naguib into exile.',
          'Gamal Abdel Nasser takes power with Popularity 25 · Prestige -50.',
        ],
        effects: {
          prestigeDelta: -50,
          newLeader: 'Gamal Abdel Nasser',
          setPopularity: 25,
          setFlags: ['nasser_in_charge', 'naguib_fled'],
          triggerNextEventId: 'evt_nasser_popularity',
        },
      },
    ],
  },
  {
    id: 'evt_nasser_popularity',
    title: 'THE LEADER OF THE EGYPTIANS',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954'],
    requiresFlags: ['nasser_in_charge'],
    description:
      'While Nasser has begun to solidify power, public opinion is sharply divided on this polarizing young officer. Nasser’s Popularity meter (0–100) now shapes everything: high popularity empowers subversion across your sphere (though wary Arab kings resist diplomacy), and decays by 2% each year. SUDDEN DEATH: If Nasser’s Popularity ever falls to 0, a military coup ends the campaign.',
    choices: [
      {
        id: 'man_of_people',
        label: 'Nasser is a man of the people (+5 Popularity)',
        effectsText: [
          'Popularity +5 · Enables Nasserist Guerrilla operations in Egypt’s sphere.',
        ],
        effects: {
          popularityDelta: 5,
          setFlags: ['popularity_explained'],
        },
      },
    ],
  },
  {
    id: 'evt_naguib_return',
    title: 'THE RETURN OF NAGUIB?',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1954,
    triggerMonth: 3,
    requiresFlags: ['naguib_resigned'],
    description:
      'Egypt teeters on the brink of civil war. Pro-Nasser and pro-Naguib demonstrators clog Cairo, and RCC officer Khaled Mohieddin intervenes to release Naguib from house arrest. Crowds demand the military return to barracks and restore Naguib.',
    choices: [
      {
        id: 'bring_naguib_back',
        label: 'Naguib must return to stabilize the nation',
        effectsText: [
          'Mohamed Naguib temporarily resumes the Presidency.',
          'Nasser appoints loyalist Abdel Hakim Amer over the military.',
        ],
        effects: {
          newLeader: 'Mohamed Naguib',
          popularityDelta: 5,
          setFlags: ['naguib_returned'],
        },
      },
      {
        id: 'march_crackdown',
        label: 'Nasser stays in power: order an army crackdown! (Prestige -100)',
        effectsText: [
          'Hundreds fall in Cairo; Mohieddin and Naguib are arrested.',
          'Prestige -100 · Nasser’s Popularity drops to 5 (Danger Zone!).',
        ],
        effects: {
          prestigeDelta: -100,
          setPopularity: 5,
          militaryDelta: 1,
          setFlags: ['march_crackdown_done'],
        },
      },
    ],
  },
  {
    id: 'evt_secret_negotiations_israel',
    title: 'SECRET NEGOTIATIONS',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1954,
    triggerMonth: 3,
    description:
      'While armies remain in truce since 1948, Cairo diplomats open discreet American-backchannel talks with Israeli Prime Minister Moshe Sharett. Egypt presses for Palestinian refugee return while Israel seeks Canal and Aqaba passage. Hawks on both sides must stay unaware.',
    choices: [
      {
        id: 'continue_backchannel',
        label: 'Keep the discreet talks alive',
        effectsText: [
          'Relations with Israel +15 · Israel Prestige Value +5.',
        ],
        effects: {
          countryUpdates: [{ countryId: 'israel', relationDelta: 15 }],
        },
      },
    ],
  },
  {
    id: 'evt_lavon_affair',
    title: 'OPERATION SUSANNAH',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1954,
    triggerMonth: 7,
    description:
      'Bombs have just exploded in Alexandria! Captured perpetrators confess to an Israeli intelligence plot designed to sabotage Western properties and derail British withdrawal from the Suez Canal. Tel Aviv denies everything, shattering the fragile secret detente.',
    choices: [
      {
        id: 'detente_over',
        label: 'Expose the saboteurs — the days of detente are over',
        effectsText: [
          'Relations with Israel -45 · Prestige +15.',
          'Muslim Brotherhood Strength +1.',
        ],
        effects: {
          prestigeDelta: 15,
          ikhwanDelta: 1,
          setFlags: ['lavon_affair_done'],
          countryUpdates: [{ countryId: 'israel', relationDelta: -45, hasAlert: true }],
        },
      },
    ],
  },
  {
    id: 'evt_anglo_egyptian_1954',
    title: 'THE ANGLO-EGYPTIAN AGREEMENT OF 1954',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1954,
    triggerMonth: 7,
    description:
      'It is official: Great Britain agrees to evacuate its troops from the Suez Canal Zone, ending more than seventy years of British military occupation! British civilian contractors stay until 1968 and Egypt relinquishes claims to sovereignty over Sudan.',
    choices: [
      {
        id: 'british_go_home',
        label: 'Go on home, British soldiers! (Prestige +50)',
        effectsText: [
          'Prestige +50 · Popularity +5 · UK Relations +15.',
          'Sudan prepares for independent sovereignty.',
        ],
        effects: {
          prestigeDelta: 50,
          popularityDelta: 5,
          setFlags: ['anglo_egyptian_done'],
          countryUpdates: [
            { countryId: 'uk', relationDelta: 15 },
            { countryId: 'sudan', bloc: 'NON_ALIGNED', government: 'Republic', hasAlert: false },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_nasser_assassination_1954',
    title: 'AN ATTEMPT ON NASSER’S LIFE',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1954,
    triggerMonth: 10,
    requiresFlags: ['naguib_returned'],
    description:
      'In Manshiya Square, Alexandria, a Muslim Brotherhood gunman fires eight shots at Gamal Abdel Nasser during a speech—and misses every single one! Unflinching, Nasser shouts: "If Gamal Abdel Nasser should die, each of you shall be Gamal Abdel Nasser!" Following the speech, Naguib is deposed for good and Sayyid Qutb is imprisoned.',
    choices: [
      {
        id: 'nasser_takes_charge',
        label: 'A great speech — Nasser becomes undisputed leader!',
        effectsText: [
          'Gamal Abdel Nasser returns as sole President.',
          'Popularity jumps to 50 · Prestige +60 · Ikhwan Strength -3.',
        ],
        effects: {
          newLeader: 'Gamal Abdel Nasser',
          setPopularity: 50,
          prestigeDelta: 60,
          ikhwanDelta: -3,
          setFlags: ['nasser_in_charge', 'manshiya_survived'],
          clearFlags: ['naguib_returned'],
        },
      },
    ],
  },
  {
    id: 'evt_gaza_black_arrow',
    title: 'OPERATION BLACK ARROW',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1955,
    triggerMonth: 2,
    description:
      'Israeli paratroopers raid our army post in the Gaza Strip, leaving dozens dead and Egypt humiliated. Our pleas to Washington for modern weaponry have gone unanswered, and the army remains under-equipped. Should we strike back directly or deploy fedayeen raiders?',
    choices: [
      {
        id: 'retaliate_army_gaza',
        label: 'Confront them on the battlefield! (Cost $10)',
        cost: 10,
        effectsText: [
          'Cost $10 · Risky border engagement given low army readiness.',
          'Prestige -30, Popularity -5, Third World Score +1, Israel Relations -20.',
        ],
        effects: {
          budgetDelta: -10,
          prestigeDelta: -30,
          popularityDelta: -5,
          thirdWorldDelta: 1,
          countryUpdates: [{ countryId: 'israel', relationDelta: -20 }],
        },
      },
      {
        id: 'unleash_fedayeen',
        label: 'Our army isn’t ready — unleash the fedayeen (Cost $5)',
        cost: 5,
        effectsText: [
          'Cost $5 · Popularity -2 · Israel Relations -15 · Third World Score +1.',
        ],
        effects: {
          budgetDelta: -5,
          popularityDelta: -2,
          thirdWorldDelta: 1,
          countryUpdates: [{ countryId: 'israel', relationDelta: -15 }],
        },
      },
    ],
  },
  {
    id: 'evt_bandung',
    title: 'THE BANDUNG CONFERENCE',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1955,
    triggerMonth: 4,
    minThirdWorld: -5,
    description:
      'Leaders representing half the world—Zhou Enlai, Nehru, Sukarno, Tito, and Nasser—convene at Bandung in Indonesia. Nasser champions sovereign non-alignment and anti-colonial solidarity, returning to Cairo as a rising star of the Afro-Asian world.',
    choices: [
      {
        id: 'adopt_positive_neutralism',
        label: 'Reject the two blocs & follow our own path! (Prestige +100)',
        effectsText: [
          'Prestige +100 · Third World Score +5 · Popularity +3.',
          'Foreign Policy shifts to Positive Neutralism.',
          'Relations +15 with India, Yugoslavia, China, and Indonesia.',
        ],
        effects: {
          prestigeDelta: 100,
          thirdWorldDelta: 5,
          popularityDelta: 3,
          foreignPolicy: 'positive_neutralism',
          setFlags: ['bandung_attended'],
          countryUpdates: [
            { countryId: 'india', relationDelta: 15 },
            { countryId: 'yugoslavia', relationDelta: 15 },
            { countryId: 'china', relationDelta: 15 },
            { countryId: 'indonesia', relationDelta: 15 },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_czech_arms',
    title: 'AN ARMS DEAL WITH MOSCOW?',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1955,
    triggerMonth: 9,
    forbidsFlags: ['baghdad_pact_member'],
    description:
      'With Washington refusing modern weapons after Gaza, Moscow offers Soviet MiGs, T-34s, and artillery routed through Czechoslovakia in exchange for Egyptian cotton and rice. Accepting breaks the Western arms monopoly—but shocks Tel Aviv and London.',
    choices: [
      {
        id: 'accept_czech_arms',
        label: 'Sign the Czechoslovak Arms Deal! (Cost $5)',
        cost: 5,
        effectsText: [
          'Cost $5 · Military Competence +2 · Popularity +4 · Prestige +60.',
          'Third World Score -2 · USSR Relations +20 · Israel Relations -20.',
        ],
        effects: {
          budgetDelta: -5,
          militaryDelta: 2,
          popularityDelta: 4,
          prestigeDelta: 60,
          thirdWorldDelta: -2,
          setFlags: ['czech_arms_deal'],
          countryUpdates: [
            { countryId: 'ussr', relationDelta: 20 },
            { countryId: 'poland', relationDelta: 20 },
            { countryId: 'israel', relationDelta: -20 },
          ],
        },
      },
      {
        id: 'refuse_soviet_arms',
        label: 'Keep Moscow at arm’s length (Prestige +10)',
        effectsText: [
          'Prestige +10 · Avoids offending Washington, but army stays outdated.',
        ],
        effects: {
          prestigeDelta: 10,
        },
      },
    ],
  },
  {
    id: 'evt_suez_nationalize',
    title: 'NATIONALIZING THE CANAL?',
    imageVariant: 'oil',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1956,
    triggerMonth: 7,
    description:
      'Washington has abruptly withdrawn funding for the Aswan High Dam! Without foreign loans, Egypt faces an economic stranglehold. On the anniversary of the Revolution in Alexandria, will you invoke "Ferdinand de Lesseps" to seize the Suez Canal Company, or swallow our pride and wait until 1968?',
    choices: [
      {
        id: 'nationalize_canal_now',
        label: 'Nationalize the Canal! (+$25, +$5/mo, Prestige +250)',
        effectsText: [
          'Seize Canal assets (+$25 immediate, +$5/mo Suez tolls) · Development +10.',
          'Prestige +250 · Popularity +15 · Third World Score +5.',
          'Britain & France Relations collapse · Gains Unpredictable trait.',
        ],
        effects: {
          budgetDelta: 25,
          suezIncomeDelta: 5,
          developmentDelta: 10,
          prestigeDelta: 250,
          popularityDelta: 15,
          thirdWorldDelta: 5,
          addTraits: ['unpredictable'],
          removeTraits: ['baghdad_pact'],
          clearFlags: ['baghdad_pact_member'],
          setFlags: ['suez_nationalized'],
          countryUpdates: [
            { countryId: 'uk', relationDelta: -55, hasAlert: true },
            { countryId: 'france', relationDelta: -55, hasAlert: true },
            { countryId: 'israel', relationDelta: -30, hasAlert: true },
          ],
        },
      },
      {
        id: 'back_down_suez',
        label: 'Back down & wait for 1968 handover (Prestige -250, +$5/mo aid)',
        effectsText: [
          'Prestige -250 · Popularity -15 · Third World Score set to 1.',
          '+$5/mo American aid · DEFCON +1.',
        ],
        effects: {
          prestigeDelta: -250,
          popularityDelta: -15,
          setThirdWorld: 1,
          arabAidDelta: 5,
          defconDelta: 1,
          setFlags: ['suez_backed_down'],
        },
      },
    ],
  },
  {
    id: 'evt_operation_tarnegol',
    title: 'A DISAPPEARING MARSHAL',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1956,
    triggerMonth: 10,
    requiresFlags: ['suez_nationalized'],
    probability: 0.25,
    description:
      'Field Marshal Abdel Hakim Amer’s aircraft returning from Damascus has vanished over the Mediterranean! Mechanical failure is suspected—though whispers point to an Israeli covert operation. Hussein el-Shafei assumes command during a year of disorganization, yet removing Amer may reshape Egypt’s high command forever.',
    choices: [
      {
        id: 'farewell_amer',
        label: 'Farewell, Marshal Amer (Military -1 temporarily, Amer removed)',
        effectsText: [
          'Amer is out of the picture (prevents the 1962/1967 Deep State crisis).',
          'Temporary -1 Military Competence while officers reorganize.',
        ],
        effects: {
          militaryDelta: -1,
          setFlags: ['amer_eliminated'],
        },
      },
    ],
  },
  {
    id: 'evt_tripartite_aggression',
    title: 'THE TRIPARTITE AGGRESSION',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1956,
    triggerMonth: 10,
    requiresFlags: ['suez_nationalized'],
    description:
      'Israel has invaded Sinai while British and French bombers pound Egyptian airfields! Royal Marines bear down on Port Said. Abdel Hakim Amer urges surrender and Salah Salim advises martyrdom. Crowds in bombed Cairo chant: "We shall fight!"',
    choices: [
      {
        id: 'never_give_in',
        label: 'We will never give in! (Prestige +150)',
        effectsText: [
          'Prestige +150 · Popularity +5 · Society shifts to Popular Mobilization.',
          'Gains Nerves of Steel · Triggers world diplomatic showdown next month.',
        ],
        effects: {
          prestigeDelta: 150,
          popularityDelta: 5,
          societyPolicy: 'popular_mobilization',
          addTraits: ['nerves_of_steel'],
          setFlags: ['suez_resisted'],
        },
      },
      {
        id: 'retreat_from_canal',
        label: 'Retreat from the Canal & concede Sinai (Prestige -500)',
        effectsText: [
          'Prestige -500 · Popularity set to 10 · Third World Score set to 10.',
          'Suez tolls lost (-$5/mo) · Gains Anglo-French Suez & Israeli Sinai Occupation.',
        ],
        effects: {
          prestigeDelta: -500,
          setPopularity: 10,
          setThirdWorld: 10,
          suezIncomeDelta: -5,
          addTraits: ['swaggering', 'discredited', 'suez_occupied', 'sinai_occupied'],
          setFlags: ['suez_lost'],
        },
      },
    ],
  },
  {
    id: 'evt_suez_world_reaction',
    title: 'THE WORLD IS ON OUR SIDE',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1956,
    triggerMonth: 11,
    requiresFlags: ['suez_resisted'],
    description:
      'Port Said stalls the Royal Marines while global backlash erupts: Eisenhower threatens Britain’s pound sterling, Khrushchev warns of rocket strikes, Syria cuts pipelines, and Saudis impose an oil embargo. Will London blink—or will the coalition press into a full Suez War?',
    choices: [
      {
        id: 'suez_diplomatic_ceasefire',
        label: 'Accept Superpower-brokered UN Ceasefire (Requires ≥300 Prestige & ≥55 Pop)',
        prestigeReq: 300,
        effectsText: [
          'Prestige +500 · Popularity +20 · DEFCON +1 · UK & France Stability -1.',
          'USA & USSR Prestige +100 · Nasserism sweeps Syria, Iraq, Jordan, Lebanon, Libya.',
        ],
        effects: {
          prestigeDelta: 500,
          popularityDelta: 20,
          defconDelta: 1,
          usaPrestigeDelta: 100,
          ussrPrestigeDelta: 100,
          setFlags: ['suez_won', 'suez_peaceful_win'],
          countryUpdates: [
            { countryId: 'uk', stabilityDelta: -1, hasAlert: false },
            { countryId: 'france', stabilityDelta: -1, hasAlert: false },
            { countryId: 'syria', contestation: 'Nasserism', relationDelta: 15 },
            { countryId: 'iraq', contestation: 'Nasserism', relationDelta: 10 },
            { countryId: 'jordan', contestation: 'Nasserism', relationDelta: 15 },
            { countryId: 'lebanon', contestation: 'Nasserism', relationDelta: 15 },
            { countryId: 'libya', contestation: 'Nasserism', relationDelta: 15 },
          ],
        },
      },
      {
        id: 'suez_full_war',
        label: 'Reject concessions — fight the Suez People’s War!',
        effectsText: [
          'Suez War begins (25 Enemy Coalition Forces inside Egypt).',
          'Foreign Policy shifts to Aggressive Anti-Imperialism · DEFCON -1.',
          'Egyptian Oppositions appear inside UK & France until war ends.',
        ],
        effects: {
          usaPrestigeDelta: -100,
          ussrPrestigeDelta: -100,
          defconDelta: -1,
          foreignPolicy: 'aggressive_anti_imperialism',
          setFlags: ['suez_war_started'],
          countryUpdates: [
            { countryId: 'uk', stabilityDelta: -1, opposition: 'EGYPT' },
            { countryId: 'france', stabilityDelta: -1, opposition: 'EGYPT' },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_portsaid_stalingrad',
    title: 'STALINGRAD ON THE SUEZ',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1956,
    triggerMonth: 12,
    requiresFlags: ['suez_war_started'],
    forbidsFlags: ['suez_won', 'suez_lost'],
    description:
      'Soldiers don civilian dress as arms and grenades are distributed across Port Said. Relentless urban sniping turns the Canal Zone into a meat-grinder for British and French troops—who are forced to commit reinforcements.',
    choices: [
      {
        id: 'peoples_war_portsaid',
        label: 'The Suez shall be their downfall! (Prestige +50, Popularity +3)',
        effectsText: [
          'Prestige +50 · Popularity +3 · Enemy Coalition Forces +5.',
        ],
        effects: {
          prestigeDelta: 50,
          popularityDelta: 3,
          setFlags: ['portsaid_peoples_war'],
        },
      },
    ],
  },
  {
    id: 'evt_suez_volunteers',
    title: 'A VOLUNTEER ARMY FOR EGYPT?',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1957,
    triggerMonth: 3,
    requiresFlags: ['suez_war_started'],
    forbidsFlags: ['suez_won', 'suez_lost'],
    description:
      'The bitter Suez stalemate sparks global outrage. Moscow offers Soviet "volunteers" and jets, while Beijing pledges 250,000 People’s Volunteers like at the Yalu River. We cannot supply both—or will Egypt fight on alone?',
    choices: [
      {
        id: 'ussr_volunteers',
        label: 'Soviet volunteers end the triad! (USSR +500 Prestige, DEFCON 2)',
        effectsText: [
          'Tripartite forces fold before Soviet missile threats! Suez War ends.',
          'Prestige +100 · Popularity +10 · Third World Score set to -10.',
          'Foreign Policy shifts to Pro-Soviet Alignment · USSR Prestige +500.',
        ],
        effects: {
          prestigeDelta: 100,
          popularityDelta: 10,
          setThirdWorld: -10,
          ussrPrestigeDelta: 500,
          defconDelta: -1,
          foreignPolicy: 'pro_soviet',
          setFlags: ['suez_won', 'suez_ussr_saved'],
          clearFlags: ['suez_war_started'],
        },
      },
      {
        id: 'prc_volunteers',
        label: 'Accept Chinese People’s Volunteers (+5 Third World, Military +2)',
        effectsText: [
          'Third World Score +5 · Military Competence +2 · DEFCON -1.',
          'China Relations +60 · Suez War turns in Egypt’s favor.',
        ],
        effects: {
          thirdWorldDelta: 5,
          militaryDelta: 2,
          defconDelta: -1,
          setFlags: ['prc_volunteers_active'],
          countryUpdates: [{ countryId: 'china', relationDelta: 60 }],
        },
      },
      {
        id: 'stand_alone_suez',
        label: 'Egypt can stand on its own! (Prestige +100)',
        effectsText: ['Prestige +100 · Popularity +4 · Avoids superpower entanglement.'],
        effects: {
          prestigeDelta: 100,
          popularityDelta: 4,
        },
      },
    ],
  },
  {
    id: 'evt_suez_victory',
    title: 'A VICTORY AT THE SUEZ!',
    imageVariant: 'warroom',
    requiresFlags: ['suez_military_victory_ready'],
    forbidsFlags: ['suez_won'],
    description:
      'We have achieved the impossible! Determined Egyptian resistance has driven Britain, France, and Israel out of Suez and Sinai into the sea! Anti-colonial uprisings ignite across European empires, and Cairo becomes an Anti-Imperialist Beacon for the entire Third World.',
    choices: [
      {
        id: 'nothing_stops_arabs',
        label: 'Nothing can stop the Arab people! (Prestige +1500, Pop +30)',
        effectsText: [
          'Prestige +1500 · Popularity +30 · Third World Score set to +10.',
          'Military Competence +2 · UK/France Stability -2 · Israel Stability -3.',
          'Gains Anti-Imperialist Beacon (+4 colony subversion).',
        ],
        effects: {
          prestigeDelta: 1500,
          popularityDelta: 30,
          setThirdWorld: 10,
          militaryDelta: 2,
          addTraits: ['anti_imperialist_beacon'],
          setFlags: ['suez_won', 'suez_military_won'],
          clearFlags: ['suez_war_started', 'suez_military_victory_ready'],
          countryUpdates: [
            { countryId: 'uk', stabilityDelta: -2, opposition: null, hasAlert: false },
            { countryId: 'france', stabilityDelta: -2, opposition: null, hasAlert: false },
            { countryId: 'israel', stabilityDelta: -3 },
            { countryId: 'syria', contestation: 'Nasserism', relationDelta: 20 },
            { countryId: 'iraq', contestation: 'Nasserism', relationDelta: 15 },
            { countryId: 'jordan', contestation: 'Nasserism', relationDelta: 20 },
            { countryId: 'lebanon', contestation: 'Nasserism', relationDelta: 20 },
            { countryId: 'libya', contestation: 'Nasserism', relationDelta: 20 },
          ],
          triggerNextEventId: 'evt_invade_israel',
        },
      },
    ],
  },
  {
    id: 'evt_invade_israel',
    title: 'AN INVASION OF ISRAEL?',
    imageVariant: 'warroom',
    requiresFlags: ['suez_military_won'],
    forbidsFlags: ['post_suez_israel_decided'],
    description:
      'Israel’s army lies shattered after its Sinai defeat. Should Egypt press across the border to destroy the Zionist state outright—or quit while ahead before Washington and Moscow intervene?',
    choices: [
      {
        id: 'continue_into_israel',
        label: 'Continue our victory into Israel! (Cost $25, Prestige +150)',
        cost: 25,
        effectsText: [
          'Cost $25 · Prestige +150 · Third World Score +2 · DEFCON -1.',
          'Israeli home defense rallies fiercely; superpower relations plunge.',
        ],
        effects: {
          budgetDelta: -25,
          prestigeDelta: 150,
          thirdWorldDelta: 2,
          defconDelta: -1,
          setFlags: ['post_suez_israel_decided', 'invaded_israel_1957'],
          countryUpdates: [
            { countryId: 'israel', stabilityDelta: 1, relationDelta: -40 },
            { countryId: 'usa', relationDelta: -35 },
          ],
        },
      },
      {
        id: 'quit_while_ahead',
        label: 'Quit while we are ahead',
        effectsText: ['Preserves treasury and avoids superpower confrontation.'],
        effects: {
          setFlags: ['post_suez_israel_decided'],
        },
      },
    ],
  },
  {
    id: 'evt_eisenhower_doctrine',
    title: 'THE EISENHOWER DOCTRINE',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1957,
    triggerMonth: 1,
    description:
      'President Eisenhower pledges US military and economic protection against "international communism"—which every Arab sees as aimed squarely at Cairo. Saudi Arabia, Lebanon, Iraq, and Jordan align into Washington’s sphere.',
    choices: [
      {
        id: 'more_imperialists',
        label: 'More imperialists to deal with (+2 Third World Score)',
        effectsText: [
          'Saudi Arabia, Lebanon, Iraq, and Jordan enter USA Sphere.',
          'Third World Score +2 · Deteriorated ties with pro-US Arab capitals.',
        ],
        effects: {
          thirdWorldDelta: 2,
          setFlags: ['eisenhower_doctrine_done'],
          countryUpdates: [
            { countryId: 'saudi', bloc: 'USA_SPHERE', relationDelta: -15 },
            { countryId: 'lebanon', bloc: 'USA_SPHERE', relationDelta: -15 },
            { countryId: 'iraq', bloc: 'USA_SPHERE', relationDelta: -15 },
            { countryId: 'jordan', bloc: 'USA_SPHERE', relationDelta: -15 },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_awlad_haratna',
    title: 'THE CHILDREN OF GEBELAWI',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'cuba_libre_1959', 'double_front_1959'],
    triggerYear: 1959,
    triggerMonth: 12,
    description:
      'Naguib Mahfouz’s serialized novel Children of Gebelawi sparks fury from Al-Azhar scholars who denounce its 114 allegorical chapters as blasphemy. Ban publication or defend literary freedom?',
    choices: [
      {
        id: 'ban_gebelawi',
        label: 'Ban book publication to appease religious critics (Prestige -25)',
        effectsText: ['Prestige -25 · Muslim Brotherhood Strength -2.'],
        effects: {
          prestigeDelta: -25,
          ikhwanDelta: -2,
        },
      },
      {
        id: 'publish_gebelawi',
        label: 'Let Mahfouz’s book be published! (Prestige +50)',
        effectsText: ['Prestige +50 · Muslim Brotherhood Strength +4 · Popularity -3.'],
        effects: {
          prestigeDelta: 50,
          ikhwanDelta: 4,
          popularityDelta: -3,
        },
      },
    ],
  },
  {
    id: 'evt_amer_1962',
    title: 'ABDEL HAKIM',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'cuba_libre_1959', 'double_front_1959'],
    triggerYear: 1962,
    triggerMonth: 3,
    forbidsFlags: ['amer_eliminated'],
    description:
      'Field Marshal Abdel Hakim Amer has built a pervasive deep state across the high command and intelligence services, insulating incompetent cronies from discipline. Moving against your oldest friend risks a barracks mutiny—unless Popularity exceeds 75.',
    choices: [
      {
        id: 'fire_amer_1962',
        label: 'Amer must go! Clean out the High Command (Cost $5, Requires High Pop for safe win)',
        cost: 5,
        effectsText: [
          'If Popularity ≥ 70: Amer purged! Military +3, Popularity +5, Corruption -$5.',
          'If Popularity < 70: Generals win! Society shifts to Military Deep State.',
        ],
        effects: {
          budgetDelta: -5,
          setFlags: ['amer_confronted_1962'],
        },
      },
      {
        id: 'turn_blind_eye_amer',
        label: 'Turn a blind eye to your old friend (Prestige -50)',
        effectsText: [
          'Prestige -50 · Popularity -4 · Military Competence -1.',
          'Society Policy shifts to Military Deep State (costs 500 Prestige & 24 mo to remove).',
        ],
        effects: {
          prestigeDelta: -50,
          popularityDelta: -4,
          militaryDelta: -1,
          societyPolicy: 'military_deep_state',
          setFlags: ['amer_kept_1962'],
        },
      },
    ],
  },
  {
    id: 'evt_national_action_charter',
    title: 'THE CHARTER FOR NATIONAL ACTION',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'cuba_libre_1959', 'double_front_1959'],
    triggerYear: 1962,
    triggerMonth: 5,
    description:
      'Rising from the Syrian setback, Nasser unveils the Charter for National Action and the Arab Socialist Union, anchoring scientific socialism at Cairo’s core—while King Faisal’s Saudi Arabia rallies monarchies against "atheistic Arab socialism."',
    choices: [
      {
        id: 'proclaim_charter',
        label: 'Revitalize Egypt with the Socialist Garden! (Prestige +10)',
        effectsText: [
          'Prestige +10 · Popularity +1 · Society shifts to Garden of Socialism.',
          'Relations with Arab Monarchies -10.',
        ],
        effects: {
          prestigeDelta: 10,
          popularityDelta: 1,
          societyPolicy: 'garden_of_socialism',
          setFlags: ['charter_passed'],
          countryUpdates: [
            { countryId: 'saudi', relationDelta: -15 },
            { countryId: 'jordan', relationDelta: -10 },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_nam_summit_1964',
    title: 'LEADER OF THE NON-ALIGNED WORLD',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1964,
    triggerMonth: 10,
    minThirdWorld: 2,
    description:
      'Dozens of nations convene in Cairo for the 2nd Non-Aligned Movement Summit, electing President Nasser Chairperson of the NAM! With Sukarno inviting Egypt into CONEFO, Cairo stands atop the Third World.',
    choices: [
      {
        id: 'accept_nam_chair',
        label: 'Assume leadership of the Non-Aligned Movement! (Prestige +100)',
        effectsText: [
          'Prestige +100 · Popularity +2 · Third World Score +4.',
          'Gains Non-Aligned Leader trait (free switch to Neutralism / Anti-Imperialism).',
        ],
        effects: {
          prestigeDelta: 100,
          popularityDelta: 2,
          thirdWorldDelta: 4,
          addTraits: ['non_aligned_leader'],
          setFlags: ['nam_leader'],
          countryUpdates: [
            { countryId: 'india', relationDelta: 15 },
            { countryId: 'yugoslavia', relationDelta: 15 },
            { countryId: 'indonesia', relationDelta: 15 },
            { countryId: 'ghana', relationDelta: 15 },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_sov_concessions_1965',
    title: 'MOSCOW PLAYS HARDBALL',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1965,
    triggerMonth: 8,
    description:
      'Zhou Enlai arrives demanding Egypt bar Moscow from the second Bandung conference in exchange for an $80M loan—yet Washington just cut wheat aid and Moscow supplies 300,000 tons of grain keeping Cairo fed. Without Soviet wheat, Egypt has 40 days of bread.',
    choices: [
      {
        id: 'cave_to_soviets',
        label: 'Cave to Moscow to keep wheat flowing (Prestige -100)',
        effectsText: [
          'Prestige -100 · Third World Score -4 · China Relations -25.',
          'Soviet debt halved & grain secured.',
        ],
        effects: {
          prestigeDelta: -100,
          thirdWorldDelta: -4,
          countryUpdates: [
            { countryId: 'china', relationDelta: -25 },
            { countryId: 'ussr', relationDelta: 15 },
          ],
        },
      },
      {
        id: 'back_china_wheat',
        label: 'China is right — defy Moscow & introduce rationing! (Prestige +100)',
        effectsText: [
          'Prestige +100 · Third World Score +4 · Popularity -30 (rationing anger).',
          'China Relations +30 · Economic Treaty signed with Beijing.',
        ],
        effects: {
          prestigeDelta: 100,
          thirdWorldDelta: 4,
          popularityDelta: -30,
          countryUpdates: [
            { countryId: 'china', relationDelta: 30, hasEconomicTreaty: true },
            { countryId: 'ussr', relationDelta: -25 },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_adrift_on_nile',
    title: 'ADRIFT ON THE NILE',
    imageVariant: 'briefing',
    triggerYear: 1966,
    triggerMonth: 4,
    maxPopularity: 55,
    description:
      'Naguib Mahfouz’s biting new novel Adrift on the Nile—depicting alienated civil servants smoking kief on a houseboat while cursing propaganda and bureaucracy—strikes an aching chord across Cairo’s disillusioned intelligentsia.',
    choices: [
      {
        id: 'only_a_book',
        label: 'It is only a book... (Prestige -75, Popularity -4)',
        effectsText: ['Prestige -75 · Popularity -4 · UAR Provincial Neglect +3.'],
        effects: {
          prestigeDelta: -75,
          popularityDelta: -4,
          setFlags: ['adrift_published'],
        },
      },
    ],
  },
  {
    id: 'evt_ganefo_1966',
    title: 'GANEFO',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1966,
    triggerMonth: 10,
    minThirdWorld: 3,
    description:
      'Cairo is offered the honor of hosting the 2nd Games of the New Emerging Forces (GANEFO) in December 1967, uniting 70 Third World and socialist nations outside the Western-dominated IOC. Can our strained budget support the Games?',
    choices: [
      {
        id: 'host_ganefo',
        label: 'Onward! Cairo will host the 1967 GANEFO! (Cost $10, Prestige +50)',
        cost: 10,
        effectsText: [
          'Cost $10 · Prestige +50 · Third World Score +2.',
          'Games scheduled for Dec 1967 (unless war cancels them).',
        ],
        effects: {
          budgetDelta: -10,
          prestigeDelta: 50,
          thirdWorldDelta: 2,
          setFlags: ['ganefo_planned'],
        },
      },
      {
        id: 'decline_ganefo',
        label: 'Too many crises — decline hosting (Prestige -25)',
        effectsText: ['Prestige -25 · Third World Score -1 · Cambodia hosts instead.'],
        effects: {
          prestigeDelta: -25,
          thirdWorldDelta: -1,
        },
      },
    ],
  },
  {
    id: 'evt_expel_unef_1967',
    title: 'INTO THE ABYSS',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 5,
    requiresFlags: ['syria_defense_pact'],
    description:
      'Six Syrian MiGs are shot down over Damascus, and Soviet intelligence warns that Israeli brigades are massing on Syria’s border! Syria invokes our defense treaty. Should Cairo expel the UNEF peacekeepers from Sinai?',
    choices: [
      {
        id: 'expel_unef_now',
        label: 'Expel the UNEF and deploy to Sinai! (Prestige +250, Pop +5)',
        effectsText: [
          'Prestige +250 · Popularity +5 · DEFCON -1 · Israel Relations -25.',
          'UN Secretary General U Thant withdraws peacekeepers from Sharm El Sheikh too.',
        ],
        effects: {
          prestigeDelta: 250,
          popularityDelta: 5,
          defconDelta: -1,
          setFlags: ['unef_expelled'],
          countryUpdates: [
            { countryId: 'syria', relationDelta: 20 },
            { countryId: 'israel', relationDelta: -25 },
          ],
          triggerNextEventId: 'evt_close_straits_1967',
        },
      },
      {
        id: 'hide_behind_unef',
        label: 'Seek a quiet diplomatic de-escalation (Prestige -500)',
        effectsText: [
          'Prestige -500 · Popularity -15 · Avoids 1967 war at heavy domestic cost.',
        ],
        effects: {
          prestigeDelta: -500,
          popularityDelta: -15,
          countryUpdates: [{ countryId: 'syria', relationDelta: -25 }],
        },
      },
    ],
  },
  {
    id: 'evt_close_straits_1967',
    title: 'CLOSE THE STRAITS!',
    imageVariant: 'warroom',
    requiresFlags: ['unef_expelled'],
    description:
      'Egyptian troops reoccupy Sharm El Sheikh overlooking the Straits of Tiran, through which 90% of Israel’s oil flows. Field Marshal Amer urges blockading the Straits to show Arab resolve—knowing Israel treats closure as a casus belli.',
    choices: [
      {
        id: 'block_tiran_straits',
        label: 'Blockade the Straits of Tiran! (Prestige +250, Pop +10)',
        effectsText: [
          'Prestige +250 · Popularity +10 · Jordan signs Defense Treaty!',
          'Foreign: Aggressive Anti-Imperialism · Society: Popular Mobilization · DEFCON -1.',
          'Gains Hawk trait · Sets stage for Operation Fajr.',
        ],
        effects: {
          prestigeDelta: 250,
          popularityDelta: 10,
          defconDelta: -1,
          foreignPolicy: 'aggressive_anti_imperialism',
          societyPolicy: 'popular_mobilization',
          addTraits: ['hawk'],
          setFlags: ['straits_closed'],
          countryUpdates: [
            { countryId: 'jordan', hasDefenseTreaty: true, relationDelta: 30 },
            { countryId: 'israel', relationDelta: -50 },
          ],
          triggerNextEventId: 'evt_preemptive_strike_1967',
        },
      },
      {
        id: 'keep_straits_open',
        label: 'Keep Tiran open for peace talks (Prestige -500)',
        effectsText: [
          'Prestige -500 · Popularity -25 · DEFCON +1 · Gains Swaggering trait.',
        ],
        effects: {
          prestigeDelta: -500,
          popularityDelta: -25,
          defconDelta: 1,
          addTraits: ['swaggering'],
        },
      },
    ],
  },
  {
    id: 'evt_preemptive_strike_1967',
    title: 'OPERATION FAJR',
    imageVariant: 'warroom',
    requiresFlags: ['straits_closed'],
    description:
      '"Today they will know the Arabs are arranged for battle." High Command urges Operation Fajr (Dawn)—a surprise aerial strike on Israeli airfields followed by a Negev thrust—before Israel strikes first. Or should Cairo wait so Israel bears the blame of aggression?',
    choices: [
      {
        id: 'launch_operation_fajr',
        label: 'Launch Operation Fajr first strike! (Cost $25)',
        cost: 25,
        effectsText: [
          'Cost $25 · Outcome scales with Military Competence (≥6 strongly favors Barakah!).',
          'Victory unleashes Barakah; failure invites Operation Focus counterstrike.',
        ],
        effects: {
          budgetDelta: -25,
          setFlags: ['fajr_launched'],
        },
      },
      {
        id: 'wait_for_israel',
        label: 'Hold fire — let Israel bear the blame of starting war',
        effectsText: [
          'Awaits Israel’s June 1967 move (Operation Focus unless air defense is elite).',
        ],
        effects: {
          setFlags: ['waited_1967'],
        },
      },
    ],
  },
  {
    id: 'evt_six_day_naksa',
    title: 'AN-NAKSA',
    imageVariant: 'warroom',
    requiresFlags: ['naksa_pending'],
    forbidsFlags: ['naksa_occurred', 'barakah_occurred'],
    description:
      'Catastrophe! Israeli Operation Focus annihilates 300 combat aircraft on the ground in three hours. In six brutal days, the IDF seizes the entire Sinai Peninsula, Gaza, the West Bank, and the Golan Heights. The Suez Canal closes and Pan-Arabism lies in ruins.',
    choices: [
      {
        id: 'endure_naksa',
        label: 'It’s over... (Budget -$25, Prestige -750, Pop halved)',
        effectsText: [
          'Prestige -750 · Popularity halved · Budget -$25 · Suez income lost (-$5/mo).',
          'Society shifts to Dying Dream · Muslim Brotherhood Strength +4.',
          'Gains Israeli Sinai Occupation · Israel Stability maximized.',
        ],
        effects: {
          budgetDelta: -25,
          prestigeDelta: -750,
          popularityDivide: 2,
          suezIncomeDelta: -5,
          ikhwanDelta: 4,
          defconDelta: -1,
          societyPolicy: 'dying_dream',
          addTraits: ['sinai_occupied'],
          setFlags: ['naksa_occurred'],
          clearFlags: ['naksa_pending', 'ganefo_planned'],
          countryUpdates: [
            { countryId: 'israel', stabilityDelta: 2 },
            { countryId: 'syria', stabilityDelta: -2, contestation: null },
            { countryId: 'jordan', stabilityDelta: -2, contestation: null },
            { countryId: 'saudi', contestation: 'Radical Islam' },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_six_day_barakah',
    title: 'BARAKAH',
    imageVariant: 'warroom',
    requiresFlags: ['barakah_pending'],
    forbidsFlags: ['naksa_occurred', 'barakah_occurred'],
    description:
      'Blessed by Allah! Either through Operation Fajr’s surprise or Jordanian radar warning, the Israeli Air Force is shattered in the skies! Combined Arab armored columns from Sinai, Syria, and Jordan smash deep into Israel. Can Palestine be liberated?',
    choices: [
      {
        id: 'yalla_barakah',
        label: 'Yalla! Press the offensive! (Cost $25, Prestige +100)',
        cost: 25,
        effectsText: [
          'Cost $25 · Prestige +100 · Triggers Israel’s last-resort response.',
        ],
        effects: {
          budgetDelta: -25,
          prestigeDelta: 100,
          setFlags: ['barakah_occurred'],
          clearFlags: ['barakah_pending'],
          triggerNextEventId: 'evt_samson_option',
        },
      },
    ],
  },
  {
    id: 'evt_samson_option',
    title: 'THE SAMSON OPTION',
    imageVariant: 'warroom',
    requiresFlags: ['barakah_occurred'],
    forbidsFlags: ['samson_resolved'],
    description:
      'A blinding mushroom cloud blossoms over the Sinai desert, freezing Arab spearheads in place! Israel’s secret nuclear deterrent has been revealed. Both superpowers panic and impose an immediate ceasefire—yet Arab streets roar that Nasser defeated the invincible myth of the IDF!',
    choices: [
      {
        id: 'nuclear_ceasefire',
        label: 'Hold the line under the nuclear shadow (Prestige +400, Pop +10)',
        effectsText: [
          'Prestige +400 · Popularity +10 · Third World Score +3 · DEFCON drops to 1/2.',
          'Gains Nerves of Steel · Unlocks Inshas Atomic Deterrent in R&D!',
          'Jordan & Syria Relations +25 · Israel Relations with USA -20.',
        ],
        effects: {
          prestigeDelta: 400,
          popularityDelta: 10,
          thirdWorldDelta: 3,
          defconDelta: -2,
          addTraits: ['nerves_of_steel'],
          unlockRnD: ['arab_nukes'],
          setFlags: ['samson_resolved'],
          countryUpdates: [
            { countryId: 'jordan', relationDelta: 25 },
            { countryId: 'syria', relationDelta: 25 },
            { countryId: 'israel', stabilityDelta: -2, relationDelta: -30 },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_nasser_resigns_1967',
    title: 'THE RESIGNATION OF PRESIDENT NASSER',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 6,
    requiresFlags: ['naksa_occurred'],
    description:
      'A broken President Nasser appears on television accepting full blame for the Naksa and announcing his resignation. Instantly, millions pour into the streets across Cairo and Beirut chanting "We are your soldiers, Gamal!" Will Nasser step down or bow to the masses?',
    choices: [
      {
        id: 'nasser_stays_1967',
        label: 'Retract resignation — stay until the end! (+8 Popularity)',
        effectsText: [
          'Millions rally in Cairo · Popularity +8 · Campaign continues toward recovery.',
        ],
        effects: {
          popularityDelta: 8,
          setFlags: ['nasser_stayed_1967'],
        },
      },
      {
        id: 'nasser_resigns_end',
        label: 'Step down permanently into private life',
        effectsText: ['Ends the campaign immediately in historical resignation.'],
        effects: {
          endGameStatus: 'DEFEAT',
          endGameTitle: 'RESIGNATION OF PRESIDENT NASSER',
          endGameReason:
            'Following the devastation of the June 1967 Naksa, Gamal Abdel Nasser stepped down permanently from office.',
        },
      },
    ],
  },
  {
    id: 'evt_economy_crashes_1967',
    title: 'THE ECONOMY IS CRASHING!',
    imageVariant: 'oil',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 7,
    requiresFlags: ['naksa_occurred'],
    description:
      'With the Suez Canal shuttered, Sinai oil lost, and hundreds of thousands of Canal refugees crowding Cairo, the economy hits a wall. Investments collapse as emergency military outlays surge.',
    choices: [
      {
        id: 'tighten_belts',
        label: 'It all comes tumbling down (Development -30, Economic Stagnation)',
        effectsText: [
          'Budget -$10 · Economic Development -30.',
          'Economic Policy shifts to Economic Stagnation (500 Prestige & 24 mo to exit).',
        ],
        effects: {
          budgetDelta: -10,
          developmentDelta: -30,
          economicPolicy: 'economic_stagnation',
        },
      },
    ],
  },
  {
    id: 'evt_amer_end_1967',
    title: 'AMER’S END',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 9,
    requiresFlags: ['naksa_occurred'],
    forbidsFlags: ['amer_eliminated'],
    description:
      'After the Naksa disaster, Abdel Hakim Amer is dismissed and arrested amid rumors of a coup plot before dying under house arrest. Sweeping purges dismantle the old military clique and elevate disciplined commanders like Saad el-Shazly.',
    choices: [
      {
        id: 'rebuild_high_command',
        label: 'Rebuild a professional High Command (+2 Military Competence)',
        effectsText: [
          'Military Competence +2 · Society exits Deep State if active.',
        ],
        effects: {
          militaryDelta: 2,
          setFlags: ['amer_eliminated'],
        },
      },
    ],
  },
  {
    id: 'evt_soviet_bases_1968',
    title: 'SHOULD WE HOUSE SOVIET BASES?',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1968,
    triggerMonth: 1,
    description:
      'Moscow’s diplomatic warning helped halt Israel in 1967, and Soviet ships now seek naval access in Alexandria, Port Said, and Marsa Matruh alongside 1,500 military advisors. Granting bases secures financial aid and SAM air defenses—at the cost of Third World neutrality.',
    choices: [
      {
        id: 'grant_soviet_bases',
        label: 'Let the Soviets set up naval bases! (Prestige -100, +$5/mo)',
        effectsText: [
          'Prestige -100 · Popularity -2 · Third World Score set to -10 (+$5/mo).',
          'Military Competence +2 · Foreign Policy shifts to Pro-Soviet Alignment.',
        ],
        effects: {
          prestigeDelta: -100,
          popularityDelta: -2,
          setThirdWorld: -10,
          militaryDelta: 2,
          foreignPolicy: 'pro_soviet',
          setFlags: ['soviet_bases_egypt'],
          countryUpdates: [{ countryId: 'ussr', relationDelta: 30 }],
        },
      },
      {
        id: 'refuse_soviet_bases',
        label: 'Foreign bases on Egyptian soil? Never!',
        effectsText: ['Preserves independence · USSR Relations -10.'],
        effects: {
          countryUpdates: [{ countryId: 'ussr', relationDelta: -10 }],
        },
      },
    ],
  },
  {
    id: 'evt_war_of_attrition',
    title: 'A WAR OF ATTRITION',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1968,
    triggerMonth: 10,
    requiresFlags: ['naksa_occurred'],
    description:
      'Heavy artillery duels erupt across the Bar-Lev Line! Though Israeli commandos raid Nag Hammadi to plunge Cairo into blackout, bleeding the IDF in sustained attrition warfare prepares Egypt for the eventual Canal crossing.',
    choices: [
      {
        id: 'wage_attrition',
        label: 'The war will be bloody — bleed them for Sinai! (Cost $5)',
        cost: 5,
        effectsText: ['Cost $5 · Launches War of Attrition skirmishes along the Canal.'],
        effects: {
          budgetDelta: -5,
          setFlags: ['war_of_attrition_active'],
        },
      },
    ],
  },
  {
    id: 'evt_rogers_plan_1970',
    title: 'THE ROGERS PLAN',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1970,
    triggerMonth: 7,
    requiresFlags: ['war_of_attrition_active'],
    description:
      'US Secretary of State William Rogers proposes a Suez ceasefire based on UNSC 242 ("land for peace"). Syria, Iraq, and the PLO denounce any compromise—yet accepting lets Egypt advance SAM batteries to the Canal edge under ceasefire cover!',
    choices: [
      {
        id: 'accept_rogers_plan',
        label: 'Accept the Rogers Plan ceasefire! (Prestige +50)',
        effectsText: [
          'Prestige +50 · Popularity -10 · Third World Score -4 · DEFCON +1.',
          'Ends War of Attrition & moves SAM missile shield to the Canal.',
        ],
        effects: {
          prestigeDelta: 50,
          popularityDelta: -10,
          thirdWorldDelta: -4,
          defconDelta: 1,
          clearFlags: ['war_of_attrition_active'],
          setFlags: ['rogers_accepted'],
          countryUpdates: [
            { countryId: 'syria', relationDelta: -15 },
            { countryId: 'iraq', relationDelta: -15 },
          ],
        },
      },
      {
        id: 'reject_rogers_plan',
        label: 'No negotiations with Israel! (Prestige -25)',
        effectsText: ['Prestige -25 · Popularity +3 · Attrition artillery duels continue.'],
        effects: {
          prestigeDelta: -25,
          popularityDelta: 3,
        },
      },
    ],
  },
  {
    id: 'evt_sadat_or_boghdadi',
    title: 'SADAT OR BOGHDADI?',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1970,
    triggerMonth: 6,
    requiresFlags: ['naksa_occurred'],
    description:
      'Vice President Anwar el-Sadat has grown suspect to some Free Officers, who urge replacing him as number-two with veteran planner Abdel Latif Boghdadi before Nasser’s health worsens.',
    choices: [
      {
        id: 'keep_sadat_vp',
        label: 'Keep Anwar el-Sadat as Vice President',
        effectsText: ['Anwar el-Sadat remains Egypt’s designated successor.'],
        effects: { setFlags: ['vp_sadat'] },
      },
      {
        id: 'appoint_boghdadi_vp',
        label: 'Sadat must go — appoint Abdel Latif Boghdadi (+3 Third World)',
        effectsText: ['Third World Score +3 · Boghdadi becomes Vice President.'],
        effects: {
          thirdWorldDelta: 3,
          setFlags: ['vp_boghdadi'],
        },
      },
    ],
  },
  {
    id: 'evt_nasser_death_1970',
    title: 'THE DEATH OF NASSER',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1970,
    triggerMonth: 9,
    description:
      'Hours after brokering the Cairo Arab summit over Black September, President Gamal Abdel Nasser suffers a massive heart attack and passes away. Five million mourners fill Cairo’s streets in scenes of total grief. Whether his dream of Arab unity prevailed or stumbled, his memory will last ten thousand years.',
    choices: [
      {
        id: 'nasser_immortal',
        label: 'The Arab people are orphaned — pass the torch',
        effectsText: [
          'Nasser’s chosen successor assumes the Presidency.',
          'Removes Discredited/Swaggering penalties · Policy cooldown resets.',
        ],
        effects: {
          newLeader: 'Anwar el-Sadat',
          removeTraits: ['discredited', 'swaggering', 'non_aligned_leader'],
          setFlags: ['nasser_passed'],
        },
      },
    ],
  },
  {
    id: 'evt_military_coup_gameover',
    title: 'THE MILITARY COUP',
    imageVariant: 'warroom',
    requiresFlags: ['zero_popularity_coup'],
    description:
      'Nasser’s popularity has collapsed to zero! Anti-government protests clog Cairo while the Muslim Brotherhood and rival factions clash in the streets. The armed forces march on the presidential palace in a bloodless coup.',
    choices: [
      {
        id: 'coup_end_game',
        label: 'How could this happen?!',
        effectsText: ['Sudden Death Game Over: Popularity fell to 0.'],
        effects: {
          endGameStatus: 'DEFEAT',
          endGameTitle: 'DEPOSED BY MILITARY COUP',
          endGameReason:
            'He who lives by the coup, dies by the coup. Nasser’s popularity fell to zero, triggering a decisive military takeover in Cairo.',
        },
      },
    ],
  },
];
