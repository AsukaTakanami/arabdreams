import { HistoricalEvent } from '../types/game';

export const POLICY_EVENTS_B: HistoricalEvent[] = [
  // Policy event 28: Industrial support (Occurs after 2 years of Soviet alignment)
  {
    id: 'evt_soviet_brothers',
    title: 'THE SOVIET BROTHERS',
    imageVariant: 'oil',
    requiresForeignPolicy: 'pro_soviet',
    minPolicyMonths: 24,
    forbidsFlags: ['soviet_brothers_done'],
    description:
      "Our friendship with the Soviets is as strong as steel!\nMoscow is sending advisors to work alongside us in developing a vast range of heavy industry sectors—from energy, metallurgy, and machinery to chemistry and national defense. <br>\nThese advisors brought with them the most advanced technologies available in the Soviet Union, and we truly feel treated as equal partners by our Soviet brothers. <br>\nMore Soviet engineers and equipment have also been sent to help us construct the grand Aswan Dam, a monument to our cooperation. <br>\nThe results of this collaboration are plain for all to see, and even the common man, mistrustful as he is of the foreign Russians and their communist ways, begrudgingly accepts his new comrades. <br> <br>\n\n---> Economic development +25 <br>\n(it will be +50 if your economic policy is Heavy Industrialization) <br>\n---> Aswan Dam progress +5% <br>\n---> Industrial megaprojects progress +5% (if any are present) <br>\n---> Third world score -2",
    choices: [
      {
        id: 'soviet_brothers_ok',
        label: 'Long live Arab-Soviet brotherhood!',
        effectsText: [
          'Development +25 (+50 under Heavy Industrialization) · Aswan & Industrial R&D +5% · Third World -2',
        ],
        effects: {
          developmentDelta: 25,
          thirdWorldDelta: -2,
          setFlags: ['soviet_brothers_done'],
          conditionalOutcomeKey: 'soviet_brothers_boost',
        },
      },
    ],
  },

  // Policy event 29: Legalizing the Communist Party (Occurs after 3 years of Soviet alignment)
  {
    id: 'evt_courting_communists',
    title: 'COURTING THE COMMUNISTS',
    imageVariant: 'briefing',
    requiresForeignPolicy: 'pro_soviet',
    minPolicyMonths: 36,
    forbidsFlags: ['courting_communists_done'],
    description:
      "A high-level delegation, including President Nasser, has just landed in Moscow for another round of courtship with the Soviets. <br>\nThe topics are the same tired ones: economic investment, arms deals, diplomatic support... <br>\nUntil Soviet leader Nikita Khrushchev decided to take the initiative! <br>\nHe asked us: why not legalize the Communist Party? <br>\nThose words had barely come out of the translator's mouth when the whole room fell silent - is this man really serious?",
    choices: [
      {
        id: 'communists_no',
        label: "No, and don't ask us again!",
        effectsText: ['How much vodka were they having?'],
        aftermathTitle: 'A SMALL QUARREL',
        aftermathText:
          "Nasser did not mince his words when he finally spoke. <br>\nThe Communist Party is an internal matter, and we will not allow outsiders to interfere with that. <br>\nWould the Soviets want us to do the same, to ask them to set up a Nasserist party in Moscow? <br>\nKhrushchev was taken aback by Nasser's assertiveness and blamed the little spat on the translator. Moscow has promised to respect boundaries, and the courtship continues! <br> <br>\n\n---> The USSR will be less hostile to you as long as the third world score is below 5 <br>\n---> Third world score +1",
        effects: {
          thirdWorldDelta: 1,
          setFlags: ['courting_communists_done', 'ussr_respects_boundaries'],
        },
      },
      {
        id: 'communists_yes',
        label: 'On second thought... (prestige -50)',
        effectsText: ['The communists will be freed, with all that entails'],
        aftermathTitle: 'A BOUNDARY BREACHED',
        aftermathText:
          "Nasser thought long and hard about it, and finally decided to say yes to the Soviets. <br>\nThe initially silent Egyptian delegation suddenly went hysterical! <br>\nThey begged and pleaded with the President not to push through with it, but his will was iron. <br>\nOnce he was back in Cairo, President Nasser announced the legalization of the Communist Party, much to Moscow's delight! <br>\nThe people, of course, are less enthused by the return of the godless apostates... <br> <br>\n\n---> Prestige -50 and USSR prestige +25 <br>\n---> Popularity -7 <br>\n---> Third world score -3 <br>\n---> The USSR will have a bonus to creating oppositions in your territories, and Soviet oppositions may spontaneously form",
        effects: {
          prestigeDelta: -50,
          ussrPrestigeDelta: 25,
          popularityDelta: -7,
          thirdWorldDelta: -3,
          setFlags: ['courting_communists_done', 'communists_legalized'],
        },
      },
    ],
  },

  // Policy event 30: Joining the COMECON (Occurs after 5 years of Soviet alignment)
  {
    id: 'evt_join_comecon',
    title: 'JOINING THE COMECON?',
    imageVariant: 'briefing',
    requiresForeignPolicy: 'pro_soviet',
    minPolicyMonths: 60,
    forbidsFlags: ['join_comecon_done'],
    description:
      "Our ties with the Soviets have sufficiently deepened for them to give us an invitation to participate in a meeting of the COMECON! <br>\nThere, the various socialist nations coordinate their national economies and specialize their industries. <br>\nHowever, our economy is nowhere near planified enough for us to join as a full member, though we could always join as an observer state. <br>\nIn fact, the Soviet Premier notes, Egypt's 'special location' may be enough for the USSR to make an exception...",
    choices: [
      {
        id: 'comecon_full',
        label: "Let's join the COMECON as a full member! (USSR prestige +50)",
        effectsText: [
          "Relations improve with nations in the Soviet bloc and economic treaties are signed with them. You gain a small bonus to signing economic treaties with people's republics and the third world score decreases sharply",
        ],
        aftermathTitle: 'THE COMECON',
        aftermathText:
          'Egypt was duly welcomed into the socialist family at the latest Comecon meeting! <br>\nNow, we will be able to fully coordinate our economies with those of the Eastern Bloc. <br>\nOur industrialists balk at the first directive for Egypt: make less steel and grow more cotton for the USSR! <br>\nNeedless to say, we will probably ignore most of it... <br> <br>\n\n---> Soviet prestige +50 <br>\n---> Third world score -6 <br>\n---> Signing of economic treaties with Soviet bloc nations, and relations with Soviet bloc nations +2 <br>\n---> You gain a small bonus to signing economic treaties with people\'s republics',
        effects: {
          ussrPrestigeDelta: 50,
          thirdWorldDelta: -6,
          setFlags: ['join_comecon_done', 'comecon_full_member'],
          conditionalOutcomeKey: 'comecon_full_treaties',
        },
      },
      {
        id: 'comecon_observer',
        label: "Let's join the COMECON as an observer (USSR prestige +10)",
        effectsText: [
          'Relations slightly improve with nations in the Soviet bloc and the third world score decreases slightly',
        ],
        aftermathTitle: 'THE COMECON',
        aftermathText:
          "Egypt was invited to observe the latest Comecon meeting! <br>\nOur diplomats and economists note that the system of specialization would not be well-suited for the Egyptian economy, attempting to develop in many different fields. <br>\nStill, it's always good to broaden one's horizon - and the socialist bloc seems to welcome our presence. <br> <br>\n\n---> Soviet prestige +10 <br>\n---> Third world score -2 <br>\n---> Relations with Soviet bloc nations +1",
        effects: {
          ussrPrestigeDelta: 10,
          thirdWorldDelta: -2,
          setFlags: ['join_comecon_done', 'comecon_observer'],
          conditionalOutcomeKey: 'comecon_observer_rel',
        },
      },
      {
        id: 'comecon_decline',
        label: 'We would rather not... (prestige +10)',
        effectsText: ['Independence first!'],
        aftermathTitle: 'JOINING THE COMECON?',
        aftermathText:
          'We politely declined the Soviet offcer. <br>\nThe Comecon is only for fully-collectivized economies that march one hundred percent in lockstep with the USSR, obeying its every whim. <br>\nThat does not sound like a particularly nice fate for Egypt - no thanks! <br> <br>\n\n---> Third world score +2',
        effects: {
          prestigeDelta: 10,
          thirdWorldDelta: 2,
          setFlags: ['join_comecon_done'],
        },
      },
    ],
  },

  // Policy Event 31: No more infitah! (Occurs after joining COMECON full and running infitah)
  {
    id: 'evt_enough_nonsense',
    title: 'ENOUGH NONSENSE!',
    imageVariant: 'warroom',
    requiresFlags: ['comecon_full_member'],
    requiresForeignPolicy: 'pro_soviet',
    requiresEconomicPolicy: 'infitah',
    forbidsFlags: ['enough_nonsense_done'],
    description:
      '"Enough nonsense!" <br>\nThat is how the Soviet First Secretary scolded the Egyptian delegation at the latest Comecon session. <br>\nOur stated economic policy - market liberalization and openness to foreign investment - is completely at odds with socialism. <br>\nOne by one, denunciations are raining down from Eastern Europe, warning us not to continue on the capitalist road. <br>\nCan we still claim to be part of the Soviet bloc?',
    choices: [
      {
        id: 'enough_nonsense_cave',
        label: 'The Soviets know best (prestige -100)',
        effectsText: [
          "Changes your economic policy to 'Light Industrialization' (remember, COMECON wants you to grow more cotton!) <br>\nThird world score decreases further and the 'Infitah' economic policy is now locked as long as you are aligned with the USSR",
        ],
        aftermathTitle: 'THE SOVIETS ARE RIGHT',
        aftermathText:
          "We have to face the facts. <br>\nA commitment has been made to the USSR and the socialist bloc, one not so easily broken. <br>\nIt is time to align our policies with theirs. <br>\nThe doors to Egypt are shut almost immediately and the government will now diligently focus on improving cotton-processing methods, in accordance with the Comecon directive. <br>\nAnyway, we can still make a profit once we sell it to the USSR - so why complain about it? <br> <br>\n\n---> Economic policy is changed to 'Light Industrialization' <br>\n---> Prestige -100, Soviet prestige +100 <br>\n---> Third world score -4 <br>\n---> The 'Infitah' economic policy is locked as long as you are aligned with the Soviets",
        effects: {
          prestigeDelta: -100,
          ussrPrestigeDelta: 100,
          thirdWorldDelta: -4,
          economicPolicy: 'light_industry',
          setFlags: ['enough_nonsense_done', 'infitah_locked_ussr'],
        },
      },
      {
        id: 'enough_nonsense_split',
        label: 'Get lost! (prestige +100)',
        effectsText: [
          "Your foreign policy shifts to 'Positive Neutralism' <br>\nThird world score increases. Naturally, the Soviets will not be pleased",
        ],
        aftermathTitle: 'ENOUGH NONSENSE!',
        aftermathText:
          "'Nonsense' is an apt word to describe what we are going through. <br>\nEgypt is an independent nation with its own economic policy! We stand firm against the Soviet pressure. <br>\nNaturally, we have just been expelled from the Comecon, with all its members calling the Egyptian affair a giant mistake. <br>\nBut, at the very least, we are free, not having to deal with any of Moscow's nonsense. <br> <br>\n\n---> Prestige +100, Soviet prestige -100 <br>\n---> Third world score +4 <br>\n---> Your foreign policy shifts to 'Positive Neutralism' <br>\n---> Relations with Soviet bloc countries -3 and a cancellation of your economic agreements with them",
        effects: {
          prestigeDelta: 100,
          ussrPrestigeDelta: -100,
          thirdWorldDelta: 4,
          foreignPolicy: 'positive_neutralism',
          setFlags: ['enough_nonsense_done'],
          clearFlags: ['comecon_full_member'],
          conditionalOutcomeKey: 'comecon_expelled',
        },
      },
    ],
  },

  // Policy event 32: Islamic socialism (6 years of Soviet alignment)
  {
    id: 'evt_islamic_socialism',
    title: 'AN ISLAMIC SOCIALISM',
    imageVariant: 'briefing',
    requiresForeignPolicy: 'pro_soviet',
    minPolicyMonths: 72,
    forbidsFlags: ['islamic_socialism_done'],
    description:
      'We have always asked the question: how to reconcile socialist thought with Islam? <br>\nOur thinkers at Al-Azhar University are looking to the past and present to find the answer. <br>\nIs zakat (charity), a pillar of Islam, not compatible with socialism? Did the Quran not say that we must give to the poor? (Surah Al-Baqarah 2:271) <br>\nEven Abu Bakr, the first Rightly Guided Caliph, guaranteed everyone in his realm twenty dirhams of income per year. <br>\nTheir teachings are clear: to provide for those in need and to strive for social equality is the mark of a good Muslim.',
    choices: [
      {
        id: 'islamic_socialism_ok',
        label: "All are equal in Allah's eyes (prestige +50)",
        effectsText: ['A new ideology is taking shape'],
        aftermathTitle: 'AN ISLAMIC SOCIALISM',
        aftermathText:
          "We are sending out learning expeditions as far afield as Pakistan, Indonesia, and the USSR to further develop the Islamic socialist thought. <br>\nThe Soviets are also covertly spreading this new ideology throughout the Islamic World. <br>\nSlowly but surely, the professors of Al-Azhar are developing an antidote to the fundamentalist ways of the Muslim Brotherhood and the Saudis. <br> <br>\n\n<i> A new competing ideology, 'Islamic Socialism', appears in three random Middle Eastern countries. <br>\nIt grants the USSR and Egypt (as long as it is Soviet-aligned or pursuing socialism) a bonus to subversive actions, and the USA a malus to subversion. <br>\nAlthough small at first, it will slowly but surely spread throughout the entire Islamic world. </i>",
        effects: {
          prestigeDelta: 50,
          setFlags: ['islamic_socialism_done', 'islamic_socialism_active'],
          conditionalOutcomeKey: 'spawn_islamic_socialism',
        },
      },
    ],
  },

  // Policy event 33: Heavy military (7 years of Soviet alignment)
  {
    id: 'evt_heavyweight_military_ussr',
    title: 'HEAVYWEIGHT MILITARY',
    imageVariant: 'warroom',
    requiresForeignPolicy: 'pro_soviet',
    minPolicyMonths: 84,
    forbidsFlags: ['heavyweight_military_ussr_done'],
    description:
      "The Egyptian army has greatly benefited from our brothers’ assistance in reorganizing it into a modern fighting force. <br>\nOur Arab Republic must defend its vast territory against numerous enemies, and to fulfill this mission, no equipment is too modern - or too heavy!\nT-55s, BTR-50s, MiG-21s, Su-7s, Tu-16s, S-75 Dvina and 9M14 Malyutka missiles, and even some old destroyers! <br>\nOur spending binge is having a terribly large impact on the budget... <br>\nSoon enough, our engineers will be able to reverse-engineer these Soviet arms, hopefully reducing our need for imported weapons. <br> <br>\n\n---> Arms race spending +$5 <br>\n---> Imports +$5 <br>\n---> Third world score -3 <br>\n---> Your military becomes more effective",
    choices: [
      {
        id: 'heavy_military_ussr_ok',
        label: 'Modernize the armed forces with Soviet hardware',
        effectsText: [
          'Arms spendings +$5 · Imports +$5 · Third World -3 · Military competence increased',
        ],
        effects: {
          armsSpendingsDelta: 5,
          thirdWorldDelta: -3,
          militaryDelta: 1,
          setFlags: ['heavyweight_military_ussr_done'],
          conditionalOutcomeKey: 'imports_plus_5',
        },
      },
    ],
  },

  // Policy event 34: Our own military industry! (8 years of Soviet alignment)
  {
    id: 'evt_own_military_industry',
    title: 'A MILITARY INDUSTRY OF OUR OWN',
    imageVariant: 'oil',
    requiresForeignPolicy: 'pro_soviet',
    minPolicyMonths: 96,
    forbidsFlags: ['own_military_industry_done'],
    description:
      'In Moscow, the reluctance to help Egypt establish its own defense industry is rapidly vanishing, as the new leadership seeks to reaffirm the cooperation between our two countries. <br>\nThe Soviets have agreed to help us build a dozen plants to produce licensed weapons. <br>\nWith their assistance, we will be able to partially construct and assemble jet fighters, build light piston aircraft, tanks, submarines, missiles, and small patrol craft.',
    choices: [
      {
        id: 'own_military_deal',
        label: 'Deal! (USSR prestige +100)',
        effectsText: [
          "Arms race spending +$5, imports spending -$5, and the third world score decreases further. Economic development slightly increases and $5 of the Soviet budget is wrapped up in 'aid to Egypt' <br>\nYour military becomes slightly more effective",
        ],
        aftermathTitle: 'A MILITARY INDUSTRY OF OUR OWN',
        aftermathText:
          "We would never say no to our Soviet comrades! <br>\nThe first plant set up is the most modern one, dedicated to the production of the Tayir-as-Sabah, a licensed version of the S-75 Dvina air defense system. <br>\nSoon enough, we will be able to produce our own tanks, planes, and ships! <br> <br>\n\n---> Arms race spending +$5 and imports spending -$5 <br>\n---> Soviet prestige +100 and $5 of its budget is wrapped up in 'aid to Egypt' <br>\n---> Third world score -5 <br>\n---> Economic development +5 <br>\n(it will be +10 if your economic policy is Heavy Industrialization) <br>\n---> Your military becomes slightly more effective",
        effects: {
          armsSpendingsDelta: 5,
          ussrPrestigeDelta: 100,
          thirdWorldDelta: -5,
          developmentDelta: 5,
          militaryDelta: 1,
          setFlags: ['own_military_industry_done'],
          conditionalOutcomeKey: 'own_military_yes_bonus',
        },
      },
      {
        id: 'own_military_no_deal',
        label: 'No deal!',
        effectsText: ["That's your loss..."],
        aftermathTitle: 'A MILITARY INDUSTRY OF OUR OWN',
        aftermathText:
          'Instead of making our own equipment, we are stuck importing it from the Soviets at a very expensive price. <br>\nIn the end, we are still dependent on the Soviets anyway...',
        effects: {
          setFlags: ['own_military_industry_done'],
        },
      },
    ],
  },

  // Policy event 35: Springtime in Prague (Soviet alignment + Prague Spring occurred)
  {
    id: 'evt_autumn_in_prague',
    title: 'AUTUMN IN PRAGUE',
    imageVariant: 'warroom',
    requiresForeignPolicy: 'pro_soviet',
    requiresFlags: ['prague_spring_occurred'],
    forbidsFlags: ['autumn_in_prague_done'],
    description:
      "Soviet tanks have just swarmed into Czechoslovakia! <br>\nThere, its leadership, which once sought a 'socialism with a human face', is now imprisoned or exiled. <br>\nThe entire Western world is outraged at this invasion, and even the communists in Romania are breaking ranks! <br>\n... but what about us? <br>\nOf course, an invasion of a faraway country is of little concern to the common Egyptian, but perhaps we could attempt to re-evaluate our relationship with the USSR by putting out an official stance?",
    choices: [
      {
        id: 'prague_support',
        label: 'The Soviets did the right thing (prestige -75)',
        effectsText: ['Third world score decreases'],
        aftermathTitle: 'AUTUMN IN PRAGUE',
        aftermathText:
          'The Voice of the Arabs was clear: the Czechoslovak rebellion of counterrevolutionaries was soundly crushed by the USSR. <br>\nNow, the Soviets are busy normalizing the situation and saving the country from rapacious imperialism and capitalism. <br>\nAlthough most of the Arabs tuned out the radio once they heard its message, the Soviets were listening: <br>\nAs tokens of their gratitude, they have given us extra loans and some more arms shipments! <br> <br>\n\n---> Third world score -3',
        effects: {
          prestigeDelta: -75,
          thirdWorldDelta: -3,
          setFlags: ['autumn_in_prague_done'],
        },
      },
      {
        id: 'prague_neutral',
        label: 'No comment',
        effectsText: ['And the world moves on'],
        aftermathTitle: 'AUTUMN IN PRAGUE',
        aftermathText:
          "We have our own problems to deal with: besides, where was all the outrage when Israel invaded and occupied Arab territories? <br>\nLet's focus on the issues of the Arab homeland rather than stick our noses into European politics.",
        effects: {
          setFlags: ['autumn_in_prague_done'],
        },
      },
      {
        id: 'prague_condemn',
        label: 'Condemn this brutal invasion! (prestige +75)',
        effectsText: [
          'Third world score increases and you will have a free opportunity to shift foreign policy',
        ],
        aftermathTitle: 'AUTUMN IN PRAGUE',
        aftermathText:
          'The Voice of the Arabs was clear: the Czechoslovak rebellion of anti-imperialists was sadly crushed by the Soviet boot. <br>\nNow, the Russians are rampaging across the country and terrorizing its inhabitants. <br>\nAlthough most of the Arabs tuned out the radio once they heard its message, the Soviets were listening. <br>\nA series of loans was immediately cancelled, as well as some arms shipments... <br> <br>\n\n---> Third world score +5 <br>\n---> You can shift your foreign policy for free',
        effects: {
          prestigeDelta: 75,
          thirdWorldDelta: 5,
          setFlags: ['autumn_in_prague_done', 'free_foreign_policy_switch'],
        },
      },
    ],
  },

  // Policy event 36: Total alignment with the USSR (9 years of Soviet alignment)
  {
    id: 'evt_total_alignment_ussr',
    title: 'TOTAL ALIGNMENT',
    imageVariant: 'warroom',
    requiresForeignPolicy: 'pro_soviet',
    minPolicyMonths: 108,
    forbidsFlags: ['total_alignment_ussr_done'],
    description:
      'A Soviet mission has just landed in Cairo, with General Secretary Leonid Brezhnev at the helm. <br>\nHe is asking a simple thing from us: align our positions on the USSR, and gain more sweet Soviet arms and money. <br>\nThat would of course mean our stance vis-a-vis China and Western Europe would have to change. <br>\nShould we take the leap and join the Soviets fully?',
    choices: [
      {
        id: 'total_alignment_accept',
        label: 'That is acceptable (prestige -250)',
        effectsText: [
          "Third world score drops sharply, and your relations with other countries align to be closer to the USSR's. Both economic development and your military's effectiveness increase slightly",
        ],
        aftermathTitle: 'TOTAL ALIGNMENT',
        aftermathText:
          "It's official! <br>\nThe Egyptian embassy in Beijing, to the greatest surprise of the Chinese, started calling them reckless and dangerous adventurists. Meanwhile, our diplomats in Western Europe denounce the imperialist governments one by one. <br>\nThe Soviets, for their part, have opened up their armory for us: even the most modern Soviet equipment is within our reach! <br>\nIn addition, Moscow is granting even more financial aid to our government. <br>\nIt doesn't take long for everyone else to connect the dots and begin accusing Nasser of being nothing but a Soviet puppet. <br> <br>\n\n---> Prestige -250 and Soviet prestige +150 <br>\n---> Third world score -8 <br>\n---> Your relations with other countries align to be closer to the USSR's <br>\n---> Economic development +5 <br>\n---> Your military becomes slightly more effective",
        effects: {
          prestigeDelta: -250,
          ussrPrestigeDelta: 150,
          thirdWorldDelta: -8,
          developmentDelta: 5,
          militaryDelta: 1,
          setFlags: ['total_alignment_ussr_done'],
          conditionalOutcomeKey: 'align_relations_to_ussr',
        },
      },
      {
        id: 'total_alignment_refuse',
        label: 'We are not puppets for the Soviets to control! (prestige +100)',
        effectsText: [
          "Your foreign policy shifts to 'Positive Neutralism'. Third world score increases sharply",
        ],
        aftermathTitle: 'WE ARE NOT PUPPETS!',
        aftermathText:
          "The Soviet delegation was less than pleased when Nasser gave them the cold shoulder, and cut their visit very short. <br>\nWe will not become Moscow's mouthpieces! <br>\nThe Russians are pulling out all the stops: threatening the end of financial, military, and diplomatic aid... <br>\nThat just makes it easier to split with Moscow - to the Arabs, we have shown the true face of the Soviets to the world! <br>\nEgypt will never bow to godless communism or imperialism draped in a red flag. <br> <br>\n\n---> Prestige +100 <br>\n---> Third world score +7 <br>\n---> Your foreign policy shifts to 'Positive Neutralism'",
        effects: {
          prestigeDelta: 100,
          thirdWorldDelta: 7,
          foreignPolicy: 'positive_neutralism',
          setFlags: ['total_alignment_ussr_done'],
        },
      },
    ],
  },

  // Policy event 37: Egyptian instrumentality project (10 years of Soviet alignment)
  {
    id: 'evt_instrumentality',
    title: 'INSTRUMENTALITY',
    imageVariant: 'warroom',
    requiresForeignPolicy: 'pro_soviet',
    minPolicyMonths: 120,
    forbidsFlags: ['instrumentality_done'],
    description:
      "Through the long years, come sandstorm or drought, flood or fire, we remain at the side of the USSR. <br>\nSoviet influence is skyrocketing: many Egyptians are learning Russian, and the army is practically led by Soviet military advisors. Soviet technicians and engineers work in harmony with Egyptian laborers to build up industries and infrastructure. And, in exchange for Soviet expertise, we export to them our cotton. Our strengths complement their flaws, and vice-versa. <br>\nBut what does that mean for Egypt's independent policies? <br>\nWe are marching in lockstep with the Soviets - every diplomatic move they make, we follow. Every condemnation or commendation they cast, we echo. We have become more pro-Soviet than even the Eastern European countries, all of our own accord! <br>\nThe barriers between our nations have completely broken down. <br> <br>\n\nWe are not a puppet of the USSR. We are something much worse. <br>\nWe are their instrument. <br> <br>\n\n---> Prestige -500 <br>\n---> The Third World score is locked to -10 until you switch foreign policy <br>\n---> Your relations with other countries align to be closer to the USSR's (again) <br>\n---> The Soviets will be considered to control the Suez Canal <br>\n---> The USSR will gain constant prestige per turn as long as Egypt is in the Soviet bloc <br>\n---> It will now cost 1500 prestige to switch foreign policy alignment",
    choices: [
      {
        id: 'instrumentality_ok',
        label: 'We are their instrument...',
        effectsText: [
          'Prestige -500 · Third World locked to -10 · USSR controls Suez & +10 Prestige/turn · Switch cost 1500',
        ],
        effects: {
          prestigeDelta: -500,
          setThirdWorld: -10,
          setFlags: ['instrumentality_done', 'instrumentality_ussr', 'red_canal_active'],
          conditionalOutcomeKey: 'align_relations_to_ussr',
        },
      },
    ],
  },

  // Policy Event 38: American shuttle diplomacy (2 years US alignment IF Israel not USSR, US-Israel ok, Sinai not occupied)
  {
    id: 'evt_shuttle_diplomacy',
    title: 'SHUTTLE DIPLOMACY',
    imageVariant: 'briefing',
    requiresForeignPolicy: 'pro_american',
    minPolicyMonths: 24,
    forbidsTraits: ['sinai_occupied'],
    requiresFlags: ['shuttle_diplomacy_eligible'],
    forbidsFlags: ['shuttle_diplomacy_done'],
    description:
      'Our new American partners have brought with them new diplomatic opportunities as well! <br>\nWe have secretly informed them of our wishes for peace with Israel, and Washington has now gone above and beyond in order to keep it. <br>\nWhile we cannot directly talk with the Israelis (the Arab street would have our heads for that), both sides can air out their grievances to the Americans, who shuttle back and forth between Cairo and Tel-Aviv to facilitate negotiations. <br>\nAlthough it might not lead anywhere in the end, this is a positive step: at least we are finally talking! <br> <br>\n\n---> Relations with Israel +1 <br>\n---> DEFCON +1 <br>\n---> American prestige +25',
    choices: [
      {
        id: 'shuttle_diplomacy_ok',
        label: 'Keep channels open through Washington',
        effectsText: ['Relations with Israel +10 · DEFCON +1 · American prestige +25'],
        effects: {
          defconDelta: 1,
          usaPrestigeDelta: 25,
          setFlags: ['shuttle_diplomacy_done', 'secret_israel_talks'],
          countryUpdates: [{ countryId: 'israel', relationDelta: 10 }],
        },
      },
    ],
  },

  // Policy Event 39: Open up! (3 years US alignment if not running Infitah)
  {
    id: 'evt_open_the_doors',
    title: 'OPEN THE DOORS OF EGYPT!',
    imageVariant: 'oil',
    requiresForeignPolicy: 'pro_american',
    forbidsEconomicPolicy: 'infitah',
    minPolicyMonths: 36,
    forbidsFlags: ['open_the_doors_done'],
    description:
      'Although things with the Americans are proving fruitful, Washington still has some hang-ups with us. <br>\nTheir biggest problem is the fact that they cannot openly invest in the country, and that the Egyptian economy remains under heavy state control. <br>\nAmerica is clear: open the country, stop having it be closed! <br>\nThey are making our decision easier by dangling more financial aid behind that condition.',
    choices: [
      {
        id: 'open_doors_yes',
        label: 'And open it we shall! (prestige -50)',
        effectsText: [
          "Your economic policy shifts to 'Infitah' and your third world score decreases",
        ],
        aftermathTitle: 'THE OPEN DOOR',
        aftermathText:
          'Almost immediately after the U.S. Sixth Fleet made a port call at Alexandria, President Nasser went on television to announce a new economic policy of liberalization and market-oriented reforms. <br>\nTo say the people are skeptical of this new course would be an understatement... <br>\nTo them, it appears we were forced to open up the country at gunpoint! <br>\nBut, at least, we have now gotten a large amount of loans at preferential rates from the USA, IMF, and World Bank, which will be used to develop our industries and purchase arms for our military. <br>\nMeanwhile, investments from American businesses are slowly trickling in. <br> <br>\n\n---> Your economic policy shifts to \'Infitah\' <br>\n---> Popularity -3 <br>\n---> Third world score -4 <br>\n---> Economic development +5 <br>\n---> Your military becomes slightly more effective',
        effects: {
          prestigeDelta: -50,
          popularityDelta: -3,
          thirdWorldDelta: -4,
          developmentDelta: 5,
          militaryDelta: 1,
          economicPolicy: 'infitah',
          setFlags: ['open_the_doors_done'],
        },
      },
      {
        id: 'open_doors_crack',
        label: "Let's crack open the doors a little",
        effectsText: ['Nothing essentially happens'],
        aftermathTitle: 'THE CRACK IN THE DOOR',
        aftermathText:
          "Almost immediately after the U.S. Sixth Fleet made a port call at Alexandria, President Nasser went on television to announce the opening of a special economic zone at Port Said! <br>\nThere, tax and customs exemptions, relaxed labor restrictions, and a strategic location at the mouth of the Suez Canal will surely incentivize American businesses to set up manufacturing operations there! <br>\nIt will remain limited to Port Said, for the average laborer in Helwan and farmer in the Delta has no need for foreign intrusion into their livelihoods. <br>\nUnfortunately, the American economy is still quite competitive, and most businesses find it cheaper to keep their factories in the USA. <br>\nStill, the Port Said SEZ will remain open in the hopes of attracting more investment in the coming years... or decades. <br> <br>\n\n---> Nothing happens - sorry, this isn't the 1980s!",
        effects: {
          setFlags: ['open_the_doors_done'],
        },
      },
      {
        id: 'open_doors_no',
        label: 'What a ridiculous demand! (prestige +50)',
        effectsText: [
          "Your foreign policy shifts to 'Positive Neutralism' and your third world score increases",
        ],
        aftermathTitle: 'THE DOOR REMAINS SHUT',
        aftermathText:
          "Almost immediately after the U.S. Sixth Fleet made a port call at Alexandria, President Nasser went on television to denounce the American attempt to open up Egypt! <br>\nHe accuses Washington of pursuing nothing more than a modern-day imperialist gunboat diplomacy - but this is no longer the time of Western imperialism! <br>\nA large crowd of angry Egyptians immediately began demonstrating at Alexandria's docks, and the Sixth Fleet was forced to end its visit early. <br>\nNaturally, this has caused significant outrage on Capitol Hill, with several senators and congressmen clamoring to find some way to punish Egypt for its intransigence! <br>\nThis is only further proof that the Americans only want to control us. <br> <br>\n\n---> Third world score +4 <br>\n---> Popularity +5 <br>\n---> Your foreign policy shifts to 'Positive Neutralism'",
        effects: {
          prestigeDelta: 50,
          thirdWorldDelta: 4,
          popularityDelta: 5,
          foreignPolicy: 'positive_neutralism',
          setFlags: ['open_the_doors_done'],
        },
      },
    ],
  },

  // Policy Event 40: Anti communist propaganda (4 years US alignment)
  {
    id: 'evt_communism_as_it_really_is',
    title: 'COMMUNISM AS IT REALLY IS',
    imageVariant: 'briefing',
    requiresForeignPolicy: 'pro_american',
    minPolicyMonths: 48,
    forbidsFlags: ['communism_as_it_really_is_done'],
    description:
      'Back in 1954, President Nasser wrote a small pamphlet entitled \'Communism As It Really Is\', detailing his thoughts on that political system. <br>\nNaturally, they are extremely negative. <br> <br>\n\n"The Communists have become machines within the factory of collective production, even though they were once human beings with free will. <br>\nHow far the truth is from the picture given by their propagandists! <br>\nWhat separates us from communism, in the theory of government as in the way of life, is that communism is a religion and we have our own religion. <br>\nWe will not abandon our own religion for that of communism." <br>\n- Gamal Abdel Nasser <br> <br>\n\nThis little pamphlet, ignored in its time, is now being mass-produced with American support and circulates across the whole Middle East! <br> <br>\n\n---> Soviet prestige -25 <br>\n---> The \'Nasserism\' ideological contestation now makes it even harder for the Soviets to undertake subversive actions',
    choices: [
      {
        id: 'anticommunism_ok',
        label: 'Circulate the pamphlet across the Middle East',
        effectsText: ['Soviet prestige -25 · Stronger anti-Soviet deterrence via Nasserism'],
        effects: {
          ussrPrestigeDelta: -25,
          setFlags: ['communism_as_it_really_is_done', 'nasserism_blocks_ussr'],
        },
      },
    ],
  },

  // Policy Event 41: Visit to America (5 years US alignment)
  {
    id: 'evt_coming_to_america',
    title: 'COMING TO AMERICA',
    imageVariant: 'briefing',
    requiresForeignPolicy: 'pro_american',
    minPolicyMonths: 60,
    forbidsFlags: ['coming_to_america_done'],
    description:
      "It is time for President Nasser to prepare his first visit to his American allies. <br>\nOn the agenda are various economic, military, and diplomatic matters. <br>\nWhile he may be a charismatic speaker amongst the Arabs, he will definitely be out of his element delivering an address to the United States Congress. <br>\nWe think that he will only really be able to focus on one topic to impress upon the Americans. <br>\nThis will be a critical moment for our relations, and Nasser's speech will decide whether America defends us with words, weapons, or wads of cash.",
    choices: [
      {
        id: 'america_visit_arms',
        label: 'Let us ask for more military aid',
        effectsText: ['Your military becomes slightly more effective'],
        aftermathTitle: 'COMING TO AMERICA',
        aftermathText:
          "In his speech to the US Congress, Nasser focused on the topic of Egypt's defense. <br>\nWe are on the frontlines against communism in Africa and the Middle East - but our armament leaves much to be desired. <br>\nIf a communist regime were to arise in Libya or Sudan, we cannot guarantee victory. <br>\nNasser took great care not to mention Israel at all in his speech. <br>\nNaturally, this moved the senators and congressmen, who, after the speech, immediately started petitioning their President and drafting a bill calling for more military aid to us! <br>\nWe leave Washington in high spirits - this visit has been a success! <br> <br>\n\n---> Your military becomes slightly more effective",
        effects: {
          militaryDelta: 1,
          setFlags: ['coming_to_america_done'],
        },
      },
      {
        id: 'america_visit_loans',
        label: 'Let us ask for more loans (prestige -20)',
        effectsText: ['Your economic development increases'],
        aftermathTitle: 'COMING TO AMERICA',
        aftermathText:
          "In his speech to the US Congress, Nasser focused on the topic of Egypt's economy. <br>\nIf we are to fight against communism, we must show the superiority of our economic system to the people - but unfortunately, our budget is lacking and we do not have enough money to go around. <br>\nOur grand ambitions of development would be stifled, and a distontented populace could lead to a communist takeover in Egypt. <br>\nWe wouldn't want that, would we? <br>\nNaturally, this moved the senators and congressmen, who, after the speech, immediately started petitioning their President and drafting a bill calling for more loans and financial aid to us! <br>\nWe leave Washington in high spirits - this visit has been a success! <br> <br>\n\n---> Economic development +5",
        effects: {
          prestigeDelta: -20,
          developmentDelta: 5,
          setFlags: ['coming_to_america_done'],
        },
      },
      {
        id: 'america_visit_both',
        label: 'We can ask for both',
        effectsText: ['Do you have enough leverage?'],
        effects: {
          setFlags: ['coming_to_america_done'],
          conditionalOutcomeKey: 'america_visit_both_roll',
        },
      },
      {
        id: 'america_visit_friends',
        label: 'Let us simply reaffirm our friendship (prestige +50)',
        effectsText: ['Words do not arm a military or feed a people'],
        aftermathTitle: 'COMING TO AMERICA',
        aftermathText:
          "In his speech to the US Congress, Nasser focused on the budding US-Egypt relationship. <br>\nHe elaborated on our shared histories - struggling for independence against the British oppressor and striving to keep out imperialism and communism in our backyards - and said that it was only natural that we would become close partners. <br>\nNasser ended the speech by toasting to many more years of cooperation between our two brothers-in-arms! <br>\nHis honeyed words played on the heartstrings of Congross, and all left Capitol Hill feeling a profound feeling of friendship. <br>\nUnfortunately, 'friendship' alone is not magic: it does not fix the military's lack of armaments, nor does it pay off the national debt. We have created a lot of good feelings - but little of substance. <br> <br>\n\n---> Prestige +50 (at least the Americans liked your speech)",
        effects: {
          prestigeDelta: 50,
          setFlags: ['coming_to_america_done'],
        },
      },
    ],
  },

  {
    id: 'evt_coming_to_america_both_yes',
    title: 'COMING TO AMERICA',
    imageVariant: 'briefing',
    requiresFlags: ['america_visit_both_win'],
    forbidsFlags: ['coming_to_america_both_done'],
    description:
      "In his speech to the US Congress, Nasser decided to tie the topics of economic and military aid together. <br>\nTo truly fight against communism, we need both a robust economy and a strong army. <br>\nNasser appealed for both - and got what he wanted. <br>\nIt seems the communist threat really captured the imaginations of the senators and congressmen, who, after the speech, started drafting a bill calling for 'all available methods' to be used to protect Egypt! <br>\nNasser's charisma is felt even across the Atlantic, and the American newspapers are flooded with reports of his spellbinding voice. <br>\nWe leave Washington in high spirits - this visit has been a resounding success! <br> <br>\n\n---> Economic development +5 <br>\n---> Your military becomes slightly more effective",
    choices: [
      {
        id: 'america_both_win_ok',
        label: 'Washington delivers arms and loans!',
        effectsText: ['Economic development +5 · Military competence increased'],
        effects: {
          developmentDelta: 5,
          militaryDelta: 1,
          setFlags: ['coming_to_america_both_done'],
          clearFlags: ['america_visit_both_win'],
        },
      },
    ],
  },

  {
    id: 'evt_coming_to_america_both_no',
    title: 'COMING TO AMERICA',
    imageVariant: 'briefing',
    requiresFlags: ['america_visit_both_lose'],
    forbidsFlags: ['coming_to_america_both_done'],
    description:
      "Nasser's speech to the US Congress was unfortunately seen as meandering and aimless. <br>\nBy casting too wide a net, we failed to capture the senators' and congressmens' imaginations on any of the pressing issues facing us. <br>\nAs soon as the speech was finished, the Congress immediately went back to debating on various domestic problems, with scarcely a mention of us. <br>\nWe leave Washington empty-handed - this visit has been a miserable failure. <br> <br>\n\n---> Prestige -50",
    choices: [
      {
        id: 'america_both_lose_ok',
        label: 'A fruitless journey...',
        effectsText: ['Prestige -50'],
        effects: {
          prestigeDelta: -50,
          setFlags: ['coming_to_america_both_done'],
          clearFlags: ['america_visit_both_lose'],
        },
      },
    ],
  },

  // Policy Event 42: Heavy military (6 years US alignment)
  {
    id: 'evt_heavyweight_military_usa',
    title: 'HEAVYWEIGHT MILITARY',
    imageVariant: 'warroom',
    requiresForeignPolicy: 'pro_american',
    minPolicyMonths: 72,
    forbidsFlags: ['heavyweight_military_usa_done'],
    description:
      "The Egyptian army has greatly benefited from our Yankee friends' assistance in reorganizing it into a modern fighting force. <br>\nOur Arab Republic must defend its vast territory against numerous enemies, and to fulfill this mission, nothing is too modern - or too heavy!\nM48/M60s, Douglas A-4 Skyhawks, MIM-23 Hawk missiles, and a litany of other small arms, and communications and radar equipment. <br>\nOur spending binge is having a terribly large impact on the budget... <br>\nSoon enough, our engineers will be able to reverse-engineer these American arms, hopefully reducing our need for imported weapons. <br> <br>\n\n---> Arms race spending +$5 <br>\n---> Imports +$5 <br>\n---> Third world score -3 <br>\n---> Your military becomes more effective",
    choices: [
      {
        id: 'heavy_military_usa_ok',
        label: 'Re-equip the armed forces with American arms',
        effectsText: [
          'Arms spendings +$5 · Imports +$5 · Third World -3 · Military competence increased',
        ],
        effects: {
          armsSpendingsDelta: 5,
          thirdWorldDelta: -3,
          militaryDelta: 1,
          setFlags: ['heavyweight_military_usa_done'],
          conditionalOutcomeKey: 'imports_plus_5',
        },
      },
    ],
  },

  // Policy Event 43: American cultural victory (7 years US alignment)
  {
    id: 'evt_westoxication',
    title: 'WESTOXICATION',
    imageVariant: 'briefing',
    requiresForeignPolicy: 'pro_american',
    minPolicyMonths: 84,
    forbidsFlags: ['westoxication_done'],
    description:
      "American culture has slowly but surely begun penetrating Egypt. <br>\nMore and more young Egyptians are wearing blue jeans, listening to rock 'n' roll records, and generally viewing the USA as a model to look up to and Egypt's most important ally. <br>\nRevolutionary third-world leadership is mostly forgotten, as the new generation wishes to join the first world instead. <br>\nThe old guard can only watch and judge silently as this slow cultural revolution takes place. <br>\nNaturally, the Muslim Brotherhood is making a big fuss about this being the beginning of a new Jahiliyyah, but even their publications are seeing a noticeable drop of circulation. <br> <br>\n\n---> American prestige +50 <br>\n---> Your prestige -50 <br>\n---> Third world score -5 <br>\n---> Popularity -10 (compared to America, you look lacking) <br>\n---> Muslim Brotherhood opposition -2",
    choices: [
      {
        id: 'westoxication_ok',
        label: 'The youth look Westward',
        effectsText: [
          'USA Prestige +50 · Prestige -50 · Third World -5 · Popularity -10 · Ikhwan -2',
        ],
        effects: {
          usaPrestigeDelta: 50,
          prestigeDelta: -50,
          thirdWorldDelta: -5,
          popularityDelta: -10,
          ikhwanDelta: -2,
          setFlags: ['westoxication_done'],
        },
      },
    ],
  },

  // Policy Event 44: Islamists fighting back (8 years US alignment)
  {
    id: 'evt_islam_fights_back',
    title: 'ISLAM FIGHTS BACK',
    imageVariant: 'warroom',
    requiresForeignPolicy: 'pro_american',
    minPolicyMonths: 96,
    forbidsFlags: ['islam_fights_back_done'],
    description:
      "Not everybody is so enamored by the West's material abundance and spiritual bankruptcy. <br>\nAlthough most trendy young Egyptians in the cities are following Western fashions, a far more disturbing development is happening within the mosques and in the countryside. <br>\nThere, clerics' and imams' preachings are beginning to take on political topics, extremely anti-government and anti-Western in theme. <br>\nAccording to them, the Egyptian government is facilitating the destruction of Islam and morals, replacing them with hollow American consumerism. <br>\nThis is abject nonsense, but the Muslim Brotherhood is gleefully adopting this radical rhetoric, and is slowly gaining ground among the more conservative sections of the populace. <br> <br>\n\n---> Popularity -10 <br>\n---> Muslim Brotherhood opposition +7 <br>\n---> The 'Radical Islam' ideological contestation can appear in your territories",
    choices: [
      {
        id: 'islam_fights_back_ok',
        label: 'Clerics denounce Western decadence in the mosques',
        effectsText: ['Popularity -10 · Ikhwan +7 · Radical Islam spreads in UAR territories'],
        effects: {
          popularityDelta: -10,
          ikhwanDelta: 7,
          setFlags: ['islam_fights_back_done', 'radical_islam_unlocked'],
        },
      },
    ],
  },

  // Policy Event 45: Islamic opposition continues in exile (9 years US alignment)
  {
    id: 'evt_exiled_activist',
    title: 'AN EXILED ACTIVIST',
    imageVariant: 'briefing',
    requiresForeignPolicy: 'pro_american',
    minPolicyMonths: 108,
    forbidsFlags: ['exiled_activist_done'],
    description:
      "Although we continue to imprison and surveil the preachers of Islamist rot at home, they are quickly organizing abroad. <br>\nThe Mukhabarat believes this unlikely Islamic renaissance is being spearheaded by one Said Ramadan, son-in-law of the Muslim Brotherhood's founder and de facto foreign minister. <br>\nAs part of the Brotherhood, he helped set up the Islamic regime in Pakistan and built up centers for exiled Egyptian Islamists in Geneva. <br>\nNow in Munich, he took over a local mosque and dedicated it to spreading the Brotherhood's ideology. <br>\nFrom there, he organizes exiled Brethren and speaks out our government, which he calls corrupt and utterly devoid of morals. <br>\nAmazingly, our American allies are turning a blind eye to this development, claiming that he is fighting against communism! <br> <br>\n\n---> Prestige -50 <br>\n---> Muslim Brotherhood opposition +5",
    choices: [
      {
        id: 'exiled_activist_ok',
        label: 'Said Ramadan rallies the exiled Brethren from Munich',
        effectsText: ['Prestige -50 · Muslim Brotherhood opposition +5'],
        effects: {
          prestigeDelta: -50,
          ikhwanDelta: 5,
          setFlags: ['exiled_activist_done'],
        },
      },
    ],
  },

  // Policy Event 46: The reckoning (10 years of pro-Americanism)
  {
    id: 'evt_nationwide_protests',
    title: 'NATIONWIDE PROTESTS!',
    imageVariant: 'warroom',
    requiresForeignPolicy: 'pro_american',
    minPolicyMonths: 120,
    forbidsFlags: ['nationwide_protests_done'],
    description:
      "Complete chaos has erupted across Egypt! <br>\nSomebody in the Muslim Brotherhood somehow got hold of records detailing our secret negotiations with Israel, from our first tentative steps in the 1950s to the full-blown American-assisted shuttle diplomacy. <br>\nSaid Ramadan, from his Munich base, took the story and ran with it, labeling the Egyptian government as a Zionist one and calling on all true Muslims to overthrow it! <br>\nNow, protests and riots have engulfed the cities, with a mob of tens of thousands descending on the presidential palace to fulfill Ramadan's demands! <br>\nThe government, taken by surprise, is effectively paralyzed and can do little more but spread conspiracy theories that the KGB and the British are somehow behind all this. <br>\nOnly President Nasser will be able to find a way out now.",
    choices: [
      {
        id: 'reckoning_resign',
        label: 'We are finished (end game)',
        effectsText: ['President Nasser resigns and the game ends'],
        aftermathTitle: 'THE RESIGNATION OF GAMAL ABDEL NASSER',
        aftermathText:
          "President Nasser announced to the world that he would be resigning, effective immediately, on a televised address. <br>\nAlthough this would have been the occassion for a long and winding speech, it seems the President lost all heart at the sight of the crowds outside his palace. <br>\nOnce the star of the Arabs, he leaves the presidency hated by vast swathes of the Islamic world. <br>\nA collective government of Free Officers is now attempting to right the ship, but the Israel leaks were very clear: every single member of Nasser's government is complicit. <br>\nA new and dark chapter of Egypt's history is about to be written - but Gamal Abdel Nasser, on his way to exile in America, will not be there to see it.",
        effects: {
          setFlags: ['nationwide_protests_done', 'nasser_passed'],
          endGameStatus: 'DEFEAT',
          endGameTitle: 'THE RESIGNATION OF GAMAL ABDEL NASSER',
          endGameReason:
            'Gamal Abdel Nasser resigned amid nationwide protests over the leaked Israeli talks.',
        },
      },
      {
        id: 'reckoning_shoot',
        label: 'Soldiers, officers, start shooting! (prestige -500)',
        effectsText: [
          'The consequences of this action will probably make you wish you ended the game',
        ],
        aftermathTitle: 'BLOOD ON THE NILE',
        aftermathText:
          "To say the Nasser government reacted badly to the nationwide chaos would be an understatement. <br>\nSoldiers and police began to shoot without warning or discrimination into the crowds, turning peaceful protest to riot and riot to battle. <br>\nThose who still remained (often including the unlucky people who were outside at the wrong time) were beaten with batons, detained and sent to sprawling prison facilities like Abu Zabaal, where torture and deprivation rule. <br>\nA strict curfew is now in place to stop a repeat of the protests, enforced by rifles and bullets. <br>\nThe entire world is outraged at these atrocious acts! <br>\nTo the Muslim Brotherhood - no, the entire Islamic world - this is simply proof that the Egyptian government is totally beholden to Zionism. <br> <br>\n\n---> Prestige -500 <br>\n---> Your popularity is set to 5 <br>\n---> -$50 <br>\n---> Your societal policy is set to 'Dying Dream' <br>\n---> Muslim Brotherhood opposition +10 <br>\n---> Relations with every country in the Islamic world -4 <br>\n---> Stability of your protectorates -4 <br>\n---> Nasser has become discredited",
        effects: {
          prestigeDelta: -500,
          setPopularity: 5,
          budgetDelta: -50,
          societyPolicy: 'dying_dream',
          ikhwanDelta: 10,
          addTraits: ['discredited'],
          setFlags: ['nationwide_protests_done'],
          conditionalOutcomeKey: 'reckoning_crackdown_effects',
        },
      },
      {
        id: 'reckoning_attack_israel',
        label: 'Mobilize the army and attack Israel!',
        effectsText: [
          "They don't like peace with Israel? We'll give them a war then!",
        ],
        effects: {
          setFlags: ['nationwide_protests_done'],
          conditionalOutcomeKey: 'operation_fajr_usa_roll',
        },
      },
    ],
  },

  // Case 1: Army coups Nasser
  {
    id: 'evt_operation_fajr_coup',
    title: 'OPERATION FAJR',
    imageVariant: 'warroom',
    requiresFlags: ['fajr_coup_pending'],
    forbidsFlags: ['operation_fajr_coup_done'],
    description:
      'We must change the subject - if the people are up in arms because of our secret negotiations, then perhaps a swift strike will give them pause. <br>\nOf course, that would end any semblance of lasting peace between us and Israel, and also ruin our relations with the United States. <br>\nThe Free Officers are hard at work drafting a master plan for the coming operation. <br>\nOperation Fajr (Dawn) calls for a strike on Israeli airfields, destroying the Israeli air force, and then following up with strategic bombing of ports and cities. After that, the Egyptian armies will invade Israel and cut the country in half in a thrust through the Negev desert. <br>\nWhile Israel may have superior equipment, we can catch the IDF off balance using the element of surprise and deal a crippling blow. <br>\nEvery available unit that isn\'t on anti-riot missions has been called up, and the valiant soldiers of the Egyptian army are surely already on their way to the staging points. <br> <br>\n\n... hang on! Why are there tanks rolling towards the presidential palace?',
    choices: [
      {
        id: 'fajr_coup_dots',
        label: '...',
        effectsText: ['Tanks surround the presidential palace'],
        effects: {
          setFlags: ['operation_fajr_coup_done'],
          clearFlags: ['fajr_coup_pending'],
          triggerNextEventId: 'evt_second_egyptian_revolution',
        },
      },
    ],
  },

  {
    id: 'evt_second_egyptian_revolution',
    title: 'THE SECOND EGYPTIAN REVOLUTION',
    imageVariant: 'warroom',
    requiresFlags: ['operation_fajr_coup_done'],
    forbidsFlags: ['second_egyptian_rev_done'],
    description:
      'Armed soldiers just burst into the room where the government was meeting! <br>\nThey proceeded to take Nasser and the rest of the Free Officers prisoner, announcing on radio that a \'new Egypt\' has risen! <br>\nIslamist political prisoners are released en masse, including the Muslim Brothers\' general guide, Hassan Al-Hudaybi, who was carried away by a cheering crowd chanting "Allahu Akbar!" the moment he stepped out of jail. <br>\nHe is joined by a multitude of exiled Islamist activists returning home - like Said Ramadan, whose plane just landed in the Cairo airport. <br>\nThe new regime announces free elections to be held in six months, but already, the Muslim Brotherhood is fast gaining steam, and the more militant among their ranks are calling to \'finish\' the revolution. <br> <br>\n\nAs for Nasser and his \'Free Officers\'? <br>\nThey are to receive the same punishment they handed out so liberally while in power: a show trial and a speedy execution.',
    choices: [
      {
        id: 'second_rev_end',
        label: 'The Free Officers fall before the Second Revolution',
        effectsText: ['Game Over'],
        effects: {
          setFlags: ['second_egyptian_rev_done', 'nasser_passed'],
          endGameStatus: 'DEFEAT',
          endGameTitle: 'THE SECOND EGYPTIAN REVOLUTION',
          endGameReason:
            'The army and Islamist movement toppled Nasser’s government during Operation Fajr.',
        },
      },
    ],
  },

  // Case 2 & 3: Operation Fajr War
  {
    id: 'evt_operation_fajr_usa',
    title: 'OPERATION FAJR',
    imageVariant: 'warroom',
    requiresFlags: ['fajr_war_pending'],
    forbidsFlags: ['operation_fajr_usa_done'],
    description:
      'We must change the subject - if the people are up in arms because of our secret negotiations, then perhaps a swift strike will give them pause. <br>\nOf course, that would end any semblance of lasting peace between us and Israel, and also ruin our relations with the United States. <br>\nThe Free Officers are hard at work drafting a master plan for the coming operation. <br>\nOperation Fajr (Dawn) calls for a strike on Israeli airfields, destroying the Israeli air force, and then following up with strategic bombing of ports and cities. After that, the Egyptian armies will invade Israel and cut the country in half in a thrust through the Negev desert. <br>\nWhile Israel may have superior equipment, we can catch the IDF off balance using the element of surprise and deal a crippling blow. <br>\nEvery available unit that isn\'t on anti-riot missions has been called up, and the valiant soldiers of the Egyptian army are surely already on their way to the staging points, confident in their victory. <br> <br>\n\nIt is time to launch the attack on Israel!',
    choices: [
      {
        id: 'fajr_usa_attack',
        label: 'It has been a long time, oh my weapon!',
        effectsText: ['Victory is in our sights!'],
        effects: {
          setFlags: ['operation_fajr_usa_done'],
          clearFlags: ['fajr_war_pending'],
          conditionalOutcomeKey: 'fajr_usa_strike_roll',
        },
      },
    ],
  },

  {
    id: 'evt_barakah_usa',
    title: 'BARAKAH',
    imageVariant: 'warroom',
    requiresFlags: ['barakah_usa_pending'],
    forbidsFlags: ['barakah_usa_done'],
    description:
      "The aerial operations were a complete success and the Israeli Air Force has been practically obliterated! <br>\nOur newfound air supremacy was quickly exploited and strategic bombing targeting cities, ports, and military bases began, as well as the Negev Nuclear Center to prevent Israel from gaining any nuclear weapons. <br>\nThe Egyptian army is quickly descending on the stunned IDF forces who just hours before had zero expectation of a coming war. <br>\nIsrael is calling for the superpowers' help and large amounts of condemnations are pouring down from Moscow and Washington. <br>\nWe are pushing deep into Israel: can our shame be wiped away?",
    choices: [
      {
        id: 'barakah_usa_yalla',
        label: 'Yalla!',
        effectsText: ['Truly you are blessed by Allah!'],
        effects: {
          setFlags: ['barakah_usa_done', 'samson_usa_pending'],
          clearFlags: ['barakah_usa_pending'],
          triggerNextEventId: 'evt_samson_usa',
        },
      },
    ],
  },

  {
    id: 'evt_samson_usa',
    title: 'THE SAMSON OPTION',
    imageVariant: 'warroom',
    requiresFlags: ['samson_usa_pending'],
    forbidsFlags: ['samson_usa_done'],
    description:
      "The sight of a mushroom cloud blossoming over the Sinai desert has brought Egyptian offensive operations to a complete halt. <br>\nIt seems that we were too late to stop Israel from gaining nuclear weapons. <br>\nThe High Command has lost all its bearings: where will the next bomb fall? On Cairo? The Aswan Dam? Perhaps a tactical strike on our spearheads? Arab leaders in a state of panic declared an immediate ceasefire on the front while the furious superpowers attempt to restrain both sides and call for peace. <br>\nWith this revelation, it seems that we will never be able to defeat Israel through conventional means: not even the most hawkish leader wants a nuclear bomb on their capital. <br>\nStill, we have well and truly cast away the Islamists' plot: the protests in the streets turned to spontaneous celebrations on hearing news of miltiary victories in Israel, and with a nuclear detonation in our lands, no one can truly believe we are Zionist agents. <br> <br>\n\n---> Prestige +400 <br>\n---> Popularity of Nasser +10 and third world score +3 <br>\n---> Israel's nuclear weapons are revealed <br>\n---> DEFCON -4 <br>\n---> If the West Bank is under Israeli occupation, it is released <br>\n---> Muslim Brotherhood opposition -10 <br>\n---> Your foreign policy shifts to 'Aggressive Anti-Imperialism' <br>\n---> Relations increase with Arab states",
    choices: [
      {
        id: 'samson_usa_ok',
        label: 'A nuclear ceasefire arrests the advance',
        effectsText: [
          'Prestige +400 · Popularity +10 · Third World +3 · DEFCON -4 · Ikhwan -10 · Aggressive Anti-Imperialism',
        ],
        effects: {
          prestigeDelta: 400,
          popularityDelta: 10,
          thirdWorldDelta: 3,
          defconDelta: -4,
          ikhwanDelta: -10,
          foreignPolicy: 'aggressive_anti_imperialism',
          addTraits: ['nerves_of_steel'],
          setFlags: ['samson_usa_done', 'israel_nukes_revealed'],
          clearFlags: ['samson_usa_pending'],
          conditionalOutcomeKey: 'samson_option_fallout',
        },
      },
    ],
  },

  {
    id: 'evt_nakba_usa',
    title: 'NAKBA',
    imageVariant: 'warroom',
    requiresFlags: ['nakba_usa_pending'],
    forbidsFlags: ['nakba_usa_done'],
    description:
      "When our air forces reached the enemy airfields in order to knock out the IAF, they were met with a hail of bullets: the Israelis had already scrambled their fighters! <br>\nInstead of surpising our adversaries, we were the ones to be shocked and our attack waves were soon destroyed. <br>\nWith their newfound aerial supremacy, Israel started bombing our demoralized land force: our units ended up retreating from the border to more defensive positions. <br>\nNow, Israel is preparing for an offensive on all fronts, and many are doubtful whether we can endure the imminent blow. <br> <br>\n\n---> The result of the Israeli offensive will be known next month",
    choices: [
      {
        id: 'nakba_usa_wait',
        label: 'Brace the lines for the Israeli counteroffensive',
        effectsText: ['The decisive battle follows next month'],
        effects: {
          setFlags: ['nakba_usa_done', 'nakba_usa_month2_wait'],
          clearFlags: ['nakba_usa_pending'],
        },
      },
    ],
  },

  {
    id: 'evt_naksa_usa',
    title: 'AN-NAKSA',
    imageVariant: 'warroom',
    requiresFlags: ['naksa_usa_pending'],
    forbidsFlags: ['naksa_usa_done'],
    description:
      "After six days of torture, the dust has finally settled over the battlefield. <br>\nThe Egyptian military has practically ceased to exist; the IDF's advance has suceeded on all fronts. We have taken 20,000 casualties - the Zionists have lost less than a thousand! <br>\nIsrael has now seized the entire Sinai peninsula, including the Gaza Strip. <br> <br>\n\nTo the Arabs and the Muslims, this is the confirmation that our government is ineffective, corrupt, and has been totally compromised by Israel. <br>\nThe anti-Zionist protests and riots in the streets of Egypt have just devolved into huge battles, with any attempt of containing them long-forgotten. <br>\nWe must be frank: the entire nation has completely collapsed...",
    choices: [
      {
        id: 'naksa_usa_over',
        label: "It's over... (-$50 / prestige -3000)",
        effectsText: ['There is no coming back from this.'],
        effects: {
          budgetDelta: -50,
          prestigeDelta: -3000,
          setPopularity: 0,
          addTraits: ['sinai_occupied', 'discredited'],
          setFlags: ['naksa_usa_done', 'naksa_occurred', 'zero_popularity_coup'],
          clearFlags: ['naksa_usa_pending'],
        },
      },
    ],
  },

  {
    id: 'evt_barakah_usa_2',
    title: 'BARAKAH',
    imageVariant: 'warroom',
    requiresFlags: ['barakah_usa_2_pending'],
    forbidsFlags: ['barakah_usa_2_done'],
    description:
      "The IDF offensive was soundly defeated in the face of stiff Egyptian resistance! <br>\nDespite the destruction of our air force, we managed to hold out and drive the invader back! <br>\nNow, the entire Egyptian army is quickly counterattacking the stunned IDF forces who just hours before were so convinced of their victory. <br>\nIsrael is calling for the superpowers' help but they do not get any: after all, it was them who struck first. <br>\nWe are pushing deep into Israel: can our shame be wiped away?",
    choices: [
      {
        id: 'barakah_usa_2_yalla',
        label: 'Yalla!',
        effectsText: ['Truly you are blessed by Allah!'],
        effects: {
          setFlags: ['barakah_usa_2_done', 'samson_usa_pending'],
          clearFlags: ['barakah_usa_2_pending'],
          triggerNextEventId: 'evt_samson_usa',
        },
      },
    ],
  },

  // Policy Event 47: Media center of the Arab World (2 years of Pan-Arabism)
  {
    id: 'evt_arab_media_center',
    title: 'THE BEATING HEART OF THE ARAB WORLD',
    imageVariant: 'briefing',
    requiresForeignPolicy: 'pan_arabism',
    minPolicyMonths: 24,
    forbidsFlags: ['arab_media_center_done'],
    description:
      'Egypt has always been at the center of Arab culture, but the government\'s recent promotion of pan-Arabism has brought things into overdrive. <br>\nCairo, the "Hollywood on the Nile", supports a cinematic industry in the midst of a golden era. The likes of Fateh Hamama, Soad Hosny, Shadia, Salah Zulfikar, Mahmoud Zulfikar, Shoukri Sarhan, Youssef Chahine and more have become household names across the Arab homeland. <br>\nIn music, Egypt is unmatched: the patriotic strains of Mohammed Abdel Wahab and Mohamed Fawzi, as well as the popular tunes of Abel Halim Hafez, are all broadcasted by Radio Cairo. <br>\nOf course, the eternal Umm Kulthum, "Star of the Orient", has become a national icon in Egypt and the entire Middle East. Even President Nasser schedules his speeches as to not interfere with Umm Kulthum\'s performances. <br>\nAlthough this might not provide much political benefit, Egyptian culture has become dominant from the Atlantic to the Gulf, and will surely help with uniting the Arabs into a singular cultural identity. <br> <br>\n\n---> Prestige +250',
    choices: [
      {
        id: 'arab_media_center_ok',
        label: 'Egypt’s cinema and music echo across the Arab World',
        effectsText: ['Prestige +250'],
        effects: {
          prestigeDelta: 250,
          setFlags: ['arab_media_center_done'],
        },
      },
    ],
  },

  // Policy Event 48: Switch from Aggressive Anti-Imperialism?
  {
    id: 'evt_final_retreat_colonialists',
    title: 'THE FINAL RETREAT OF THE COLONIALISTS',
    imageVariant: 'briefing',
    requiresForeignPolicy: 'aggressive_anti_imperialism',
    requiresFlags: ['arabic_colonies_gone'],
    forbidsFlags: ['final_retreat_colonialists_done'],
    description:
      "From the shores of Algiers to the sands of Abu Dhabi, from the port of Aden to the far-flung Mauritanian territories, Europe is in full retreat! <br>\nThe hurried exit of the last European army from the Arab homeland is celebrated by the millions of free people across Africa, Asia, and America. We have cast down the banners of colonialism for good! <br> <br>\n\n---> Popularity +10 and prestige +500 <br> <br>\n\nNow that Western imperialism has seemingly been dealt a death blow, perhaps it could be time for a change in our foreign policy course?",
    choices: [
      {
        id: 'retreat_neutralism',
        label: "Let's push for more cooperation within the unaligned bloc",
        effectsText: ["Your foreign policy switches to 'Positive Neutralism'"],
        aftermathTitle: 'THE FINAL RETREAT OF THE COLONIALISTS',
        aftermathText:
          'With the West utterly defeated and the unaligned world ascendant, we should strive for cooperation between our fellow third-world nations. <br>\nIf we stick together, we will be able to deal with the East and the West - now humbled - as equals. <br>\nPerhaps in time, we may even be able to mediate between the two diametrically opposed blocs, for the benefit of the whole world. <br> <br>\n\n---> Your foreign policy switches to \'Positive Neutralism\'',
        effects: {
          popularityDelta: 10,
          prestigeDelta: 500,
          foreignPolicy: 'positive_neutralism',
          setFlags: ['final_retreat_colonialists_done'],
        },
      },
      {
        id: 'retreat_arabism',
        label: "Let's push for unity within the Arab homeland",
        effectsText: ["Your foreign policy switches to 'Pan-Arabism"],
        aftermathTitle: 'THE FINAL RETREAT OF THE COLONIALISTS',
        aftermathText:
          "With the West utterly defeated and the Arabs ascendant, it is time to begin the process of uniting our disparate lands! <br>\nThese borders, drawn by the same imperialists the Arab people have forced out, must be dissolved while we still possess revolutionary momentum. <br>\nOur homeland will be one, great, and free, from the Atlantic to the Gulf! <br> <br>\n\n---> Your foreign policy switches to 'Pan-Arabism'",
        effects: {
          popularityDelta: 10,
          prestigeDelta: 500,
          foreignPolicy: 'pan_arabism',
          setFlags: ['final_retreat_colonialists_done'],
        },
      },
      {
        id: 'retreat_africanism',
        label: "Let's push for unity of the African countries",
        effectsText: ["Your foreign policy switches to 'Pan-Africanism"],
        aftermathTitle: 'THE FINAL RETREAT OF THE COLONIALISTS',
        aftermathText:
          "With the West utterly defeated, it is time to begin cooperating with our African brothers. <br>\nAs overt colonialism begins its retreat from a continent finally breathing free, its newly-independent nations will need our guidance to prosper and succeed. <br>\nOnly unity between the Africans - if not political, then in action - can save them from becoming subservient yet again to Western interests. <br> <br>\n\n---> Your foreign policy switches to 'Pan-Africanism'",
        effects: {
          popularityDelta: 10,
          prestigeDelta: 500,
          foreignPolicy: 'pan_africanism',
          setFlags: ['final_retreat_colonialists_done'],
        },
      },
      {
        id: 'retreat_vigilant',
        label: 'We must still remain vigilant! (prestige +10)',
        effectsText: ['Third world score +10'],
        aftermathTitle: 'THE FINAL RETREAT OF THE COLONIALISTS',
        aftermathText:
          'The West has been dealt a great blow but this is no time to rest on our laurels - we must continue our vigilance! <br>\nAlready, the Americans are attempting to insert themselves into Middle Eastern affairs, like the British and French before them. <br>\nMeanwhile, colonialism continues on the rest of the African continent - and within the Arab homeland, Israel is basically a colonial force in itself. <br>\nRadio Cairo continues its denunciations, in a hundred different languages, of London, Paris, Washington, Tel-Aviv, and increasingly even Moscow - and across the oppressed world, millions of people find hope and ignite fire in their hearts. <br>\nAfter all, these are no mere empty threats: the Arab revolution proves that anybody can cast off the shackles of imperialism and colonialism! <br> <br>\n\n---> Third world score +10',
        effects: {
          popularityDelta: 10,
          prestigeDelta: 510,
          thirdWorldDelta: 10,
          setFlags: ['final_retreat_colonialists_done'],
        },
      },
    ],
  },

  // Policy Event 49: Switch from Land Redistribution? (10 years)
  {
    id: 'evt_land_reform_working',
    title: 'IS LAND REFORM WORKING?',
    imageVariant: 'briefing',
    requiresEconomicPolicy: 'land_redistribution',
    minPolicyMonths: 120,
    forbidsFlags: ['land_reform_stalled'],
    description:
      "Although the land reform continues at full speed, it is beginning to run into unassailable walls. <br>\nYields have increased, but poverty seems to remain the same as ever. <br>\nThe reform programs prioritized redistribution to sharecroppers with the necessary skills to cultivate plots of land, while those who were landless before the reforms only received a tiny portion. <br>\nNot like those who did receive a large plot of land fare any better: they are mandated to sell to the government agricultural cooperatives at low prices, effectively losing up to 40% of the value of their crop. Some are even beginning to regret taking ownership of their lands! <br>\nWe have replaced the predatory landlords, but have we really progressed, or is the government beginning to turn into just another landlord? <br> <br>\n\n---> The 'Land Redistribution' policy will no longer increase economic development (you should probably switch that now)",
    choices: [
      {
        id: 'land_reform_stalled_ok',
        label: 'Acknowledge the agrarian bottleneck',
        effectsText: ['Land Redistribution no longer raises economic development'],
        effects: {
          setFlags: ['land_reform_stalled'],
        },
      },
    ],
  },

  // Policy Event 50: Stagnating economy causes disillusioned society (4 years stagnation if not Dying Dream)
  {
    id: 'evt_stagnation_society',
    title: 'A DREAM CRUSHED UNDER STAGNATION',
    imageVariant: 'warroom',
    requiresEconomicPolicy: 'economic_stagnation',
    forbidsSocietyPolicy: 'dying_dream',
    minPolicyMonths: 48,
    forbidsFlags: ['stagnation_society_done'],
    description:
      "As the people slowly begin to get used to living with inefficiency and stagnation, a question is slowly beginning to take shape in their minds. <br>\nWhat is the point of making revolution, uniting the Arabs, resisting imperialism, and all those empty words, when one is struggling to put food on the table? <br>\nInequality still rules despite our promises: Cairo's outskirts are slowly descending into slums, while the rural areas, still stuck in poverty, are feeling stifled by government over-centralization. <br>\nOur regional ambitions, including ballooning military spending, cannot be understood by a people who want us to focus on Egypt's problems first. <br>\nRather than look forward to a bright future that seems further and further away, the students can only rail against their dreary present. Issues such as the government suppression of political, intellectual, and cultural opposition, once firmly in the background during happier times, have now come to the forefront. <br> <br>\n\nPresident Nasser's name is slowly turning into mud, and everybody knows it. <br>\nThere is no turning back now. <br> <br>\n\n---> Your societal policy is now 'Dying Dream'",
    choices: [
      {
        id: 'stagnation_society_ok',
        label: 'There is no turning back now',
        effectsText: ["Society Policy shifts to 'Dying Dream'"],
        effects: {
          societyPolicy: 'dying_dream',
          setFlags: ['stagnation_society_done'],
        },
      },
    ],
  },

  // Policy event 51: Government crackdowns (1 year of Militarized Society)
  {
    id: 'evt_order_reigns_egypt',
    title: 'ORDER REIGNS IN EGYPT',
    imageVariant: 'warroom',
    requiresSocietyPolicy: 'militarized_society',
    minPolicyMonths: 12,
    forbidsFlags: ['order_reigns_egypt_done'],
    description:
      'The government and military are pursuing a savage crackdown on subversive elements. <br>\nThe screws are only getting tighter - now, simple membership of an opposition faction constitutes a crime against the Revolution: <br>\nWafdists, communists, and Muslim Brethren alike are not spared. <br>\nJails are packed with political prisoners and torture is not uncommon. The Abu Zaabal prison camp will have to be expanded even further. <br>\nIs it dictatorial? Perhaps, but Egypt needs a dictator at this stage of the revolution, a strong leader to push the nation forward. <br> <br>\n\n---> Prestige -50 <br>\n---> Muslim Brotherhood opposition -5 <br>\n---> Protests against Nasser will become less common',
    choices: [
      {
        id: 'order_reigns_ok',
        label: 'Tighten security across the Republic',
        effectsText: ['Prestige -50 · Ikhwan -5 · Anti-Nasser protests suppressed'],
        effects: {
          prestigeDelta: -50,
          ikhwanDelta: -5,
          setFlags: ['order_reigns_egypt_done', 'protests_suppressed'],
        },
      },
    ],
  },

  // Policy event 52: Military corruption (5 years of Militarized Society)
  {
    id: 'evt_officers_club',
    title: "OFFICERS' CLUB",
    imageVariant: 'warroom',
    requiresSocietyPolicy: 'militarized_society',
    minPolicyMonths: 60,
    forbidsFlags: ['officers_club_done'],
    description:
      "The constant prioritization given to the military has not led to improvements - on the contrary... <br>\nA corrupt clique of generals is being cultivated under Field Marshal Amer. <br>\nMore loyal to the Marshal than to the state, they spend their time partying and gambling at the Gezira Sporting Club. <br>\nThey care little for training their troops or condudcting exercises - and hardly conform to the army's physical standards themselves... <br>\nThey also collect kickbacks and award fake contracts in order to make money. <br>\nThe whole military is sinking - and as for President Nasser? He simply looks the other way... <br> <br>\n\n---> Corruption +$5 <br>\n---> Your military will be less effective",
    choices: [
      {
        id: 'officers_club_ok',
        label: 'Amer’s clique tightens its grip over the High Command',
        effectsText: ['Corruption +$5 · Military effectiveness reduced'],
        effects: {
          corruptionDelta: 5,
          militaryDelta: -1,
          setFlags: ['officers_club_done'],
        },
      },
    ],
  },

  // Policy event 53: Deep state time (10 years of Militarized Society)
  {
    id: 'evt_metastasis',
    title: 'METASTASIS',
    imageVariant: 'warroom',
    requiresSocietyPolicy: 'militarized_society',
    minPolicyMonths: 120,
    forbidsFlags: ['metastasis_done'],
    description:
      "The corrupt generals, unsullied by opposition, continue building their own clique. <br>\nWith the help of intelligence head Salah Nasr, they craft a separate fiefdom loyal only to themselves and get involved in increasingly corrupt ventures like the drug trade. <br>\nIn fact, one can say that two Egypts have been created - one on the surface, shown to the outside world, under Nasser, and another utterly unscrupulous one under the new officers: this world of clubs and parties is totally unknown to Nasser. <br>\nMost Egyptians, however, know and disapprove completely of the hedonism of the officers' clique. <br>\nThis also denies Nasser the knowledge of important developments within the military: the so-called new 'Free Officers' consider themselves above the law and certainly care very little for military discipline or training their troops... <br>\nHow could the bright promises of the Egyptian revolution have degenerated like this? <br> <br>\n\n---> Prestige -200 <br>\n---> Popularity -20 <br>\n---> Your society policy shifts to 'Military Deep State'",
    choices: [
      {
        id: 'metastasis_ok',
        label: 'Two Egypts emerge beneath the state',
        effectsText: ["Prestige -200 · Popularity -20 · Society Policy shifts to 'Military Deep State'"],
        effects: {
          prestigeDelta: -200,
          popularityDelta: -20,
          societyPolicy: 'military_deep_state',
          setFlags: ['metastasis_done'],
        },
      },
    ],
  },

  // Policy event 54: Disillusioned people (2 years of Dying Dream)
  {
    id: 'evt_lose_your_illusions',
    title: 'LOSE YOUR ILLUSIONS',
    imageVariant: 'warroom',
    requiresSocietyPolicy: 'dying_dream',
    minPolicyMonths: 24,
    forbidsFlags: ['lose_your_illusions_done'],
    description:
      "The once-charismatic President Gamal Abdel Nasser is seeing his standing among the people collapse. <br>\nAll across Egypt, it seems a spell has broken: instead of listening to Nasser's speeches on the radio or cheering his motorcade, they are instead turning away from him. <br>\nWhispers spread across the country - of a gutted judiciary, a muzzled press, strangled civil liberties, and imprisoned political opponents. <br>\nThese whispers grow ever louder, and soon, not even the Mukhabarat will be able to shield the President's ears. <br> <br>\n\n---> Prestige -50 <br>\n---> Popularity -10",
    choices: [
      {
        id: 'lose_illusions_ok',
        label: 'The whispers grow louder across Egypt',
        effectsText: ['Prestige -50 · Popularity -10'],
        effects: {
          prestigeDelta: -50,
          popularityDelta: -10,
          setFlags: ['lose_your_illusions_done'],
        },
      },
    ],
  },

  // Policy event 55: The empty words of the Arabs (4 years Dying Dream + Voice of the Arabs)
  {
    id: 'evt_empty_words_arabs',
    title: 'THE EMPTY WORDS OF THE ARABS',
    imageVariant: 'warroom',
    requiresSocietyPolicy: 'dying_dream',
    requiresTraits: ['voice_of_arabs'],
    minPolicyMonths: 48,
    forbidsFlags: ['empty_words_arabs_done'],
    description:
      "The Voice of the Arabs radio station once truly spoke for the people. <br>\nBut in the end, all it has to offer are empty promises and exhortations to struggle and fight. <br>\nWhy should the common Arab, mired in his own problems, care about whatever the Egyptian radio says about overthrowing this and that government? To be like the Egyptians? <br>\nAfter all, Egypt is hardly living the good life. <br>\nSlowly but surely, the Arabs lose their Voice. The radio station that once commanded the attention of a people now blasts its decrees to empty rooms. <br> <br>\n\n---> You lose your bonus to aligning, threatening, and subversive actions <br>\n---> Prestige -25",
    choices: [
      {
        id: 'empty_words_ok',
        label: 'The broadcasts fall on deaf ears',
        effectsText: ['Lose The Voice of the Arabs trait · Prestige -25'],
        effects: {
          prestigeDelta: -25,
          removeTraits: ['voice_of_arabs'],
          setFlags: ['empty_words_arabs_done'],
        },
      },
    ],
  },

  // Policy event 56: The kids aren't alright (6 years of Dying Dream)
  {
    id: 'evt_kids_arent_alright',
    title: "THE KIDS AREN'T ALRIGHT",
    imageVariant: 'warroom',
    requiresSocietyPolicy: 'dying_dream',
    minPolicyMonths: 72,
    forbidsFlags: ['kids_arent_alright_done'],
    description:
      "Nowhere has President Nasser's star faded more than with the university students. <br>\nThey are feeling more stifled than ever by the restrictions on political liberties and are setting up underground newspapers with the sole goal of criticizing his rule. <br>\nThose publications take on many tones - Islamists paint him as an apostate. Hardline Arab nationalists decry him a Western agent. Socialists dismiss him as a bourgeois capitalist, while capitalists call him a communist, and the communists accuse him of being a fascist. <br>\nPresident Nasser's government has granted free education to this ungrateful lot, yet they still seem to hate him. Why? <br> <br>\n\n---> Popularity -8 <br>\n---> Muslim Brotherhood opposition +3",
    choices: [
      {
        id: 'kids_arent_alright_ok',
        label: 'Underground newspapers circulate on campuses',
        effectsText: ['Popularity -8 · Muslim Brotherhood opposition +3'],
        effects: {
          popularityDelta: -8,
          ikhwanDelta: 3,
          setFlags: ['kids_arent_alright_done'],
        },
      },
    ],
  },

  // Policy event 57: Breaking point (8 years of Dying Dream)
  {
    id: 'evt_blood_on_the_nile',
    title: 'BLOOD ON THE NILE',
    imageVariant: 'warroom',
    requiresSocietyPolicy: 'dying_dream',
    minPolicyMonths: 96,
    forbidsFlags: ['blood_on_the_nile_done'],
    description:
      "A flood of people, thousands-strong, gathered at Tahrir Square to demonstrate against what they feel is an oppressive system that silences their voice. <br>\nWaving banners and chanting slogans, they are calling on President Nasser to allow free elections! <br>\nIf the President may have been tempted to do it, he is pre-empted by the police and military, which fired into the protesting crowd, killing hundreds. <br>\nNow, Cairo is taking on the atmosphere of a war zone, as riots and looting are trashing the city! <br>\nThe President's will to continue on has collapsed: how could this have happened? We are shedding our own people's blood! <br>\nAfter a lengthy shouting match with the officers who authorized the crackdown, President Nasser had a massive heart attack and was rushed to the hospital. <br> <br>\n\nThe Army will take up the functions of government while the President is incapacitated. <br>\nHe is not expected to last long. <br> <br>\n\n---> Prestige -500 <br>\n---> Popularity is set to 5 <br>\n---> Muslim Brotherhood opposition +10 <br>\n---> Nasser has become discredited and impotent",
    choices: [
      {
        id: 'blood_on_the_nile_ok',
        label: 'The President is rushed to the hospital',
        effectsText: [
          'Prestige -500 · Popularity set to 5 · Ikhwan +10 · Nasser discredited',
        ],
        effects: {
          prestigeDelta: -500,
          setPopularity: 5,
          ikhwanDelta: 10,
          addTraits: ['discredited'],
          setFlags: ['blood_on_the_nile_done', 'blood_on_nile_timer'],
        },
      },
    ],
  },

  // Policy event 58: Yearly extractive economy event (every January while Extractive Economy active)
  {
    id: 'evt_oil_investments',
    title: 'OIL INVESTMENTS',
    imageVariant: 'oil',
    requiresEconomicPolicy: 'extractive_economy',
    requiresFlags: ['extractive_january_due'],
    description:
      "Our focus on extracting the various petroleum resources within our borders has led to many new discoveries and findings of immense scale. <br>\nNew technologies and advanced drilling techniques have let us squeeze yet more oil out of the sands and seas, assuaging Western fears of 'peak oil'. <br>\nWe are earning a tidy profit from that business! <br>\nOur oil minister, Abdullah Tariki, has once again come to us with his yearly report on the oil industry's finances. It is up to us to decide where to invest all that money...",
    choices: [
      {
        id: 'oil_invest_welfare',
        label: "Let's invest in the people's welfare (prestige +100)",
        effectsText: ['Popularity +15, some of your protectorates may see their stability increase'],
        aftermathTitle: 'OIL INVESTMENTS',
        aftermathText:
          'The welfare system just got another expansion, and the oil money was put aside for that use. <br>\nWork hours are reduced (without reduction in pay), unemployment and maternity benefits were increased, more public housing was built, and healthcare costs were slashed massively. <br>\nPeople are falling in love with these increased investments, and everybody in the Arab Union knows that they are living the good life. <br> <br>\n\n---> Popularity +15 <br>\n---> Some of your protectorates may have increased their stability (check the events telex)',
        effects: {
          prestigeDelta: 100,
          popularityDelta: 15,
          clearFlags: ['extractive_january_due'],
          conditionalOutcomeKey: 'oil_investments_welfare',
        },
      },
      {
        id: 'oil_invest_economy',
        label: "Let's invest in developing the economy (prestige +25)",
        effectsText: [
          'Economic development +30, and economic development of your protectorates +10. The economic development of your protectorates that produce oil +25',
        ],
        aftermathTitle: 'OIL INVESTMENTS',
        aftermathText:
          'Of course, we love our oil, but we can\'t be reliant on it forever! <br>\nThe money from the oil industry is poured into construction of more factories, roads, railways, ports, airports, schools, hospitals, power plants, and further urban redevelopment. <br>\nMeanwhile, oil-producing areas are reinvesting into their production facilities. <br>\nThe whole of the Arab Union seems to be overtaken by a drive to build more and more! <br>\nOnce the construction frenzy subsides somewhat, not all of those investments will work out - but the nation will have moved forward a great amount. <br> <br>\n\n---> Economic development +30 <br>\n---> Economic development of your protectorates that produce oil +25 <br>\n---> Economic development of your protectorates that do not produce oil +10',
        effects: {
          prestigeDelta: 25,
          developmentDelta: 30,
          clearFlags: ['extractive_january_due'],
          conditionalOutcomeKey: 'oil_investments_economy',
        },
      },
      {
        id: 'oil_invest_military',
        label: "Let's invest in the military (prestige +50)",
        effectsText: [
          'Your military becomes more effective, and some of your protectorates will have their militaries reinforced. Third world score -1',
        ],
        aftermathTitle: 'OIL INVESTMENTS',
        aftermathText:
          'Our oil will defend the Arab homeland! <br>\nDefense ministers and generals went on a huge shopping spree, buying up all the military equipment on the market. <br>\nNothing is too expensive for the military, which has received what is practically a blank check. <br>\nSoldiers are getting a pay raise as equipment and armaments are modernized across the Arab Union.\nOf course, a small part of those funds go into developing a robust domestic industry, in the interests of self-sufficiency. <br> <br>\n\n---> Your military becomes more effective <br>\n---> Third World score -1 from the shopping spree <br>\n---> Some of your protectorates may have had their militaries reinforced (check the events telex)',
        effects: {
          prestigeDelta: 50,
          militaryDelta: 1,
          thirdWorldDelta: -1,
          clearFlags: ['extractive_january_due'],
          conditionalOutcomeKey: 'oil_investments_military',
        },
      },
      {
        id: 'oil_invest_money',
        label: "Let's keep that money for our use (+$100)",
        effectsText: ['You gain $100 to use for this turn!'],
        aftermathTitle: 'OIL INVESTMENTS',
        aftermathText: 'Money... <br> <br>\n\n---> You gain $100 for this turn - put it to good use!',
        effects: {
          budgetDelta: 100,
          clearFlags: ['extractive_january_due'],
        },
      },
    ],
  },

  // Policy Event 60: Overgrown Garden (5 years Garden of Socialism OR 5 new countries joined UAR)
  {
    id: 'evt_overgrown_garden',
    title: 'OVERGROWN GARDEN',
    imageVariant: 'briefing',
    requiresSocietyPolicy: 'garden_of_socialism',
    requiresFlags: ['overgrown_garden_eligible'],
    forbidsFlags: ['overgrown_garden_done'],
    description:
      'Our socialist policies have led to immense benefit for the people: the state provides free education and healthcare, while essential goods such as baladi bread and fuel are subsidized and kept at affordable prices. <br>\nIn addition, employment in the government or public sector is guaranteed for all graduates of universities and technical institutes. <br>\nWe have succeeded in building a bountiful socialist paradise that all in the Arab homeland can partake in! <br> <br>\n\n... however, the forces of time are slowly but surely unraveling this system. <br>\nPeople are living longer, becoming educated, and expecting more. <br>\nRampant population growth means that many millions are joining the ranks of the workforce year after year: <br>\nthe treasury is already straining to keep up! Many in government, especially the more right-leaning of the Free Officers, worry that we have created an unsustainable time bomb. <br>\nIt may be time to quietly cut back on some of the more generous programs. After all, the socialist garden has become overgrown and is due for trimming. The people, of course, will hardly welcome such developments...',
    choices: [
      {
        id: 'garden_trim',
        label: "It's time to trim the garden (prestige -300)",
        effectsText: [
          "Your society policy shifts to 'Militarized Society', and the costs of the 'Garden of Socialism' increase by $10/turn. This won't be popular!",
        ],
        aftermathTitle: 'TRIMMING THE GARDEN OF SOCIALISM',
        aftermathText:
          "The arguements of the likes of Sadat and Mohieddin got through to Nasser: <br>\nThe welfare system is blatantly unsustainable and needs to be dismantled as soon as possible. <br>\nSlowly but surely, subsidies are cut, social protections rolled back, and state-guaranteed employment curtailed in an effort to budget money and curb population growth. <br>\nThis is not going over well with the public: Cairo was flooded by a horde of protesting college students demanding the reinstatement of the reforms! <br>\nCan't they see the ruin they are advocating for? It is probably simple anxiety about losing their guaranteed employment - we will just tell them to work harder! <br>\nThe Mukhabarat grimly notes that masses of unemployed and educated youths are a recipe for future trouble... <br> <br>\n\n---> Prestige -300 <br>\n---> Popularity -30 <br>\n---> Stability in your protectorates -1 and neglect +5 <br>\n---> Your society policy shifts to 'Militarized Society' <br>\n---> Going back to the 'Garden of Socialism' means spending $10/turn more on social policies",
        effects: {
          prestigeDelta: -300,
          popularityDelta: -30,
          societyPolicy: 'militarized_society',
          setFlags: ['overgrown_garden_done', 'overgrown_garden_cost'],
          conditionalOutcomeKey: 'trim_garden_protectorates',
        },
      },
      {
        id: 'garden_keep',
        label: 'Anything for the people (prestige +100 and $10/turn)',
        effectsText: [
          "The costs of maintaining your 'Garden of Socialism' increase by $10/turn",
        ],
        aftermathTitle: 'THE GARDEN CONSUMES',
        aftermathText:
          "These programs - the gifts of the Revolution - represent everything the Egyptian and Arab people have fought and died for. <br>\nWe can and will not be cutting them anytime soon! <br>\nThe welfare system will need to expand to cover the cost of feeding, education, healing, and housing all these new mouths - but we have enough money for this, anyway. <br>\nVice President Anwar Sadat, seriously concerned at the rate of population growth and the need to pay for it all, seemed almost hysterical when he was informed we would be continuing course. <br>\nWe will never abandon our people. <br> <br>\n\n---> Prestige +100 <br>\n---> The 'Garden of Socialism' societal policy now costs $10/turn more to maintain",
        effects: {
          prestigeDelta: 100,
          setFlags: ['overgrown_garden_done', 'overgrown_garden_cost'],
        },
      },
    ],
  },
];
