import { HistoricalEvent } from '../types/game';

export const PANARAB_EVENTS: HistoricalEvent[] = [
  {
    id: 'evt_baghdad_pact',
    title: 'THE BAGHDAD PACT',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1955,
    triggerMonth: 3,
    description:
      'Britain, Turkey, and Iraq launch the Baghdad Pact (METO) to contain the USSR and press Cairo to join in exchange for $270M in Nile dam loans. Joining breaks our neutralism and shocks the Arab street; refusing cements Cairo’s anti-imperialist mantle.',
    choices: [
      {
        id: 'stay_independent_pact',
        label: 'Stay independent, no matter what! (Prestige +100, +$5)',
        effectsText: [
          'Prestige +100 · Budget +$5 · Popularity +2 · Third World Score +3.',
          'Iraq & Turkey Relations -15 · Saudi Relations +10.',
        ],
        effects: {
          prestigeDelta: 100,
          budgetDelta: 5,
          popularityDelta: 2,
          thirdWorldDelta: 3,
          setFlags: ['rejected_baghdad_pact'],
          countryUpdates: [
            { countryId: 'iraq', relationDelta: -15 },
            { countryId: 'turkey', relationDelta: -15 },
            { countryId: 'saudi', relationDelta: 10 },
          ],
        },
      },
      {
        id: 'join_baghdad_pact',
        label: 'Join the Baghdad Pact for Western arms & cash (+$25)',
        effectsText: [
          'Budget +$25 · Third World Score set to -10 (+$5/mo) · Popularity -25.',
          'Foreign Policy shifts to Pro-American Alignment · Gains Baghdad Pact trait.',
          'Military Competence +1 · Saudi Relations -20.',
        ],
        effects: {
          budgetDelta: 25,
          setThirdWorld: -10,
          popularityDelta: -25,
          militaryDelta: 1,
          foreignPolicy: 'pro_american',
          addTraits: ['baghdad_pact'],
          setFlags: ['baghdad_pact_member'],
          countryUpdates: [
            { countryId: 'uk', relationDelta: 20 },
            { countryId: 'iraq', relationDelta: 15 },
            { countryId: 'turkey', relationDelta: 15 },
            { countryId: 'saudi', relationDelta: -20 },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_voice_of_arabs',
    title: 'THE VOICE OF THE ARABS',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    requiresFlags: ['suez_won'],
    forbidsFlags: ['voice_of_arabs_active'],
    description:
      'Cairo’s Voice of the Arabs shortwave radio is conquering the Middle East through the airwaves, rallying millions against colonialism and reactionary monarchs.',
    choices: [
      {
        id: 'empower_radio_cairo',
        label: 'Ensure the Arab peoples are heard! (Prestige +50)',
        effectsText: [
          'Prestige +50 · Gains Voice of the Arabs (+2 sphere subversion & alignment).',
        ],
        effects: {
          prestigeDelta: 50,
          addTraits: ['voice_of_arabs'],
          setFlags: ['voice_of_arabs_active'],
        },
      },
    ],
  },
  {
    id: 'evt_syrian_crisis_1957',
    title: 'THE SYRIAN CRISIS',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1957,
    triggerMonth: 10,
    description:
      'Turkish troops mass on Syria’s border under accusations of communist infiltration. Khrushchev threatens Turkey while King Saud voices support. We cannot be outdone by Riyadh—should Egypt land troops at Latakia?',
    choices: [
      {
        id: 'send_latakia_contingent',
        label: 'Send an Egyptian contingent to Latakia! (Cost $10)',
        cost: 10,
        effectsText: [
          'Cost $10 · Syria Relations +30 · Popularity +3 · Syria Stability +1.',
        ],
        effects: {
          budgetDelta: -10,
          popularityDelta: 3,
          setFlags: ['syria_contingent_sent'],
          countryUpdates: [{ countryId: 'syria', relationDelta: 30, stabilityDelta: 1 }],
        },
      },
      {
        id: 'stay_out_syria',
        label: 'Stay out of it (Prestige -10)',
        effectsText: [
          'Prestige -10 · Popularity -4 · Third World Score -1 · Syria Relations -20.',
        ],
        effects: {
          prestigeDelta: -10,
          popularityDelta: -4,
          thirdWorldDelta: -1,
          countryUpdates: [{ countryId: 'syria', relationDelta: -20 }],
        },
      },
    ],
  },
  {
    id: 'evt_syrian_question',
    title: 'THE SYRIAN QUESTION',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1957,
    triggerMonth: 12,
    description:
      'A Syrian delegation arrives in Cairo pleading for total union with Egypt to stop the growing Syrian Communist Party from turning Damascus into a Soviet satellite. Shukri al-Quwatli warns Nasser that 50% of Syrians think they are politicians and 10% think they are gods!',
    choices: [
      {
        id: 'accept_syria_union_talks',
        label: 'We need total union with Syria! (Prestige +25)',
        effectsText: [
          'Prestige +25 · Syria Relations +20 · Launches Unification Negotiations.',
        ],
        effects: {
          prestigeDelta: 25,
          setFlags: ['syria_talks_yes'],
          countryUpdates: [{ countryId: 'syria', relationDelta: 20 }],
        },
      },
      {
        id: 'reject_syria_union',
        label: 'Wait five years — Syria isn’t ready (Prestige -100)',
        effectsText: [
          'Prestige -100 · Popularity -20 · Third World Score -2.',
          'Syria falls toward Soviet opposition and Ba’ath turmoil.',
        ],
        effects: {
          prestigeDelta: -100,
          popularityDelta: -20,
          thirdWorldDelta: -2,
          setFlags: ['syria_talks_no'],
          countryUpdates: [{ countryId: 'syria', relationDelta: -25, opposition: 'USSR', stabilityDelta: -2 }],
        },
      },
    ],
  },
  {
    id: 'evt_syria_negotiations',
    title: 'UNIFICATION NEGOTIATIONS',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1958,
    triggerMonth: 1,
    requiresFlags: ['syria_talks_yes'],
    description:
      'Nasser demands rapid plebiscite, dissolution of all Syrian political parties, and military withdrawal from politics. Syrian delegates plead for a federal model preserving political parties. Insist on Cairo’s centralized terms or compromise?',
    choices: [
      {
        id: 'push_egypt_terms',
        label: 'Push forward on our centralized terms (Prestige +25)',
        effectsText: [
          'Prestige +25 · Popularity -1 · Centralization strike (+1 secession risk).',
        ],
        effects: {
          prestigeDelta: 25,
          popularityDelta: -1,
          setFlags: ['uar_strike_centralize'],
        },
      },
      {
        id: 'federal_compromise',
        label: 'Compromise on a federal Syrian model',
        effectsText: [
          'Popularity +2 · Syria Relations +15 · Ba’ath retains influence.',
        ],
        effects: {
          popularityDelta: 2,
          setFlags: ['uar_federal_compromise'],
          countryUpdates: [{ countryId: 'syria', relationDelta: 15 }],
        },
      },
    ],
  },
  {
    id: 'evt_uar_formation',
    title: 'THE UNITED ARAB REPUBLIC',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1958,
    triggerMonth: 2,
    requiresFlags: ['syria_talks_yes'],
    description:
      'By landslide plebiscite, Egypt and Syria merge into the United Arab Republic! Hundreds of thousands surround Nasser in Damascus, hailing "the greatest hour since Saladin." Your sphere expands across the Gulf and Maghreb, and UAR special actions unlock!',
    choices: [
      {
        id: 'proclaim_uar_state',
        label: 'United, we will never be defeated! (Prestige +500)',
        effectsText: [
          'Nation becomes United Arab Republic · Prestige +500 · Popularity +20.',
          'Syria becomes UAR Protectorate with Defense & Economic Treaties.',
          'Foreign Policy shifts to Pan-Arabism · Sphere expands across Arabia & Maghreb.',
        ],
        effects: {
          prestigeDelta: 500,
          popularityDelta: 20,
          newNationName: 'United Arab Republic',
          foreignPolicy: 'pan_arabism',
          expandSphere: 'UAR',
          setFlags: ['uar_formed'],
          countryUpdates: [
            {
              countryId: 'syria',
              bloc: 'PLAYER',
              isProtectorate: true,
              hasDefenseTreaty: true,
              hasEconomicTreaty: true,
              opposition: null,
              neglectDelta: 10,
            },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_arab_federation',
    title: 'THE ARAB FEDERATION',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1958,
    triggerMonth: 3,
    requiresFlags: ['uar_formed'],
    description:
      'Alarmed by the UAR, the Hashemite monarchs of Iraq and Jordan proclaim a rival Arab Federation under Iraqi Premier Nuri al-Said, eyeing Kuwait and Syrian secession.',
    choices: [
      {
        id: 'denounce_hashemites',
        label: 'Another reactionary pact built on sand',
        effectsText: ['Iraq & Jordan Relations -15 · Baghdad Pact rivalry intensifies.'],
        effects: {
          countryUpdates: [
            { countryId: 'iraq', relationDelta: -15 },
            { countryId: 'jordan', relationDelta: -15 },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_united_arab_states',
    title: 'THE UNITED ARAB STATES',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1958,
    triggerMonth: 3,
    requiresFlags: ['uar_formed'],
    description:
      'Imam Ahmad of North Yemen offers to join a loose confederation—the United Arab States—hoping Nasser’s prestige will shield his medieval throne from domestic unrest.',
    choices: [
      {
        id: 'form_uas',
        label: 'Welcome North Yemen into the United Arab States (+50 Prestige)',
        effectsText: [
          'Prestige +50 · North Yemen signs Defense & Economic Treaties.',
        ],
        effects: {
          prestigeDelta: 50,
          setFlags: ['uas_formed'],
          countryUpdates: [
            { countryId: 'north_yemen', hasDefenseTreaty: true, hasEconomicTreaty: true, relationDelta: 25 },
          ],
        },
      },
      {
        id: 'refuse_imam',
        label: 'Refuse alliance with an archaic Imamate',
        effectsText: ['Popularity +2 · North Yemen Relations -15.'],
        effects: {
          popularityDelta: 2,
          countryUpdates: [{ countryId: 'north_yemen', relationDelta: -15 }],
        },
      },
    ],
  },
  {
    id: 'evt_lebanon_1958',
    title: 'THE LEBANON CRISIS',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1958,
    triggerMonth: 6,
    description:
      'Pro-Nasser protests in Beirut boil over into civil strife against President Camille Chamoun. Washington invokes the Eisenhower Doctrine and lands 14,000 US Marines on Lebanese beaches.',
    choices: [
      {
        id: 'back_mourabitoun',
        label: 'Rally Lebanese Nasserists without provoking direct US clash',
        effectsText: [
          'Lebanon Stability -2 · Pro-Nasser Al-Mourabitoun guerrilla active.',
          'Lebanon Relations -15 · Prestige +25.',
        ],
        effects: {
          prestigeDelta: 25,
          countryUpdates: [
            {
              countryId: 'lebanon',
              stabilityDelta: -2,
              relationDelta: -15,
              hasAlert: true,
              guerrilla: { name: 'Al-Mourabitoun', strength: 3, maxStrength: 6, alignment: 'Nasserist' },
            },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_july_14_iraq',
    title: 'THE 14 JULY REVOLUTION',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1958,
    triggerMonth: 7,
    description:
      'Iraqi Free Officers storm Baghdad! King Faisal II and Nuri al-Said are killed as crowds wave portraits of Nasser. Yet Brigadier Abd al-Karim Qasim emerges at the helm, rebuffing immediate UAR union while leaning on Iraqi communists.',
    choices: [
      {
        id: 'welcome_free_iraq',
        label: 'A free Iraq! Prepare Cairo opposition in Baghdad (+50 Prestige)',
        effectsText: [
          'Prestige +50 · Iraq becomes a Non-Aligned Republic.',
          'Egyptian Opposition forms in Iraq · Arab Federation collapses.',
        ],
        effects: {
          prestigeDelta: 50,
          setFlags: ['iraq_revolution_1958'],
          countryUpdates: [
            {
              countryId: 'iraq',
              bloc: 'NON_ALIGNED',
              government: 'Republic',
              stabilityDelta: -1,
              relationDelta: 25,
              opposition: 'EGYPT',
              hasAlert: true,
            },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_sarraj_syria',
    title: 'THE VICEROY OF SYRIA',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'cuba_libre_1959', 'double_front_1959'],
    triggerYear: 1959,
    triggerMonth: 6,
    requiresFlags: ['uar_formed'],
    description:
      'Discontent grows in Damascus. Nasser relies on feared Syrian security chief Abdel Hamid al-Sarraj—the "Red Sultan"—to crush dissent, though confidants warn his police state is turning Syrians against Cairo.',
    choices: [
      {
        id: 'replace_sarraj',
        label: 'Replace Sarraj with Syrian Ba’athist Akram al-Hourani',
        effectsText: ['Popularity +3 · Syrian Neglect -8 · Cools Syrian tension.'],
        effects: {
          popularityDelta: 3,
          countryUpdates: [{ countryId: 'syria', neglectDelta: -8, relationDelta: 10 }],
        },
      },
      {
        id: 'keep_sarraj',
        label: 'Keep Sarraj in Damascus to enforce order (Prestige -10)',
        effectsText: [
          'Prestige -10 · Popularity -5 · Syrian Stability +2 & Oppositions cleared.',
          'Centralization strike (+1 secession risk).',
        ],
        effects: {
          prestigeDelta: -10,
          popularityDelta: -5,
          setFlags: ['uar_strike_sarraj'],
          countryUpdates: [{ countryId: 'syria', stabilityDelta: 2, opposition: null }],
        },
      },
    ],
  },
  {
    id: 'evt_syrianeconomy_1961',
    title: 'THE SYRIAN ECONOMY',
    imageVariant: 'oil',
    scenarioIds: ['arab_dreams_1954', 'cuba_libre_1959', 'double_front_1959'],
    triggerYear: 1961,
    triggerMonth: 6,
    requiresFlags: ['uar_formed'],
    forbidsFlags: ['syria_seceded'],
    description:
      'Nasser plans sweeping socialist nationalizations—cotton, banking, 7-hour workdays, and land limits—across Syria’s traditionally free-market merchant economy without consulting Damascus.',
    choices: [
      {
        id: 'nationalize_syria_econ',
        label: 'Nationalize Syria under Arab Socialism! (Prestige +50)',
        effectsText: [
          'Prestige +50 · Popularity +4 · Syrian Stability -1 · Neglect -5.',
          'Centralization strike (+1 secession risk).',
        ],
        effects: {
          prestigeDelta: 50,
          popularityDelta: 4,
          setFlags: ['uar_strike_nationalize'],
          countryUpdates: [{ countryId: 'syria', stabilityDelta: -1, neglectDelta: -5 }],
        },
      },
      {
        id: 'two_economic_systems',
        label: 'One country, two economic systems (Prestige -25)',
        effectsText: ['Prestige -25 · Popularity +2 · Syrian Neglect +5.'],
        effects: {
          prestigeDelta: -25,
          popularityDelta: 2,
          countryUpdates: [{ countryId: 'syria', neglectDelta: 5 }],
        },
      },
    ],
  },
  {
    id: 'evt_iraq_kuwait_1961',
    title: 'IRAQ WANTS KUWAIT!',
    imageVariant: 'oil',
    scenarioIds: ['arab_dreams_1954', 'cuba_libre_1959', 'double_front_1959'],
    triggerYear: 1961,
    triggerMonth: 7,
    description:
      'Upon Kuwaiti independence, Iraqi leader Qasim claims Kuwait as a historical province of Iraq. British troops land at Kuwait’s invitation. Should Cairo organize an Arab League force to block Qasim or turn a blind eye?',
    choices: [
      {
        id: 'defend_kuwait',
        label: 'Send Arab League troops to protect Kuwait! (Cost $5, Prestige +10)',
        cost: 5,
        effectsText: [
          'Cost $5 · Prestige +10 · Popularity -3 · Third World Score -3.',
          'Kuwait becomes independent Republic/Emirate · Iraq Relations -30 · Kuwait +25.',
        ],
        effects: {
          budgetDelta: -5,
          prestigeDelta: 10,
          popularityDelta: -3,
          thirdWorldDelta: -3,
          countryUpdates: [
            { countryId: 'kuwait', bloc: 'NON_ALIGNED', government: 'Monarchy', relationDelta: 25 },
            { countryId: 'iraq', relationDelta: -30 },
            { countryId: 'saudi', relationDelta: 15 },
          ],
        },
      },
      {
        id: 'ignore_kuwait_claim',
        label: 'Turn a blind eye to Qasim & blast British troops (Prestige -50)',
        effectsText: ['Prestige -50 · Popularity +3 · Iraq Relations +15 · Kuwait -25.'],
        effects: {
          prestigeDelta: -50,
          popularityDelta: 3,
          countryUpdates: [
            { countryId: 'iraq', relationDelta: 15 },
            { countryId: 'kuwait', relationDelta: -25 },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_syria_secedes',
    title: 'THE SYRIAN COUP',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'cuba_libre_1959', 'double_front_1959'],
    triggerYear: 1961,
    triggerMonth: 9,
    requiresFlags: ['uar_formed'],
    forbidsFlags: ['iraq_in_uar'],
    description:
      'Syrian officers seize Damascus and bundle Egyptian administrators onto planes back to Cairo! Our centralization alienated the merchant class and officer corps. Loyalists in Aleppo rally—will Nasser order an invasion to hold Syria or refuse to spill Arab blood?',
    choices: [
      {
        id: 'call_off_syria_ops',
        label: 'Call off military action — Arabs must not fight Arabs (Prestige -250)',
        effectsText: [
          'Prestige -250 · Popularity -15 · Syria leaves the UAR.',
          'Syria becomes independent Republic · Triggers period of soul-searching.',
        ],
        effects: {
          prestigeDelta: -250,
          popularityDelta: -15,
          setFlags: ['syria_seceded'],
          countryUpdates: [
            {
              countryId: 'syria',
              bloc: 'NON_ALIGNED',
              isProtectorate: false,
              hasDefenseTreaty: false,
              hasEconomicTreaty: false,
              stabilityDelta: -1,
              relationDelta: -45,
            },
          ],
        },
      },
      {
        id: 'retake_syria_force',
        label: 'Gather the military and retake Damascus! (Cost $15, Prestige -500)',
        cost: 15,
        effectsText: [
          'Cost $15 · Prestige -500 · Popularity -25 · Syria secedes into civil war.',
          'Pro-Nasser Free Arab Army rises in Syria.',
        ],
        effects: {
          budgetDelta: -15,
          prestigeDelta: -500,
          popularityDelta: -25,
          setFlags: ['syria_seceded', 'syria_civil_conflict'],
          countryUpdates: [
            {
              countryId: 'syria',
              bloc: 'NON_ALIGNED',
              isProtectorate: false,
              hasDefenseTreaty: false,
              hasEconomicTreaty: false,
              stabilityDelta: -3,
              relationDelta: -65,
              guerrilla: { name: 'Free Arab Army', strength: 4, maxStrength: 7, alignment: 'Nasserist' },
            },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_yemen_coup_1962',
    title: 'THE 26 SEPTEMBER REVOLUTION',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'cuba_libre_1959', 'double_front_1959'],
    triggerYear: 1962,
    triggerMonth: 9,
    description:
      'Pro-Nasser officers under Abdullah as-Sallal topple the Mutawakkilite Imam in North Yemen! Riyadh immediately backs Royalist tribes to strangle the infant Yemen Arab Republic. Send Egyptian troops or stay cautious?',
    choices: [
      {
        id: 'intervene_yemen',
        label: 'Dispatch Egyptian expeditionary divisions! (Cost $10, Prestige +50)',
        cost: 10,
        effectsText: [
          'Cost $10 · Prestige +50 · Popularity +4 · North Yemen becomes Republic.',
          'Royalist guerrillas ignite war · Saudi Relations -25 · USA Relations -10.',
        ],
        effects: {
          budgetDelta: -10,
          prestigeDelta: 50,
          popularityDelta: 4,
          setFlags: ['yemen_war_active'],
          countryUpdates: [
            {
              countryId: 'north_yemen',
              government: 'Republic',
              bloc: 'PLAYER',
              hasDefenseTreaty: true,
              relationDelta: 40,
              stabilityDelta: -1,
              hasAlert: true,
              guerrilla: { name: 'Mutawakkilite Royalists', strength: 4, maxStrength: 8, alignment: 'Royalist' },
            },
            { countryId: 'saudi', relationDelta: -25 },
          ],
        },
      },
      {
        id: 'diplomatic_support_yemen',
        label: 'Send advisors and radio support only (Prestige -25)',
        effectsText: ['Prestige -25 · Popularity -3 · Avoids Yemen quagmire.'],
        effects: {
          prestigeDelta: -25,
          popularityDelta: -3,
          countryUpdates: [{ countryId: 'north_yemen', government: 'Republic', relationDelta: 15 }],
        },
      },
    ],
  },
  {
    id: 'evt_double_coups_1963',
    title: 'THE BA’ATHIST COUPS OF 1963',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963'],
    triggerYear: 1963,
    triggerMonth: 3,
    forbidsFlags: ['iraq_in_uar'],
    description:
      'Within one month, Ba’athist and nationalist officers overthrow Qasim in Baghdad and the secessionist regime in Damascus! Delegations from Iraq and Syria fly to Cairo for tripartite unity talks—yet mutual distrust runs deep.',
    choices: [
      {
        id: 'tripartite_unity_talks',
        label: 'Open tripartite federation negotiations! (Prestige +50)',
        effectsText: [
          'Prestige +50 · Iraq & Syria Relations +20 · Popularity +3.',
          'Warning: Ba’athist purges later may still derail unity.',
        ],
        effects: {
          prestigeDelta: 50,
          popularityDelta: 3,
          countryUpdates: [
            { countryId: 'iraq', relationDelta: 20, bloc: 'NON_ALIGNED' },
            { countryId: 'syria', relationDelta: 20 },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_sand_war_1963',
    title: 'THE SAND WAR',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963'],
    triggerYear: 1963,
    triggerMonth: 10,
    description:
      'Border skirmishes between newly independent Algeria and royalist Morocco flare into the Sand War in the Sahara! Ben Bella urgently requests Egyptian armor and advisors.',
    choices: [
      {
        id: 'aid_algeria_sand_war',
        label: 'Back revolutionary Algeria with armor! (Cost $5, Prestige +25)',
        cost: 5,
        effectsText: [
          'Cost $5 · Prestige +25 · Algeria Relations +25 · Morocco Relations -20.',
        ],
        effects: {
          budgetDelta: -5,
          prestigeDelta: 25,
          countryUpdates: [
            { countryId: 'algeria', relationDelta: 25, stabilityDelta: 1 },
            { countryId: 'morocco', relationDelta: -20 },
          ],
        },
      },
      {
        id: 'mediate_sand_war',
        label: 'Mediate ceasefire through the OAU',
        effectsText: ['Prestige +10 · Morocco & Algeria Relations +5.'],
        effects: {
          prestigeDelta: 10,
          countryUpdates: [
            { countryId: 'algeria', relationDelta: 5 },
            { countryId: 'morocco', relationDelta: 5 },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_arab_summit_1964',
    title: 'THE ARAB SUMMIT',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1964,
    triggerMonth: 1,
    description:
      'Arab kings and presidents gather in Cairo to confront Israel’s diversion of Jordan River waters. Rivalries cool temporarily as Cairo unveils the Unified Arab Command and sets the stage for the Palestine Liberation Organization (PLO).',
    choices: [
      {
        id: 'solidarity_summit',
        label: 'Arabs in solidarity against a common enemy! (Prestige +25)',
        effectsText: [
          'Prestige +25 · Popularity +2 · Relations +10 across Arab states.',
        ],
        effects: {
          prestigeDelta: 25,
          popularityDelta: 2,
          setFlags: ['arab_summit_1964_done'],
          countryUpdates: [
            { countryId: 'jordan', relationDelta: 20 },
            { countryId: 'syria', relationDelta: 20 },
            { countryId: 'saudi', relationDelta: 10 },
            { countryId: 'iraq', relationDelta: 10 },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_syria_defense_1966',
    title: 'THE DEFENSE OF SYRIA',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1966,
    triggerMonth: 11,
    forbidsFlags: ['syria_protectorate_blocked'],
    description:
      'A radical Neo-Ba’athist coup in Damascus escalates border clashes with Israel. Moscow urges Cairo to sign a formal defense alliance with Syria to restrain hotheads and deter an Israeli invasion.',
    choices: [
      {
        id: 'sign_syria_defense_pact',
        label: 'Sign a defense pact with Syria! (Prestige +50, Popularity +7)',
        effectsText: [
          'Prestige +50 · Popularity +7 · Syria signs Defense Treaty.',
          'Brings Egypt onto the road toward the 1967 showdown.',
        ],
        effects: {
          prestigeDelta: 50,
          popularityDelta: 7,
          setFlags: ['syria_defense_pact'],
          countryUpdates: [{ countryId: 'syria', hasDefenseTreaty: true, relationDelta: 30 }],
        },
      },
      {
        id: 'refuse_syria_pact',
        label: 'Refuse to be dragged into Damascus’s provocations (Prestige -75)',
        effectsText: ['Prestige -75 · Popularity -10 · Syria Relations -25.'],
        effects: {
          prestigeDelta: -75,
          popularityDelta: -10,
          countryUpdates: [{ countryId: 'syria', relationDelta: -25 }],
        },
      },
    ],
  },
  {
    id: 'evt_khartoum_aid_1967',
    title: 'WE ARE (NOT) ALONE',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 8,
    requiresFlags: ['naksa_occurred'],
    description:
      'At the Khartoum Arab Summit, King Faisal and Nasser clasp hands before cheering crowds. Saudi Arabia, Kuwait, and Libya pledge an annual $280 million subsidy to keep Egypt afloat—marking the rise of petrodollar diplomacy under the "Three Nos."',
    choices: [
      {
        id: 'accept_khartoum_aid',
        label: 'The Arab world has our back! (+$5/month)',
        effectsText: [
          'Arab Aid Income +$5/month · Saudi, Kuwait & Libya Relations +15.',
        ],
        effects: {
          arabAidDelta: 5,
          setFlags: ['khartoum_resolution'],
          countryUpdates: [
            { countryId: 'saudi', relationDelta: 15 },
            { countryId: 'kuwait', relationDelta: 15 },
            { countryId: 'libya', relationDelta: 15 },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_libya_1969',
    title: 'THE 1 SEPTEMBER REVOLUTION',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    triggerYear: 1969,
    triggerMonth: 9,
    description:
      'Libyan Free Officers led by young Captain Muammar Gaddafi overthrow King Idris while he is abroad! Gaddafi idolizes Nasser as a father figure, declaring a Libyan Arab Republic.',
    choices: [
      {
        id: 'welcome_gaddafi',
        label: 'The Arab revolution is not dead! (Prestige +75, Pop +2)',
        effectsText: [
          'Prestige +75 · Popularity +2 · Libya becomes pro-Egypt Republic.',
          'Libya signs Defense & Economic Treaties.',
        ],
        effects: {
          prestigeDelta: 75,
          popularityDelta: 2,
          setFlags: ['gaddafi_in_libya'],
          countryUpdates: [
            {
              countryId: 'libya',
              bloc: 'NON_ALIGNED',
              government: 'Dictatorship',
              hasDefenseTreaty: true,
              hasEconomicTreaty: true,
              relationDelta: 55,
            },
          ],
        },
      },
    ],
  },
  {
    id: 'evt_arab_vp_1970',
    title: 'THE NEXT ARAB VICE PRESIDENT',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1970,
    triggerMonth: 6,
    forbidsFlags: ['naksa_occurred'],
    description:
      'With Egypt triumphant in 1967 or having averted the Naksa, Nasser selects a heavyweight successor as Vice President of the Republic.',
    choices: [
      {
        id: 'vp_sabri',
        label: 'Ali Sabri — architect of Arab socialism',
        effectsText: ['Third World Score -2 · Aligns succession toward Moscow & socialism.'],
        effects: { thirdWorldDelta: -2, setFlags: ['vp_sabri'] },
      },
      {
        id: 'vp_mohieddin',
        label: 'Zakaria Mohieddin — pragmatic reformer',
        effectsText: ['Third World Score -1 · Pragmatic economic opening.'],
        effects: { thirdWorldDelta: -1, setFlags: ['vp_mohieddin'] },
      },
      {
        id: 'vp_assad',
        label: 'Hafez al-Assad — Syrian war hero & unionist',
        effectsText: ['Syria Stability +1 & Neglect -25 · Binds Damascus to Cairo.'],
        effects: {
          setFlags: ['vp_assad'],
          countryUpdates: [{ countryId: 'syria', stabilityDelta: 1, neglectDelta: -25 }],
        },
      },
    ],
  },
  {
    id: 'evt_uar_neglect_intro',
    title: 'EVERY ARAB BROTHER IS MY BROTHER',
    imageVariant: 'briefing',
    requiresFlags: ['uar_3_protectorates'],
    forbidsFlags: ['neglect_explained'],
    description:
      'Managing a sprawling United Arab Republic is becoming unwieldy. Each UAR province now tracks a Provincial Neglect meter (0–100), rising faster in poorer or unstable territories. Send Economic Aid (-5 Neglect per $5) or Speak to the People (-10 Neglect) before Neglect hits 100 and ignites separatist revolts!',
    choices: [
      {
        id: 'one_arab_family',
        label: 'We are all one family — monitor regional Neglect',
        effectsText: ['Provincial Neglect mechanics activated across UAR protectorates.'],
        effects: { setFlags: ['neglect_explained'] },
      },
    ],
  },
  {
    id: 'evt_arab_unity_victory',
    title: 'THE UNIFICATION OF THE ARABS',
    imageVariant: 'warroom',
    requiresFlags: ['arab_unity_achieved'],
    forbidsFlags: ['arab_unity_celebrated'],
    description:
      'From the stormy Atlantic to the shores of the Gulf, the Arab homeland stands united under one single republic! Tens of millions cheer in Cairo, Damascus, Baghdad, Riyadh, and Algiers as the United Arab Republic emerges as a superpower in its own right.',
    choices: [
      {
        id: 'greatest_victory_arabs',
        label: 'The greatest triumph of Arab unity! (Prestige +3000, +$20/mo)',
        effectsText: [
          'Prestige +3000 · Popularity set to 100 · Third World Score set to +10.',
          '+$20/month Union Revenue · Unlocks all Mega-Projects in R&D!',
          'Arab allies become UAR Protectorates.',
        ],
        effects: {
          prestigeDelta: 3000,
          setPopularity: 100,
          setThirdWorld: 10,
          arabAidDelta: 20,
          unlockAllRnD: true,
          expandSphere: 'VICTORY',
          addTraits: ['arab_united'],
          setFlags: ['arab_unity_celebrated'],
        },
      },
    ],
  },
];
