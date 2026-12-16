import { HistoricalEvent } from '../types/game';

export const PANARAB_EVENTS_A: HistoricalEvent[] = [
  // EVT U - Syrian Crisis, October 1957
  {
    id: 'evt_syrian_crisis',
    title: 'THE SYRIAN CRISIS',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1957,
    triggerMonth: 10,
    requiresCountryIds: ['syria'],
    forbidsFlags: ['syrian_crisis_1957_done'],
    description: `The Americans and their allies are now trying to bully yet another Arab nation! <br>
Our friend Syria is being harrased: they are being accused of harboring communists and sympathizing with the USSR! <br>
Turkish troops have massed on the Syrian border and there is a very real chance that Syria might be invaded. <br>
Soviet premier Khrushchev threatened to launch missiles at Turkey and king Saud declared his support for Syria. <br>
We cannot risk being outdone by the Saudis of all people: we shall send some of our own forces to Syria to ward off the Turks and to show the Syrians that we have their back.`,
    choices: [
      {
        id: 'syria_crisis_send_contingent',
        label: "Let's send a contingent! (-$10)",
        cost: 10,
        effectsText: ['Bolsters the Syrian armed forces and increases your popularity'],
        aftermathTitle: 'THE SYRIAN CRISIS',
        aftermathText: `Around 1,500 Egyptian troops just landed in the port of Latakia as a pan-Arab display against this Turkish aggression. <br>
While it is only a symbolic force, it still has had its effects: the Jordanians and Iraqis have now stated that they will not interfere in Syrian affairs. <br>
The bond between Egypt and Syria shall be unbreakable! <br>
Indeed, calls for unification between our two countries are only growing; by sending a force to Syria, we have stated our commitment. <br>
The crisis finally got defused after American pressure for Turkey to stop its border operations and Khrushchev's visit to the Turkish embassy.`,
        effects: {
          budgetDelta: -10,
          popularityDelta: 3,
          setFlags: ['syrian_crisis_1957_done', 'syrian_crisis_intervened'],
          countryUpdates: [
            {
              countryId: 'syria',
              relationDelta: 30,
              armedForcesDelta: 2,
            },
          ],
        },
      },
      {
        id: 'syria_crisis_stay_out',
        label: "It's best to stay out of it (prestige -10)",
        effectsText: ["Decrease of Nasser's popularity and the third world score"],
        aftermathTitle: 'THE SYRIAN CRISIS',
        aftermathText: `Our refusal to send forces to Syria has severely impacted our relations with them and our claims of pan-Arab unity. <br>
In the face of this percieved insult, the Syrians are now getting closer to the Saudis and even the Soviets. <br>
The crisis finally got defused after American pressure for Turkey to stop its border operations and Khrushchev's visit to the Turkish embassy.`,
        effects: {
          prestigeDelta: -10,
          popularityDelta: -4,
          thirdWorldDelta: -1,
          setFlags: ['syrian_crisis_1957_done'],
          countryUpdates: [
            {
              countryId: 'syria',
              relationDelta: -20,
              relationWithUSSRDelta: 15,
            },
          ],
        },
      },
    ],
  },

  // EVT V - Voice of the Arabs, 1956
  {
    id: 'evt_voice_of_arabs',
    title: 'THE VOICE OF THE ARABS',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954'],
    requiresFlags: ['voice_of_arabs_ready'],
    forbidsFlags: ['voice_of_arabs_done'],
    description: `The Cairo-based Voice of the Arabs radio station is rapidly becoming the dominant media force in the Middle East. <br>
Controlled by the Egyptian government, it has been instrumental in securing support for Nasser and his ideals across the region. <br>
The Voice of the Arabs speaks for the Arabs, struggles for them and expresses their unity, in the service of the Arab nation and its struggle against Western imperialism and its lackeys in the Arab homeland. <br>
Our broadcasts are extremely successful at galvanizing the Arab people and one can even say that we are conquering the Middle East by means of mass media.`,
    choices: [
      {
        id: 'voice_of_arabs_broadcast',
        label: 'We only want to make sure that the Arab peoples are heard (prestige +50)',
        effectsText: ['grants a bonus to alignment, threatening, and subversive actions across your sphere of influence'],
        aftermathTitle: 'THE VOICE OF THE ARABS',
        aftermathText: `People across the Middle East are glued to the radio and its nationalistic messages! <br> <br>

---> Prestige +50 <br>
---> Bonus to alignment, threatening, and subversive actions in your sphere of influence`,
        effects: {
          prestigeDelta: 50,
          addTraits: ['voice_of_arabs'],
          setFlags: ['voice_of_arabs_done'],
        },
      },
    ],
  },

  // EVT W - Unify with Syria?, Dec 1957
  {
    id: 'evt_unify_syria',
    title: 'THE SYRIAN QUESTION',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1957,
    triggerMonth: 12,
    requiresCountryIds: ['syria'],
    forbidsFlags: ['unify_syria_decided'],
    description: `A Syrian delegation just arrived in Cairo, asking for unification between our countries! <br>
It is obvious why the Syrians want a unification: the Syrian Communist Party is quickly growing, and without our intervention, Syria may become a Soviet satellite. <br>
The Syrians cannot seem to get rid of the communists: only total union with Egypt would end the red threat. <br>
Nasser is reluctant to accept a union, but is also very afraid of the prospects of communists in Damascus: what will his response be to the delegation?`,
    choices: [
      {
        id: 'unify_syria_yes',
        label: 'We need a total union with Syria (prestige +25)',
        effectsText: ['This starts you on the path of a truly united Arab state'],
        aftermathTitle: 'A UNION BETWEEN SYRIA AND EGYPT',
        aftermathText: `It is very clear that a total union with Syria is necessary to stop the communists, as well as a push for pan-Arab unity. <br>
The nature of the union is still in question: next month, another delegation will arrive to hash out the details of the unification. <br>
A troubling fact is that Nasser is about to become Syria's president - without ever having set foot in it. <br>
Syria's current leader Shukri al-Quwatli told Nasser that he would have a hard time governing, because 50% of Syrians believe themselves to be politicians, 25% believe they are prophets, and 10% believe they are gods. <br>
Besides, the Syrian chief continued, the Prophet himself turned back from Damascus! <br>
Nevertheless, if successful, this will be a great victory for all the Arab people.`,
        effects: {
          prestigeDelta: 25,
          setFlags: ['unify_syria_decided', 'syria_union_negotiating'],
          countryUpdates: [{ countryId: 'syria', relationDelta: 20 }],
        },
      },
      {
        id: 'unify_syria_no',
        label: "Let's wait and see first (prestige -100)",
        effectsText: ['Are you backing down on your pan-Arab promises?'],
        aftermathTitle: 'NO UNION WITH SYRIA',
        aftermathText: `We are totally unprepared for a union between Egypt and Syria: any hasty moves would just further destabilize our nations while antagonizing Israel further. <br>
Besides, Syria isn't even united with <i>itself</i> - rushing into things early without fixing both of our issues first would be a total disaster. <br>
We estimate that would take at least five years of groundwork for us to be fully ready to unite with Syria - unfortunately, the angry and impatient Syrians called us a traitor to the Arabs and the details of the meeting made it to the public ear. <br>
In the streets of Egypt, a spell has broken: the people are becoming disillusioned with Nasser! <br>
The communists in Syria are rapidly gaining strength and turmoil of some sort in Damascus is guaranteed.`,
        effects: {
          prestigeDelta: -100,
          popularityDelta: -20,
          thirdWorldDelta: -2,
          setFlags: ['unify_syria_decided', 'syria_union_rejected'],
          countryUpdates: [{ countryId: 'syria', relationDelta: -20, opposition: 'USSR' }],
        },
      },
    ],
  },

  // EVT X - Syrian Negotiations, Jan 1958
  {
    id: 'evt_syrian_negotiation',
    title: 'UNIFICATION NEGOTIATIONS',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1958,
    triggerMonth: 1,
    requiresFlags: ['syria_union_negotiating'],
    forbidsFlags: ['syria_negotiation_done'],
    description: `Another Syrian delegation has arrived in Cairo to discuss the details of the proposed union. <br>
Nasser put forward his terms for the union: a quick action, with a plebiscite for the people to decide. All Syrian political parties must be dissolved and the army must withdraw from politics. <br>
The Syrians found the quick unification and the plebiscite reasonable, however, they are very reluctant to accept the third and forth terms, which they argue are extremely unfair and will destroy political life in Syria. <br>
Should we still push forward with our terms for the unification, or should we accept the Syrian changes and drop the last two conditions?`,
    choices: [
      {
        id: 'syria_neg_our_terms',
        label: 'We push forward with our terms (prestige +25)',
        effectsText: ['Unification with Syria is inevitable'],
        aftermathTitle: 'UNIFICATION NEGOTIATIONS',
        aftermathText: `They want a union? Fine, but on <i>our<i/> terms! <br>
The Syrians know that it is too late, and the communist threat is too big for them to turn back. <br>
They have reluctantly accepted: the unification will come next month! <br>
In particular, Ba'athist leader Michel Aflaq is confident that although his party is to be dissolved, we will work with them as part of the new sole organization, the National Union. <br>
A great victory for the Arabs is about to be won.`,
        effects: {
          prestigeDelta: 25,
          popularityDelta: -1,
          setFlags: ['syria_negotiation_done', 'uar_ready_feb_1958', 'uar_strict_terms'],
        },
      },
      {
        id: 'syria_neg_compromise',
        label: "Let's find a compromise with the Syrians",
        effectsText: ['Unification with Syria is inevitable'],
        aftermathTitle: 'UNIFICATION NEGOTIATIONS',
        aftermathText: `We reluctantly agreed to the Syrian proposal - essentially a federal model. <br>
This effectively means that while Nasser rules unchallenged in Egypt, the Syrians would still have their own political parties and even elections. <br>
That will mostly benefit the Ba'ath Party, which has its own Pan-Arabist political machinery and experienced operatives: it would serve us well to work with them in the future. <br>
Of course, the Syrians accepted with joy: a great victory for the Arabs is about to be won!`,
        effects: {
          popularityDelta: 2,
          setFlags: ['syria_negotiation_done', 'uar_ready_feb_1958', 'uar_compromise_federal', 'uar_strike_1'],
          countryUpdates: [{ countryId: 'syria', relationDelta: 10 }],
        },
      },
    ],
  },

  // EVT Y - United Arab Republic, Feb 1958
  {
    id: 'evt_united_arab_republic',
    title: 'THE UNITED ARAB REPUBLIC',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1958,
    triggerMonth: 2,
    requiresFlags: ['uar_ready_feb_1958'],
    forbidsFlags: ['uar_formed'],
    description: `The union between Egypt and Syria has just been achieved! <br>
As expected, the plebiscite was a landslide in favor of unification, and a United Arab Republic will supersede both countries. <br>
Arriving in Damascus to celebrate the new union, hundreds of thousands gathered to welcome Nasser, the great uniter and the hero of the Arabs. <br>
From all over Syria, the crowds in Damascus filled the streets of the capital in total elation, singing and dancing with joy. <br>
One Arab journalist summed it up by stating that the establishment of the UAR is "the greatest hour in the history of the Arabs since the victories of Saladin." <br>
Uncontrolled euphoria sweeps the homes and streets of the Arab homeland: a new era is dawning for pan-Arab unity!`,
    choices: [
      {
        id: 'uar_proclaim',
        label: 'United, we will never be defeated! (prestige +500)',
        effectsText: ['The dream is not impossible'],
        aftermathTitle: 'THE UNITED ARAB REPUBLIC',
        aftermathText: `However, despite this triumph, what the Arabs do not know is that while Nasser can really get people excited and mobilized, he does not really have a master plan to unite the Arabs. <br>
The thinking that this will be the nucleus of a new pan-Arab state is very wrong indeed: we know that the superpowers would never accept such a project. <br>
[IF_FLAG:uar_strict_terms]A warning sign for the new union is that the Syrian army basically imposed their will on the politicians to agree to the UAR, and that the Syrian politicians are hardly thrilled at the prospect of the dissolution of political parties. <br> [/IF_FLAG]
Still, let them have their victory: the time will come when the celebrations wear off and we will have to seriously start planning for the direction of our new state. <br>
The seriousness is forgotten for a while as Nasser cannot help but feel moved by the thunderous crowds and publicly announced his commitment to Arab unity!`,
        effects: {
          prestigeDelta: 500,
          popularityDelta: 20,
          newNationName: 'United Arab Republic',
          foreignPolicy: 'pan_arabism',
          expandSphere: 'UAR',
          setFlags: ['uar_formed', 'syria_in_uar'],
          countryUpdates: [
            {
              countryId: 'syria',
              bloc: 'PLAYER',
              isProtectorate: true,
              hasDefenseTreaty: true,
              hasEconomicTreaty: true,
              opposition: null,
              setNeglect: 10,
            },
          ],
        },
      },
    ],
  },

  // EVT Z - Arab Federation, Mar 1958
  {
    id: 'evt_arab_federation',
    title: 'THE ARAB FEDERATION',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1958,
    triggerMonth: 3,
    requiresFlags: ['uar_formed'],
    requiresCountryIds: ['iraq', 'jordan'],
    forbidsFlags: ['arab_federation_formed', 'arab_federation_ended'],
    description: `As if one pan-Arab state wasn't enough, now the Hashemite kings of Iraq and Jordan have unified their two countries into a single Arab confederation. <br>
Seeking to claim their status as the 'heirs of the Great Arab Revolt', our mortal enemy, Iraqi prime minister Nuri al-Said is definitely turning up the tensions with this desperate move. <br>
It is clear that the union is an attempt to counter to our own United Arab Republic, as well as to satisfy the pro-unity desires of both countries' people. <br>
The Iraqis and Jordanians are also plotting to annex Kuwait (despite the British objections) and pry Syria from us in order to fulfill their dream of a united Fertile Crescent. <br>
It seems things are really heating up in the Middle East!`,
    choices: [
      {
        id: 'arab_fed_react',
        label: 'They think this will stop our march?',
        effectsText: ['Iraq and Jordan are now united'],
        aftermathTitle: 'THE ARAB FEDERATION',
        aftermathText: `This is nothing more than an admission of their own weakness, a pathetic attempt by the Hashemites to try and ebb the tide of Arab nationalism. <br>
Indeed, the Federation lacks popular support, and the announcement of the union was met with indifference by the Arabs, in sharp contrast to the celebrations that occurred when the UAR was declared. <br>
Only time will tell if this new union can challenge Nasser's United Arab Republic... <br> <br>

---> Iraq and Jordan are united into one Arab Federation`,
        effects: {
          setFlags: ['arab_federation_formed'],
          countryUpdates: [
            { countryId: 'iraq', hasDefenseTreaty: true, addTraits: ['Arab Federation'] },
            { countryId: 'jordan', hasDefenseTreaty: true, addTraits: ['Arab Federation'] },
          ],
        },
      },
    ],
  },

  // EVT AA - United Arab States, Mar 1958
  {
    id: 'evt_united_arab_states',
    title: 'NORTH YEMEN WANTS TO JOIN US!',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1958,
    triggerMonth: 3,
    requiresFlags: ['uar_formed'],
    requiresCountryIds: ['north_yemen'],
    forbidsFlags: ['uas_decided'],
    description: `A party of two is now becoming three: North Yemen has officially requested to join our United Arab Republic! <br>
Feeling threatened by the Saudis and British, the Yemenis are seeking support and protection: it is obvious why they have turned to us. <br>
However, they are not asking for a total integration in the Syrian style, but a loose confederation, where Yemen will keep its independence but still be tied to the UAR. <br>
Still, Yemen is one of the most backwards countries in the entire Arab world, with its Imams practicing archaic systems: perhaps with Nasser's immense popularity among the Arabs, we may be able to coerce their government into agreeing to a full integration. <br>
Nasser's advisors have a different motive: Yemen could serve as a stepping stone towards the lucrative oil deposits in the Arabian Gulf. <br>
Our decision on Yemen will have profound effects on Arab unity.`,
    choices: [
      {
        id: 'uas_push_total_integration',
        label: 'We must push for a total integration with North Yemen! (prestige +/-?)',
        effectsText: ['Your popularity among the Arabs and your relations with North Yemen will decide the fate of your gamble'],
        effects: {
          setFlags: ['uas_decided'],
          conditionalOutcomeKey: 'uas_total_integration_gamble',
        },
      },
      {
        id: 'uas_accept_confederation',
        label: "Let's accept the Yemeni offers with joy! (prestige +50)",
        effectsText: [
          'Automatic defense and economic agreements with North Yemen + prestige and popularity, Saudi Arabia is antagonized',
        ],
        aftermathTitle: 'THE UNITED ARAB STATES',
        aftermathText: `It was agreed: Yemen and the UAR would be part of a joint confederation, the United Arab States! <br>
According to the new UAS charter, our two nations would have unified foreign policy and armies, as well as freedom of movement. <br>
All of this to prepare for an eventual integration of North Yemen, though the imam does not know that yet... <br>
The crack in the door is widening as Yemen tentatively begins opening up and ending its policy of isolation: new schools appear across the nation and Egyptian technicians and military missions begin arriving. <br>
Soon enough, a truly united Arab land shall be possible! <br> <br>

---> Agreements are signed with North Yemen`,
        effects: {
          prestigeDelta: 50,
          popularityDelta: 2,
          setFlags: ['uas_decided', 'uas_formed'],
          countryUpdates: [
            { countryId: 'north_yemen', hasDefenseTreaty: true, hasEconomicTreaty: true, relationDelta: 25 },
            { countryId: 'saudi', relationDelta: -15 },
            { countryId: 'uk', relationDelta: -15 },
          ],
        },
      },
      {
        id: 'uas_reject',
        label: 'We already have our hands full in Syria (prestige -100)',
        effectsText: ['Of all the times you choose to reject pan-Arab unity, you do it after the UAR has been proclaimed?'],
        aftermathTitle: 'YEMENIS REJECTED!',
        aftermathText: `It was quite the shocker when Nasser rejected the Yemeni proposals! <br>
We will already be very busy with Syria, much less having to deal with North Yemen on the complete opposite end of the Arab world. <br>
Our waning commitment to Arab unity is harshly criticized: are we not the representatives of pan-Arabism? <br> <br>

---> Prestige -100, popularity -4`,
        effects: {
          prestigeDelta: -100,
          popularityDelta: -4,
          setFlags: ['uas_decided'],
          countryUpdates: [{ countryId: 'north_yemen', relationDelta: -15 }],
        },
      },
    ],
  },

  // Untimed event - Yemenite War (alt-hist)
  {
    id: 'evt_yemen_war',
    title: 'A YEMENITE WAR',
    imageVariant: 'warroom',
    requiresFlags: ['yemen_war_ready'],
    forbidsFlags: ['yemen_war_started', 'yemen_war_ended'],
    description: `The triumphant celebrations of South Yemen's liberation were cut horribly short by the news of its northern neighbor's armies crossing the border. <br>
A united Yemen had always been the dream of the Mutawakkilite Kingdom's imam, and with the end of the British presence, he has chosen now as the time to strike! <br>
Despite an expected easy victory, it seems the new nation is coming together to resist the domination of Sana'a: this could be the beginning of a long war. <br>
This conflict is of immediate concern and is begging for our involvement - but which side to choose?`,
    choices: [
      {
        id: 'yemen_war_join_south',
        label: 'We must come to the defense of South Yemen! (prestige +50/-$5)',
        cost: 5,
        effectsText: ['Military advisors are dispatched to South Yemen; its armed forces and stability increases'],
        aftermathTitle: 'A YEMENITE WAR',
        aftermathText: `Was the outcome ever in doubt? <br>
President Nasser has announced that in the wake of Northern Yemen's invasion, military advisors and equipment would immediately be dispatched to Aden. <br>
We must stop this rapacious Imam whose warmongering will leave Yemen in flames! <br>
In our quest, we have an unlikely ally: Saudi Arabia is fearful of a united Yemen (which would have a greater population than the Saudi state) and is funneling support to South Yemen's militias. <br>
The North's invasion has been stopped dead in its tracks - the freedom of the valiant South Yemeni people will prevail!`,
        effects: {
          budgetDelta: -5,
          prestigeDelta: 50,
          popularityDelta: 3,
          setFlags: ['yemen_war_started', 'yemen_war_side_south'],
          countryUpdates: [
            {
              countryId: 'south_yemen',
              armedForcesDelta: 5,
              maxArmedForcesDelta: 2,
              stabilityDelta: 3,
              relationDelta: 30,
              addTraits: ['Egyptian Advisors'],
            },
            { countryId: 'north_yemen', relationDelta: -40 },
          ],
        },
      },
      {
        id: 'yemen_war_join_north',
        label: 'We must support North Yemen (prestige -10/-$5)',
        cost: 5,
        effectsText: ['Yemen must have unity, at any cost'],
        aftermathTitle: 'A YEMENITE WAR',
        aftermathText: `We decided that in order to expedite unity in the Arabian peninsula, the monarchy of North Yemen must be supported. <br>
Military advisors and weapons will be dispatched to aid them in this task. <br>
It is not totally without precedent: we have been cooperating with the Kingdom for a long time to form an anti-Western bloc in the Middle East. <br>
This is the natural continuation of that policy - Sana'a, satisfied, has sent its prime minister to Cairo to negotiate a defense pact! <br>
The Northern advance is resuming and even some last-minute Saudi aid to stop unification cannot halt it!`,
        effects: {
          budgetDelta: -5,
          prestigeDelta: -10,
          popularityDelta: -3,
          setFlags: ['yemen_war_started', 'yemen_war_side_north'],
          countryUpdates: [
            {
              countryId: 'north_yemen',
              armedForcesDelta: 5,
              stabilityDelta: 1,
              relationDelta: 30,
              hasDefenseTreaty: true,
              addTraits: ['Egyptian Advisors'],
            },
            { countryId: 'south_yemen', stabilityDelta: -1 },
          ],
        },
      },
      {
        id: 'yemen_war_stay_out',
        label: 'That is not our fight',
        effectsText: ['Only a fool would enter a war in Yemen'],
        aftermathTitle: 'A YEMENITE WAR',
        aftermathText: `We used our clout in the region to call for peace and establish a negotiated unification, but they soon broke down... <br>
Oh well! We did all we could do. <br>
Yemen is not our fight - it's up to them to solve this on their own. <br>
Deprived of our support, South Yemen finds a hero in Saudi Arabia, determined to stop Yemeni unification (after all, the Yemenis remember well the lands the Saudis took from them) <br>
The peninsula is descending into chaos... one must try to look away.`,
        effects: {
          popularityDelta: -2,
          setFlags: ['yemen_war_started', 'yemen_war_neutral'],
          countryUpdates: [
            { countryId: 'north_yemen', relationDelta: -10 },
            { countryId: 'south_yemen', relationDelta: -10, stabilityDelta: 1 },
          ],
        },
      },
    ],
  },

  // Untimed event - Yemenite War Southern Victory
  {
    id: 'evt_yemen_war_counterattack',
    title: 'SHIFTING TIDES IN YEMEN',
    imageVariant: 'warroom',
    requiresFlags: ['yemen_counterattack_ready'],
    forbidsFlags: ['yemen_counterattack_done'],
    description: `The Northern advance has been decisively repelled, and Aden is launching a vicious counteroffensive! <br>
Now, South Yemen has declared its intention to unify the country under its government. <br>
Saudi Arabia is hurriedly switching its support to North Yemen, again in an attempt to stop what seems like an inevitable unification. <br>
North Yemen's army is disintegrating and it seems that the last days of the imamate, which has persisted for over a thousand years, are fast approaching.`,
    choices: [
      {
        id: 'yemen_counter_continue_south',
        label: 'Excellent, keep up our aid to South Yemen! (-$10)',
        cost: 10,
        requiresFlags: ['yemen_war_side_south'],
        effectsText: ['South Yemeni armed forces and stability increases further, Saudi Arabia will not like this'],
        aftermathTitle: 'SHIFTING TIDES IN YEMEN',
        aftermathText: `Events in the region have made it clear that it's time to step up our support for free Yemen. <br>
Convoys work tirelessly to deliver our latest tanks and aircraft to Aden - this should help make the final stage of the war a quick one. <br>
The hysterical Imam is whining about our imperialist aggression against Yemen, but at this point his words matter little: <br>
Soon, Yemen will become an outpost of freedom in a despotic peninsula, the vanguard of liberation for the Arabian people! <br>
... that is, if the Saudis have nothing to say about it. <br> <br>

---> South Yemeni army +5 and maximum force +3 <br> <br>

Saudi Arabia has broken off diplomatic relations! We are receiving reports of a massive military buildup on the Yemeni border... surely, they don't plan on doing anything rash...? <br>
---> Saudi relations -4 and armed forces +10`,
        effects: {
          budgetDelta: -10,
          setFlags: ['yemen_counterattack_done', 'yemen_war_saudis_pending'],
          countryUpdates: [
            { countryId: 'south_yemen', armedForcesDelta: 5, maxArmedForcesDelta: 3, stabilityDelta: 1 },
            { countryId: 'saudi', relationDelta: -40, armedForcesDelta: 10 },
            { countryId: 'north_yemen', stabilityDelta: -1 },
          ],
        },
      },
      {
        id: 'yemen_counter_withdraw_south',
        label: "It's time to withdraw from the war",
        requiresFlags: ['yemen_war_side_south'],
        effectsText: ['Advisors (if they were present) are withdawn from South Yemen - Saudi Arabia will appreciate this'],
        aftermathTitle: 'SHIFTING TIDES IN YEMEN',
        aftermathText: `It is clear that the war is threatening to spiral out of control. <br>
We have helped South Yemen defend its territory against aggression, but with the new invasion it is difficult to justify our continued intervention. <br>
Aden was informed that our monthly supply shipments would end, and our advisors are being recalled on the first plane back to Cairo. <br>
The Saudis have welcomed this change of pace, but they still seem to be supporting the North... <br>
We must make our message clear: unity between Arabs must only be achieved through peaceful means.`,
        effects: {
          setFlags: ['yemen_counterattack_done'],
          countryUpdates: [
            { countryId: 'south_yemen', relationDelta: -10, removeTraits: ['Egyptian Advisors'] },
            { countryId: 'saudi', relationDelta: 10 },
          ],
        },
      },
      {
        id: 'yemen_counter_prop_north',
        label: "We must prop up Sana'a (-$10)",
        cost: 10,
        requiresFlags: ['yemen_war_side_north'],
        effectsText: ['North Yemeni armed forces and stability increases further - will that be enough?'],
        aftermathTitle: 'SHIFTING TIDES IN YEMEN',
        aftermathText: `It is unfortunate that the side we chose to back was so incompetent... but we must see this through to the end. <br>
Even more shipments are being sent to the kingdom on the verge of collapse, and the reports are not encouraging... <br>
Most of the planes we sent to them are unable to fly due to lack of pilots, and the armored vehicles are breaking down even quicker than expected. <br>
Boots on the ground are ruled out despite a spirited speech by Field Marshal Amer advocating for Egyptian troops to enter Yemen. <br>
Day by day, the monarchy crumbles a little more - can things still turn around?`,
        effects: {
          budgetDelta: -10,
          setFlags: ['yemen_counterattack_done'],
          countryUpdates: [
            { countryId: 'north_yemen', armedForcesDelta: 5, maxArmedForcesDelta: 5, stabilityDelta: 1 },
          ],
        },
      },
      {
        id: 'yemen_counter_cut_losses_north',
        label: "It's time to cut our losses (prestige -25)",
        requiresFlags: ['yemen_war_side_north'],
        effectsText: ['Advisors (if they were present) are withdawn from North Yemen'],
        aftermathTitle: 'SHIFTING TIDES IN YEMEN',
        aftermathText: `It is clear that the war is threatening to spiral out of control. <br>
Unfortunately, our mission has failed in Yemen, and our advisors need to withdraw before they are put in danger. <br>
Our supply shipments are also ending: anyways, most of the equipment sent was unable to be used for lack of maintenance or operators. <br>
The Saudis are disappointed at our lack of commitment to defending North Yemen.`,
        effects: {
          prestigeDelta: -25,
          setFlags: ['yemen_counterattack_done'],
          countryUpdates: [
            { countryId: 'north_yemen', relationDelta: -10, removeTraits: ['Egyptian Advisors'] },
            { countryId: 'saudi', relationDelta: -10 },
          ],
        },
      },
      {
        id: 'yemen_counter_switch_south',
        label: "Let's switch to backing South Yemen (-$5/prestige -50)",
        cost: 5,
        requiresFlags: ['yemen_war_side_north'],
        effectsText: ['Are you switching camels in midstream?'],
        aftermathTitle: 'SHIFTING TIDES IN YEMEN',
        aftermathText: `What do you do when your preferred candidate is losing? Switch to supporting another, of course! <br>
The supply ships in the Red Sea were told that they were to sail to Aden instead of Al Hudaydah - as Nasser opened up negotiations with South Yemen's government. <br>
Naturally, neither Sana'a nor the Saudis are happy at such a move - and Saudi Arabia is even beginning a military buildup on its southern border! <br>
We made the right choice to switch support: South Yemen's goals and ideals align with ours much more than the monarchy in the north. <br>
Still, there is a pervasive air of distrust surrounding us, and it will be difficult for our diplomats to make inroads in Yemen.`,
        effects: {
          budgetDelta: -5,
          prestigeDelta: -50,
          setFlags: ['yemen_counterattack_done', 'yemen_war_saudis_pending'],
          clearFlags: ['yemen_war_side_north'],
          countryUpdates: [
            { countryId: 'north_yemen', relationDelta: -50, removeTraits: ['Egyptian Advisors'] },
            {
              countryId: 'south_yemen',
              relationDelta: 20,
              armedForcesDelta: 5,
              addTraits: ['Egyptian Advisors'],
            },
            { countryId: 'saudi', relationDelta: -30, armedForcesDelta: 5 },
          ],
        },
      },
      {
        id: 'yemen_counter_neutral_mess',
        label: 'What a mess!',
        requiresFlags: ['yemen_war_neutral'],
        effectsText: ['Good thing we stayed out of that crisis'],
        aftermathTitle: 'SHIFTING TIDES IN YEMEN',
        aftermathText: `Unbelievably, the South Yemeni attack is also beginning to grind down - though mostly due to logistical constraints than any successes on North Yemen's part. <br>
Saudi aid flows freely across its border - their goal seems to be to prolong the war for as long as possible. <br>
With the Imam permanently on the backfoot and Aden's armies struggling to ascend the Yemeni mountains, it seems that they might just get their wish...`,
        effects: {
          setFlags: ['yemen_counterattack_done', 'yemen_war_ended'],
        },
      },
    ],
  },

  // Untimed event - Yemenite War Saudi Intervention
  {
    id: 'evt_yemen_war_saudis_join',
    title: 'SAUDI ARABIA INTERVENES IN YEMEN!',
    imageVariant: 'warroom',
    requiresFlags: ['yemen_war_saudis_pending'],
    forbidsFlags: ['yemen_war_saudis_done'],
    description: `Once again, the sands of the Yemeni conflict are shifting: Saudi Arabia has launched a full intervention in Yemen! <br>
Although it looked like Sana'a was about to fall to the Southern spearheads, Saudi attacks have forced them to fall back to avoid destruction. <br>
Several Saudi infantry and armored brigades are believed to be part of the intervention - almost a fourth of the entire army. <br>
The Saudis have cited Egyptian support for Aden as part of the reasons they felt compelled to openly enter the conflict. <br>
It is clear that Riyadh wants to stop Yemeni unification by any means possible...`,
    choices: [
      {
        id: 'yemen_saudi_intervention_react',
        label: 'This will not stop us!',
        effectsText: ['Saudi troops enter Yemen'],
        aftermathTitle: 'SAUDI ARABIA INTERVENES IN YEMEN!',
        aftermathText: `The vultures of the Cold War are already circling around the rapidly-escalating conflict: despite publicly calling for peace, Moscow and Washington are pushing their pawns in the region. <br>
The rate of Soviet aid to South Yemen is matched only by the flow of arms from Washington to Riyadh... <br>
It seems as if the superpowers want to relive Korea in Yemen - the war is turning into a massive conflagration as the region is on the brink once more. <br> <br>

---> Saudi troops enter North Yemen <br>
---> Saudi Arabia and North Yemen enter the American sphere, while South Yemen enters the Soviet sphere <br>
---> Prestige points value of North and South Yemen +5 <br>
---> The Soviets are arming and aiding you (third-world score -2, +$10, your military will become slightly more effective)
---> DEFCON -1`,
        effects: {
          thirdWorldDelta: -2,
          budgetDelta: 10,
          militaryDelta: 1,
          defconDelta: -1,
          setFlags: ['yemen_war_saudis_done', 'yemen_proxy_war_invested'],
          countryUpdates: [
            { countryId: 'saudi', bloc: 'USA_SPHERE' },
            {
              countryId: 'north_yemen',
              bloc: 'USA_SPHERE',
              prestigeValueDelta: 5,
              armedForcesDelta: 5,
              addTraits: ['Saudi Troops'],
            },
            { countryId: 'south_yemen', bloc: 'USSR_SPHERE', prestigeValueDelta: 5 },
          ],
        },
      },
    ],
  },

  // EVT AB - Lebanon Crisis, June 1958
  {
    id: 'evt_lebanon_crisis',
    title: 'THE LEBANON CRISIS',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1958,
    triggerMonth: 6,
    requiresCountryIds: ['lebanon'],
    forbidsFlags: ['lebanon_crisis_1958_done'],
    description: `With conflicts over President Camille Chamoun's attempts to amend the constitution to run for president again, and pro-Nasser riots escalating into skirmishes with government forces, it was obvious that the fragile peace in Lebanon would not last. <br>
The assassination of a Nasserist journalist was the final straw: now, the skirmishes have escalated into all-out battles, and the Lebanese powder keg has exploded. <br>
The conflict takes on a religious dimension: pro-Nasser Muslims are pitted against the Christians who have rallied behind Chamoun. <br>
Lebanon accuses us of meddling in their affairs and has submitted a complaint to the Arab League and even the UN about massive infiltration and funneling of weapons. <br>
Unwilling to let Lebanon be threatened by "international communism," America has applied the Eisenhower Doctrine - over 14,000 marines have been sent by Washington to deal with the crisis!`,
    choices: [
      {
        id: 'lebanon_crisis_proceed',
        label: 'How will we make the most of this?',
        effectsText: ["Lebanon's prestige points value increases and the country falls into civil war"],
        aftermathTitle: 'THE LEBANON CRISIS',
        aftermathText: `---> Lebanon falls into civil war <br>
---> 5 American troops appear in Lebanon <br>
---> Both Lebanese stability and relations with you collapse`,
        effects: {
          setFlags: ['lebanon_crisis_1958_done', 'lebanon_civil_war_1958'],
          countryUpdates: [
            {
              countryId: 'lebanon',
              prestigeValueDelta: 5,
              stabilityDelta: -3,
              relationDelta: -30,
              hasAlert: true,
              alertNote: 'US Marines landed in Beirut',
              addTraits: ['5 American Troops'],
              guerrillas: [
                {
                  id: 'leb_mourabitoun',
                  name: 'Al-Mourabitoun',
                  flag: '🇱🇧',
                  strength: 2,
                  maxStrength: 5,
                  alignment: 'Nasserist',
                  traits: ['Nasserist', 'Coalition'],
                },
                {
                  id: 'leb_najjadeh',
                  name: 'Najjadeh Party',
                  flag: '🇱🇧',
                  strength: 2,
                  maxStrength: 4,
                  alignment: 'Nasserist',
                  traits: ['Nasserist', 'Anti-Communist'],
                },
                {
                  id: 'leb_psp',
                  name: 'Progressive Socialist Party',
                  flag: '🇱🇧',
                  strength: 2,
                  maxStrength: 5,
                  alignment: 'Anti-Colonial',
                  traits: ['Coalition'],
                },
                {
                  id: 'leb_lcp',
                  name: 'Lebanese Communist Party',
                  flag: '🇱🇧',
                  strength: 1,
                  maxStrength: 4,
                  alignment: 'Marxist',
                  traits: ['Marxist', 'Coalition'],
                },
              ],
            },
          ],
        },
      },
    ],
  },

  // EVT AC - 14 July Revolution, July 1958
  {
    id: 'evt_july_14_revolution',
    title: 'THE 14 JULY REVOLUTION',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1958,
    triggerMonth: 7,
    requiresCountryIds: ['iraq'],
    forbidsFlags: ['july_14_revolution_done'],
    description: `The flood of Arab nationalism has claimed yet another country: Iraq has undergone a full revolution! <br>
Army units that were supposed to be sent to Jordan instead marched on Baghdad to occupy the capital. <br>
The Iraqi Free Officers seized control of Baghdad's broadcasting station, and proceeded to proclaim a new republic that will sweep away the old regime. <br>
Little to no resistance was encountered by the putschists; King Faisal and most of the royal family were killed or wounded trying to escape the palace. <br>
Thus ends the Hashemite dynasty in Iraq.`,
    choices: [
      {
        id: 'july_14_free_iraq',
        label: 'A free Iraq? (prestige +50)',
        effectsText: ['Perhaps they will be more cooperative with us'],
        aftermathTitle: 'THE 14 JULY REVOLUTION',
        aftermathText: `Tens of thousands of Iraqis poured out into the streets of Baghdad singing nationalist songs to welcome their Free Officer brothers. <br>
However, the pictures they were carrying were those of Nasser: no one knows the leader of the coup, but almost everyone knows Nasser and wants Iraq to join the UAR. <br>
Our greatest foe in the Middle East, Prime Minister Nuri al-Said, was killed attempting to flee the country: in one bloody day, the entire nation has been upended. <br> <br>

We have an enemy in their new government: Abd al-Karim Qasim, who, in a stunning move, rejected Nasser's attempt to visit Baghdad! <br>
However, Qasim is isolated - the people are on Nasser's side and most of the Iraqi Revolutionary Command Council is in favor of joining the UAR. Qasim's only ally is the Communist Party. <br>
It should be easy enough to get 'al-Zaim' out of the picture entirely.`,
        effects: {
          prestigeDelta: 50,
          setFlags: ['july_14_revolution_done', 'qasim_in_iraq', 'arab_federation_ended'],
          countryUpdates: [
            {
              countryId: 'iraq',
              government: 'Republic',
              bloc: 'NON_ALIGNED',
              stabilityDelta: -2,
              hasDefenseTreaty: false,
              opposition: 'EGYPT',
              relationDelta: 30,
              removeTraits: ['Arab Federation'],
            },
            {
              countryId: 'jordan',
              hasDefenseTreaty: false,
              removeTraits: ['Arab Federation'],
            },
          ],
        },
      },
    ],
  },

  // EVT AD - Iraq joins the UAR (untimed)
  {
    id: 'evt_iraq_joins_uar',
    title: 'IRAQ JOINS THE UNITED ARAB REPUBLIC!',
    imageVariant: 'briefing',
    requiresFlags: ['uar_formed', 'iraq_in_uar'],
    requiresProtectorates: ['iraq'],
    forbidsFlags: ['iraq_uar_event_done'],
    description: `In yet another astounding victory for Nasser, the Iraqi people have thrown out their treacherous leaders, and voted in a landslide to join the United Arab Republic! <br>
Nasser's miracles only continue: in his first ever visit to Baghdad, throngs of joyous people surrounded the great leader as he made a speech praising the strength and determination of the Arab people. <br>
Our Arab union now stretches from the Red Sea to the Gulf, in control of some of the Arab World's largest cities, incorporating millions but with one shared identity. <br>
The people have thrown off their shackles in Iraq: will Nasser's momentum carry him across the entire Middle East?`,
    choices: [
      {
        id: 'iraq_uar_celebrate',
        label: 'Today Iraq, tomorrow, the Middle East! (prestige +300 and +$5/turn)',
        effectsText: ['The dream will not be a dream for long'],
        aftermathTitle: 'IRAQ JOINS THE UNITED ARAB REPUBLIC!',
        aftermathText: `The superpowers are not taking this lying down, and already they are moaning about Nasser's control over strategic oil supplies and the like: we must remain vigilant against their attempts to divide and weaken us. <br>
Not even they will be able to stop the march of a people that have been freed! <br> <br>

"The holy march on which the Arab nation insists, will carry us forward from one victory to another ... <br>
The flag of freedom which flies over Baghdad today will fly over Amman and Riyadh. Yes, the flag of freedom which flies over Cairo, Damascus, and Baghdad today will fly over the rest of the Middle East!" <br> <br>

- Gamal Abdel Nasser`,
        effects: {
          prestigeDelta: 300,
          popularityDelta: 10,
          setFlags: ['iraq_uar_event_done', 'iraq_joined_uar_timer_start'],
          countryUpdates: [
            {
              countryId: 'iraq',
              isProtectorate: true,
              isOilProducer: true,
              guerrillas: [],
            },
          ],
        },
      },
    ],
  },

  // EVT Israel occupies West Bank (untimed)
  {
    id: 'evt_israel_west_bank',
    title: 'ISRAEL OCCUPIES THE WEST BANK',
    imageVariant: 'warroom',
    requiresFlags: ['israel_west_bank_pending'],
    forbidsFlags: ['israel_occupies_west_bank', 'israel_defeated_1957', 'barakah_occurred'],
    description: `The developments in Jordan have spurred Israel to action. <br>
Several battalions of the IDF have struck and seized the Jordanian-administered West Bank. <br>
Amman, too preoccupied to respond, offered little resistance and soon folded. <br>
As a result, the holy city of Jerusalem, as well as the ancient and storied towns of Jericho, Bethlehem, Hebron and Nablus, have now fallen to Zionist occupation. <br>
Yet another exodus of Palestinians is ongoing, encouraged by the occupiers, who are already making plans to settle and colonize their new acquisitions. <br>
This is a black day for all of the Arabs: we must respond to these rabid dogs. <br> <br>

---> Israel annexes the West Bank <br>
---> Israeli prestige points value +5 <br>
---> Jordanian stability is set to 'very weak' <br>
---> Relations with Jordan and Syria +2 <br>
---> Prestige -50`,
    choices: [
      {
        id: 'israel_west_bank_ok',
        label: 'We will avenge this treachery!',
        effectsText: ['Israel annexes the West Bank (-50 Prestige)'],
        effects: {
          prestigeDelta: -50,
          setFlags: ['israel_occupies_west_bank'],
          countryUpdates: [
            { countryId: 'israel', prestigeValueDelta: 5, addTraits: ['West Bank Occupied'] },
            { countryId: 'jordan', stabilityDelta: -5, relationDelta: 20 },
            { countryId: 'syria', relationDelta: 20 },
          ],
        },
      },
    ],
  },

  // EVT Taking back the West Bank (nuclear standoff)
  {
    id: 'evt_reclaim_west_bank',
    title: 'TAKING BACK THE WEST BANK',
    imageVariant: 'warroom',
    requiresFlags: ['israel_occupies_west_bank'],
    requiresTraits: ['egyptian_nukes'],
    requiresProtectorates: ['jordan'],
    forbidsFlags: ['reclaim_west_bank_done', 'barakah_occurred'],
    description: `What was taken by force can only be restored by force. <br>
At least, that is the line of President Nasser in regards to the Zionist occupation of the West Bank. <br>
Now, we have harnessed the power of the atom, a force thousands of times greater than any army. <br>
Is it not the time to take back the West Bank for the Arabs? <br>
A bloody invasion is no longer necessary: a show of force with our new nuclear arms should be enough to get the Zionist entity to back down and cease its occupation.`,
    choices: [
      {
        id: 'reclaim_wb_show_might',
        label: "Let's show them our might! (prestige +150)",
        effectsText: ['They will surely retreat'],
        effects: {
          setFlags: ['reclaim_west_bank_done'],
          conditionalOutcomeKey: 'west_bank_showdown_check',
        },
      },
      {
        id: 'reclaim_wb_not_wise',
        label: 'That would not be wise (prestige -100)',
        effectsText: ['Are you giving up on the West Bank and its people?'],
        aftermathTitle: 'TAKING BACK THE WEST BANK',
        aftermathText: `As powerful as the atomic bomb is, it is very likely that the Israelis have already acquired one, from the French, Americans, or otherwise. <br>
They would not be moved an inch by nuclear threats. <br>
Our possession of the bomb is only the beginning: we must outpace the Zionists' arsenal by focusing on bigger bombs and better delivery methods. <br>
The generals do not understand: we have nuclear weapons, why not use them to achieve our goals? <br> <br>

---> Prestige -100 <br>
---> R&D progress on H-Bombs and ICBMs +5`,
        effects: {
          prestigeDelta: -100,
          setFlags: ['reclaim_west_bank_done'],
        },
      },
      {
        id: 'reclaim_wb_send_troops',
        label: "Why simply threaten? Let's send in our troops! (prestige +200 and -$15)",
        cost: 15,
        effectsText: ['A war will start with Israel: are you sure you are the only one with the atom bomb?'],
        effects: {
          budgetDelta: -15,
          setFlags: ['reclaim_west_bank_done'],
          conditionalOutcomeKey: 'west_bank_war_check',
        },
      },
    ],
  },

  // Follow-up if limited West Bank operation stalls
  {
    id: 'evt_west_bank_war_fail',
    title: 'TAKING BACK THE WEST BANK',
    imageVariant: 'warroom',
    requiresFlags: ['west_bank_war_fail_pending'],
    forbidsFlags: ['west_bank_war_fail_done'],
    description: `The generals' viewpoints won out: our military will ensure success! <br>
A limited military operation to retake the West Bank is underway. <br>
But... <br>
Although our forces crossed the Jordan River in a daring maneuver, while immediately got into a stalemate only a few kilometers into the West Bank. <br>
Israel has energetically counterattacked our positions and has even managed to get a portion of its army into Jordan - on the East Bank! <br>
Now, they are pushing south, threatening to encircle our forces in Palestine. <br>
Should we begin activating fronts in the Sinai and Golan, or break out the nuclear weapons?`,
    choices: [
      {
        id: 'wb_fail_all_fronts',
        label: 'We must mount an invasion from all directions! (-$50)',
        cost: 50,
        effectsText: ['The Zionists will surely be overwhelmed'],
        effects: {
          budgetDelta: -50,
          setFlags: ['west_bank_war_fail_done'],
          conditionalOutcomeKey: 'west_bank_all_fronts_check',
        },
      },
      {
        id: 'wb_fail_ultimatum',
        label: "It's time to send the ultimatum (prestige -100)",
        effectsText: ['They cannot win!'],
        effects: {
          prestigeDelta: -100,
          setFlags: ['west_bank_war_fail_done'],
          conditionalOutcomeKey: 'west_bank_showdown_check',
        },
      },
    ],
  },

  // EVT AE - Syrian internal politics, summer 1959
  {
    id: 'evt_sarraj',
    title: 'THE VICEROY OF SYRIA',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    triggerYear: 1959,
    triggerMonth: 6,
    requiresProtectorates: ['syria'],
    forbidsFlags: ['sarraj_decided', 'syria_left_uar'],
    description: `The situation in Syria is deteriorating rapidly; more and more politicians and army officers in Syria are turning against the idea of a pan-Arab union. <br>
In order to combat this, Nasser has begun depending on Colonel Abdel Hamid al-Sarraj, the head of the northern province's feared and detested security apparatus. <br>
Sarraj came to Nasser's attention when he foiled a Saudi and CIA-backed plot against the President's life. <br>
While Sarraj is a committed Arab nationalist, and though he may be able to get things done, Nasser's closest confidants are warning the president of the "Red Sultan"'s brutality and authoritarian tactics. <br>
Should we replace this controversial minister or keep relying on him to stabilize Syria?`,
    choices: [
      {
        id: 'sarraj_replace',
        label: "Let's replace Sarraj and name a Syrian to take his spot",
        effectsText: ['Will cool things down with the Syrian populace and slightly increases your popularity'],
        aftermathTitle: 'THE VICEROY OF SYRIA',
        aftermathText: `The downfall of the most powerful man in Syria began when Sarraj was promoted to be one of Egypt's vice presidents. <br>
With matters to attend to in Cairo, Sarraj has left Syria, much to the relief of the northern province. <br>
To replace the notorious "Sultan Abdel Hamid", we selected Vice President Akram al-Hourani, an influential Ba'ath party member, in the hopes of bringing together the Syrian political factions and Nasser. <br>
It is now time to heal the wounds and mend the rifts between the Syrians and Egyptians so that our union will not fall.`,
        effects: {
          popularityDelta: 3,
          setFlags: ['sarraj_decided', 'sarraj_replaced'],
          countryUpdates: [{ countryId: 'syria', neglectDelta: -4 }],
        },
      },
      {
        id: 'sarraj_keep',
        label: "Let's keep him: we have to stabilize the northern province (prestige -10)",
        effectsText: [
          'A small hit to your popularity and prestige in exchange for dismantling all oppositions in Syria and increasing its stability',
        ],
        aftermathTitle: 'THE VICEROY OF SYRIA',
        aftermathText: `Nasser is leaning even more on the operations of Abdel Hamid in order to keep the peace in Syria. <br>
The Syrian officers and people are distraught at the continued presence of the detested colonel, which they take as a reminder that they are subservient to Egypt. <br>
In a talk with Nasser, a Lebanese journalist pointedly proclaimed "when the Syrians gathered around you, they thought they would no longer live in a police state, yet they are living under Hamid al-Sarraj."
The officer corps of Syria is abuzz with stories of sackings, transfers, and punishments at the hands of the overbearing Egyptians. <br>
We cannot let the Syrians become disillusioned with the UAR, or else it may all come crashing down.`,
        effects: {
          prestigeDelta: -10,
          popularityDelta: -5,
          setFlags: ['sarraj_decided', 'sarraj_kept', 'uar_strike_2'],
          countryUpdates: [{ countryId: 'syria', stabilityDelta: 2, opposition: null }],
        },
      },
    ],
  },

  // EVT Ally with Saudis and Jordan against Iraq, Aug 1959
  {
    id: 'evt_jordan_saudi_alliance',
    title: 'MENDING FENCES?',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    triggerYear: 1959,
    triggerMonth: 8,
    requiresFlags: ['qasim_in_iraq', 'jordan_saudi_hostile'],
    forbidsProtectorates: ['saudi', 'jordan'],
    forbidsFlags: ['jordan_saudi_alliance_decided'],
    description: `It is clear that the aggressive, anti-unity, and probably crypto-communist Iraqi regime must be isolated by any means possible: in this, we are supported by the conservative monarchies in Jordan and Saudi Arabia. <br>
However, we failed in April to get a formal condemnation passed in the Arab League. The Saudis and Jordanians are clear: if we want their support against Iraq, it must come at a price! <br>
Namely, we must stop attempting to overthrow their governments, and to give a modicum of assurance that we respect their 'independence' and 'sovereignty', however little of that they truly possess.
Should we start mending fences with the Jordanians and Saudis? A good show of Arab unity against Iraq will no doubt help our cause.`,
    choices: [
      {
        id: 'mend_fences_monarchies',
        label: "Let's get closer to the monarchies (prestige -20)",
        effectsText: [
          "That'll show Iraq! Relations +2 with Jordan and Saudi Arabia, stability +1 in both those countries, and Egyptian oppositions are suppressed. Popularity -2",
        ],
        aftermathTitle: 'MENDING FENCES?',
        aftermathText: `Through the tireless efforts of Arab League Secretary-General Abdel Khalid Hassouna, we have managed to officially restore our diplomatic relations with Jordan! <br>
Good things come in pairs, and King Saud has just arrived in Egypt for a state visit! <br>
In the eyes of the world (and Baghdad), we have officially patched up our most acute disputes with the conservative Arab regimes: the Iraqis have been warned! <br>
Our revolutionary credentials, however, are taking a hit, and the Ba'athists especially are protesting our gallivanting around with reactionary monarchs! Are such deals with devils really worth it in the long-term? <br> <br>

---> Relations with Jordan and Saudi Arabia +2 <br>
---> Some concessions were made, and your oppositions in those two countires are suppressed. Their stability also increases by 1. <br>
---> Popularity -2`,
        effects: {
          prestigeDelta: -20,
          popularityDelta: -2,
          setFlags: ['jordan_saudi_alliance_decided'],
          countryUpdates: [
            { countryId: 'jordan', relationDelta: 20, stabilityDelta: 1, opposition: null },
            { countryId: 'saudi', relationDelta: 20, stabilityDelta: 1, opposition: null },
          ],
        },
      },
      {
        id: 'reject_monarchies',
        label: 'They are our enemies as well!',
        effectsText: ['Nothing happens'],
        aftermathTitle: 'MENDING FENCES?',
        aftermathText: `What use is creating a new Arab order if we end up shaking hands with the old one? <br>
Saudi Arabia and Jordan are as much obstacles to unity as Qasim in Iraq, and it would do well to remind ourselves of that fact. <br>
There will be no compromises with tyrants who obstruct the destiny of the Arab people!`,
        effects: {
          setFlags: ['jordan_saudi_alliance_decided'],
        },
      },
    ],
  },

  // EVT Children of Gebelawi, December 1959
  {
    id: 'evt_children_of_gebelawi',
    title: 'THE CHILDREN OF GEBELAWI',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    triggerYear: 1959,
    triggerMonth: 12,
    forbidsFlags: ['gebelawi_decided'],
    description: `The writer Naguib Mahfouz has gotten himself into hot water! <br>
His novel, <i>Children of Gebelawi</i>, has concluded its serialized run in Al-Ahram newspaper: it was only though President Nasser's personal intervention that it was even able to happen! <br>
The religious authorities of Al-Azhar have attacked the book for its supposed blasphemy: the titular Gebelawi is clearly an allegory for God, and most of the other characters in the book are based on various Quranic prophets, whose attempts to reform society come to little in the end. <br>
Not only that, but the character representing 'modern science' causes the death of Gebelawi! It's very clear what the novel is trying to say. <br>
Critics charge it as the 'anti-Quran': the 114 sections of the novel deliberately mirror the 114 surahs of the Quran. <br>
Mahfouz wants to get the story published in book form, but he is already facing scrutiny from religious opposition who call him an apostate: what should we do with this brilliant yet blasphemous book?`,
    choices: [
      {
        id: 'ban_gebelawi',
        label: 'This book must be banned (prestige -25)',
        effectsText: ['Muslim Brotherhood opposition -2'],
        aftermathTitle: 'THE CHILDREN OF GEBELAWI',
        aftermathText: `It is for the best that this polemical novel be banned for the foreseeable future: <br>
A huge furor would be raised amongst the religious if we were to let the book release. <br>
Mahfouz, for his part, claims that Gebelawi is not a representation of God - but everyone knows his true intentions. <br>
He won't be touched (he is too famous a writer for that), and anyway, Nasser is a fan of his other works (particularly the Cairo Trilogy). <br>
It is likely that the book will end up published in the West or perhaps some more irreverent part of the Arab homeland - at least it won't be our fault! <br> <br>

---> Muslim Brotherhood opposition -2`,
        effects: {
          prestigeDelta: -25,
          ikhwanDelta: -2,
          setFlags: ['gebelawi_decided'],
        },
      },
      {
        id: 'publish_gebelawi',
        label: 'Let it be published! (prestige +50)',
        effectsText: ['Muslim Brotherhood opposition +5 and popularity -3'],
        aftermathTitle: 'THE CHILDREN OF GEBELAWI',
        aftermathText: `Once again, Nasser personally intervened in order to get the book published! <br>
Al-Azhar is in uproar: it might be time to modernize this deeply Islamic institution... <br>
The Muslim Brotherhood pounces on this opportunity to call Nasser an apostate as well as Mahfouz, but it is too late to stop the distribution of <i>Children of Gebelawi</i>. <br> <br>

And, anyway, as the book says: <br>
"Fear does not prevent death, but it prevents life." <br> <br>

---> Muslim Brotherhood opposition +5 <br>
---> Popularity -3`,
        effects: {
          prestigeDelta: 50,
          ikhwanDelta: 5,
          popularityDelta: -3,
          setFlags: ['gebelawi_decided'],
        },
      },
    ],
  },

  // EVT AF - Unification of the Arabs, untimed
  {
    id: 'evt_unification_of_the_arabs',
    title: 'THE UNIFICATION OF THE ARABS',
    imageVariant: 'briefing',
    requiresFlags: ['arab_unity_achieved'],
    forbidsFlags: ['arabs_united_event_done'],
    description: `The dream of a people has been achieved! <br>
From the stormy Atlantic to the sandy shores of the Gulf, the Arabs have been brought under one single state. <br>
Nasser announced the unification of all Arab nations in a televised speech watched all over the world - tens of millions of people are celebrating and from Marrakesh all the way to Bahrain enormous crowds cheer in the streets, waving flags, chanting nationalist slogans and carrying portraits of Nasser, the luminary uniter. <br>
While managing a nation of such size will be a challenge, Nasser is confident that it can be done: after all, we have already come this far. <br>
It took a determined man with a dream and the support of the people less than twenty years to unite the Arabs: Gamal Abdel Nasser has ascended to eternal glory!`,
    choices: [
      {
        id: 'arab_unification_victory',
        label: 'The greatest victory for the Arabs since Muhammad (prestige +3000 and +$10/turn)',
        effectsText: ['Praise Allah: a miracle has been achieved!'],
        aftermathTitle: 'THE UNIFICATION OF THE ARABS',
        aftermathText: `With over fifty million people united behind their beloved president, and control of must of the world's oil supply within its borders, the United Arab Republic is rapidly becoming a superpower in its own right. <br>
Though Nasser is an Arab nationalist first and foremost, he is also a Third-World leader: the UAR champions anti-colonialism and anti-imperialism, and the free nations of the Third World are hoping for us to aid their cause and fight for them. <br>
The superpowers' reactions are muted: the US and USSR are scrambling to develop their own oil deposits and research alternative forms of energy: just one oil embargo from the UAR or perhaps flooding the market with cheap oil would send their economies into chaos. <br>
There is no doubt that they are pushing their pawns in the region to try and divide our newly-united lands: we must remain vigilant against them. <br>
Our flag of freedom flies freely and proudly over Cairo, over Riyadh, over Algiers, and over all of the Arabs! <br> <br>

---> Prestige +3000 <br>
---> Nations that have defense agreements with you become your protectorates <br>
---> You can now sign defense agreements and take military actions with other countries <br>
---> +20$/turn <br>
---> The third-world score is set to 10 (you are now in opposition to both of the superpowers!) <br>
---> Nasser's popularity is at 100 <br>
---> R&D aside from the Aswan Dam is now enabled <br>
---> Your sphere of influence expands`,
        effects: {
          prestigeDelta: 3000,
          baseIncomeDelta: 20,
          setThirdWorld: 10,
          setPopularity: 100,
          unlockAllRnD: true,
          expandSphere: 'VICTORY',
          addTraits: ['arab_united'],
          setFlags: ['arabs_united_event_done', 'uar_formed'],
          conditionalOutcomeKey: 'unification_of_the_arabs_effects',
        },
      },
    ],
  },

  // EVT AG - Kurdish Question, untimed
  {
    id: 'evt_kurdish_question',
    title: 'THE KURDISH QUESTION',
    imageVariant: 'warroom',
    requiresFlags: ['iraq_uar_event_done'],
    requiresProtectorates: ['iraq'],
    forbidsFlags: ['kurdish_question_done'],
    description: `With Syria and now Iraq inside the United Arab Republic, we now have to deal with the issue of the rebellious Kurds: the largest non-Arab group inside the nation. <br>
Obviously we cannot give the Kurds full independence, but some of the more moderate Kurdish nationalists are calling for us to give autonomy to their territories. <br>
Worryingly, more extreme nationalists are gathering arms, recruiting, and spreading propaganda; they are preparing for what seems to be an uprising. <br>
Most of our Arab citizens in Iraq and Syria are against giving the Kurds autonomy but perhaps showing some benevolence to the Kurds would prevent a large-scale rebellion.`,
    choices: [
      {
        id: 'kurdish_crackdown',
        label: 'Crack down on the movement and arrest the leaders! (-$5 and prestige -25)',
        cost: 5,
        effectsText: ['This is a dangerous idea'],
        effects: {
          budgetDelta: -5,
          prestigeDelta: -25,
          setFlags: ['kurdish_question_done'],
          conditionalOutcomeKey: 'kurdish_question_crackdown',
        },
      },
      {
        id: 'kurdish_autonomy',
        label: "Let's give them the autonomy they are asking for",
        effectsText: [
          'Your popularity is eroded, but if a Kurdish rebellion does occur their power will be significantly decreased',
        ],
        aftermathTitle: 'THE KURDISH QUESTION',
        aftermathText: `We have agreed to grant autonomy to the Kurdish areas of our nation. <br>
Through this landmark rapprochement, we ensure that there will be no rebellions in the area. <br>
Satisfied, the Kurdish nationalists have abandoned their plans to fight against us, but we now have to answer to the Arab people, who are angered at Nasser bowing down to the Kurds. <br>
It is not easy to govern such a large and diverse nation!`,
        effects: {
          popularityDelta: -5,
          setFlags: ['kurdish_question_done', 'kurds_autonomy_granted'],
          countryUpdates: [{ countryId: 'iraq', neglectDelta: -3 }],
        },
      },
    ],
  },

  // EVT Iraq UAR Counterbalance
  {
    id: 'evt_iraqi_counterbalance',
    title: 'THE IRAQI COUNTERBALANCE',
    imageVariant: 'briefing',
    requiresFlags: ['iraq_uar_event_done', 'uar_compromise_federal'],
    requiresProtectorates: ['iraq', 'syria'],
    forbidsFlags: ['iraqi_counterbalance_done'],
    description: `The acession of Iraq to the UAR has caused a political earthquake in the new republic: Syria and Iraq together can now form a viable counterbalance to Egypt. <br>
In the National Assembly half of the 600 seats are now reserved for Syrian and Iraqi representatives and Nasser even had to concede some things like allowing political parties like the Ba'ath to continue operating in Iraq. <br>
Nasser is unhappy about ceding some of his power but if this Iraqi compromise helps create a more stable union, so be it. <br> <br>

--> Stability of Iraq +1 <br>
--> Popularity of Nasser -2`,
    choices: [
      {
        id: 'iraqi_counterbalance_ok',
        label: 'Proceed',
        effectsText: ['Iraq Stability +1 · Nasser Popularity -2 · Iraq & Syria Neglect -5'],
        effects: {
          popularityDelta: -2,
          setFlags: ['iraqi_counterbalance_done'],
          countryUpdates: [
            { countryId: 'iraq', stabilityDelta: 1, neglectDelta: -5 },
            { countryId: 'syria', neglectDelta: -5 },
          ],
        },
      },
    ],
  },

  // EVT Khuzestan Question, untimed
  {
    id: 'evt_khuzestan_question',
    title: 'ARABISTAN',
    imageVariant: 'briefing',
    requiresFlags: ['iraq_uar_event_done'],
    requiresProtectorates: ['iraq'],
    requiresCountryIds: ['iran'],
    forbidsFlags: ['khuzestan_question_done'],
    description: `As Iraq is now part of our United Arab Republic, we now hold a land border with Iran, where a large number of our Arab countrymen are chafing under the Persian boot. <br>
The province of Khuzestan in particular is prone to ethnic violence: large protests by Arabs demanding unification with the UAR were quickly suppressed by a spooked Iranian government. <br>
Disputes over the Shatt al-Arab have been inflamed as Iranian ships refuse to pay tolls to us, arguing that previous treaties were with the Iraqi government that does not exist anymore. <br>
Many are urging us to dust off old Iraqi irredentist claims and assert Arab ownership of the province. <br>
Since 1953 and the West's coup, Iran has totally sold out to imperialism; it is part of the Central Treaty Organization (Baghdad Pact), so taking a stand against them would win us some points with the Arab and third-world people. <br>
However, perhaps there is a diplomatic way to settle the issue?`,
    choices: [
      {
        id: 'khuzestan_claim',
        label: 'Khuzestan belongs to the Arabs! (prestige +50)',
        effectsText: ['Relations with Iran crumble but the people are satisfied'],
        aftermathTitle: 'ARABISTAN',
        aftermathText: `Khuzestan is a rightful part of the united Arab state! <br>
We are not yet ready for a military confrontation but some speeches and gestures against the Iranian enemy should help drive pan-Arab nationalism. <br>
Iranian opposition leaders are getting funds straight from Cairo in order to further destabilize the Shah's grip on power. <br>
Unsurprisingly, the Iranian state has drawn closer to its American protector and Washington issues a harsh statement condemning us for ramping up tensions in the region. <br>
Iranian arms shipments to anti-Nasser groups were recently intercepted by us: it seems that the ties between our countries have been forever severed. <br> <br>

---> Iran will start supporting anti-Nasser rebels <br>
---> You gain an opposition in Iran which you can use to spark a separatist conflict`,
        effects: {
          prestigeDelta: 50,
          popularityDelta: 3,
          thirdWorldDelta: 2,
          setFlags: ['khuzestan_question_done', 'claimed_khuzestan', 'iran_rivalry_active'],
          countryUpdates: [
            { countryId: 'iran', relationDelta: -50, relationWithUSADelta: 20, opposition: 'EGYPT' },
          ],
        },
      },
      {
        id: 'khuzestan_settle',
        label: "Let's settle the issue peacefully",
        effectsText: ['Iran is not our enemy'],
        aftermathTitle: 'ARABISTAN',
        aftermathText: `Let's drop the Khuzestan issue and work towards closer cooperation with Iran. <br>
The Shah is naturally skeptical of us but only through diplomatic means can our problems be solved. <br>
A new treaty has been drafted with Iran, with the borders along the Shatt al-Arab now set at the deepest point on the river; this should settle the navigational disputes. <br>
The people are perplexed that we are cooperating so closely with what is seen as one of the traditional enemies of the Arabs.`,
        effects: {
          popularityDelta: -3,
          setFlags: ['khuzestan_question_done'],
          countryUpdates: [{ countryId: 'iran', relationDelta: 10 }],
        },
      },
    ],
  },

  // EVT Syrian Lebanon, untimed
  {
    id: 'evt_lebanon_question',
    title: 'THE QUESTION OF LEBANON',
    imageVariant: 'briefing',
    requiresProtectorates: ['lebanon', 'syria'],
    forbidsFlags: ['lebanon_question_done'],
    description: `Although Lebanon has now joined the UAR, the country's notoriously divided demographics are making the region difficult to administer. <br>
The Lebanese National Pact, which once guaranteed top political positions to different religious groups, has now been completely thrown to the wind after the country's revolution. <br>
Muslims are cheering on the demise of this hated Pact which they feel limited their political rights, while Christians are apprehensive of their future under an Arab and mostly-Muslim union. <br>
The Syrian politicians are also trying to persuade us to integrate the Lebanese territories into the Syrian province - after all, they say, it was once part of Syria. <br>
Should we integrate Lebanon into Syria? Certainly, while the Syrians may be happy, the various minorities will be less than pleased...`,
    choices: [
      {
        id: 'lebanon_into_syria',
        label: 'Lebanon should be a part of Syria!',
        effectsText: [
          'Stability of Syria increases, stability of Lebanon decreases and an American opposition appears in Lebanon. <br>\nIf the neglect system is active, Lebanese neglect skyrockets and Syrian neglect decreases sharply',
        ],
        aftermathTitle: 'THE QUESTION OF LEBANON',
        aftermathText: `It was decided that Lebanon would be integrated into their Syrian neighbors. <br>
While it is hailed as a triumph for Arab unity, the situation on the ground is less than happy as the Lebanese minorities' worst fears of being sidelined and subsumed have been realized. <br>
Clandestine groups are already forming in Beirut against the so-called 'Islamic domination', surely supported by the Americans. <br>
This headache-inducing state of affairs will hopefully keep the Syrians more loyal to us.`,
        effects: {
          setFlags: ['lebanon_question_done', 'lebanon_part_of_syria'],
          countryUpdates: [
            { countryId: 'syria', stabilityDelta: 1, neglectDelta: -20 },
            { countryId: 'lebanon', stabilityDelta: -2, neglectDelta: 50, opposition: 'USA' },
          ],
        },
      },
      {
        id: 'lebanon_autonomy',
        label: 'Lebanon should be granted autonomy within our union (prestige +25)',
        effectsText: [
          'Syrian stability decreases while Lebanese stability increases, and popularity decays slightly. <br>\nIf the neglect system is active, Lebanese neglect decreases and Syrian neglect increases sharply',
        ],
        aftermathTitle: 'THE QUESTION OF LEBANON',
        aftermathText: `Lebanon represents a special case in our Arab union: a deeply divided region religiously, it would not do to integrate it into the majority-Muslim Syrian province. <br>
Such an action would only set off tensions within the UAR: instead, we should grant the religious minorities autonomy and safeguarded rights. <br>
The Syrians are not pleased but this keeps the Lebanese satisfied - the previous balancing act between minorities and Arab Muslims will need to be continued by our government. <br>
Some worry that we will be unable to assert effective control after giving the minorities so much autonomy. <br>
It is not easy to govern such a large and diverse nation!`,
        effects: {
          prestigeDelta: 25,
          popularityDelta: -4,
          setFlags: ['lebanon_question_done', 'lebanon_autonomous'],
          countryUpdates: [
            { countryId: 'syria', stabilityDelta: -1, neglectDelta: 20 },
            { countryId: 'lebanon', stabilityDelta: 1, neglectDelta: -10 },
          ],
        },
      },
    ],
  },

  // EVT Iran seizes Gulf islands, untimed
  {
    id: 'evt_iran_takes_islands',
    title: 'THE IRANIAN NOOSE TIGHTENS',
    imageVariant: 'warroom',
    requiresFlags: ['iran_takes_islands_ready'],
    forbidsFlags: ['iran_occupies_islands'],
    description: `Faced with the prospect of a radical revolution in the collapsing Trucial States, the Shah of Iran decided to take matters into his own hands: <br>
After backchannel negotiations with the British, London has signed off on giving control of the Arabian Gulf islands to Tehran! <br>
Iranian patrol vessels have dropped off soldiers on the Tunb Islands and Abu Musa, whose small police force was rapidly subdued after learning of the fait accompli. The native Arab population has been cruelly deported to the mainland. <br>
The situation has now become clear: Arab land, at the mouth of the strategic Strait of Hormuz, is being occupied by Persian imperialists! <br>
This spit in the face of all the Arabs must not stand: let it be known that we support the revolutionaries of the Arabian Gulf against the tyrannical and backwards Shahist regime. <br> <br>

---> Prestige -50 <br>
---> Popularity -2 <br>
---> Relations with the UAE +2 <br>
---> Stability of the UAE -1 <br>
---> Relations with Iran -3; Iranian stability +1 <br>
---> Iran is now considered to occupy the islands of the Arabian Gulf`,
    choices: [
      {
        id: 'iran_islands_ack',
        label: 'Proceed',
        effectsText: ['Iran occupies Tunb Islands and Abu Musa (-50 Prestige, -2 Popularity)'],
        effects: {
          prestigeDelta: -50,
          popularityDelta: -2,
          setFlags: ['iran_occupies_islands', 'iran_rivalry_active'],
          countryUpdates: [
            { countryId: 'uae', relationDelta: 20, stabilityDelta: -1, addTraits: ['irangulfislands'] },
            { countryId: 'iran', relationDelta: -30, stabilityDelta: 1 },
          ],
        },
      },
    ],
  },

  // EVT Iran seizes Bahrain, untimed
  {
    id: 'evt_iran_takes_bahrain',
    title: 'THE PERSIANS OCCUPY BAHRAIN!',
    imageVariant: 'warroom',
    requiresFlags: ['iran_takes_bahrain_ready'],
    forbidsFlags: ['bahrain_crisis_resolved'],
    description: `The revolution in Qatar has succeeded beyond all odds: the British imperialists are preparing to withdraw in shame from the Gulf protectorate! <br>
This also includes the island of Bahrain, which the Shah in Iran has claimed as part of the Persian Empire's ancient territories. <br>
No sooner had the UK announced its complete withdrawal from Bahrain than Iran pounced, dispatching patrol vessels and troops to land and occupy the small yet Arab island. <br>
Although its citizens - especially the leftists - fought valiantly against this shocking invasion, they could not prevent themselves from being subdued by the Shah's guns. <br>
The Arab homeland has been violated yet again! <br>
It was a fait accompli for us as, given our lack of naval outlets on the Arabian Gulf, we had no possible way to contest the dastardly Iranian move. <br>
The triumphant Shah announces the annexation of its 'fourteenth province' as the rest of the Arabs look to us to challenge these new Persian pretensions! <br> <br>

---> Prestige -100 <br>
---> Popularity -5 <br>
---> Relations with Qatar +2 <br>
---> Stability of Qatar -1 <br>
---> Relations with Iran -5; Iranian stability +1 <br>
---> Iran is now considered to occupy Bahrain <br> <br>

<i>Note: Do not try looking for Bahrain: it is so small it does not appear on the map! For the purposes of the game, Bahrain is attached to Qatar</i>`,
    choices: [
      {
        id: 'iran_bahrain_ack',
        label: 'Proceed',
        effectsText: ['Iran occupies Bahrain (-100 Prestige, -5 Popularity)'],
        effects: {
          prestigeDelta: -100,
          popularityDelta: -5,
          setFlags: ['bahrain_crisis_resolved', 'iran_occupies_bahrain', 'iran_rivalry_active'],
          countryUpdates: [
            { countryId: 'qatar', relationDelta: 20, stabilityDelta: -1, addTraits: ['iranbahrain'] },
            { countryId: 'iran', relationDelta: -50, stabilityDelta: 1 },
          ],
        },
      },
    ],
  },

  // EVT Race to Bahrain, untimed
  {
    id: 'evt_race_to_bahrain',
    title: 'RACE TO BAHRAIN',
    imageVariant: 'warroom',
    requiresFlags: ['race_to_bahrain_ready'],
    forbidsFlags: ['bahrain_crisis_resolved'],
    description: `The revolution in Qatar has succeeded beyond all odds: the British imperialists are preparing to withdraw from their protectorates in the Gulf! <br>
This also includes the island of Bahrain, which the Shah in Iran has claimed as part of the Persian Empire's ancient territories. <br>
Iran is almost certainly gearing up to occupy and violate this small yet cherished region of the Arab homeland: <br>
[IF_ANY_GULF_PROTECTORATE]We must immediately dispatch a contingent from our Gulf coastline and get there before they do! <br> [/IF_ANY_GULF_PROTECTORATE]
[IF_NO_GULF_PROTECTORATE]We must immediately contact our allies on the Gulf coastline and organize a contingent to get there before they do! <br> [/IF_NO_GULF_PROTECTORATE]
A high-stakes race is beginning, with all Bahrain as the prize - will we save our brothers from the Persian boots?`,
    choices: [
      {
        id: 'race_to_bahrain_launch',
        label: 'What a suspense! (-$20)',
        cost: 20,
        effectsText: ["Looking at Bahrain's location on a map may give you cause for celebration (or despair)"],
        effects: {
          budgetDelta: -20,
          setFlags: ['bahrain_crisis_resolved', 'iran_rivalry_active'],
          conditionalOutcomeKey: 'race_to_bahrain_outcome',
        },
      },
    ],
  },

  // EVT Shah goes shopping, June 1966
  {
    id: 'evt_shah_shopping',
    title: "THE SHAH'S SHOPPING SPREE",
    imageVariant: 'warroom',
    triggerYear: 1966,
    triggerMonth: 6,
    requiresCountryIds: ['iran'],
    requiresFlags: ['iran_rivalry_active'],
    forbidsFlags: ['shah_shopping_done'],
    description: `The Iranian regime is embarking on a massive spending binge. <br>
Persian diplomats and officers are scurrying around Europe, buying up anything they can get their hands on: tanks, missiles, aircraft, helicopters, hovercraft, and destroyers... <br>
Tehran is also adept at playing the cold war game and its patrons have just granted it hundreds of millions in credits. <br>
It is clear that they are embarking on a massive military and naval buildup in order to gain supremacy over the Arabian Gulf and the Shatt al-Arab! <br>
We must counter immediately and respond, or the Shah will begin to feel that he can do whatever he wants! <br> <br>

---> Iran's armed forces increase by 20, and its maximum level of armed forces increases by 10 <br>
---> If Iran has defense agreements with a superpower, relations with that power +2; else, relations with both the USA and USSR +1 <br>
---> Iranian stability +1`,
    choices: [
      {
        id: 'shah_shopping_meet',
        label: 'Meet the challenge! (-$5/turn and prestige +50)',
        effectsText: ['Do the Persians really think they can challenge us?'],
        aftermathTitle: "THE SHAH'S SHOPPING SPREE",
        aftermathText: `We must meet the Shah's challenge head on! <br>
More money is being poured into the military, including expensive acquisitions of land, air, and naval assets from abroad. <br>
The defense industry is also being prioritized in order to build up a domestic armaments base. <br>
However, our purchase of two torpedo boats is undercut almost immediately as Iran announces it has managed to acquire a destroyer from its patrons... <br> <br>

---> -$5/turn on the arms race <br>
---> Third world score -2 <br>
---> Prestige +50, and popularity +4 <br>
---> Your military becomes more competent`,
        effects: {
          armsSpendingsDelta: 5,
          thirdWorldDelta: -2,
          prestigeDelta: 50,
          popularityDelta: 4,
          militaryDelta: 1,
          setFlags: ['shah_shopping_done', 'iran_arms_race_active'],
          countryUpdates: [
            {
              countryId: 'iran',
              armedForcesDelta: 20,
              maxArmedForcesDelta: 10,
              stabilityDelta: 1,
              relationWithUSADelta: 10,
              relationWithUSSRDelta: 10,
            },
          ],
        },
      },
      {
        id: 'shah_shopping_ignore',
        label: 'Let them spend themselves to death! (prestige -250)',
        effectsText: ['Iran is threatening the Arabs and you give up?'],
        aftermathTitle: "THE SHAH'S SHOPPING SPREE",
        aftermathText: `We care little for Persian gesticulations. <br>
These are simply the expensive tricks of a tyrant who wants to play at being king of kings: sooner or later, his spending habits will catch up to him! <br>
That may be later rather than sooner as the Iranians has managed to finagle more loans and credits from its patrons... <br> <br>

---> Prestige -250, and popularity -5`,
        effects: {
          prestigeDelta: -250,
          popularityDelta: -5,
          setFlags: ['shah_shopping_done'],
          countryUpdates: [
            {
              countryId: 'iran',
              armedForcesDelta: 20,
              maxArmedForcesDelta: 10,
              stabilityDelta: 1,
              relationWithUSADelta: 10,
              relationWithUSSRDelta: 10,
            },
          ],
        },
      },
    ],
  },

  // EVT Iraq Neutral Zone, untimed
  {
    id: 'evt_neutral_zone',
    title: 'THE NEUTRAL ZONE',
    imageVariant: 'briefing',
    requiresFlags: ['iraq_uar_event_done'],
    requiresProtectorates: ['iraq'],
    forbidsProtectorates: ['saudi'],
    forbidsFlags: ['neutral_zone_done'],
    description: `Now that we are in control of Iraq, we naturally inherit its border problems. <br>
Back in 1922, a border convention created a 'neutral zone' between Iraq and the Saudi state, where nomad tribes could roam freely and where no permanent structures could be constructed, which has been preserved to this day. <br>
Of course, considering the... less than optimal relations between us and the Saudis, we could simply tear up the old Uqair Protocol and claim the whole land as ours to score some political points. <br>
[IF_SAUDI_REL_OK]Since relations are not so bad yet, there is still an opportunity for a peaceful resolution to the border issue - a simple division down the middle would work. <br> [/IF_SAUDI_REL_OK]
That is, if we choose to pay attention to a small strech of sand dunes within an endless desert anyway...`,
    choices: [
      {
        id: 'neutral_zone_claim',
        label: 'The Neutral Zone belongs to us! (prestige +5)',
        effectsText: ['Claiming a featureless desert for your nation? Way to go!'],
        aftermathTitle: 'THE NEUTRAL ZONE',
        aftermathText: `The neutral zone is neutral no longer - a small convoy came up to the zone and started erecting a military outpost! <br>
News about the operation travels rather slowly, and the Saudis only learned about the breach of the Uqair Protocal a week after the military mission arrived. <br>
Or perhaps they don't care about it... <br>
In any case, the Saudis said that the Protocol was now dead and that they would lay claim to the entire zone. <br>
The whole affair is soon forgotten by the next day.`,
        effects: {
          prestigeDelta: 5,
          setFlags: ['neutral_zone_done'],
          countryUpdates: [
            { countryId: 'saudi', relationDelta: -10 },
            { countryId: 'iraq', armedForcesDelta: 1 },
          ],
        },
      },
      {
        id: 'neutral_zone_status_quo',
        label: 'The status quo is preferable',
        effectsText: ['Let the Saudis have their sandbox'],
        aftermathTitle: 'THE NEUTRAL ZONE',
        aftermathText: `The endless desert expanse offers nothing worthwhile for us to spend efforts on. <br>
If there was oil there, that would be a different story, but right now, it's just another sand dune. <br>
We will continue to respect the Neutral Zone - not that anyone bothers, anyway.`,
        effects: {
          setFlags: ['neutral_zone_done'],
        },
      },
      {
        id: 'neutral_zone_partition',
        label: "Let's partition the zone with the Saudis (prestige +10)",
        effectsText: ['No doubt this would be the most diplomatic solution to the issue'],
        aftermathTitle: 'THE NEUTRAL ZONE',
        aftermathText: `The Saudi ambassador was invited to settle the Neutral Zone issue through a partition. <br>
He probably wished he were anywhere else but dividing a sandbox with a ruler... <br>
This good show of settling border issues should help improve our standing with the Saudis - at least until the next week when the entire thing is forgotten about.`,
        effects: {
          prestigeDelta: 10,
          setFlags: ['neutral_zone_done'],
          countryUpdates: [{ countryId: 'saudi', relationDelta: 10 }],
        },
      },
    ],
  },

  // EVT Paranoid Middle East, untimed
  {
    id: 'evt_nasser_at_the_gates',
    title: 'NASSER AT THE GATES!',
    imageVariant: 'warroom',
    requiresFlags: ['nasser_at_the_gates_ready'],
    minPopularity: 81,
    forbidsFlags: ['nasser_at_the_gates_done'],
    description: `Incensed at the seemingly endless march of Arab nationalism across their fake borders, the last vestiges of the old order in the Middle East are ruthlessly clamping down on what they believe to be a gigantic Nasserist fifth column within their own countries. <br>
[IF_FLAG:claimed_khuzestan]Our foreign policy has won us few friends in this regard: our stance on Arabistan is a sore point and many are worried that we might start claiming any land with an Arab minority. <br> [/IF_FLAG]
It is too early to say that a coordinated anti-Nasser bloc is acting against us, but this could very well be the beginnings of one. <br>
Frightened of the revolutionary potential of the Arab people, those corrupt kings and presidents act quickly at the slightest signs of dissent while nations with Arab minorities they deem to be untrustworthy start harsh campaigns of ethnic persecution. <br>
All this is of course backed by Washington, London, and increasingly even Moscow. <br>
The end result is a paranoid, autocratic bloc of tyrannies where the people's aspirations are suppressed: this is what we must destroy!`,
    choices: [
      {
        id: 'nasser_at_gates_react',
        label: 'All this to stop us?',
        effectsText: ['It seems that only we can save the Arabs now'],
        aftermathTitle: "THE REVOLUTION'S REACTION",
        aftermathText: `Indeed, the flames of our revolution have burned brightly - too brightly for Nasser's foes to bear. <br> <br>

---> Every Middle Eastern country not yet part of the UAR (and unfriendly with it) gains the paranoia trait <br>
---> Stability of those affected countries +1 and Nasserist oppositions are suppressed; relations with the UAR -1 <br>
---> France reinforces its contingent in Algeria (if it is still under French rule) <br>
---> Third world score +3 <br>
---> If you chose to claim Khuzestan, relations with Iran and Turkey -1; those countries gain the paranoia trait`,
        effects: {
          thirdWorldDelta: 3,
          setFlags: ['nasser_at_the_gates_done'],
          conditionalOutcomeKey: 'nasser_at_the_gates_effects',
        },
      },
    ],
  },
];
