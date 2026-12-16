import { HistoricalEvent } from '../types/game';
export { INITIAL_RND_PROJECTS } from './egyptPolicies';

export const MEGAPROJECT_EVENTS: HistoricalEvent[] = [
  // EVT L - Aswan Dam, Egypt, Jan 1955
  {
    id: 'evt_aswan_dam_start',
    title: 'A DAM ON THE NILE',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1955,
    triggerMonth: 1,
    forbidsFlags: ['aswan_started'],
    description:
      "The construction of a massive dam to hold back the Nile River has been a priority of our government ever since the 1952 revolution. <br>\nThe great success of the Aswan Low Dam has lead us to envision yet another, much larger, dam near Aswan to help control flooding, provide water for irrigation, and generate large amounts of electricity to facilitate the industrialization of the nation. <br>\nBoth of the superpowers are interested in the funding of the dam: with the USA and USSR competing for our favor, it is very easy to gain sufficient funds for the project. <br>\nBuilding the dam is our top priority - it shall be the crowning achievement of the Free Officers' revolutionary government. <br>\nWe must complete it as quick as we can: the great project should be finished within fifteen years.",
    choices: [
      {
        id: 'launch_aswan_rd',
        label: "Let's get to work! (+$5/turn)",
        effectsText: [
          'A new project is opened up in R&D and you secure an additional $5/turn (you are expected to use it on the dam)',
        ],
        aftermathTitle: 'THE ASWAN DAM',
        aftermathText:
          "Due to the aid from the superpowers, we have secured additional funding! <br>\n--> Third World score -1 <br>\n--> +$5/turn <br>\n--> The 'Pharaonic Projects' society policy unlocks <br>\n--> A new project appears in R&D (you are expected to use the extra $5 on the dam!) <br>\n--> If you do not fund the dam there will be consequences for your popularity: the government cannot fulfill its promises!",
        effects: {
          arabAidDelta: 5,
          thirdWorldDelta: -1,
          unlockRnD: ['aswan_dam'],
          setFlags: ['aswan_started', 'pharaonic_unlocked'],
        },
      },
    ],
  },

  // EVT M - Aswan Dam Completed, Egypt, Untimed
  {
    id: 'evt_aswan_completed',
    title: 'THE ASWAN DAM STARTS OPERATIONS!',
    imageVariant: 'briefing',
    requiresFlags: ['aswan_completed_ready'],
    forbidsFlags: ['aswan_completed_done'],
    description:
      "After many years of hard work and several billion dollars in funding, the Aswan Dam is finally complete! <br>\nWe now have the power to completely control the Nile's flooding: no longer will natural fluctuations disrupt agriculture. <br>\nA massive man-made reservoir has been created by the dam, which will be named after President Nasser. <br>\nThe completion of the project has significantly boosted our international prestige and our popularity at home.",
    choices: [
      {
        id: 'tamed_the_nile',
        label: 'We have tamed the Nile! (prestige +500 and +$5/turn)',
        effectsText: ['Congratulations!'],
        aftermathTitle: 'THE ASWAN DAM STARTS OPERATIONS!',
        aftermathText:
          'It will take a few years for the reservoir to reach its full capacity, but already it has tremendously helped with providing many Egyptian villages with electricity. <br>\n--> Popularity +10 <br>\n--> Prestige +500 <br>\n--> Economic development +30 <br>\n--> +$5/turn',
        effects: {
          prestigeDelta: 500,
          popularityDelta: 10,
          developmentDelta: 30,
          baseIncomeDelta: 5,
          setFlags: ['aswan_completed_done'],
          clearFlags: ['aswan_completed_ready'],
        },
      },
    ],
  },

  // Project Proposal 1 - Aswan Dam must be built, Nuclear bombs must have been researched
  {
    id: 'evt_qattara_project',
    title: 'THE QATTARA PROJECT',
    imageVariant: 'oil',
    requiresFlags: ['aswan_completed_done'],
    requiresTraits: ['egyptian_nukes'],
    forbidsFlags: ['qattara_offered'],
    description:
      'In the depths of northwestern Egypt, close to the Mediterranean Sea, lies a region so vast and hostile that it is practically uninhabited (even compared to the surrounding desert). <br>\nThis is the Qattara Depression: this once-useless area could become the greatest hydrological power source in the world. <br>\nDue to it being situated below sea level and its closeness to the ocean, a canal could potentially be dug between the Mediterranean and the Qattara region, flooding it with water. <br>\nThe ensuing salt lake will hardly be habitable, but the biblical flows of water through the canal could instead be used to generate a practically limitless amount of electricity. <br>\nThe German professor and engineer Friedrich Bassler is an avowed advocate of this project, and is willing to offer his services to the government. <br>\nTo those concerned about the cost of excavating the ~75km-long canal, Bassler has a simple solution: we have nuclear weapons, why not use them?',
    choices: [
      {
        id: 'qattara_use_nukes',
        label: "Let's use our nuclear bombs to excavate the canal! (prestige +150 and $10/turn for two years)",
        effectsText: ['When all you have is a nuclear hammer...'],
        aftermathTitle: 'ATOMIC EXCAVATION',
        aftermathText:
          'In the end, the government paid heed to the advice of Friedrich Bassler: <br>\nthe first explosions have already occurred in the depths of the Sahara! <br>\nOur nuclear industry will have to work full-time as the canal demands a total of 213 bombs to be fully excavated - the bombs will need to be made as clean as possible to minimize radioactive fallout. <br>\nAlthough we have duly informed regional governments about our peaceful atomic explosions, it seems that they are too busy condemning us for supposedly inflaming world tensions... <br>\nNot to mention the public opinion which does not understand why we need to detonate so many atom bombs and contaminate the area... <br>\nShockwaves from the explosion have triggered minor earthquakes in the Red Sea and surrounding areas, and 25,000 civilians will need to be evacuated, but these are minor drawbacks to what could potentially be the engineering project of the millennium. <br> <br>\n\n---> Popularity -5 <br>\n---> Prestige +150 <br>\n---> Relations with Mediterranean countries: -1 <br>\n---> Relations with Israel (if it exists): -3 <br>\n---> DEFCON -1 <br>\n---> It will take 2 years to complete the project (hey, hydroelectric plants and nuclear bombs aren\'t built in a day!)',
        effects: {
          popularityDelta: -5,
          prestigeDelta: 150,
          defconDelta: -1,
          setFlags: ['qattara_offered', 'qattara_used_nukes', 'qattara_nuke_excavation_active'],
          conditionalOutcomeKey: 'qattara_nuke_diplomacy',
        },
      },
      {
        id: 'qattara_no_nukes',
        label: 'We will dig the canal ourselves without using bombs (prestige +50)',
        effectsText: ['Unlocks a new R&D project'],
        aftermathTitle: 'THE QATTARA CANAL',
        aftermathText:
          'Although this project is a good idea, we would rather keep the amount of nuclear detonations to a minimum. <br>\nThe first excavators and diggers set to work on what is clearly shaping up to be an extremely difficult and expensive task. <br>\nWhile the Qattara Canal will only be around half the length of the Suez, we will have to dig through rocky and uneven ground, remove the WW2-era mines, install sluices and penstocks, and set up power transmission lines across the Sahara Desert. <br>\nSome are beginning to question such a Pharaonic scheme of dubious economic value... <br>\nStill, we are certain that the hard work and determination of the Egyptian and Arab people will pay off! <br> <br>\n\n---> Prestige +50 <br>\n---> A new R&D project is available',
        effects: {
          prestigeDelta: 50,
          unlockRnD: ['qattara_canal'],
          setFlags: ['qattara_offered'],
        },
      },
      {
        id: 'qattara_reject',
        label: 'What a silly idea',
        effectsText: ['These are nothing but the ravings of a madman'],
        aftermathTitle: 'THE QATTARA PROJECT SHELVED',
        aftermathText:
          "Egypt has enough canals and hydroelectric stations to last a lifetime. <br>\nWe have no need to blast open a new one - with atomic bombs, no less - to produce even more electricity. <br>\nThere are also questions of potential environmental impacts a salt lake would have on aquifier systems in the region. <br>\nIn the end, Friedrich Bessler's proposals were quietly dismissed and consigned to the dustbin of history.",
        effects: {
          setFlags: ['qattara_offered'],
        },
      },
    ],
  },

  // Project 1 Completion
  {
    id: 'evt_qattara_completed',
    title: 'THE QATTARA PROJECT IS COMPLETE!',
    imageVariant: 'oil',
    requiresFlags: ['qattara_completed_ready'],
    forbidsFlags: ['qattara_completed_done'],
    description:
      'After many years of hard work and several billion dollars in funding, the Qattara Project is finally complete! <br>\nThe fruits of our efforts can be seen on the world map: a truly enormous reservoir, around 6000 square kms, has been created, tentatively named the "23rd of July Lake" after the date of the great Revolution, the beginning of Arab freedom. <br>\nDue to the heat of the Sahara, this lake evaporates at a rapid pace, ensuring a constant flow of water for hydroelectric generation. <br>\n[IF_FLAG:qattara_used_nukes]Although they may have been some concerns over the use of nuclear weapons to excavate the Qattara Canal, nobody can deny that the project was completed in record time even after a lengthy decontamination process. The superpowers are already considering the merits of nuclear-powered excavation! <br>\n[/IF_FLAG]The completion of the project has significantly boosted our international prestige and our popularity at home.',
    choices: [
      {
        id: 'qattara_reshape_earth',
        label: 'We will reshape the Earth itself (prestige +500 and +$5/turn)',
        effectsText: ['Nothing can stop a united people'],
        aftermathTitle: 'THE QATTARA PROJECT IS COMPLETE!',
        aftermathText:
          "Unfortunately, it seems that the amount of electricity the project would provide was overstated... <br>\nThe canal is not as efficient as the Aswan Dam in generating power, and in the end, we only managed to achieve a very modest doubling of Egypt's energy output... <br>\n---> Popularity +10 <br>\n---> Prestige +500 <br>\n---> Economic development +10 <br>\n---> +$5/turn",
        effects: {
          popularityDelta: 10,
          prestigeDelta: 500,
          developmentDelta: 10,
          baseIncomeDelta: 5,
          setFlags: ['qattara_completed_done'],
          clearFlags: [
            'qattara_completed_ready',
            'qattara_nuke_excavation_active',
            'qattara_nuke_delay_active',
          ],
        },
      },
    ],
  },

  // Project Proposal 2 - Libya must be part of the FAR, Gaddafi must be active, and you must have over $30 free budget (Pan-African Path only)
  {
    id: 'evt_gmmrp',
    title: 'THE GREAT MAN-MADE RIVER',
    imageVariant: 'oil',
    requiresFlags: ['gaddafi_kept'],
    requiresProtectorates: ['libya'],
    minBudget: 30,
    forbidsFlags: ['gmmrp_decided'],
    description:
      'The Libyan governor Muammar Gaddafi has come to us with another far-fetched idea: <br>\nOil drilling teams have found large deposits of water in underground aquifiers that could potentially supply all of Libya with irrigation. <br>\nEngineers are already envisioning a vast network of pipelines to transport water sprawling over 4000 km across the country. <br>\nThis is a multigenerational endeavor that may never be fully completed in our lifetimes, but Gaddafi remains convinced that it must be done. <br>\nAre we really able to handle the strain of constructing such a gargantuan project in a relative backwater area of the FAR?',
    choices: [
      {
        id: 'gmmrp_build',
        label: 'Let us build the great river! ($5/turn and prestige +200)',
        effectsText: ['Be sure about this - you will be working on it for the rest of the century!'],
        aftermathTitle: 'THE EIGHTH WONDER OF THE WORLD',
        aftermathText:
          'Work is beginning on the Great Man-Made River, with the first engineers and technicians arriving at Sarir in the Libyan desert to establish a pipeline plant. <br>\nWe will have to import the materials from abroad at exorbitant prices, and Gaddafi is personally taking charge of the negotiations. <br>\nHe is resolute in this project: he calls it the "Eighth Wonder of the World", and says that it must be done to irrigate the deserts and supply water to the parched Libyan coast. <br>\nIt will take many decades to come to fruition and the construction of the first pipeline to Tripoli is expected to take around 15 years. <br>\nAs to where the water for the river originates, we can only say that it comes from an enormous system of aquifiers stretching deep inside the Eastern Sahara... which should be enough to supply Libya for several centuries, given no unexpected contamination. <br> <br>\n\n---> Stability of Libya +3 <br>\n---> Wealth of Libya +1 <br>\n---> Popularity +10 <br>\n---> Neglect of Libya -30 <br>\n---> The project and its associated costs will end if you lose control of Libya <br> <br>\n\n<i> (NB: yes, it really shouldn\'t boost Libyan wealth right away, but some things will need to be sacrificed for gameplay purposes) </i>',
        effects: {
          prestigeDelta: 200,
          popularityDelta: 10,
          setFlags: ['gmmrp_decided', 'gmmrp_active'],
          countryUpdates: [
            { countryId: 'libya', stabilityDelta: 3, neglectDelta: -30 },
          ],
          conditionalOutcomeKey: 'libya_gmmrp_wealth_up',
        },
      },
      {
        id: 'gmmrp_desalination',
        label: 'Let us invest in desalination plants instead ($5/turn and prestige +100)',
        effectsText: ['The sea is right there and nearly limitless'],
        aftermathTitle: 'THE SEA SHALL BE TAMED',
        aftermathText:
          "Gaddafi's concerns, while not unfounded, cannot be solved by a fantastical pipeline network several thousands of kilometers long. <br>\nIf one takes a look at the problem again, one would notice that Libya's cities - the ones that need fresh water the most - are right next to an unlimited supply of water. The only problem is that this is the water of the salty Mediterranean Sea. <br>\nThus, we will have to build several desalination plants across the country to remove the salt from the sea and turn it into drinkable water, easily transported to the coastal cities. <br>\nWith this elegant solution, we solve Libya's water problems while avoiding megalomaniacal schemes. <br> <br>\n\n---> Stability of Libya +1 <br>\n---> Popularity +5 <br>\n---> Neglect of Libya -10 <br>\n---> Construction of the desalination plants is expected to take around 5 years",
        effects: {
          prestigeDelta: 100,
          popularityDelta: 5,
          setFlags: ['gmmrp_decided', 'libya_desalination_active'],
          countryUpdates: [
            { countryId: 'libya', stabilityDelta: 1, neglectDelta: -10 },
          ],
        },
      },
      {
        id: 'gmmrp_no',
        label: 'What a waste of good money (prestige -50)',
        effectsText: ['Decrease in Libyan stability and increase in neglect'],
        aftermathTitle: 'NO MAN-MADE RIVERS!',
        aftermathText:
          "Gaddafi's fanciful ideas were unequivocally turned down, and he was told not to bother us with this matter in the future. <br>\nHe seemed rather angry at us for this... <br>\nA few weeks later, we discovered that he was attempting to siphon government funds to build the pipelines anyway! <br>\nWe will have to keep a closer eye on this young firebrand and his mercurial mind in the future, lest he find more creative ways of spending our money... <br> <br>\n\n---> Libyan stability -1 <br>\n---> Libya gains corruption <br>\n---> Libyan neglect +15",
        effects: {
          prestigeDelta: -50,
          setFlags: ['gmmrp_decided'],
          countryUpdates: [
            {
              countryId: 'libya',
              stabilityDelta: -1,
              neglectDelta: 15,
              addTraits: ['Corruption'],
            },
          ],
        },
      },
    ],
  },

  // GMMRP ends in disaster (~10% per year after Qattara Project completed)
  {
    id: 'evt_gmmrp_disaster',
    title: 'THE GREAT MAN-MADE DISASTER',
    imageVariant: 'oil',
    requiresFlags: ['gmmrp_active', 'qattara_completed_done'],
    forbidsFlags: ['gmmrp_disaster'],
    probability: 0.01,
    description:
      'We have just received the worst news from our construction teams in Libya: the water in the aquifiers supplying the Great Man-Made River has been contaminated! <br>\nOvernight, the water we were extracting has somehow turned salty and undrinkable. <br>\n[IF_FLAG:qattara_used_nukes]Chemical analysis has also revealed a dangerous amount of radioactive particles present. <br>\n[/IF_FLAG]We can only speculate that this is related to the Qattara Project, and the saltwater from the 23rd July Lake has irreversably intuded into the vast Saharan aquifiers that were supposed to supply Libya. <br>\nAs the waters of life turn to salt in our hands, the full realization of what we have done is beginning to dawn on us.',
    choices: [
      {
        id: 'gmmrp_disaster_choice',
        label: 'Our hubris has led to our downfall (prestige -1000)',
        effectsText: ['Look on my works, ye Mighty, and despair!'],
        aftermathTitle: 'THE GREAT MAN-MADE DISASTER',
        aftermathText:
          "Muammar Gaddafi, needless to say, is completely livid. <br>\nHe claims that the ASU's bureaucrats have commited treason and murder against the people of Libya by depriving them of their water. He even organized riots in the Libyan cities and made threats to secede from the FAR! <br>\nWe will have to immediately raise funds, redirected from the pipeline project, to placate the Libyan governor and his people for the long term. Hurried work on desalination plants is beginning but it will hardly be enough to meet the water needs of Libya... <br>\nDeep inside, President Nasser knows that no amount of money, no amount of investments will never be enough. He has forever destroyed an entire region's water supply because of fanciful mega-projects; his head too far in the clouds to see what he was stepping on. <br>\n[IF_FLAG:qattara_used_nukes]Liberal usage of nuclear bombs to excavate the Qattara Canal has also resulted in the water in the aquifiers becoming radioactive - yet another humiliation on top of this catastrophe. The nuclear powers are quietly shelving their own plans for 'peaceful nuclear detonations'. <br>\n[/IF_FLAG]We have become the laughing stock of the entire world: an example of what not to do. The Arab people, normally supportive in the worst of times, are beginning to turn their back on us. <br>\nThe pipelines - witnesses to history's greatest man-made environmental calamity - are left to gather sand in the vast desert, where they will rest eternally. <br> <br>\n\n---> The Great Man-Made River is permanently cancelled <br>\n---> You will not receive your money back: it goes to 'aid to Libya' <br>\n---> Stability of Libya -3 and wealth of Libya -1 <br>\n---> Neglect of Libya +50 <br>\n---> Prestige -1000 and popularity -40 <br>\n---> Nasser has become discredited",
        effects: {
          prestigeDelta: -1000,
          popularityDelta: -40,
          addTraits: ['discredited'],
          setFlags: ['gmmrp_disaster', 'gmmrp_libya_aid_ongoing'],
          clearFlags: ['gmmrp_active'],
          countryUpdates: [{ countryId: 'libya', stabilityDelta: -3, neglectDelta: 50 }],
          conditionalOutcomeKey: 'libya_gmmrp_disaster_wealth',
        },
      },
    ],
  },

  // Project Proposal 3 - UAE must be part of the UAR and budget must be over $20
  {
    id: 'evt_dubai_project',
    title: 'A CITY OF THE ARAB REVOLUTION?',
    imageVariant: 'oil',
    requiresProtectorates: ['uae'],
    minBudget: 20,
    forbidsFlags: ['dubai_project_decided'],
    description:
      'The people of the former Trucial States breathe free of the imperialist yoke, and have begun reorganizing themselves into the United Gulf Republics (UGR) as part of the broader Arab Republic. <br>\nThe governor of the Dubai Republic has just found a large reserve of petroleum at the Fateh oil field and is itching to spend it: <br>\nWith enough investment, he says, we could turn the sleepy fishing port of Dubai into a shining jewel of the Arab Revolution, a world-class socialist city linking together East and West. <br>\nHowever, such a clear prioritization by the central government could upset the neighboring regions, especially the competing Abu Dhabi which is already the largest and wealthiest of all the Gulf Republics. <br>\nWe must make our choice: should we turn Dubai into an Arab socialist paradise?',
    choices: [
      {
        id: 'dubai_yes',
        label: 'Let us make the investment! (prestige +100)',
        effectsText: ['Dubai will become the showpiece of the Arab homeland'],
        aftermathTitle: 'THE CITY OF THE ARAB REVOLUTION',
        aftermathText:
          "Let us show the world what Arab unity can achieve! <br>\nHeavy machinery and construction teams from all over the UAR are heading to Dubai to participate the the building of the revolution. <br>\nThe Dubai Creek is being dredged to accommodate larger ships and new towns with public housing for workers are set up. Large parks and green spaces are also being planted to make the heat of the desert less stifling. <br>\nFactories are springing up everywhere and we can perhaps begin to offload some of Egypt's excess population to Dubai with the expansion of the city's airport. <br>\nAs Dubai is set to become a shimmering pearl on the Arabian Gulf, resentment has been bred amongst the rest of the UGR's members. Abu Dhabi in particular has faced a worrying series of disturbances that the local government seems to be letting happen... it should be nothing, right? <br> <br>\n\n---> Prestige +100 <br>\n---> UGR wealth +1 <br>\n---> Neglect of the UGR -20 <br>\n---> Stability of the UGR -1 and potential appearance of an American opposition <br>\n---> The economy of the UGR will slowly develop <br>\n---> This is a long-term project - a new RnD opens up",
        effects: {
          prestigeDelta: 100,
          unlockRnD: ['dubai_socialist_city'],
          setFlags: ['dubai_project_decided', 'dubai_project_active'],
          countryUpdates: [
            {
              countryId: 'uae',
              name: 'United Gulf Republics',
              stabilityDelta: -1,
              neglectDelta: -20,
            },
          ],
          conditionalOutcomeKey: 'dubai_ugr_start',
        },
      },
      {
        id: 'dubai_no',
        label: 'We must keep the balance among the Gulf Republics',
        effectsText: ['Dubai will languish in obscurity'],
        aftermathTitle: 'A CITY OF THE ARAB REVOLUTION?',
        aftermathText:
          "The Dubai Republic's request for large-scale investment from the central government was turned down. <br>\nIt would have cost us too much, anyway, for little actual benefit - could anyone seriously see Dubai becoming a major city? <br>\nSurely all their oil money is enough for the provincial government to build something without relying on us in Cairo. <br>\nThe governors in Abu Dhabi, meanwhile, are pleased to see their rival taken down a peg and have pledged their support for our budgetary policy.",
        effects: {
          setFlags: ['dubai_project_decided', 'dubai_rejected_or_collapsed'],
          countryUpdates: [{ countryId: 'uae', name: 'United Gulf Republics' }],
        },
      },
    ],
  },

  // Dubai completion event
  {
    id: 'evt_dubai_complete',
    title: 'THE JEWEL OF THE GULF',
    imageVariant: 'oil',
    requiresFlags: ['dubai_completed_ready'],
    forbidsFlags: ['dubai_completed_done'],
    description:
      'What was once a sleepy fishing port has been transformed beyond all recognition: <br>\nDubai is now a major manufacturing hub for enterprises such as El Nasr, Delta Industrial Co., and TeleMisr: hundreds of shipments every day are made through the massive Gamal Abdel Nasser port and the factories of the UGR are buzzing with activity. <br>\nKeeping in mind our socialist credentials, we show our respect for our toiling workers by providing them with greenery and recreational areas: let nobody say that Dubai is exploitative! <br>\nThe leaders of Abu Dhabi and other republics are disquieted by Dubai\'s newfound dominance: they seem to be a little dizzy with success. Perhaps it may be time to invest in their cities too! <br> <br>\n\n---> You gain 5 economic development points <br>\n---> The UGR\'s wealth increases by one level <br>\n---> The UGR\'s neglect is set to 0 <br>\n---> Budget +$5/turn <br>\n---> Popularity +10 <br>\n---> Prestige +100',
    choices: [
      {
        id: 'dubai_complete_ok',
        label: 'Dubai has become a shining jewel of the Arab Republic!',
        effectsText: [
          'Development +5 · UGR Wealth +1 · UGR Neglect set to 0 · +$5/turn · Popularity +10 · Prestige +100',
        ],
        effects: {
          developmentDelta: 5,
          baseIncomeDelta: 5,
          popularityDelta: 10,
          prestigeDelta: 100,
          setFlags: ['dubai_completed_done'],
          clearFlags: ['dubai_completed_ready', 'dubai_project_active'],
          countryUpdates: [{ countryId: 'uae', setNeglect: 0 }],
          conditionalOutcomeKey: 'dubai_completion_effects',
        },
      },
    ],
  },

  // Event occurs if UGR is at chaotic stability (<= 2) and Dubai project is ongoing
  {
    id: 'evt_abu_dhabi_touchy',
    title: 'A TOUCHY REPUBLIC',
    imageVariant: 'warroom',
    requiresProtectorates: ['uae'],
    requiresFlags: ['dubai_project_active', 'uae_chaotic_stability'],
    forbidsFlags: ['abu_dhabi_crisis_done'],
    description:
      "Another round of riots in Abu Dhabi and another round of police suppression... <br>\nThis time, though, the demonstrations seem even larger than ever before. <br>\nA large crowd is holding siege to the government buildings at Abu Dhabi and we can no longer contact the region's governor: <br>\nwe can only assume the worst. <br>\nThe crowds are chanting to put an end to Dubai's development. It makes little sense how they are so resentful over a simple redirection of funds - is there something more to all this?",
    choices: [
      {
        id: 'abu_dhabi_military',
        label: 'Enough is enough, send in the military! (-$5 and prestige -50)',
        cost: 5,
        effectsText: ['This madness ends now'],
        effects: {
          budgetDelta: -5,
          prestigeDelta: -50,
          setFlags: ['abu_dhabi_crisis_done'],
          conditionalOutcomeKey: 'abu_dhabi_military_roll',
        },
      },
      {
        id: 'abu_dhabi_cancel',
        label: 'Let us heed their word (prestige -100)',
        effectsText: ['End of the Dubai project'],
        aftermathTitle: 'A TOUCHY REPUBLIC',
        aftermathText:
          "Judging that the situation was too tense and not wanting to spill Arab blood, President Nasser made the difficult decision to give into the rioters' demands and halt central government support of the Dubai project. <br>\nWe have effectively pulled out the rug from under Dubai, which is now struggling to recoup its investments after we left the city half-finished. <br>\nIn order to save some sort of face after this humiliating shakedown, Abu Dhabi's government was reshuffled and many forced to step down, including the Republic's governor who failed to take action against the riots. <br>\nAs the situation cools down, some police patrols in the surrounding desert have revealed several caches of weapons in hidden locations - what could be the meaning behind it all? Perhaps we may never know... <br> <br>\n\n---> Stability of the UGR +2 <br>\n---> Prestige -150 and popularity -3 <br>\n---> UGR neglect +20 <br>\n---> End of the Dubai project",
        effects: {
          prestigeDelta: -150,
          popularityDelta: -3,
          setFlags: ['abu_dhabi_crisis_done', 'dubai_rejected_or_collapsed'],
          clearFlags: ['dubai_project_active'],
          countryUpdates: [{ countryId: 'uae', stabilityDelta: 2, neglectDelta: 20 }],
          conditionalOutcomeKey: 'lock_dubai_rnd',
        },
      },
    ],
  },

  {
    id: 'evt_abu_dhabi_crackdown',
    title: 'CRACKDOWN IN ABU DHABI',
    imageVariant: 'warroom',
    requiresFlags: ['abu_dhabi_crackdown_pending'],
    forbidsFlags: ['abu_dhabi_crackdown_done'],
    description:
      "Under cover of night, tanks block the roads leading to Abu Dhabi. The infantry enter the city to break the siege of the government offices and rescue the Republic's governor. <br>\nMany deaths were reported in clashes with the rioters, who were more heavily-armed than expected. The spilling of Arab blood weighs heavily on Nasser, but by now it is too late to stop the chain of events. <br>\nUnfortunately, among these deaths was the governor of Abu Dhabi, who was tragically killed while we were attempting to free him from the rioters' captivity... <br>\nEventually, order was restored to the city and a strict curfew was set up. A new governor has been installed, pledging his complete loyalty to the UAR. <br>\nAs the situation cools down, our battallions conducting a sweep of the surrounding desert revealed several caches of weapons in hidden locations - what could be the meaning behind it all? Perhaps we may never know... <br> <br>\n\n---> Stability of the UGR +4 and a disappearance of oppositions <br>\n---> 5 troops are deployed to the UGR <br>\n---> Prestige -100 (it is more of a bloodbath than originally expected) and popularity -15 <br>\n---> The Dubai project will continue: UGR neglect -10",
    choices: [
      {
        id: 'abu_dhabi_crackdown_ok',
        label: 'Order is restored in the United Gulf Republics',
        effectsText: [
          'Stability +4 · Opposition cleared · Prestige -100 · Popularity -15 · UGR Neglect -10',
        ],
        effects: {
          prestigeDelta: -100,
          popularityDelta: -15,
          setFlags: ['abu_dhabi_crackdown_done'],
          clearFlags: ['abu_dhabi_crackdown_pending'],
          countryUpdates: [
            {
              countryId: 'uae',
              stabilityDelta: 4,
              opposition: null,
              neglectDelta: -10,
              armedForcesDelta: 5,
            },
          ],
        },
      },
    ],
  },

  {
    id: 'evt_abu_dhabi_secedes',
    title: 'ABU DHABI SECEDES!',
    imageVariant: 'warroom',
    requiresFlags: ['abu_dhabi_secedes_pending'],
    forbidsFlags: ['abu_dhabi_secedes_done'],
    description:
      "Under cover of night, tanks block the roads leading to Abu Dhabi. The infantry enter the city to break the siege of the government offices and rescue the Republic's governor. <br>\nMany deaths were reported in clashes with the rioters, who were more heavily-armed than expected. The spilling of Arab blood weighs greatly on Nasser, but by now it is too late to stop the chain of events. <br> <br>\n\nThe army, facing heavy casualties, had to withdraw temporarily to avoid annihilation. But, even more shocking, the Republic's governor has just resurfaced at the head of the riots! <br>\nSurrounded by cheering crowds, he announced the secession of the Republic of Abu Dhabi from the UGR! <br>\nThe full scope of this conspiracy is rapidly becoming clear: Abu Dhabi's disloyal officials, perhaps in connivance with remnant conservative and monarchist elements, were secretly purchasing weaponry with their oil money, which has now appeared in the hands of an ad-hoc separatist militia. <br>\nWe must take the region back into hand immediately, or else this may be the beginning of the end for the Gulf Revolution. <br> <br>\n\n---> Prestige -150 and popularity -10 <br>\n---> A separatist guerrilla appears in the UGR: they are a Mafia! <br>\n---> By working with the powers that border the Strait of Hormuz and the Arabian Gulf (bringing relations to 'very good'), you may be able to cut off the separatists' heavy weapons",
    choices: [
      {
        id: 'abu_dhabi_secedes_ok',
        label: 'Crush the Abu Dhabi separatists!',
        effectsText: ['Prestige -150 · Popularity -10 · Abu Dhabi Mafia insurgency spawns in the UGR'],
        effects: {
          prestigeDelta: -150,
          popularityDelta: -10,
          setFlags: ['abu_dhabi_secedes_done', 'abu_dhabi_rebellion_active'],
          clearFlags: ['abu_dhabi_secedes_pending'],
          countryUpdates: [
            {
              countryId: 'uae',
              hasAlert: true,
              guerrilla: {
                id: 'abu_dhabi_mafia',
                name: 'Abu Dhabi',
                strength: 3,
                maxStrength: 6,
                alignment: 'Separatist',
                relationWithEgypt: -70,
                relationWithUSA: 60,
                relationWithUSSR: -40,
                traits: ['Mafia', 'Anti-Communist', 'Proto-State', 'Popular Support', 'Ethnic'],
              },
            },
          ],
        },
      },
    ],
  },

  // Project Proposal 4 - Iraq must be part of the UAR and budget must be over $20, 6 months after conditions met
  {
    id: 'evt_nasr_or_baghdad',
    title: 'A CAPITAL FIT FOR THE ARABS?',
    imageVariant: 'briefing',
    requiresProtectorates: ['iraq'],
    requiresFlags: ['iraq_6mo_in_uar'],
    minBudget: 20,
    forbidsFlags: ['capital_project_decided'],
    description:
      'As the euphoria fades from the successful union with Iraq, we have now moved on to dealing with the more mundane issue of urban development. <br>\nMany within the UAR government are clamoring for the construction for a new center of government east of downtown Cairo - "Nasr City". The eventual goal would be to relocate most of our administrative officers to the city, built and planned according to the latest designs and theories. <br>\nNasr City would be a super-modern center to showcase the progress Egypt and the Arab homeland as a whole has made since the Revolution. These visionary ideals have already captivated a number of Free Officers, including Anwar Sadat who is urging us to commit the funding required. <br>\nOf course, the other factions such as the Ba\'athists balk at Egypt being prioritized over the rest of the UAR\'s provinces, and are instead putting together a proposal to redevelop the city of Baghdad. <br>\nNaturally, our resources and state capacity limits us to only one of these large-scale plans. What should we be pursuing?',
    choices: [
      {
        id: 'capital_nasr_city',
        label: 'Let us build Nasr City (-$5/turn and prestige +200)',
        effectsText: ['Let all see the light of Arab liberation'],
        aftermathTitle: 'A CAPITAL OF THE REVOLUTION',
        aftermathText:
          "Construction has commenced east of Cairo on the new capital, a true city of the revolution. <br>\nSprawling boulevards and monumental buildings are part of the city's master plan, which also includes stadiums, convention centers, and of course, new government offices. <br>\nTo help alleviate Cairo's chronic housing shortages, thousands of cheap apartments are being set up across the desert. <br>\nThis city will hardly be built in a day - President Nasser does not expect to move into the new capital for at least ten years. <br>\nMany critics, especially those in the Ba'ath Party, are decrying what they see as an 'Egypt-first' policy and are calling for a halt on construction - but we are going forward and building the garden of socialism right here in Cairo! <br> <br>\n\n---> Prestige +200 <br>\n---> Popularity +4 <br>\n---> Economic development +5 <br>\n---> Stability of all protectrates with the Ba'athism contestation -1 <br>\n---> Neglect of those protectorates +10 <br>\n---> Construction will take 10 years, given no complications",
        effects: {
          prestigeDelta: 200,
          popularityDelta: 4,
          developmentDelta: 5,
          setFlags: ['capital_project_decided', 'nasr_city_active'],
          conditionalOutcomeKey: 'nasr_city_baath_backlash',
        },
      },
      {
        id: 'capital_baghdad',
        label: 'Let us improve Baghdad instead (-$5/turn and prestige +100)',
        effectsText: ['One must not put all their eggs in a single basket'],
        aftermathTitle: 'THE GIFTS OF THE REVOLUTION',
        aftermathText:
          'In the end, President Nasser listened to the concerns of the Ba\'ath Party and the non-Egyptian factions of the ASU: redirecting state funds to construct a new capital would indeed be an excessive centralization of power in Egyptian hands. <br>\nWe do not want the Syrians and especially Iraqis to feel marginalized at all in our new union: thus, the decision has been undertaken to start a large-scale construction project in Baghdad, capital of Iraq and eastern vanguard of the Arab homeland. <br>\nMany of the more ambitious ideas (such as a plan to rebuild the House of Wisdom) have been rejected as economically infeasible - eventually, we settled on improving the city\'s living conditions. <br>\nThe vast slums of eastern Baghdad will be cleared and rebuilt into "Al-Thawra City", providing public housing for our impoverished workers. <br>\nIn this way, we show all the poor and downtrodden of the Arab homeland the benefits of liberation from imperialism and colonial rule. <br> <br>\n\n---> Prestige +100 <br>\n---> Popularity +8 <br>\n---> Stability of Iraq +1 <br>\n---> Neglect of Iraq -20 <br>\n---> Construction will take around 2 years',
        effects: {
          prestigeDelta: 100,
          popularityDelta: 8,
          setFlags: ['capital_project_decided', 'thawra_city_active'],
          countryUpdates: [{ countryId: 'iraq', stabilityDelta: 1, neglectDelta: -20 }],
        },
      },
      {
        id: 'capital_compromise',
        label: 'Let us try to find a compromise',
        effectsText: ['There must be a way to please both sides'],
        aftermathTitle: 'NOBODY IS HAPPY',
        aftermathText:
          'The government infighting over the matter has meant that nothing has actually been achieved. <br>\nThe Egyptian Free Officers are siding with the Nasr City plan, while the Ba\'athists and Iraqi Free Officers are preferring the Baghdad proposal. <br>\nOther factions are attempting to stay neutral and mediate, but both sides, stuck in their ways, have refused to budge. <br>\nPresident Nasser is rather embarrassed by the whole affair, and though he prefers to side with the Egyptians, he also knows that the rest of the government must be kept happy. <br> <br>\n\n---> Prestige -50 <br>\n---> Popularity -3 <br>\n---> Stability of Iraq -1 <br>\n---> Neglect of Iraq +10',
        effects: {
          prestigeDelta: -50,
          popularityDelta: -3,
          setFlags: ['capital_project_decided'],
          countryUpdates: [{ countryId: 'iraq', stabilityDelta: -1, neglectDelta: 10 }],
        },
      },
    ],
  },

  // Project Proposal 5 - Qatar and Saudi Arabia must be part of the UAR and budget must be over $30
  {
    id: 'evt_gulf_causeway_proposal',
    title: 'BRIDGING THE GULF',
    imageVariant: 'briefing',
    requiresProtectorates: ['saudi', 'qatar'],
    minBudget: 30,
    forbidsFlags: ['gulf_causeway_decided'],
    description:
      'Now that both Arabia and Qatar have seen the light of the great Revolution, officials from both areas are looking at ways to further integrate the region. <br>\nThe eastern coast of Arabia, Bahrain, and Qatar are separated by only a few dozen kms of relatively shallow water. The most visionary (or perhaps deluded) engineers and regional officials are calling for a causeway to be constructed across all three areas to facilitate greater trade and transportation. <br>\nIf constructed, this would become the longest bridge of any kind in the world. <br>\nThe challenges are obvious and the benefits few - many are casting doubt on the planned Qatar-Bahrain section of the proposed causeway, in particular, as it is several times longer than even the Arabia-Bahrain section. <br>\nIs this Herculean task a challenge to be met or a reminder of the limits of human engineering? It is up to us to decide. <br> <br>\n\n<i> As Bahrain is too small to be part of the map, it will be represented as part of Qatar. </i>',
    choices: [
      {
        id: 'gulf_causeway_full',
        label: 'Let us build the entire causeway! (prestige +250)',
        effectsText: ['A bridge to nowhere or a wonder of the world?'],
        aftermathTitle: 'THE GULF WILL BE BRIDGED!',
        aftermathText:
          'The eye-watering cost estimates of this gargantuan project are around several billion dollars - a significant fraction of the Arab union\'s economic output. <br>\nEven obtaining the construction materials proves to be a significant task: 100 thousand tons of reinforced steel, 350 thousand tons of cement, 750 thousand cubic meters of concrete, 20 million cubic meters of sand... <br>\nIt will take around a decade to fully finish the bridge, from Khobar on the Arabian coast to Bahrain, and then from the island to Zuwarah on Qatar. <br>\nTo its supporters, the Gulf Causeway is a monument to stand the test of time, a feat of engineering and ingenuity surpassing even the ancient Pyramids. To its detractors, the Causeway is nothing less than the fantasies of officials with more oil money than common sense. <br>\nWhatever the case, it is definitely a statement to the world: the Arabs are once again able to create wonders, once again able to dream! There will never be a crossing wide enough to divide a people who have been united. <br> <br>\n\n---> Prestige +250 <br>\n---> A new RnD project is available (construction will take a long time) <br>\n---> Stability of Arabia and Qatar +2',
        effects: {
          prestigeDelta: 250,
          unlockRnD: ['gulf_causeway'],
          setFlags: ['gulf_causeway_decided'],
          countryUpdates: [
            { countryId: 'saudi', stabilityDelta: 2 },
            { countryId: 'qatar', stabilityDelta: 2 },
          ],
        },
      },
      {
        id: 'gulf_causeway_partial',
        label: 'Let us only build the bridge from Arabia to Bahrain (prestige +100)',
        effectsText: ['When in doubt, compromise'],
        aftermathTitle: 'THE GULF WILL BE (PARTIALLY) BRIDGED',
        aftermathText:
          'One look at the cost estimates of the project was enough to get the Gulf regional officials to climbdown from their grand declarations. <br>\nA compromise was eventually reached: a bridge between Arabia and Bahrain would be built, while the plans for the Qatar-Bahrain section, too unwieldy and cumbersome, were scrapped. <br>\nBesides, the planned "Gamal Abdel Nasser Causeway" is already even longer than any bridge that came before. <br>\nSuch a monumental effort requires the importation of hundreds of thousands of tons of materials and heavy equipment to the construction zone. <br>\nPresident Nasser has toured the site, giving speeches and conversing with the workers. Someday, he promises, all the divides and gaps between the Arabs shall be bridged. <br> <br>\n\n---> Prestige +100 <br>\n---> Stability of Arabia and Qatar +1 <br>\n---> A new RnD project is available (construction will take around a decade)',
        effects: {
          prestigeDelta: 100,
          unlockRnD: ['gulf_causeway_abridged'],
          setFlags: ['gulf_causeway_decided'],
          countryUpdates: [
            { countryId: 'saudi', stabilityDelta: 1 },
            { countryId: 'qatar', stabilityDelta: 1 },
          ],
        },
      },
      {
        id: 'gulf_causeway_none',
        label: 'Nobody in their right mind would propose this',
        effectsText: ["Why can't they just take a boat the good old-fashioned way?"],
        aftermathTitle: 'THE GULF WILL NOT BE BRIDGED',
        aftermathText:
          'Although these plans are certainly imaginative, they are also completely impossible, full stop. <br>\nThe Gulf regional officials have been ordered to spend their money on developing water links and ports between the three areas instead. <br>\nWhy should one build a giant and extremely costly bridge when a good old boat will do? <br> <br>\n\n---> Neglect of Arabia and Qatar +10',
        effects: {
          setFlags: ['gulf_causeway_decided'],
          countryUpdates: [
            { countryId: 'saudi', neglectDelta: 10 },
            { countryId: 'qatar', neglectDelta: 10 },
          ],
        },
      },
    ],
  },

  {
    id: 'evt_gulf_causeway_complete',
    title: 'THE GULF HAS BEEN BRIDGED!',
    imageVariant: 'briefing',
    requiresFlags: ['gulf_causeway_completed_ready'],
    forbidsFlags: ['gulf_causeway_completed_done'],
    description:
      "The grandest construction project of the century has just been completed! <br>\nBahrain is no longer an island: it is now linked to the Arabian peninsula and Qatar by two truly behemoth bridges, the longest in the world. <br>\nThe President's motorcade was the first to cross to Bahrain and then to Qatar by means of the bridge, where he was greeted by throngs of jubilant people, ecstatic over the newfound connections with their fellow Arab brothers! <br>\nWe expect Bahrain to be more integrated into the wider Arab homeland and the region's economy to be further boosted by this Gulf Causeway, which will go down in history as one of the crowning achievements of unity. <br> <br>\n\n---> Economic development of Qatar and Arabia +50 <br>\n---> Stability of Qatar and Arabia +1\n---> Popularity +10 <br>\n---> Neglect of Qatar and Arabia -30 <br>\n---> Prestige +500",
    choices: [
      {
        id: 'gulf_causeway_done_ok',
        label: 'Nothing can divide a united Arab homeland!',
        effectsText: [
          'Qatar & Arabia Development +50 · Stability +1 · Neglect -30 · Popularity +10 · Prestige +500',
        ],
        effects: {
          popularityDelta: 10,
          prestigeDelta: 500,
          setFlags: ['gulf_causeway_completed_done'],
          clearFlags: ['gulf_causeway_completed_ready'],
          countryUpdates: [
            { countryId: 'saudi', stabilityDelta: 1, neglectDelta: -30 },
            { countryId: 'qatar', stabilityDelta: 1, neglectDelta: -30 },
          ],
        },
      },
    ],
  },

  {
    id: 'evt_gulf_abridged_complete',
    title: 'THE GULF HAS BEEN (PARTLY) BRIDGED!',
    imageVariant: 'briefing',
    requiresFlags: ['gulf_abridged_completed_ready'],
    forbidsFlags: ['gulf_abridged_completed_done'],
    description:
      "The grandest construction project of the century has just been completed! <br>\nBahrain is no longer an island: it is now linked to the Arabian peninsula by the truly titanic 'Gamal Abdel Nasser Causeway', the longest bridge in the world. <br>\nThe President's motorcade was the first to cross to Bahrain by means of the bridge, where he was greeted by throngs of jubilant people, ecstatic over the newfound connections with their fellow Arab brothers! <br>\nWe expect Bahrain to be more integrated into the wider Arab homeland and the region's economy to be further boosted by means of this bridge, which will go down in history as one of the crowning achievements of unity. <br> <br>\n\n---> Economic development of Qatar and Arabia +25 <br>\n---> Stability of Qatar and Arabia +1\n---> Neglect of Qatar and Arabia -15 <br>\n---> Popularity +5 <br>\n---> Prestige +200",
    choices: [
      {
        id: 'gulf_abridged_done_ok',
        label: 'A monument across the Gulf!',
        effectsText: [
          'Qatar & Arabia Development +25 · Stability +1 · Neglect -15 · Popularity +5 · Prestige +200',
        ],
        effects: {
          popularityDelta: 5,
          prestigeDelta: 200,
          setFlags: ['gulf_abridged_completed_done'],
          clearFlags: ['gulf_abridged_completed_ready'],
          countryUpdates: [
            { countryId: 'saudi', stabilityDelta: 1, neglectDelta: -15 },
            { countryId: 'qatar', stabilityDelta: 1, neglectDelta: -15 },
          ],
        },
      },
    ],
  },

  // Project Proposal 6 - Saudi Arabia must be part of the UAR, budget > 25, Israel exists, Sinai not occupied
  {
    id: 'evt_tiran_bridge_proposal',
    title: 'BRIDGING THE STRAITS',
    imageVariant: 'briefing',
    requiresProtectorates: ['saudi'],
    requiresCountryIds: ['israel'],
    forbidsTraits: ['sinai_occupied'],
    minBudget: 25,
    forbidsFlags: ['tiran_bridge_decided'],
    description:
      'The twin shores of Egypt and Arabia, so close yet so far apart, are yearning to be connected! <br>\nOnly around 15 kilometers separate the twin halves of the Arab Republic, and many are beginning to call for this short distance to be bridged. <br>\nIt would be quite the boon to the Sinai and Tabuk areas, and could eventually serve as a land route for the Hajj pilgirmage. <br>\nUnfortunately, this planned bridge passes through the Straits of Tiran, a flashpoint even in the best of times... <br>\nWe cannot say for sure how Israel would react to this new project.',
    choices: [
      {
        id: 'tiran_bridge_yes',
        label: 'We will connect our nation and nobody can stop us! (prestige +150 and -$5/turn)',
        effectsText: ['One can only hope Tel-Aviv is accommodating...'],
        aftermathTitle: 'THE STRAITS WILL BE BRIDGED!',
        aftermathText:
          'Heavy equipment has moved into position around Sharm El Sheikh in order to lay the foundations for the great bridge, which has been tentatively named the "Al-Wahda Bridge" for its role in uniting the Arab people. <br>\nThe contingent of the United Nations Emergency Force (UNEF), which is looking more and more like an anachronism from the days before the Arabs were one, has been reassured that this is not a step toward a war with Israel. <br>\nMeanwhile, backchannel communications with Tel-Aviv are promising that this bridge will not impede Israeli ships from navigating the Tiran Straits. <br>\nJust as Musa ibn Abram once parted the waters and connected the two sides of the Red Sea thousands of years ago, the man-made miracles of today will do the same. <br> <br>\n\n---> Prestige +150 <br>\n---> Stability of Arabia +1 <br>\n---> A new RnD project is available (it should take around four years, given no unexpected events occur)',
        effects: {
          prestigeDelta: 150,
          unlockRnD: ['al_wahda_bridge'],
          setFlags: ['tiran_bridge_decided'],
          countryUpdates: [{ countryId: 'saudi', stabilityDelta: 1 }],
        },
      },
      {
        id: 'tiran_bridge_no',
        label: 'No, it would be too dangerous',
        effectsText: ['Are you scared of Israel?'],
        aftermathTitle: 'THE STRAITS WILL NOT BE BRIDGED',
        aftermathText:
          'To be honest, we really do not need a bridge across the Red Sea that much... <br>\nEspecially in such a location as the Tiran Strait... <br>\nThe engineers continue yearning for what could have been, while the ideologues dream of a free Palestinian state someday connecting the two parts of the Arab Republic. <br>\nThese same ideologues are also usually the ones accusing us of bending to the Zionists over the bridge issue - politics can be such a headache sometimes... <br> <br>\n\n---> Neglect of Arabia +5',
        effects: {
          setFlags: ['tiran_bridge_decided'],
          countryUpdates: [{ countryId: 'saudi', neglectDelta: 5 }],
        },
      },
    ],
  },

  {
    id: 'evt_tiran_bridge_complete',
    title: 'THE BRIDGE OF UNITY',
    imageVariant: 'briefing',
    requiresFlags: ['tiran_bridge_completed_ready'],
    forbidsFlags: ['tiran_bridge_completed_done'],
    description:
      "The Arab homeland is divided no more! <br>\nToday, we have completed the grand Al-Wahda (Unity) bridge that links the Sinai and the Arabian peninsula. President Nasser's motorcade was the first over the new bridge, accompanied by overwhelming cheers and shouts from both sides of the Tiran Straits. <br>\nNot only will it serve as a route for Hajj pilgrims and facilitate links between Egypt and the rest of the Arab homeland, it also means that military movements will be much less complicated (we made sure to reinforce the bridge for that). <br>\nOnly a few hours after the celebration, the Zionists attempted a provocation by sailing their ships under the bridge: although in their jubilation the people called for punishment, the President relented on this occassion, and the following dozen occassions. <br>\nWe have avoided a war with Israel over the Tiran bridge and united the homeland in one fell swoop: this is a miracle to rival Musa ibn Abram's! <br> <br>\n\n---> Prestige +300 <br>\n---> Popularity +10 <br>\n---> Economic development +15 and economic development of Arabia +15 <br>\n---> Neglect of Arabia -15 <br>\n---> Relations with Israel -2 <br>\n---> Nevertheless, you gain an advantage in a future war with Israel",
    choices: [
      {
        id: 'tiran_bridge_complete_ok',
        label: 'A miracle across the Red Sea!',
        effectsText: [
          'Prestige +300 · Popularity +10 · Development +15 · Arabia Neglect -15 · Advantage vs Israel',
        ],
        effects: {
          prestigeDelta: 300,
          popularityDelta: 10,
          developmentDelta: 15,
          setFlags: ['tiran_bridge_completed_done', 'al_wahda_war_advantage'],
          clearFlags: ['tiran_bridge_completed_ready'],
          countryUpdates: [
            { countryId: 'saudi', neglectDelta: -15 },
            { countryId: 'israel', relationDelta: -20 },
          ],
        },
      },
    ],
  },

  {
    id: 'evt_tiran_bridge_attacked',
    title: 'THE TIRAN BRIDGE HAS BEEN ATTACKED!',
    imageVariant: 'warroom',
    requiresFlags: ['tiran_bridge_attacked_pending'],
    forbidsFlags: ['tiran_bridge_attacked_done'],
    description:
      "A terrible tragedy has just occurred in the Straits of Tiran! <br>\nAs construction was wrapping up on the Al-Wahda Bridge between Egypt and Arabia, a series of explosions rocked the site, collapsing its main span into the water. <br>\nSeveral dozen workers were killed and many more injured: this is a clear act of terrorism! <br>\nEfforts by the Mukhabarat have turned up several suspects affiliated with the Muslim Brotherhood, while Israel swears its non-involvement in the issue. <br>\nHowever, there seems to be little motive for any party to commit this horrid act and conspiracies are swirling. <br>\nPresident Nasser has made an immediate visit to the site of the bombing and is preparing a stirring speech to a shocked homeland. What topics should we focus on?",
    choices: [
      {
        id: 'tiran_blame_ikhwan',
        label: 'We will wipe out the Muslim Brotherhood! (prestige -50)',
        effectsText: ['The fury of the Arabs will be turned on the Ikhwan'],
        aftermathTitle: 'THE TIRAN BRIDGE HAS BEEN ATTACKED!',
        aftermathText:
          "President Nasser, in a fiery speech, has officially pointed the finger at the Muslim Brotherhood. <br>\nAnyway, the captured suspects have already confessed to the bombing as part of some kind of grandiose jihad against the government. <br>\nAcross the Republic, the Ikhwan's members are arrested and executed, with incensed mobs doing much of the dirty work for us. <br>\nThe entire world is shocked at the scenes of violence emerging out of the Middle East! <br>\nIn the meantime, work slowly but surely starts over on the Al-Wahda Bridge - what was supposed to bring unity has instead been a harbinger of deep division. <br> <br>\n\n---> The strength of the Muslim Brotherhood decreases precipitously (-8) <br>\n---> The Muslim Brotherhood contestation is wiped out of all regions under your control <br>\n---> Progress on the Al-Wahda Bridge suffers a serious setback (-90%) <br>\n---> The 'Concessions to Islamists' society policy is locked <br>\n---> Prestige -50",
        effects: {
          ikhwanDelta: -8,
          prestigeDelta: -50,
          setFlags: ['tiran_bridge_attacked_done', 'islamist_concessions_locked'],
          clearFlags: ['tiran_bridge_attacked_pending'],
          conditionalOutcomeKey: 'tiran_attack_ikhwan',
        },
      },
      {
        id: 'tiran_blame_israel',
        label: 'The Zionists have orchestrated the bombing! (prestige +100)',
        effectsText: ['The fury of the Arabs will be turned on Israel'],
        aftermathTitle: 'THE TIRAN BRIDGE HAS BEEN ATTACKED!',
        aftermathText:
          "President Nasser, in a fiery speech, has officially pointed the finger at the Zionist entity. <br>\nThey have the means and the motive to do so, and for many, that is enough reason to cast the blame. <br>\nAcross the Republic, incensed mobs burn down Jewish businesses and synagouges, with most of the beleaguered population fleeing into Tel-Aviv's arms. <br>\nThe entire world is shocked at the scenes of violence emerging out of the Middle East, which begins to resemble a grisly pogrom... <br>\nMilitary exercises are being conducted in Jordan and the Golan Heights while spontaneous attacks by Arabs have been reported in occupied Palestine. <br>\nThe UNEF contingent in the Sinai has been evacuated and a blockade of the Straits of Tiran was imposed, as several Free Officers in their righteous anger openly call for the destruction of the Zionist entity. <br>\nAs work once again restarts on the Al-Wahda Bridge, the world seems to hold its breath for what seems like an inevitable retaliation on Israel's part. <br> <br>\n\n---> Relations collapse with Israel (you are used to that already) <br>\n---> Many countries around the world are condemning you <br>\n---> Prestige +100 and popularity +10 <br>\n---> Progress on the Al-Wahda Bridge suffers a serious setback (-90%) <br>\n---> If Israel is in one of the superpowers' blocs, third world score +3 <br>\n---> Your foreign policy shifts to 'Aggressive Anti-Imperialism' <br>\n---> If you lose the Sinai, the Al-Wahda Bridge will be locked\n---> Israel will retaliate against you",
        effects: {
          prestigeDelta: 100,
          popularityDelta: 10,
          foreignPolicy: 'aggressive_anti_imperialism',
          setFlags: ['tiran_bridge_attacked_done'],
          clearFlags: ['tiran_bridge_attacked_pending'],
          conditionalOutcomeKey: 'tiran_attack_israel',
        },
      },
      {
        id: 'tiran_blame_usa',
        label: 'This is an American plot! (prestige +50)',
        effectsText: ['The fury of the Arabs will be turned on the United States'],
        aftermathTitle: 'THE TIRAN BRIDGE HAS BEEN ATTACKED!',
        aftermathText:
          'President Nasser, in a fiery speech, has officially pointed the finger at the Americans. <br>\nThey have tried to sabotage us ever since we stood up to their domination of the Middle East, but this time, they will not be left unpunished. <br>\nAcross the Republic, mass demonstations against the USA have taken place, with angry mobs burning down the American embassy. <br>\nWe have now officially broken off diplomatic relations with the United States! The Soviets are no doubt overjoyed to see it happen. <br>\nIn the meantime, work slowly but surely starts over on the Al-Wahda Bridge. <br> <br>\n\n---> American prestige -250 <br>\n---> Third world score +5 <br>\n---> Prestige +50 and popularity +5 <br>\n---> Progress on the Al-Wahda Bridge suffers a serious setback (-90%) <br>\n---> The \'Pro-American Alignment\' foreign policy will be locked for five years\' duration and will cost more to switch to <br>\n---> The United States will be extremely hostile to you',
        effects: {
          usaPrestigeDelta: -250,
          thirdWorldDelta: 5,
          prestigeDelta: 50,
          popularityDelta: 5,
          setFlags: ['tiran_bridge_attacked_done', 'pro_american_100_surcharge'],
          clearFlags: ['tiran_bridge_attacked_pending'],
          conditionalOutcomeKey: 'tiran_attack_usa',
        },
      },
      {
        id: 'tiran_blame_ussr',
        label: 'This is a Soviet scheme! (prestige +50)',
        effectsText: ['The fury of the Arabs will be turned on the USSR'],
        aftermathTitle: 'THE TIRAN BRIDGE HAS BEEN ATTACKED!',
        aftermathText:
          'President Nasser, in a fiery speech, has officially pointed the finger at the Soviets. <br>\nThose one-time comrades have never accepted our independent streak, and have now shockingly betrayed us. <br>\nAcross the Republic, mass demonstations against the USSR have taken place, with angry mobs burning down the Soviet embassy. <br>\nWe have now officially broken off diplomatic relations with the USSR! The Americans are no doubt overjoyed to see it happen. <br>\nIn the meantime, work slowly but surely starts over on the Al-Wahda Bridge. <br> <br>\n\n---> Soviet prestige -250 <br>\n---> Third world score +5 <br>\n---> Prestige +50 and popularity +5 <br>\n---> Progress on the Al-Wahda Bridge suffers a serious setback (-90%) <br>\n---> The \'Pro-Soviet Alignment\' foreign policy will be locked for five years\' duration and will cost more to switch to <br>\n---> The Soviet Union will be extremely hostile to you',
        effects: {
          ussrPrestigeDelta: -250,
          thirdWorldDelta: 5,
          prestigeDelta: 50,
          popularityDelta: 5,
          setFlags: ['tiran_bridge_attacked_done'],
          clearFlags: ['tiran_bridge_attacked_pending'],
          conditionalOutcomeKey: 'tiran_attack_ussr',
        },
      },
      {
        id: 'tiran_rebuild',
        label: 'We will rebuild the bridge, greater than ever before! (prestige -100)',
        effectsText: ['The fury of the Arabs will be channeled into reconstruction'],
        aftermathTitle: 'THE TIRAN BRIDGE HAS BEEN ATTACKED!',
        aftermathText:
          'President Nasser, in a stirring speech, has promised to rebuild the Al-Wahda Bridge, whatever it takes. <br>\nWe must move forward from this cowardly terrorist attack and redouble our efforts. <br>\nThey may have destroyed this bridge, but they can never destroy our resolve! Those brave workers died as heroes of Arab unity, and their martyrdom will never be forgotten. <br>\nFilled with fervor, the Arab people are volunteering in droves to help out! <br>\nAs work on the bridge restarts, a small but vocal minority is decrying the lack of punishment for this crime, but a few choice executions of suspects will have to satisfy them, for now. <br> <br>\n\n---> Prestige -100 and popularity +2 <br>\n---> Progress on the Al-Wahda Bridge suffers a setback (-60%)',
        effects: {
          prestigeDelta: -100,
          popularityDelta: 2,
          setFlags: ['tiran_bridge_attacked_done'],
          clearFlags: ['tiran_bridge_attacked_pending'],
          conditionalOutcomeKey: 'tiran_attack_rebuild',
        },
      },
    ],
  },

  // Project Proposal 7 - Saudi Arabia must be part of the UAR, ~1 year after integration
  {
    id: 'evt_mecca_renovation',
    title: 'A GROWING UMMAH',
    imageVariant: 'briefing',
    requiresProtectorates: ['saudi'],
    requiresFlags: ['saudi_1yr_in_uar'],
    forbidsFlags: ['mecca_decided'],
    description:
      "The abode of Islam, much like the Arab Republic, does not remain static: it is growing by leaps and bounds! <br>\nMillions of new Muslims are being added every year to the ranks of the Ummah, and taken alongside the development of transport infrastructure to even the most remote of places, our ministers fear that the Hajj and Umrah pilgrimages will soon be overcrowded. <br>\nThis nightmare scenario of a deluge of humanity overwhelming the Holy Cities must be averted at all costs. <br>\nOur ministers are planning a signifcant renovation of the Great Mosque and the city itself, as well as improving the region's connections with the wider world, in order to improve the flow of traffic and accommodate more of the faithful. <br>\nThe Saudis were already laying the groundwork for this, but the righeous Arabian Revolution disrupted these plans. It is up to us to pick up from where they left off!",
    choices: [
      {
        id: 'mecca_accommodate',
        label: 'Let us accommodate our pilgrims (prestige +150 and $5/turn)',
        effectsText: ['We will make sure all our brothers in the faith are able to undertake the Hajj'],
        aftermathTitle: 'THE RENOVATION OF MECCA',
        aftermathText:
          "It would be complete negligence not to tend to our religious duties: are we not the guardians of the Holy Mosques? <br>\nThe half-finished Saudi projects for the expansion of the Masjid al-Haram are finally being completed, as well as a host of new ones: building more minarets, adding another floor, constructing roadways... <br>\nMecca itself is seeing a housing boom as new hotels and other accommodations for pilgrims are being set up. <br>\nThe rest of the region is also seeing an explosion in government investment - Jeddah is slated to be turned into a world port and a railway from Mecca to Medina is in the works. <br>\nIt is not only a boon for our brethren who wish to undertake a pillar of the faith, but also a boost to the local economy - and we will reap the rewards! <br> <br>\n\n---> Popularity +15 (this is widely applauded across the Arab and Muslim Worlds) <br>\n---> -$5/turn <br>\n---> Stability of Arabia +2 <br>\n---> Neglect of Arabia -20 <br>\n---> Don't expect your budget back: the Islamic world is always growing!",
        effects: {
          prestigeDelta: 150,
          popularityDelta: 15,
          setFlags: ['mecca_decided', 'mecca_renovation_active'],
          countryUpdates: [{ countryId: 'saudi', stabilityDelta: 2, neglectDelta: -20 }],
        },
      },
      {
        id: 'mecca_quotas',
        label: 'Let us simply institute quotas (prestige -200)',
        effectsText: ['The Holy City should not be defiled'],
        aftermathTitle: 'THE HAJI QUOTA',
        aftermathText:
          "In light of the growing worldwide Muslim population, we have seen fit to institute a yearly quota for the Hajj. <br>\nNow, only a select few of the faithful will be permitted to go on the annual pilgrimage that every Muslim must undertake once in their life. <br>\nThe quota is on a country-by-country basis, allocated based on each nation's Muslim population. <br>\nThis restriction on a pillar of the faith is rather unpopular, but will need to be done to avoid a horrific crowd overwhelming Islam's most sacred site. <br>\n\n---> Popularity -15 (this is unpopular amongst the Arab and Muslim worlds) <br>\n---> Stability of Arabia -1 <br>\n---> Prestige -200 <br>\n---> Neglect of Arabia +25 <br>\n---> This is a band-aid solution and will probably not solve all your problems: expect negative occurrences every Hajj!",
        effects: {
          popularityDelta: -15,
          prestigeDelta: -200,
          setFlags: ['mecca_decided', 'hajj_quotas_active'],
          countryUpdates: [{ countryId: 'saudi', stabilityDelta: -1, neglectDelta: 25 }],
        },
      },
    ],
  },

  // Project Proposal 8 - Saudi Arabia must be part of the UAR and Dubai plan rejected OR collapsed
  {
    id: 'evt_jubail_yanbu',
    title: 'THE FLAMES OF INDUSTRY',
    imageVariant: 'oil',
    requiresProtectorates: ['saudi'],
    requiresFlags: ['dubai_rejected_or_collapsed'],
    forbidsFlags: ['jubail_yanbu_decided'],
    description:
      "The Arabian officials, seeing the failure of the Dubai plan first-hand, are now putting forward a far more modest proposal on our desk. <br>\nAlthough 'modest' might not be the word to describe it, considering that the Arabians are planning to build the world's largest industrial park. <br>\nAl Jubail is currently a modest fishing and pearling village on the shores of the Arabian Gulf. The Arabians, however, are calling for its complete transformation. <br>\nInspired by the Soviet Five-Year Plans, the Jubail project aims to construct a sprawling factory city, with steelworks and petrochemical production facilities. <br>\nNot to be satisfied with just one production center, another plan calls for a similar transformation in Yanbu, on the other side of the peninsula. The Soviets, always willing to support a socialist state's industrialization, are ready to help us. <br>\nShould we really give our funding to these Arabian dreams?",
    choices: [
      {
        id: 'jubail_yanbu_yes',
        label: 'Let us unleash the fires of industry! (-$5/turn and prestige +50)',
        effectsText: ['A long-term project with guaranteed returns'],
        aftermathTitle: 'THE FLAMES OF INDUSTRY',
        aftermathText:
          "Jubail and Yanbu occupy good ground for industrial agglomerations: both cities are close to the ocean, allowing for easy shipping of goods and cooling of facilities. <br>\nJubail in particular is close to vast oil fields which makes it an excellent place to establish petrochemical plants. <br>\nThe government was mesmerized by the Arabian promises and signed off on the project. Soviet advisors have been brought to the site, where they will help construct the world's greatest factories. <br>\nThose same experts who built the forges of Magnitogorsk and Chelyabinsk, the armories of Izhevsk and Stalingrad, and the plants of Tolyatti and Gorky are here today in Arabia to begin the work at Jubail and Yanbu! <br>\nThis will mark the beginning of a great triumph in the industrialization of the Arab homeland. <br> <br>\n\n---> Prestige +50 <br>\n---> Third world score -3 <br>\n---> Stability of Arabia +1 and economic development of Arabia +5 <br>\n---> Neglect of Arabia -25 <br>\n---> The economy of Arabia will slowly develop <br>\n---> A new RnD project is available",
        effects: {
          prestigeDelta: 50,
          thirdWorldDelta: -3,
          unlockRnD: ['jubail_yanbu'],
          setFlags: ['jubail_yanbu_decided', 'jubail_yanbu_active'],
          countryUpdates: [{ countryId: 'saudi', stabilityDelta: 1, neglectDelta: -25 }],
        },
      },
      {
        id: 'jubail_yanbu_no',
        label: 'No, let us just invest more in Helwan (-$25)',
        cost: 25,
        effectsText: ['All we need is in Egypt anyway'],
        aftermathTitle: 'THE FLAMES OF INDUSTRY',
        aftermathText:
          'The facilities at Helwan are enough to serve our needs: they just need some expansion. <br>\nA couple steelworks here, a cement plant or two there, and viola! <br>\nSome whisper that the Arab Republic has become dangerously centralized in Egypt: it is probably nothing... <br> <br>\n\n---> Stability of Arabia -1 <br>\n---> Neglect of Arabia +10 <br>\n---> Neglect of all other protectorates +5 <br>\n---> Economic development +10',
        effects: {
          budgetDelta: -25,
          developmentDelta: 10,
          setFlags: ['jubail_yanbu_decided'],
          countryUpdates: [{ countryId: 'saudi', stabilityDelta: -1, neglectDelta: 10 }],
          conditionalOutcomeKey: 'helwan_neglect_all_others',
        },
      },
    ],
  },

  {
    id: 'evt_jubail_yanbu_complete',
    title: 'THE FIRES OF INDUSTRY ROAR!',
    imageVariant: 'oil',
    requiresFlags: ['jubail_yanbu_completed_ready'],
    forbidsFlags: ['jubail_yanbu_completed_done'],
    description:
      'The Revolutionary Commission for Jubail and Yanbu has announced that both flagship cities have successfully been transformed into major industrial centers! <br>\nAl-Jubail on the east coast of Arabia is focused on the flourishing petrochemical sector, pumping out plastics, polymers, fertilizers, and all sorts of industrial gases. <br>\nYanbu on the west coast also hosts several petrochemical, steelworks, and cement factories. Its refineries can process tens of thousands of barrels a day into gasoline for our people and army, and its ports export this oil to the rest of the world. <br>\nThe Revolutionary Commission does not rest on its laurels and already plans are being made for further expansions to realize the vision of turning them into the world\'s largest industrial complexes. They are also calling for an oil pipeline between Jubail and Yanbu to potentially reduce the chokepoint effect from the Strait of Hormuz. <br>\nThe Soviets, naturally, are also taking their share of the credit for this success. <br>\nThe fires of industry roar forevermore over the harsh deserts of Arabia! <br> <br>\n\n---> Prestige +100 <br>\n---> Monthly budget +$10/turn <br>\n---> Soviet prestige +50 <br>\n---> Popularity +5 <br>\n---> Neglect of Arabia -30 <br>\n---> Wealth level of Arabia +1',
    choices: [
      {
        id: 'jubail_yanbu_done_ok',
        label: 'Industrialization transforms the Arabian Peninsula!',
        effectsText: [
          'Prestige +100 · +$10/turn · Soviet Prestige +50 · Popularity +5 · Arabia Neglect -30 · Arabia Wealth +1',
        ],
        effects: {
          prestigeDelta: 100,
          baseIncomeDelta: 10,
          ussrPrestigeDelta: 50,
          popularityDelta: 5,
          setFlags: ['jubail_yanbu_completed_done'],
          clearFlags: ['jubail_yanbu_completed_ready', 'jubail_yanbu_active'],
          countryUpdates: [{ countryId: 'saudi', neglectDelta: -30 }],
          conditionalOutcomeKey: 'jubail_yanbu_wealth_up',
        },
      },
    ],
  },

  // Project Proposal 9 - Syria and Iraq must be part of the UAR, budget > 25
  {
    id: 'evt_euphrates_dam',
    title: 'A DAM FUSS',
    imageVariant: 'briefing',
    requiresProtectorates: ['syria', 'iraq'],
    minBudget: 25,
    forbidsFlags: ['euphrates_dam_decided'],
    description:
      "The outspoken and headstrong governor of Syria Hafez al-Assad, who has wormed his way up the ranks of government, is pushing for a large-scale industrial investment into his province. <br>\nWe are ready to sign off on most of his proposals, save for one: a large dam on the Euphrates river. <br>\nSuch a dam would be a big commitment, but Assad says that it would provide hydroelectric power and irrigation to the entire region. <br>\nThis has naturally been opposed by the Iraqis, who feel that the Syrians may restrict the river's flow downstream. <br>\nInstead, they have come to us with plans for a dam of their own: naturally, we can only spare the funds for one dam, even after the Soviet Union pledged its support to financing it. Where should we begin this contentious project?",
    choices: [
      {
        id: 'euphrates_syria',
        label: 'We will build the dam in Syria ($5/turn)',
        effectsText: ['Will please the Syrians but displease Iraq and slightly decrease third world score'],
        aftermathTitle: 'THE SYRIAN DAM',
        aftermathText:
          'President Nasser reviewed the options and eventually chose the Syrian side. <br>\nNot only will this dam help develop the Syrian economy, it will also ensure the restless Syrians are more loyal to the Arab Republic in the long run. <br>\nMediation between the two sides eventually settled most of the issues: Syria committed to letting enough water flow into Iraq for agriculture. Still, this decision has proven to be unpopular in the Iraqi regions. <br>\nWork on the newly-christened "Al-Thawra Dam" is beginning under governor Assad\'s supervision. A new settlement in the desert is being constructed for the dam workers, and Soviet technicians and heavy machinery are helping out. <br>\nArchaeological sites along the river will also need to be excavated and brought to higher ground before the dam is complete and the reservoir is filled. <br>\nSyria\'s governor, putting his stamp on the project, has already decreed that the future dam reservoir be named "Lake Assad". <br> <br>\n\n---> Third world score -2 <br>\n---> Syrian economic development +20 <br>\n---> Syrian stability +1 and Iraqi stability -2: popularity -3 (there are more Iraqis than Syrians) <br>\n---> Syrian neglect -20, and Iraqi neglect +10 <br>\n---> The dam will take 5 years to construct - until then, $5/turn',
        effects: {
          thirdWorldDelta: -2,
          popularityDelta: -3,
          setFlags: ['euphrates_dam_decided', 'thawra_dam_active'],
          countryUpdates: [
            { countryId: 'syria', stabilityDelta: 1, neglectDelta: -20 },
            { countryId: 'iraq', stabilityDelta: -2, neglectDelta: 10 },
          ],
        },
      },
      {
        id: 'euphrates_iraq',
        label: 'We will build the dam in Iraq ($5/turn)',
        effectsText: ['Will please the Iraqis but displease Syria and slightly decrease third world score'],
        aftermathTitle: 'THE IRAQI DAM',
        aftermathText:
          "President Nasser reviewed the options and eventually chose the Iraqi side. <br>\nThis is as much a political decision as it is an economic one: it is far more important to keep Iraq appeased than Syria. <br>\nAfter a complaint from Damascus, we were forced to mediate between the two parties, eventually coming to an agreement where Iraq sends a certain amount of its electricity and agricultural produce to Syria. <br>\nWork on a dam at Haditha is now commencing, with large-scale Soviet financial and technical help. <br>\nArchaeological sites along the river will also need to be excavated and brought to higher ground before the dam is complete and the reservoir is filled. <br> <br>\n\n---> Third world score -2 <br>\n---> Iraqi economic development +15 <br>\n---> Iraqi stability +1 and Syrian stability -2: popularity +2 (there are more Iraqis than Syrians) <br>\n---> Syrian neglect +20, and Iraqi neglect -10 <br>\n---> The dam will take 5 years to construct - until then, $5/turn <br> <br>\n\n<i> Consider yourself lucky - that dam took 10 years to build in real life! </i>",
        effects: {
          thirdWorldDelta: -2,
          popularityDelta: 2,
          setFlags: ['euphrates_dam_decided', 'haditha_dam_active'],
          countryUpdates: [
            { countryId: 'iraq', stabilityDelta: 1, neglectDelta: -10 },
            { countryId: 'syria', stabilityDelta: -2, neglectDelta: 20 },
          ],
        },
      },
      {
        id: 'euphrates_none',
        label: 'We do not need a dam on the Euphrates (prestige -50)',
        effectsText: ['Will antagonize both sides'],
        aftermathTitle: "WE DON'T GIVE A DAM!",
        aftermathText:
          'Faced with requests and pleas from both provinces, President Nasser decided to... do nothing. <br>\nIndeed, none of the options seem to be worth a dam. <br>\nThis refusal from the central government has actually united both Iraq and Syria... against us. <br>\nAfter all, they say, why should Egypt get a dam and not them? <br>\nThe fuss stirred up by the politicians in Damascus and Baghdad, especially the Ba\'athists, has unfortunately caught the ears of the wider Arab world, who are beginning to wonder if the Arab Republic is simply an Egyptian domination. <br> <br>\n\n---> Stability of Iraq and Syria -1 <br>\n---> Neglect of Iraq and Syria +25 <br>\n---> Popularity -10',
        effects: {
          prestigeDelta: -50,
          popularityDelta: -10,
          setFlags: ['euphrates_dam_decided'],
          countryUpdates: [
            { countryId: 'iraq', stabilityDelta: -1, neglectDelta: 25 },
            { countryId: 'syria', stabilityDelta: -1, neglectDelta: 25 },
          ],
        },
      },
    ],
  },

  // Project Proposal 10 - Algeria must be part of the UAR, Boumediene elevated, budget > 25
  {
    id: 'evt_algeria_industrialization',
    title: 'ALGERIAN AMBITIONS',
    imageVariant: 'oil',
    requiresProtectorates: ['algeria'],
    requiresFlags: ['boumediene_in_algeria'],
    minBudget: 25,
    forbidsFlags: ['algeria_ind_decided'],
    description:
      "Algeria's governor Houari Boumediene and his fellow FLN comrades are planning to turn their region into the industrial center of the Maghreb. <br>\nBlessed by rich oil and gas reserves, the Algerians hope to channel the money into setting up factories and infrastructure across the country, with a little help from the central government. <br>\nAs it is heavily inspired by the Soviet experience with industrialization, the USSR is naturally willing to offer its aid in our efforts. <br>\nSeveral promising sites have been picked out, and Algiers is only waiting for the prerequisite investments. <br>\nShould we give this project our blessing?",
    choices: [
      {
        id: 'algeria_ind_yes',
        label: 'Let us give the Algerians what they need ($5/turn)',
        effectsText: ['The Algerian economy will develop'],
        aftermathTitle: 'THE INDUSTRIALIZATION OF ALGERIA',
        aftermathText:
          'No people embody the Arab revolutionary spirit more than the Algerians, who fought the French colonialists head-on and triumphed! <br>\nIt is only fair for the rest of the Arab homeland to contribute to pulling Algeria out of poverty and into progress. <br>\nHighlights of the industrialization program include massive steelworks at El Hadjar, a port and natural gas refineries at Arzew, automotive plants at Rouïba... <br>\nThe entirety of Algeria is buzzing with activity as workers and specialists from all over the Arab Republic are heading to participate in the building of a modern province. <br>\nSoviet technicians have also arrived to apply their experience in constructing factories across the USSR to Algeria: the entire socialist world is paying back its debts to the Algerian people! <br> <br>\n\n---> Algerian economic development +20 and stability +2 <br>\n---> Algerian neglect -35 <br>\n---> The Algerian economy will (slowly) develop <br>\n---> Third world score -1 <br>\n---> $5/turn until the Algerian economy reaches an Average level <br>\n---> Popularity +4',
        effects: {
          thirdWorldDelta: -1,
          popularityDelta: 4,
          setFlags: ['algeria_ind_decided', 'algeria_ind_active'],
          countryUpdates: [{ countryId: 'algeria', stabilityDelta: 2, neglectDelta: -35 }],
        },
      },
      {
        id: 'algeria_ind_no',
        label: 'Let them do it themselves',
        effectsText: ['They really shouldn\'t be running to us for every little thing!'],
        aftermathTitle: 'ALGERIAN AMBITIONS',
        aftermathText:
          'Although we really do want to help our Algerian brethren develop their region, the central government simply does not have enough money on hand right now. <br>\nBoumediene and the other Algerian officials were encouraged to make do with what they have - and they certainly have plenty of oil money at their disposal. <br>\nIndustrialization efforts are conducted piecemeal and the planned factories and infrastucture will not be completed for many years. <br> <br>\n\n---> Neglect of Algeria +20',
        effects: {
          setFlags: ['algeria_ind_decided', 'algeria_ind_slow'],
          countryUpdates: [{ countryId: 'algeria', neglectDelta: 20 }],
        },
      },
    ],
  },

  // Project Proposal 11 - Algeria, Morocco, Tunisia, Libya, Sudan, Mauritania all in UAR, 1 year passed
  {
    id: 'evt_green_dam',
    title: 'A SEA OF GREEN',
    imageVariant: 'briefing',
    requiresProtectorates: ['algeria', 'morocco', 'tunisia', 'libya', 'sudan', 'mauritania'],
    requiresFlags: ['maghreb_sahel_1yr_in_uar'],
    forbidsFlags: ['green_dam_decided'],
    description:
      'The day-to-day shifting of Saharan sand dunes is almost imperceptible to human eyes, but as the years pass, things are becoming worryingly clear: <br>\nThe great desert is expanding at an alarming rate. <br>\nOur scientists are clear: if nothing is done, we could see the desertification of vast parts of the Maghreb and all of our Sahelian territories by the 21st century. <br>\nAn interesting proposal has reached our desk from the Algerian province: they believe that by planting a vast barrier of forest between the Sahara and our arable lands, we could halt the spread of the desert. <br>\nThe gigantic "Green Dam" is envisioned to stretch from Morocco to Libya in the north, with southern sections in Mauritania and Sudan. <br>\nIt is a massive undertaking, but future generations will thank us for our foresight.',
    choices: [
      {
        id: 'green_dam_yes',
        label: 'Let us push back the deserts! ($5/turn and prestige +100)',
        effectsText: ['Will it be enough to stop the forces of nature?'],
        aftermathTitle: 'A SEA OF GREEN',
        aftermathText:
          'We could not bear to see the Sahara intrude on our fields and farms: for the sake of our future, it is time to protect our territory. <br>\nThe Green Dam was officially launched when President Nasser led the planting of 10,000 Aleppo pine trees in Djelfa. <br>\nIt is only the beginning: reserve army units were called up to assist the workers in afforestation efforts spanning twenty million hectares from the Mahgreb in the north to the Sahel in the south. <br>\nThis is environmental engineering on a titanic scale, visible for all the world to see. <br>\nThe Arab people, united as one, can push back even the greatest deserts and move even the highest dunes! <br> <br>\n\n---> $5/turn <br>\n---> Prestige +100 and popularity +6 <br>\n---> Neglect of Saharan and Sahelian protectorates -5 <br>\n---> Further deterioration of the Sahara is prevented (for now)',
        effects: {
          prestigeDelta: 100,
          popularityDelta: 6,
          setFlags: ['green_dam_decided', 'green_dam_active'],
          countryUpdates: [
            { countryId: 'morocco', neglectDelta: -5 },
            { countryId: 'algeria', neglectDelta: -5 },
            { countryId: 'tunisia', neglectDelta: -5 },
            { countryId: 'libya', neglectDelta: -5 },
            { countryId: 'sudan', neglectDelta: -5 },
            { countryId: 'mauritania', neglectDelta: -5 },
          ],
        },
      },
      {
        id: 'green_dam_no',
        label: 'That is a natural event (prestige -50)',
        effectsText: ['The desert is here... and it is hungry'],
        aftermathTitle: 'A SEA OF SAND',
        aftermathText:
          'This rather ludicrous idea was promptly dismissed by the ASU. <br>\nThe Arabs started off living in the harsh deserts and will no doubt be able to adapt to any challenge nature throws its way. <br>\nFor some reason, our behavior has rather frustrated the Algerians, who have gone forward with their Green Dam plan, though limited in scope to Algeria only. <br>\nAnyway, how can can we say for certain that the Sahara is really expanding? <br> <br>\n\n---> Neglect of Saharan and Sahelian protectorates +10',
        effects: {
          prestigeDelta: -50,
          setFlags: ['green_dam_decided', 'desertification_active'],
          countryUpdates: [
            { countryId: 'morocco', neglectDelta: 10 },
            { countryId: 'algeria', neglectDelta: 10 },
            { countryId: 'tunisia', neglectDelta: 10 },
            { countryId: 'libya', neglectDelta: 10 },
            { countryId: 'sudan', neglectDelta: 10 },
            { countryId: 'mauritania', neglectDelta: 10 },
          ],
        },
      },
    ],
  },

  // Project Proposal 12 - UGR & Arabia in UAR, nukes researched, Qattara excavated with nukes, no GMMRP disaster, budget > 25, Iran rel <= very bad
  {
    id: 'evt_arabian_canal',
    title: 'SETTING THINGS STRAIT',
    imageVariant: 'oil',
    requiresProtectorates: ['uae', 'saudi'],
    requiresTraits: ['egyptian_nukes'],
    requiresFlags: ['qattara_used_nukes', 'iran_relations_very_bad'],
    forbidsFlags: ['gmmrp_disaster', 'arabian_canal_decided'],
    minBudget: 25,
    description:
      'The Strait of Hormuz is a veritable chokepoint for most of the world\'s oil. <br>\nHowever, tensions with Tehran are rising and we never know when the belligerent Iranian regime might organize a blockade of the strait. <br>\nOnly a few naval mines could completely halt the Arab oil trade and upend the world economy. <br>\nA novel idea is gaining steam in certain quarters of the ASU: build a canal across the United Gulf Republics, from Sharjah to Fujairah to bypass the Strait of Hormuz entirely. <br>\nThe main problem with the canal is the presence of the tall Hajar Mountains in its path. <br>\nLuckily, the way forward was shown in Qattara - using more nuclear bombs to blast a way for the Arabian Canal!',
    choices: [
      {
        id: 'arabian_canal_nukes',
        label: 'Bombs away! ($5/turn and prestige +100)',
        effectsText: ['We will no longer be slaves to the Strait of Hormuz!'],
        aftermathTitle: 'ATOMIC EXCAVATION (again)',
        aftermathText:
          'The shockwaves of atomic blasts are now reverberating across the Strait of Hormuz. <br>\nOur nuclear industry is already at full-speed due to the past requirements of the Qattara Canal and we expect the work to be completed much faster this time. <br>\nAlthough the bombs are made as clean as possible, radioactive elements will always exist and there will have to be a lengthy period of environmental decontamination before the Arabian Canal can be opened and worked on. <br>\nIran has been duly informed about our peaceful nuclear blasts, but it seems they have instead chosen to see it as a show of force against them. Many minor earthquakes in Iran have also been triggered by the bombs, which does not endear us to them at all. Who knows what Iran could be up to... <br>\nAlthough many civilians will have to be relocated, this is a minor price for us. This atomic emancipation will finally free us from the shackles of the Strait! <br> <br>\n\n---> Prestige +100 <br>\n---> Relations with independent Gulf countries: -1 <br>\n---> Relations with Iran: -6 <br>\n---> DEFCON -1 <br>\n---> It will take 3 years to complete the project',
        effects: {
          prestigeDelta: 100,
          defconDelta: -1,
          setFlags: ['arabian_canal_decided', 'arabian_canal_active'],
          countryUpdates: [{ countryId: 'iran', relationDelta: -60 }],
          conditionalOutcomeKey: 'arabian_canal_gulf_relations',
        },
      },
      {
        id: 'arabian_canal_no',
        label: 'That would be unwise...',
        effectsText: ['And Iran could get the wrong ideas about it'],
        aftermathTitle: 'SETTING THINGS STRAIT',
        aftermathText:
          'This is an extremely silly idea, very unbecoming of the veteran politicians who have called for it. <br>\nUsing bombs to excavate the Qattara Canal already caused much controversy, let alone doing it right next to Iran... <br>\nPerhaps we will simply have to get along with our Persian neighbors instead. <br>\nBesides, if the worst happens and we do go to war with Iran, the Iranian navy will surely be lying at the bottom of the Arabian Gulf before it can try anything against the Strait of Hormuz.',
        effects: {
          setFlags: ['arabian_canal_decided'],
        },
      },
      {
        id: 'arabian_canal_pipelines',
        label: 'We should invest in oil pipelines away from the Strait instead ($50 and prestige +50)',
        cost: 50,
        effectsText: ['That will not solve all your problems'],
        aftermathTitle: 'THE ARABIAN PIPELINES',
        aftermathText:
          'Work is beginning on a series of great pipelines that will transport oil to safer areas. <br>\nThe first and largest is envisioned to cut through the middle of the peninsula to connect the oil fields in eastern Arabia with the Red Sea. <br>\nA second pipeline, going through the UGR, will connect that area\'s oil with the Arabian Sea. <br>\nA third potential expansion is planned to transport the Kuwaiti and Iraqi oil to the Mediterranean: far away from any strategic chokepoints. <br>\nAlthough the carrying capacity of these pipes is rather limited, we can at least guarantee that the oil will still flow in the event of war with Iran.',
        effects: {
          budgetDelta: -50,
          prestigeDelta: 50,
          setFlags: ['arabian_canal_decided', 'arabian_pipelines_active'],
        },
      },
    ],
  },

  {
    id: 'evt_arabian_canal_done',
    title: 'THE ARABIAN CANAL IS COMPLETE!',
    imageVariant: 'oil',
    requiresFlags: ['arabian_canal_done_ready'],
    forbidsFlags: ['arabian_canal_done'],
    description:
      'After years of hard work and radioactive explosions, the Arabian Canal has been declared complete after a lengthy decontamination process. <br>\nTo prove that it was safe, President Nasser and several of the ASU\'s leading politicians boarded the first ship to pass through the Canal. <br>\nThis is a statement to the world in general and Iran in particular: Arab oil will no longer be held hostage by the Strait of Hormuz. <br> <br>\n\n---> Prestige +100 <br>\n---> Popularity +3 <br>\n---> Economic development of the UGR +25 <br>\n---> Neglect of the UGR -10 <br>\n---> A power looking to control the Arabian Gulf will need to have the UGR in their bloc',
    choices: [
      {
        id: 'arabian_canal_done_ok',
        label: 'Arab oil will never again be held hostage!',
        effectsText: ['Prestige +100 · Popularity +3 · UGR Development +25 · UGR Neglect -10'],
        effects: {
          prestigeDelta: 100,
          popularityDelta: 3,
          setFlags: ['arabian_canal_done'],
          clearFlags: ['arabian_canal_done_ready', 'arabian_canal_active'],
          countryUpdates: [{ countryId: 'uae', neglectDelta: -10 }],
        },
      },
    ],
  },
];
