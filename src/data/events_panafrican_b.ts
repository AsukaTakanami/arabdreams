import { HistoricalEvent } from '../types/game';

export const PANAFRICAN_EVENTS_B: HistoricalEvent[] = [
  // EVT HALAIB TRIANGLE, August 1966
  {
    id: 'evt_halaib',
    title: 'THE HALAIB QUESTION',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1966,
    triggerMonth: 8,
    requiresFlags: ['sudan_war_intervened'],
    forbidsFlags: ['halaib_decided'],
    description: `With our men in Sudan, the question of the Halaib Triangle has once again resurfaced. <br>
Unclear colonial borders drawn by the British is the main culprit of the dispute (who could have seen this coming?), and as such both us and Sudan claim a triangle of land on the Red Sea coast. <br>
In 1958, when the UAR was formed, we even sent troops to occupy the area to hold the unification referendum, but later withdrew after Sudanese protests. <br>
Now, the situation is much changed - Khartoum is friendlier and holds a lot of goodwill towards us for our military aid. <br>
Perhaps they could be convinced to let go of the area...`,
    choices: [
      {
        id: 'take_halaib',
        label: 'The triangle belongs to us! (prestige +25/-$10)',
        cost: 10,
        effectsText: ['Some prestige and popularity is gained at the cost of alienating the Sudanese'],
        aftermathTitle: 'HALAIB IS OURS!',
        aftermathText: `We told the Sudanese outright that we would be taking control of Halaib, and some military and economic aid will be given to Khartoum to sweeten the deal. <br>
After heated deliberation, President Nimeiry reluctantly accepted our rule over the Triangle. <br>
While the president and politicians may be placated, the people are not: protests against the foreign military presence in Khartoum and Port Sudan degenerated into riots which the army had to deal with... <br>
Needless to say, our relations with Sudan will probably not recover from this... at least we have gained some territory out of it?`,
        effects: {
          budgetDelta: -10,
          prestigeDelta: 25,
          popularityDelta: 3,
          setFlags: ['halaib_decided', 'halaib_occupied'],
          conditionalOutcomeKey: 'halaib_seized',
        },
      },
      {
        id: 'dont_take_halaib',
        label: 'We can temporize on this issue',
        effectsText: ['In the grand scheme of things, Halaib is relatively unimportant anyway...'],
        aftermathTitle: 'THE HALAIB QUESTION',
        aftermathText: `At the end of the day, the Halaib Triangle is a sparsely-populated area with nothing of note but some shrubs and hills. <br>
Wrecking our good working relationship with Khartoum for this land would be a colossal blunder with little to show for it. <br>
Arab brotherhood is more important than squabbling over scraps of territory due to boundaries drawn by foreign imperialists - besides, are we not looking to include the entire Sudan in our prospective Arab federation anyway?`,
        effects: {
          setFlags: ['halaib_decided'],
        },
      },
    ],
  },

  // EVT PEACE VILLAGES, September 1966
  {
    id: 'evt_peace_villages',
    title: 'RESETTLING THE PEOPLE?',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1966,
    triggerMonth: 9,
    requiresFlags: ['sudan_war_intervened'],
    forbidsFlags: ['peace_villages_decided'],
    description: `Before the coup, the old Sudanese government was experimenting with an interesting way of dealing with the southern insurgency: <br>
Through a mass resettlement of the rural population from the isolated villages to the big cities and along the main roadways, it would be easy to patrol the countryside without fear of assault. <br>
It would also be able to starve out the Anyanya by isolating them from sympathetic villagers who would provide food and supplies. <br>
Indeed, it is very tempting to try, but the Sudanese government has little resources to undertake this huge program; this is where we come in.`,
    choices: [
      {
        id: 'fund_villages',
        label: "Let's give our funding to this plan! (-$25/prestige -25)",
        cost: 25,
        effectsText: ["Small chance that the Anyanya's maximum force decreases, it is more likely that it will be a costly failure"],
        effects: {
          budgetDelta: -25,
          prestigeDelta: -25,
          setFlags: ['peace_villages_decided'],
          conditionalOutcomeKey: 'peace_villages_roll',
        },
      },
      {
        id: 'dont_fund_villages',
        label: "It's a silly idea",
        effectsText: ["Besides, aren't these concentration camps?"],
        aftermathTitle: 'RESETTLING THE PEOPLE?',
        aftermathText: `We are not going to pour our resources into creating glorified concentration camps. <br>
The Sudanese army would be better served by more equipment and training, not ruinous societal engineering schemes.`,
        effects: {
          setFlags: ['peace_villages_decided'],
        },
      },
    ],
  },

  // EVT MAHDIS SUDAN, November 1966
  {
    id: 'evt_mahdi_sudan',
    title: 'THE MAHDIST STATE IS NOT YET DEAD!',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1966,
    triggerMonth: 11,
    requiresFlags: ['sudan_war_intervened'],
    forbidsFlags: ['mahdi_sudan_decided'],
    description: `In the wake of the coup in Sudan, conservative resistance to the new government is growing. <br>
The Ansar, an Islamist religious movement followed by the Mahdists, are the leaders of this new opposition. They demand a return to democracy, the expulsion of the communists, and an end to Nimeiry's rule. <br>
Imam al-Hadi al-Mahdi, the leader of the Ansar withdrew to his stronghold at Aba Island, fearful of government suppression. <br>
When the Sudanese president Nimeiry tried to visit the island to talk with the Imam, a massive crowd of angered Ansar members blocked him from doing so. <br>
Thus, the situation is extremely tense, and a outbreak of violence in north Sudan is feared. <br>
Our garrisons in Sudan have a unique opportunity to halt a slide into chaos: what should we do?`,
    choices: [
      {
        id: 'no_mahdi',
        label: "We need to stop this; it's time to bomb the island! (-$10/prestige -75)",
        cost: 10,
        effectsText: ['Should end the Mahdist agitations but at the cost of several prestige points'],
        aftermathTitle: 'THE MAHDIST STATE IS DEAD',
        aftermathText: `We have had enough: it's time for us to intervene in this mess! <br>
Acting in conjunction with Sudanese regular forces, our troops helped assault Aba Island and bring an end to the new Mahdist state. <br>
Air support was also brought in, and it was our bombers that targeted the hostile positions on the island! <br>
The dust has settled on the battlefield: the Ansar is broken, its leaders in exile or dead, though at the bloody cost of about 10,000 lives. <br>
With conservative opposition silenced, all that is left are the increasingly militant communists.`,
        effects: {
          budgetDelta: -10,
          prestigeDelta: -75,
          setFlags: ['mahdi_sudan_decided', 'ansar_crushed'],
          countryUpdates: [{ countryId: 'sudan', stabilityDelta: 1 }],
        },
      },
      {
        id: 'ignore_mahdi',
        label: 'That is up to the Sudanese to solve',
        effectsText: ['Will this light the gunpowder or defuse it?'],
        aftermathTitle: 'THE MAHDIST STATE IS NOT YET DEAD!',
        aftermathText: `A heated confrontation between Ansar and government forces ended in a disastrous retreat! <br>
The Imam seizes this golden opportunity to declare a provisionary Sudanese government, calling on his followers to overthrow the enemy! <br>
President Jaafar Nimeiry is furious at us for our refusal to intervene and relations between our two countries are at their lowest point. <br>
In any case, the chaos across Sudan means that we will have to fight against the resurgent Ansar movement. <br>
This is a new Mahdist war that begins: will history repeat itself?`,
        effects: {
          setFlags: ['mahdi_sudan_decided', 'ansar_waging_war'],
          conditionalOutcomeKey: 'mahdi_war_effects',
          countryUpdates: [{ countryId: 'sudan', stabilityDelta: -2 }],
        },
      },
    ],
  },

  // EVT SOVIET AID TO SUDAN, January 1967
  {
    id: 'evt_soviet_aid_sudan',
    title: 'THE SOVIETS CAN HELP!',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 1,
    requiresFlags: ['sudan_war_intervened'],
    forbidsFlags: ['soviet_aid_sudan_decided'],
    description: `The recent coup in Sudan has brought Soviet interests onto the country. <br>
Already attempting to acquire naval bases across the Red Sea, the USSR covets the strategic Port Sudan as part of a campaign to expand their influence over the Indian Ocean. <br>
The civil war is ruinous and draining on the resources of both Sudan and the FAR, but there is a savior; Moscow is letting us know that they are offering economic and military assistance to Sudan. <br>
It would be a real godsend to us... but do we really want to depend on Soviet goodwill?`,
    choices: [
      {
        id: 'soviet_aid_sudan_yes',
        label: "Let's get the Soviets on the phone (prestige -25 and -$5)",
        cost: 5,
        effectsText: [
          'Third world score decreases, the Soviets will randomly aid and equip Sudan, and the max force of Sudan increases',
        ],
        aftermathTitle: 'THE SOVIETS CAN HELP!',
        aftermathText: `After some negotiations, the USSR pledged a $100 million loan to Sudan, which the government immediately spent on top-of-the-line military hardware. <br>
President Nimeiry is confident that the civil war can be ended using Soviet equipment. <br>
Technicians and advisors are also being sent straight from Moscow: they can only further aid the Sudanese. <br>
With the Soviet aid, we can now move forward and deal a devastating blow to the rebel movements.`,
        effects: {
          budgetDelta: -5,
          prestigeDelta: -25,
          thirdWorldDelta: -3,
          setFlags: ['soviet_aid_sudan_decided', 'soviet_aid_sudan_accepted'],
          countryUpdates: [
            {
              countryId: 'sudan',
              relationWithUSSRDelta: 30,
              maxArmedForcesDelta: 2,
              armedForcesDelta: 1,
              addTraits: ['Soviet Advisors'],
            },
          ],
        },
      },
      {
        id: 'soviet_aid_sudan_no',
        label: 'We can finish the war ourselves (prestige +5)',
        effectsText: ['Nothing happens for now... at least you gain some prestige?'],
        aftermathTitle: 'THE SOVIETS CAN HELP!',
        aftermathText: `We do not need the Soviets to end the war for us!`,
        effects: {
          prestigeDelta: 5,
          setFlags: ['soviet_aid_sudan_decided'],
        },
      },
    ],
  },

  // EVT MOVING SOUTH, March 1967
  {
    id: 'evt_moving_south',
    title: 'DO WE HAVE A PLAN IN SUDAN?',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 3,
    requiresFlags: ['sudan_war_intervened', 'sudan_war_ongoing'],
    forbidsFlags: ['moving_south_decided', 'sudan_withdrew'],
    description: `The Sudanese war effort is quite literally going south, as the might of Khartoum's forces is unable to make any headway against the determined rebels hiding in the jungles. <br>
Ambushes on convoys, raids on weapons stores, a hostile population: Sudan's army is not prepared at all for a grueling guerrilla conflict. <br>
Field Marshal Abdel Hakim Amer, bored in his northern headquarters with nothing to do, suggests a plan: Our forces will go into southern Sudan and come to the aid of our Arab brothers! <br>
It is a tempting plan, especially with the unsatisfactory performance of the Sudanese army.`,
    choices: [
      {
        id: 'go_south',
        label: "Let's bring our garrisons to the battlefields! (-$5/prestige +50)",
        cost: 5,
        effectsText: [
          'Your troops are moved from North to South Sudan, where they will fight against the separatists - prestige increases as do your relations with Sudan',
        ],
        aftermathTitle: 'DO WE HAVE A PLAN IN SUDAN?',
        aftermathText: `It is without much ceremony or announcement that our armed forces, stationed in the northern cities and roads for many months now, start moving south. <br>
Unfortuantely, the whole operation was improperly coordinated and communication delays mean that the great moving could take several weeks to finish. <br>
The southern separatists seize this chance - to them, it's yet another example of Arab domination of the south. Enemy raids on our convoys moving to the affected areas only serve to sabotage the operation even further... <br>
And as for Field Marshal Amer? He is still in the Khartoum headquarters, as idle as ever! <br> <br>

---> Your troops in North Sudan are moved to South Sudan <br>
---> Prestige +50 and prestige points value of South Sudan +5 <br>
---> Relations with Sudan +2 <br>
---> South Sudan enters your sphere of influence`,
        effects: {
          budgetDelta: -5,
          prestigeDelta: 50,
          setFlags: ['moving_south_decided', 'sudan_troops_south'],
          clearFlags: ['sudan_troops_north'],
          countryUpdates: [{ countryId: 'sudan', relationDelta: 30, prestigeValueDelta: 5 }],
        },
      },
      {
        id: 'do_not_go_south',
        label: 'We should stay in the North and keep guard there',
        effectsText: ['We can handle the north of Sudan and Khartoum can deal with the rest!'],
        aftermathTitle: 'DO WE HAVE A PLAN IN SUDAN?',
        aftermathText: `Surely the Sudanese will be able to deal with a band of southern rabble, right? <br>
Our main objective is simple: to protect the northern areas of Sudan from attack and to free up Sudan's manpower for operations in the south. <br>
Moving armies into the south would be a logistical nightmare and would needlessly complicate the anti-guerrilla campaigns.`,
        effects: {
          setFlags: ['moving_south_decided'],
        },
      },
    ],
  },

  // EVT SOUTHERN COOPERATION, May 1967
  {
    id: 'evt_southern_cooperation',
    title: 'IS THE SOUTH UNITING?',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 5,
    requiresFlags: ['sudan_war_intervened', 'sudan_war_ongoing'],
    forbidsFlags: ['southern_cooperation_done'],
    description: `Facing infighting and internal squabbles, the Southern guerrilla movements are meeting to set aside these divisions. <br>
The Angundri convention got off to a good start and the atmosphere is cordial. <br>
A bombshell is dropped: the various guerrillas have reiterated their commitment to form a unified organization: a South Sudan Provisional Government! <br>
Military cooperation between the southern groups is increasing and they could very well pose a great threat to us - if they join forces.`,
    choices: [
      {
        id: 'southern_cooperation_ok',
        label: 'The separatists cannot be ignored anymore!',
        effectsText: [
          "The southern guerrillas unite into a coalition, the maximum strength of the guerrillas increase, the southern guerrillas lose the 'internal dissent' trait",
        ],
        effects: {
          setFlags: ['southern_cooperation_done', 'southern_guerrillas_united'],
          conditionalOutcomeKey: 'southern_cooperation_effects',
        },
      },
    ],
  },

  // EVT ISRAEL SUPPORT TO SOUTH, June 1967
  {
    id: 'evt_israel_aid_sudan',
    title: 'A WAR ON TWO FRONTS!',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 6,
    requiresFlags: ['sudan_troops_south', 'sudan_war_ongoing'],
    forbidsFlags: ['israel_aid_sudan_done'],
    requiresCountryIds: ['israel'],
    description: `The Zionist state was also concerned at the announcement of the Federation of Arab Republics and the renewed wave of Pan-Arabism across the Middle East. <br>
Seeking to keep the Arabs occupied somewhere else instead of on Palestine, Israel has monitored the situation in Sudan with great interest. <br>
Nasser's announcement of troop operations in southern Sudan proved to be the catalyst needed to get the illegitimate entity to act: communications between Tel-Aviv and the southern guerrillas were established. <br>
An Israeli military delegation was quickly sent to southern Sudan and the guerrilla leaders are receiving training within Israel. <br>
It seems that the war in Sudan is heating up...`,
    choices: [
      {
        id: 'israel_sudan_ok',
        label: 'How dare they!?',
        effectsText: ['Israel starts aid to the southern movement, making your job much harder...'],
        aftermathTitle: 'A WAR ON TWO FRONTS!',
        aftermathText: `Weaponry from Israel is making its way to Sudan through a complicated series of airdrops. <br>
Among them are mortars, land mines, rifles, and most worryingly, anti-aircraft guns... <br>
If the Zionists want an Arab defeat, they will find that the forces of the FAR and Sudan are far stronger than they would think! <br> <br>

---> Israel will start aiding the southern guerrillas <br>
---> The southern guerrillas are no longer considered underequipped <br>
---> Deterioration of relations with Israel <br>
---> Prestige points value of South Sudan +10`,
        effects: {
          setFlags: ['israel_aid_sudan_done', 'israel_aiding_southern_sudan'],
          conditionalOutcomeKey: 'israel_sudan_boost',
          countryUpdates: [
            { countryId: 'israel', relationDelta: -30 },
            { countryId: 'sudan', prestigeValueDelta: 10 },
          ],
        },
      },
    ],
  },

  // EVT COMMUNIST COUP, October 1967
  {
    id: 'evt_sudan_communist_coup',
    title: 'RED FLAGS OVER SUDAN!',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 10,
    requiresFlags: ['sudan_war_intervened', 'sudan_war_ongoing'],
    forbidsFlags: ['sudan_communist_coup_done'],
    description: `When President Nimeiry launched his coup against the old Sudanese regime, he brought along with him a bloc of pan-Arabists, secular activists, and communists. <br>
That bloc was far from watertight - the differences between the communists and Nimeiry were too great to overcome. <br>
It was only obvious that the communists would split from the government, which soon unleashed a ferocious purge against them. <br>
However... it seems that some of the communists survived, and have put their plans into action! <br> <br>

The presidential palace was surrounded by tanks, and President Nimeiry was taken prisoner. <br>
Hashem al Atta, the leader of the coup, proclaimed a new Revolutionary Council with him at the head. Their very first act is to lift the ban on the Sudanese Communist Party. <br>
Khartoum is a scene of anarchy and events are moving too rapidly for us to predict the winner of this struggle.`,
    choices: [
      {
        id: 'sudan_coup_outcome',
        label: 'Will Sudan hold on?',
        effectsText: ["The choices you have made in Sudan so far will influence the coup's success"],
        effects: {
          setFlags: ['sudan_communist_coup_done'],
          conditionalOutcomeKey: 'sudan_communist_coup_roll',
        },
      },
    ],
  },

  // EVT SUDAN ESCAPE, November 1967
  {
    id: 'evt_sudan_escape',
    title: 'ESCAPE FROM SUDAN',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 11,
    requiresFlags: ['sudan_communist_coup_won', 'sudan_troops_south'],
    forbidsFlags: ['sudan_escape_decided'],
    description: `The Sudanese crisis has reached massive proportions and both North and South are in anarchy. <br>
One extremely big problem remains: how will our men in South Sudan get home? <br>
Field Marshal Amer, forced to make a hasty retreat to Aswan after the coup in Sudan, advocates that our army fight its way out of Southern Sudan until they reach our border. <br>
Other, more level-headed voices note that such a Herculean task would be almost impossible, and support the safer route of escape through a neutral country. <br>
South Sudan is most likely lost, but we must make a decision quickly: the situation deteriorates by the hour!`,
    choices: [
      {
        id: 'escape_sudan',
        label: 'A route through a neutral country is preferable (-$5)',
        cost: 5,
        effectsText: ['This is a safe way of escaping - your troops are evacuated from South Sudan'],
        aftermathTitle: 'ESCAPE FROM SUDAN',
        aftermathText: `Following tense negotiations, a deal has been struck with the African governments for the safe passage of our men. <br>
From South Sudan, the army enters Uganda, and then Kenya, where they await a return home. <br>
The war in South Sudan is over for us, and the anarchic situation of the country means that Sudan will be unstable for a long time to come. <br> <br>

---> You have pulled out of South Sudan <br>
---> Relations with Uganda and Kenya +1`,
        effects: {
          budgetDelta: -5,
          setFlags: ['sudan_escape_decided', 'sudan_withdrew'],
          clearFlags: ['sudan_troops_south'],
          countryUpdates: [
            { countryId: 'uganda', relationDelta: 15 },
            { countryId: 'kenya', relationDelta: 15 },
          ],
        },
      },
      {
        id: 'fight_sudan',
        label: 'We should fight through the separatists and communists! (-$50)',
        cost: 50,
        effectsText: ['Needless to say, this is extremely risky'],
        effects: {
          budgetDelta: -50,
          setFlags: ['sudan_escape_decided', 'sudan_withdrew'],
          clearFlags: ['sudan_troops_south'],
          conditionalOutcomeKey: 'sudan_escape_fight_roll',
        },
      },
    ],
  },

  // EVT SUDAN ISOLATION, January 1968 (Gaddafi NOT kept or didn't invade)
  {
    id: 'evt_south_is_red',
    title: 'THE SOUTH IS RED!',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1968,
    triggerMonth: 1,
    requiresFlags: ['sudan_communist_coup_won', 'southisred_eligible'],
    forbidsFlags: ['sudan_invaded_by_far', 'south_is_red_done'],
    description: `An emergency meeting of the Arab League has convened today in Cairo to discuss the worrying situation in Sudan. <br>
All nations present agreed that the communist threat in Khartoum constituted a destabilizing influence on all the Arab world. <br>
No one, from the Saudis to the Syrians, wants an dangerous, aggressive, atheistic state on their doorstep. <br>
It was agreed that the new Sudanese government not be recognized, and steps would be taken to ensure the quick fall of the regime. <br>
The days of communism in Sudan are numbered! <br> <br>

---> An embargo is set up on Sudan <br>
---> Stability of Sudan -2 <br>
---> The spirit of cooperation among the Arab states grows - relations improve with 3 random Arab nations`,
    choices: [
      {
        id: 'south_is_red_ok',
        label: 'Close',
        effectsText: ['Sudan embargoed · Stability -2 · Arab League solidarity +'],
        effects: {
          setFlags: ['south_is_red_done'],
          clearFlags: ['southisred_eligible'],
          conditionalOutcomeKey: 'south_is_red_effects',
          countryUpdates: [{ countryId: 'sudan', stabilityDelta: -2 }],
        },
      },
    ],
  },

  // EVT LIBYAN JOKES, January 1968 (Gaddafi kept & Sudan communist coup won)
  {
    id: 'evt_libyan_jokes',
    title: 'LIBYAN JOKES?',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1968,
    triggerMonth: 1,
    requiresFlags: ['sudan_communist_coup_won', 'gaddafi_kept'],
    forbidsFlags: ['libyan_jokes_done'],
    description: `There is no denying that Libyan governor Muammar Gaddafi is an ardent anti-communist: even more so than Nasser himself. <br>
It's no wonder why the communists in Sudan are a very concerning matter to him... <br>
As one of the most influential voices within the FAR, he calls for our intervention to depose the Khartoum regime and restore the imprisoned Jaafar Nimeiry to the presidency. <br>
He even hints that it could possibly lead to Sudan joining the FAR! <br>
Still, President Nasser wants no Arab infighting... but the situation to our south is extremely insecure - perhaps it is a necessary evil.`,
    choices: [
      {
        id: 'invade_sudan',
        label: 'We need to intervene in Sudan! (-$25)',
        cost: 25,
        effectsText: ['The Arab intervention force will defeat the communists!'],
        aftermathTitle: 'THE INTERVENTION IN SUDAN',
        aftermathText: `With the consent of the other Arab states, a hastily-prepared intervention force has crossed the Sudanese border along two main axes: the Red Sea Coast and the Nile River. <br>
Bombs are raining down on Khartoum to soften up the city before our arrival. <br>
The Sudanese army loyalists have joined our effort and will be aiding our march to free Khartoum from the communists. <br>
Not expecting an overwhelming attack from the north, the scattered resistance quickly melts away: it's almost too easy!`,
        effects: {
          budgetDelta: -25,
          setFlags: ['libyan_jokes_done', 'sudan_invaded_by_far'],
          countryUpdates: [{ countryId: 'sudan', stabilityDelta: -1, armedForcesDelta: -3 }],
        },
      },
      {
        id: 'dont_invade_sudan',
        label: "We've already bled too much for Sudan (prestige -10)",
        effectsText: ['Besides, Arabs should not be fighting each other'],
        aftermathTitle: 'LIBYAN JOKES?',
        aftermathText: `Muammar seems to think he is the new Omar Al-Mukhtar: <br>
These jokes from Gaddafi are very amusing, but we cannot have an intervention in Sudan that would shed Arab blood and destabilize the whole region.`,
        effects: {
          prestigeDelta: -10,
          setFlags: ['libyan_jokes_done', 'southisred_eligible'],
        },
      },
    ],
  },

  // EVT SOVIET COLORS, February 1968
  {
    id: 'evt_soviet_colors',
    title: 'THE SOVIETS SHOW THEIR TRUE COLORS',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1968,
    triggerMonth: 2,
    requiresFlags: ['sudan_invaded_by_far'],
    forbidsFlags: ['soviet_colors_decided'],
    description: `Moscow is furious at us for our so-called invasion of a communist state! <br>
The USSR is applying maximum pressure - withdrawal of aid for the Aswan Dam and their specialists. <br>
It's an economic disaster: our revenue is drying up fast! <br>
We need to solve this quickly, or the great Aswan Dam, as well as many other ambitious projecs, may never be completed.`,
    choices: [
      {
        id: 'pick_usa_sudan',
        label: "Let's turn the tables on Moscow and deal with the Americans!",
        effectsText: ['Will pull the rug out from under the Soviets and you will keep your money'],
        aftermathTitle: 'THE SOVIETS SHOW THEIR TRUE COLORS',
        aftermathText: `The Americans are made to reconsider their prior intransigence: Is Nasser not an anti-communist patriot in a strategic location on the frontlines of the Cold War? <br>
Aggressive Soviet actions have enabled us to break from the USSR and move towards taking the USA's side in the struggle of blocs. <br>
Washington, pleased, starts pouring in investments: it should soon make up for what the Soviets took away. <br>
Perhaps throwing a tantrum was not in the best interests of Moscow: in any case, they have sealed their fate with their blunder. <br>
The less charitable call Nasser moving from becoming a Soviet to an American client state... <br> <br>

---> Third world score -3 <br>
---> Your foreign policy shifts to 'Pro-American Alignment' <br>
---> You gain a special trait: the USA will be less hostile to you, and the USSR will be more hostile`,
        effects: {
          thirdWorldDelta: -3,
          foreignPolicy: 'pro_american',
          addTraits: ['usa_client'],
          setFlags: ['soviet_colors_decided', 'sudan_red_overthrown'],
        },
      },
      {
        id: 'pick_ussr_sudan',
        label: 'We will have to pull out of Sudan (prestige -75)',
        effectsText: ['Third world score decreases sharply, your army is pulled out of Sudan'],
        aftermathTitle: 'WITHDRAWAL FROM SUDAN',
        aftermathText: `With great deliberation and a heavy heart, we have decided to acquiesce in withdrawing from Sudan. <br>
Moscow, pleased, returns to sending us aid - with a stern warning not to interfere in Sudan's affairs. <br>
Nasser has come under fire for bowing to Soviet pressure: many nationalists long for the old days where we stood up to imperialism and won. <br>
Accusations of being a Soviet puppet fly freely... <br> <br>

---> Prestige -75 and popularity -3 <br>
---> You withdraw from Sudan <br>
---> Sharp decrease in the Third World score (-5) <br>
---> The Soviets sign defense agreements with Sudan <br>
---> Your foreign policy shifts to 'Pro-Soviet Alignment'`,
        effects: {
          prestigeDelta: -75,
          popularityDelta: -3,
          thirdWorldDelta: -5,
          foreignPolicy: 'pro_soviet',
          setFlags: ['soviet_colors_decided'],
          clearFlags: ['sudan_invaded_by_far'],
          countryUpdates: [
            {
              countryId: 'sudan',
              bloc: 'USSR_SPHERE',
              hasDefenseTreaty: false,
              guerrilla: {
                id: 'sudanloyalists',
                name: 'Democratic Republic of the Sudan',
                strength: 6,
                maxStrength: 20,
                alignment: 'Royalist',
                traits: ['extraterritorial base', 'anti-communist'],
              },
            },
          ],
        },
      },
      {
        id: 'pick_neither_sudan',
        label: 'No more games with the superpowers! (prestige +150 and -$5/turn)',
        effectsText: ['It feels good, but the impact on your budget is quite big: third world score skyrockets'],
        aftermathTitle: 'THE SOVIETS SHOW THEIR TRUE COLORS',
        aftermathText: `Enough of this: the games that Moscow and Washington play with our livelihoods are ending now! <br>
While it may hurt in the short-term, disentangling ourselves from foreign dependence is much better in the long run. <br>
In the meantime, we will continue to exploit the Libyan oil deposits to bring us the money we need to finance our plans. <br>
Nasser paints this as the new Suez Crisis: a confrontation with imperialism that we are winning! Time will tell if that comparison holds as our forces progress in the Sudan... <br> <br>

---> Third world score +8 <br>
---> -$5/turn due to the withdrawal of Soviet aid <br>
---> Prestige +150 and popularity +2 <br>
---> Your foreign policy shifts to 'Aggressive Anti-Imperialism'`,
        effects: {
          thirdWorldDelta: 8,
          arabAidDelta: -5,
          prestigeDelta: 150,
          popularityDelta: 2,
          foreignPolicy: 'aggressive_anti_imperialism',
          setFlags: ['soviet_colors_decided', 'sudan_red_overthrown'],
        },
      },
    ],
  },

  // EVT UNITE WITH NORTH SUDAN, Untimed
  {
    id: 'evt_unite_north_sudan',
    title: 'UNITING WITH SUDAN?',
    imageVariant: 'briefing',
    requiresFlags: ['sudan_invaded_by_far', 'sudan_red_overthrown'],
    forbidsFlags: ['unite_north_sudan_decided'],
    description: `With the communists vanquished and our men parading down the streets of Khartoum and Port Sudan, perhaps it could be time to work towards a unification of our countries? <br>
South Sudan is a lost cause and may very well be given its independence, but North Sudan would be better served by joining our Federation of Arab Republics. <br>
However... many in northern Sudan want to continue south and reestablish authority there. <br>
This conflict has already taken its toll on our army, and the prospect of continuing south is not welcomed by anyone. <br>
It may be time to convince the Sudanese that the south is lost and that they would be better served by uniting with the FAR.`,
    choices: [
      {
        id: 'unite_with_sudan',
        label: 'South Sudan is lost, but North Sudan should unite with us',
        effectsText: ['This is a bitter pill to swallow for the Sudanese... will they accept it?'],
        effects: {
          setFlags: ['unite_north_sudan_decided'],
          conditionalOutcomeKey: 'unite_sudan_roll',
        },
      },
      {
        id: 'dont_unite_with_sudan',
        label: "Let's abandon the unity scheme with Sudan (prestige -25)",
        effectsText: ['Has Nasser stopped believing the Arab dream?'],
        aftermathTitle: 'UNITING WITH SUDAN?',
        aftermathText: `The differences between our lands were always too great for unification to work. <br>
Even discounting South Sudan, the region is too much of an ethnic melting pot and may turn into an unstable mess at any moment. <br>
Arab solidarity and co-operation will go a much longer way than pushing for unity will. <br>
Many angry nationalists accuse us of betraying Pan-Arabism...`,
        effects: {
          prestigeDelta: -25,
          popularityDelta: -3,
          setFlags: ['unite_north_sudan_decided'],
        },
      },
    ],
  },

  // EVT SUDAN JOINS FAR, Untimed (4 months after unite_north_sudan accepted)
  {
    id: 'evt_sudan_joins_far',
    title: 'SUDAN JOINS THE FEDERATION OF ARAB REPUBLICS!',
    imageVariant: 'briefing',
    requiresFlags: ['sudan_joins_far_ready'],
    forbidsFlags: ['sudan_joins_far_done'],
    description: `Our patient Sudanese policy has reached its climax, and today, the governments of Sudan and the FAR have announced unification! <br>
It seems like every corner of the Nile is filled with celebrations and festivities, and the rest of the Arab homeland is not far behind. <br>
Calls are growing for our return on the Middle Eastern stage, left derelict and dilapidated after our withdrawal, and the Arab masses are chanting Nasser's name in the streets of the Middle East! <br>
They may be right: with our southern and western flanks secured, we may well stage a comeback someday.`,
    choices: [
      {
        id: 'sudan_far_ok',
        label: 'The Arab people march towards unification (prestige +300)',
        effectsText: ['One step closer to making the dream a reality'],
        aftermathTitle: 'SUDAN JOINS THE FEDERATION OF ARAB REPUBLICS!',
        aftermathText: `From the coasts of the Mediterranean to the depths of the African jungles, our Arab union grows ever larger. <br>
With more than nine million people and a massive land area, Sudan has great potential for development within the FAR. <br>
Let us rebuild anew after the devastating Sudanese war and bring our Arab countrymen into another era of unification and prosperity!

---> Sudan becomes your protectorate <br>
---> Prestige +300 <br>
---> Nasser's popularity +10`,
        effects: {
          prestigeDelta: 300,
          popularityDelta: 10,
          setFlags: ['sudan_joins_far_done'],
          clearFlags: ['sudan_joins_far_ready', 'sudan_war_ongoing'],
          countryUpdates: [
            {
              countryId: 'sudan',
              bloc: 'PLAYER',
              isProtectorate: true,
              hasDefenseTreaty: true,
              hasEconomicTreaty: true,
              inEgyptSphere: true,
              guerrilla: null,
            },
          ],
        },
      },
    ],
  },

  // EVT TIRED OF WAR, December 1967
  {
    id: 'evt_tired_of_war',
    title: 'SICK OF SOUTH SUDAN?',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 12,
    requiresFlags: ['sudan_communist_coup_failed', 'sudan_troops_south', 'sudan_war_ongoing'],
    forbidsFlags: ['tired_of_war_decided'],
    description: `Following the failed communist coup, President Nimeiry has realized that it is impossible to bring the separatists to heel, while also stabilizing northern Sudan. <br>
Fighing the North and South at the same time is a losing battle. <br>
As stability in the north unravels, the southern rebel groups only seem to unite further: last month they were brought into a single Southern Sudan Liberation Movement! <br>
Israeli support to the southern movements is becoming a real concern, and pair that with the loss of Soviet aid... <br>
However, Field Marshal Amer has an ingenious solution to the southern problems: simply throw more men at it!`,
    choices: [
      {
        id: 'sudan_negotiate',
        label: "Let's start the process of peacemaking (prestige +50)",
        effectsText: ['The war is about to end - this is a concession of defeat but at this point it matters little'],
        aftermathTitle: 'SICK OF SOUTH SUDAN?',
        aftermathText: `The first, cautious steps were undertaken through the appointment of Southerners to the Sudanese cabinet. <br>
Many are enthused with the possibility of a peaceful solution to the war and church organizations are facilitating the negotiations. <br>
In an act of goodwill, we have started the complete withdrawal of our men from Sudan! <br>
We failed to achieve our strategic objectives in the war, but at least the long conflict is finally ending. <br> <br>

---> Withdrawal from South Sudan <br>
---> The SSLM gains the 'wait-and-see' trait`,
        effects: {
          prestigeDelta: 50,
          setFlags: ['tired_of_war_decided', 'sudan_negotiating', 'sudan_withdrew'],
          clearFlags: ['sudan_troops_south'],
          countryUpdates: [{ countryId: 'sudan', stabilityDelta: 2 }],
        },
      },
      {
        id: 'sudan_continue_war',
        label: 'Bring in more men - we will win this war! (prestige -50 and -$5/turn)',
        effectsText: ['A troop surge in South Sudan - will it make the difference?'],
        aftermathTitle: 'SICK OF SOUTH SUDAN?',
        aftermathText: `No need to sign a ruinous peace! <br>
The obvious antidote to the Egyptian army's troubles is to throw more men into the mix. <br>
A doubling of the 50,000-strong contingent in South Sudan is in order. <br>
Will it be able to tip the scales of the long civil war? <br>
The people are unconvinced, and are even starting up protests against the renewed commitment to what seems like a pointless war. <br> <br>

---> 5 more troops in South Sudan <br>
---> prestige -50, popularity -6 <br> <br>

As the coffins continue to come home, many are beginning to wonder what we are even doing fighting and dying in a southern Sudanese hell-hole: it certainly doesn't seem to be advancing Pan-Arabism! <br>
---> Your society policy shifts to 'Dying Dream'`,
        effects: {
          prestigeDelta: -50,
          popularityDelta: -6,
          armsSpendingsDelta: 5,
          societyPolicy: 'dying_dream',
          setFlags: ['tired_of_war_decided', 'sudan_war_surged'],
        },
      },
    ],
  },

  // Final Peace in Sudan, November 1970
  {
    id: 'evt_cairo_agreement',
    title: 'THE CAIRO AGREEMENT',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1970,
    triggerMonth: 11,
    requiresFlags: ['sudan_negotiating'],
    forbidsFlags: ['cairo_agreement_done'],
    description: `The two sides in the long-running Sudanese war have finally come to terms after the peace conference in Cairo.
President Nimeiry of Sudan has relented and granted regional autonomy to the south in exchange for the rebels laying down their arms. <br>
The Southern Sudanese people are to have their own legislature and executive body, and the separatist soldiers will even be integrated into the police and army! <br>
If only President Nasser were here to see this... <br>
Nevertheless, a new era is arriving in Sudan, and the future looks bright for the country.`,
    choices: [
      {
        id: 'cairo_agreement_ok',
        label: 'The end of the bloodshed (prestige +50)',
        effectsText: ['If you won militarily, the rewards would have been greater...'],
        effects: {
          prestigeDelta: 50,
          setFlags: ['cairo_agreement_done'],
          clearFlags: ['sudan_war_ongoing', 'sudan_negotiating'],
          countryUpdates: [{ countryId: 'sudan', stabilityDelta: 3, guerrilla: null }],
        },
      },
    ],
  },

  // Military Victory in Sudan
  {
    id: 'evt_sudan_military_victory',
    title: 'SUDAN IS PACIFIED!',
    imageVariant: 'briefing',
    requiresFlags: ['sudan_military_victory_ready'],
    forbidsFlags: ['sudan_military_victory_done'],
    description: `The last rebel strongholds in South Sudan have been cleared out and the main leaders of the southern movement are fleeing into exile: peace is finally settling over the country. <br>
President Nimeiry thanks us for our aid and states that the bonds between Egypt and Sudan are unbreakable! <br>
It's a reinvigorating triumph for the pan-Arab movement, roaring back to life after the secession of Syria. <br>
The experiences gained by our troops in Sudan will help us achieve victory in any future wars. <br>
Let the Zionist collaborators and reactionaries of Africa note this: The future of the Arabs lies in Nasser!`,
    choices: [
      {
        id: 'sudan_victory_ok',
        label: 'Sudan has fought for and retained its unity! (prestige +500)',
        effectsText: ['Praise Allah: a miracle has been achieved!'],
        aftermathTitle: 'SUDAN IS PACIFIED!',
        aftermathText: `Now is the time to deal with the claims of Arab colonization and oppression of Southern Sudan... <br>
The root issues of the southern rebellion should probably be looked into in order to avoid a repeat of this bloody war. <br> <br>

---> Prestige +500 <br>
---> Popularity of Nasser +15 <br>
---> Sudan reunites <br>
---> Troops are pulled out of Sudan <br>
---> Stability of Sudan +2 <br>
---> Your army becomes more effective`,
        effects: {
          prestigeDelta: 500,
          popularityDelta: 15,
          militaryDelta: 1,
          setFlags: ['sudan_military_victory_done', 'south_sudan_united_in_far'],
          clearFlags: ['sudan_military_victory_ready', 'sudan_war_ongoing', 'sudan_troops_south', 'sudan_troops_north'],
          countryUpdates: [{ countryId: 'sudan', stabilityDelta: 2, guerrilla: null }],
        },
      },
    ],
  },

  // South Sudan independence (troops stayed in North)
  {
    id: 'evt_sudan_lose_north',
    title: 'THE FALL OF SOUTH SUDAN',
    imageVariant: 'warroom',
    requiresFlags: ['sudan_lost_from_north_ready'],
    forbidsFlags: ['sudan_lost_done'],
    description: `Scenes of chaos have found their way from Juba and the main southern cities, as the southern rebels complete their takeover of the area. <br>
The shattered Sudanese army is fleeing the scene of the disaster, even crossing international borders into other countries: this is a colossal rout. <br>
Harrowing stories about massacres of Arabs living in the cities, a brutal act by the vengeful southern armies, inflames the popular imagination: there is already an exodus of Arabs to the north, fleeing the chaos and killings going on. <br>
Our garrisoned forces in Northern Sudan are doing their best to help the refugees coming in from the south. <br>
President Nimeiry's fury is palpable - he says none of this would have happened had we been more proactive in the war instead of procrastinating in the north.`,
    choices: [
      {
        id: 'sudan_lose1_ok',
        label: 'What else could we have done about it? (prestige -150)',
        effectsText: ["Actually bringing forces into the battlefield would've been a start..."],
        aftermathTitle: 'THE FALL OF SOUTH SUDAN',
        aftermathText: `---> Prestige -150 <br>
---> Popularity -6 <br>
---> Stability of Sudan -2 <br> <br>

The Zionists are no doubt very happy to see that their plan to defeat the Arabs worked...`,
        effects: {
          prestigeDelta: -150,
          popularityDelta: -6,
          setFlags: ['sudan_lost_done', 'south_sudan_split'],
          clearFlags: ['sudan_lost_from_north_ready', 'sudan_war_ongoing'],
          countryUpdates: [{ countryId: 'sudan', stabilityDelta: -2 }],
        },
      },
    ],
  },

  // South Sudan independence (troops sent into South)
  {
    id: 'evt_sudan_lose_south',
    title: 'SOUTH SUDAN IS LOST!',
    imageVariant: 'warroom',
    requiresFlags: ['sudan_lost_from_south_ready'],
    forbidsFlags: ['sudan_lost_done'],
    description: `It's a disaster: our soldiers are practically climbing over themselves in a great retreat across the roads out of South Sudan. From there, they make their way home in shame. <br>
Field Marshal Amer, at the head of this catastrophe, explains to Nasser that it was because of both the US and USSR collaborating to help take us down: no one believes this tall tale and stories circulate about the incompetence of the politically-promoted marshal. <br>
Privately however, some say that Amer actually blames the war on Nasser: rumors about disloyalty in the military grow... <br>
The mood in the streets is one of anger: they had expected something to show for all the men, money, and materials spent in Sudan. <br>
A frenzied wrath at the Arabs envelops south Sudan: the scale of revenge killings and massacres is such that a massive exodus of Arabs to northern Sudan is underway. <br>
President Nimeiry is furious - he says that we have failed Sudan and all of the Arabs today.`,
    choices: [
      {
        id: 'sudan_lose2_ok',
        label: 'This war was unwinnable (prestige -250)',
        effectsText: ['And we are going home!'],
        aftermathTitle: 'SOUTH SUDAN IS LOST!',
        aftermathText: `---> Prestige -250 <br>
---> Popularity -10 <br>
---> Stability of Sudan -3 <br>
---> Sudan is finlandized <br> <br>

Disaster! All the blood shed in the name of Arabism has come to nothing: the people have had enough of foreign adventures!  <br>
---> Your society policy shifts to 'Dying Dream' <br> <br>

The Zionists are no doubt very happy to see that their plan to defeat the Arabs worked...`,
        effects: {
          prestigeDelta: -250,
          popularityDelta: -10,
          societyPolicy: 'dying_dream',
          setFlags: ['sudan_lost_done', 'south_sudan_split'],
          clearFlags: ['sudan_lost_from_south_ready', 'sudan_war_ongoing', 'sudan_troops_south'],
          countryUpdates: [{ countryId: 'sudan', stabilityDelta: -3 }],
        },
      },
    ],
  },

  // EVT SAVING SOUTH SUDAN, untimed
  {
    id: 'evt_saving_south_sudan',
    title: 'SAVING SOUTH SUDAN',
    imageVariant: 'briefing',
    requiresProtectorates: ['sudan'],
    forbidsFlags: ['saving_south_sudan_decided', 'south_sudan_split'],
    description: `Sudan has finally joined the Arab Union - but inheriting Sudan includes inheriting Sudanese problems. <br>
One of these problems is its revolting South, where peace currently reigns - for how long? <br>
The southern region, in the heart of darkest Africa, lives in desperate conditions without even the most basic of amenities. Infrastructure is non-existent while life is a short, nasty, and brutish affair: cattle raids between feuding tribes are the main method of solving problems. The endless swamps of the Sudd are a breeding ground where only mosquitos and disease reign. <br>
Unlike our Arab brothers in the north of the country, southern Sudan holds a very much non-Arab population, whose distrust for the north and Arabs in general go extremely deep due to the historical slave trade. <br>
Unless something is done, south Sudan will continue to languish in mistrust and poverty, and a new rebellion could very well spark.`,
    choices: [
      {
        id: 'save_south_sudan_yes',
        label: 'Let us pierce the heart of darkness and bring modernity to south Sudan (prestige +100 and $10/turn)',
        effectsText: ['It is the best way to atone for our sins'],
        aftermathTitle: 'SAVING SOUTH SUDAN',
        aftermathText: `President Nasser made a speech in Khartoum of the necessity to equalize 'all of Sudan'. <br>
The Southerners may not be Arabs but they are in our country nonetheless and we must work to heal the divides through a massive program of infrastructure construction. <br>
New schools, hospitals and roads are to be built in the isolated southern communities to educate them, nurture them, and connect them to the outside world, and an ingenious system of canals will be constructed to drain the Sudd wetlands, banishing the specter of pestilence for good (as well as increasing the water supply for Egypt and northern Sudan.) <br>
Optimism is high and the President, on his visit to Juba, was met by a crowd of tribal warriors who ceremonially laid down their spears, shields, clubs, and war drums. <br>
It will take a long time to rebuild trust, but as civilization enters south Sudan step by step, its people can finally look to the future rather than the past! <br> <br>

---> Prestige +100 <br>
---> $10/turn is spent on developing South Sudan (you will not be able to get it back unless the country breaks away) <br>
---> Stability of Sudan +3 and economic development +50; the country's economy will slowly develop <br>
---> Sudanese neglect -40 <br>
---> The Nile Canal becomes available in R&D`,
        effects: {
          prestigeDelta: 100,
          socialSpendingsDelta: 10,
          unlockRnD: ['sudan_nile_canal'],
          setFlags: ['saving_south_sudan_decided', 'saving_south_sudan_funded'],
          countryUpdates: [
            { countryId: 'sudan', stabilityDelta: 3, neglectDelta: -40 },
          ],
        },
      },
      {
        id: 'save_south_sudan_no',
        label: 'Things will sort themselves out in the end (prestige -50)',
        effectsText: ['It is not the Arab burden to carry'],
        aftermathTitle: 'SAVING SOUTH SUDAN',
        aftermathText: `Unfortunately, we really don't have enough money to give the south everything it needs... <br>
What little new construction happens in the region is concentrated mostly in Juba, while the swamp-choked marshes and the forbidding jungles of the countryside are left neglected. <br>
Our regional governors let us know that the populace resents their inferior status, and are beginning to acquire arms smuggled through the porous southern borders: we may need to reinforce this area's garrisons. <br> <br>

---> Stability of Sudan -1 <br>
---> Sudanese neglect +30; you should expect a new revolt if the situation is not addressed`,
        effects: {
          prestigeDelta: -50,
          setFlags: ['saving_south_sudan_decided'],
          countryUpdates: [
            { countryId: 'sudan', stabilityDelta: -1, neglectDelta: 30 },
          ],
        },
      },
    ],
  },

  // Nile Canal completion event
  {
    id: 'evt_nile_canal_done',
    title: 'THE NILE HAS BEEN DIVERTED!',
    imageVariant: 'briefing',
    requiresFlags: ['nile_canal_done_ready'],
    forbidsFlags: ['nile_canal_done'],
    description: `We have changed the course of the Nile! <br>
A distance of 360 kilometers from Bor to Malakal has been painstakingly excavated over the course of many years, but it has been very much worth the cost. <br>
The Bahr al-Jabal is no longer chained and wasted by the foreboding Sudd swamps, which means both Sudan and Egypt will be able to collect up to 7% more water for our thirsty populations through the irrigation of over 8 million feddans of land. <br>
Not to mention, navigation and transportation is now made easier from North to South Sudan: the canal is a complete success! <br> <br>

---> Prestige +150 <br>
---> Popularity +5 from the increased Egyptian and Sudanese access to water <br>
---> Economic development of Egypt +10, economic development of Sudan +25 <br>
---> Sudanese neglect -20 <br>
---> Sudanese stability +1 <br>
---> How will this Canal affect the southern environment? The full results will be seen in a couple years`,
    choices: [
      {
        id: 'nile_canal_done_ok',
        label: 'Close',
        effectsText: ['Prestige +150 · Popularity +5 · Development +10 · Sudan Neglect -20'],
        effects: {
          prestigeDelta: 150,
          popularityDelta: 5,
          developmentDelta: 10,
          setFlags: ['nile_canal_done'],
          clearFlags: ['nile_canal_done_ready'],
          countryUpdates: [{ countryId: 'sudan', neglectDelta: -20, stabilityDelta: 1 }],
        },
      },
    ],
  },

  // Nile Canal environmental catastrophe after 2 years
  {
    id: 'evt_nile_canal_doom',
    title: 'THE SUDANESE CATASTROPHE',
    imageVariant: 'warroom',
    requiresFlags: ['nile_canal_doom_ready'],
    forbidsFlags: ['nile_canal_doom_done'],
    description: `It seems the grand Nile Canal has had unintended consequnces for southern Sudan's environment. <br>
As expected, the Sudd wetlands are drying up - and so too are the once-rich fisheries of the area. Thousands of kilometers of cattle-grazing land has also been lost, completely upending the pastoralist and agricultural way of life for the natives. <br>
Southerners now have little choice but to move to the overcrowded cities, which are becoming hotbeds of resentment and discontent as they are taken in by clandestine nationalist groups and become politically aware. <br>
Rains have failed for several weeks now and the region is facing the specter of drought. <br>
Floods are somehow also becoming a problem despite this and a particularly devastating one just reached Khartoum. <br>
It is a total and complete disaster: in our hubris, we failed to understand the Southern environment and the Southern civilization. <br>
Now, armed groups are rising, we are called 'slavers' and 'Pharaohs', and even Northern Sudan is angry at us for leading them into an abyss - this country cannot be saved! <br> <br>`,
    choices: [
      {
        id: 'nile_canal_doom_ok',
        label: 'The horror! The horror! (prestige -500)',
        effectsText: ['A heart of darkness was indeed revealed'],
        aftermathTitle: 'THE SUDANESE CATASTROPHE',
        aftermathText: `There is no coming back from this damnable Canal, which the radicalized and angry southerners, finally united as one, now decry as 'Nasser's Scar'. <br> <br>

---> Sudanese stability -4 <br>
---> Prestige -500 <br>
---> Economic development of Sudan -100 <br>
---> Popularity -8 <br>
---> Neglect of Sudan +75 <br>
---> The Anyanya rises in Sudan`,
        effects: {
          prestigeDelta: -500,
          popularityDelta: -8,
          setFlags: ['nile_canal_doom_done'],
          clearFlags: ['nile_canal_doom_ready'],
          countryUpdates: [
            {
              countryId: 'sudan',
              stabilityDelta: -4,
              neglectDelta: 75,
              guerrilla: {
                id: 'anyanya',
                name: 'Anyanya',
                strength: 6,
                maxStrength: 12,
                alignment: 'Separatist',
                traits: ['ethnic', 'separatist', 'rural guerrilla', 'popular support', 'sanctuary'],
              },
            },
          ],
        },
      },
    ],
  },

  // EVT ARAB BREADBASKET, Untimed
  {
    id: 'evt_arab_breadbasket',
    title: 'THE BREADBASKET OF THE ARABS',
    imageVariant: 'oil',
    requiresProtectorates: ['sudan'],
    minBudget: 40,
    forbidsFlags: ['arab_breadbasket_decided'],
    description: `The food situation of the Arab homeland is still precarious: though Mesopotamia and the Nile Delta are as fertile as ever, we are on the whole dangerously dependent on outside imports of basic goods. <br>
Such an arrangement would prove disastrous if those imports were to suddenly be cut off or disrupted. <br>
Taking that into account, Sudanese governor Jaafar Nimeiry has come to us with an ingenous solution: there are over 60 million feddans that can still be cultivated in Sudan, as well as 200 million more for grazing and pasture. <br>
What is needed is a huge and continuous program of investment into agricultural enterprises and irrigation works, to be funded by our newfound oil wealth. <br>
With the full resources of the Arab Union brought to bear, we could thus turn Sudan into the breadbasket of the Arabs - and the world.`,
    choices: [
      {
        id: 'breadbasket_yes',
        label: 'Sudan will feed the world! (prestige +100 and $10/turn)',
        effectsText: [
          'Popularity +20, third world score +2, importation expenses are decreased by 5, the Sudanese economy will develop, Sudanese neglect decreases sharply, and you will get events that regularly increase prestige',
        ],
        aftermathTitle: 'THE BREADBASKET OF THE ARABS',
        aftermathText: `It is not a question of simple agricultural production but of national survival, sovreignty and independence: Sudan shall break the foreign stranglehold on our throats! <br>
With our funding, the Sudanese government is investing large sums to increase the production of wheat, sugar, millet, cotton, and vegetables. <br>
Governor Nimeiry and President Nasser, at the helm of this new campaign, inaugurated the consturction of the sugar factory at Kenana. This will only be the first of many industries in Sudan dedicated to agricultural processing and food production. <br>
Agriculture is mechanized at an astounding pace and dams and canals are being built to irrigate large swathes of Sudan. <br>
The entire Arab Union is contributing to the project; we will show the whole world what unity can do! <br> <br>

---> $10/turn (that's permanent as long as Sudan is in the Arab Union) <br>
---> Imports -$5/turn (also as long as Sudan is in the Arab Union)
---> Popularity +20 and third world score +2 <br>
---> Sudanese economic development +50 and Sudanese neglect -30 <br>
---> Regular minor events will occur that increase prestige and Sudan's economic development <br>
---> If South Sudan is part of the UAR, the Nile Canal project becomes available for R&D`,
        effects: {
          prestigeDelta: 100,
          popularityDelta: 20,
          thirdWorldDelta: 2,
          agriSpendingsDelta: 10,
          unlockRnD: ['sudan_nile_canal'],
          setFlags: ['arab_breadbasket_decided', 'arab_breadbasket_active', 'wheat_crisis_averted'],
          conditionalOutcomeKey: 'arab_breadbasket_imports_cut',
          countryUpdates: [{ countryId: 'sudan', neglectDelta: -30 }],
        },
      },
      {
        id: 'breadbasket_no',
        label: 'Perhaps not... (prestige -100)',
        effectsText: ['The Arabs will remain dependent on foreign goodwill'],
        aftermathTitle: 'THE BREADBASKET OF THE ARABS',
        aftermathText: `The Sudanese governor was told that other projects would unfortunately hold priority over this one, but we encouraged him to start such a program nevertheless. <br>
Nimeiry gets to work but there is little optimism from us: Sudan is not exactly known as a land of plenty. <br>
For the foreseeable future, our wheat and our bread will be imported from foreigners... <br> <br>

---> Sudanese neglect +15`,
        effects: {
          prestigeDelta: -100,
          setFlags: ['arab_breadbasket_decided'],
          countryUpdates: [{ countryId: 'sudan', neglectDelta: 15 }],
        },
      },
    ],
  },

  // EVT BOMBS FOR BIAFRA, August 1967
  {
    id: 'evt_bombs_for_biafra',
    title: 'BOMBS FOR BIAFRA?',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 8,
    forbidsFlags: ['biafra_bombs_decided'],
    requiresCountryIds: ['nigeria'],
    description: `Nigeria has descended into a bloody ethnic civil war with the secessionist republic of Biafra. <br>
Owing to Nigeria's great oil reserves and the violent nature of the separation, Biafra has not won itself many allies in Africa and internationally. <br>
A ground force to aid Nigeria would be too much, but there is another way we can support them: <br>
The Nigerian president has cabled Nasser, explaining that the incessant Biafran air raids on Lagos are creating chaos in the country. <br>
The country has acquired fighter jets from the USSR, but they are too sophisticated for their untrained pilots to operate: this is where we can make a difference.`,
    choices: [
      {
        id: 'bombing_biafra',
        label: 'An excellent initiative! (-$10)',
        cost: 10,
        effectsText: ["Will the pilots' performance be up to the task?"],
        effects: {
          budgetDelta: -10,
          setFlags: ['biafra_bombs_decided', 'biafra_pilots_sent'],
          conditionalOutcomeKey: 'biafra_bombing_roll',
        },
      },
      {
        id: 'no_nigeria',
        label: 'We should stay well away from this war!',
        effectsText: ['Deterioration of Nigerian relations with you'],
        aftermathTitle: 'BOMBS FOR BIAFRA?',
        aftermathText: `We have better things to focus on than a civil war half a continent away. <br>
The Nigerians will need to make do without us - they are not pleased at the absence of our support. <br>
The embattled country has turned to the Eastern Bloc for more support: East German pilots will fly above the Nigerian skies.`,
        effects: {
          setFlags: ['biafra_bombs_decided'],
          countryUpdates: [{ countryId: 'nigeria', relationDelta: -15, relationWithUSSRDelta: 15 }],
        },
      },
    ],
  },

  // EVT BATTLE FOR CHAD, February 1968
  {
    id: 'evt_chad_aflame',
    title: 'CHAD AFLAME',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1968,
    triggerMonth: 2,
    requiresFlags: ['gaddafi_kept'],
    forbidsProtectorates: ['chad'],
    forbidsFlags: ['chad_aflame_decided'],
    description: `The Libyan governor Muammar Gaddafi has taken a keen interest in the happenings south of the border. <br>
In Chad, he says, a National Liberation Front (FROLINAT) is fighting against the government. FROLINAT coming into power would be very good for us - they are committed socialists and want to make Arabic one of the official languages of Chad. <br>
Gaddafi also wants to take parts of northern Chad claimed by Libya that are rich in resources... <br>
Thus, he seeks to step up aid to FROLINAT, and even let them have a base of operations in Libya itself. <br>
However, we can always frame it as an anti-colonial war to expel French influence from the area.`,
    choices: [
      {
        id: 'attack_chad',
        label: 'Yes to the intervention and annexation (-$15 and prestige +15)',
        cost: 15,
        effectsText: [
          "Chad's prestige points value increases, will greatly hurt your relations with Chad and France - the Chadian guerrillas are growing and gain an extraterritorial base",
        ],
        aftermathTitle: 'CHAD AFLAME',
        aftermathText: `Last night, rapid assault forces moved to occupy the Aouzou Strip, citing Libyan colonial claims and the current anarchy within Chad. <br>
Meanwhile, miitary aid from us and the Eastern Bloc has reached FROLINAT, which moved its headquarters to Tripoli. <br>
Unfortunately, it seems that neither Chad nor its protector France took very well to the annexation of Chadian territory, and France has reinforced its neocolonial contingent in the country. <br>
We are also receiving a barrage of condemnations from all over Africa for what they view as an 'imperialistic' move. <br>
Not to mention that relations with the guerrillas are still tense because of the Aouzou Strip issue - never mind, some new weapons will help them change their minds! <br> <br>

---> Chad's prestige points value +5 <br>
---> Relations with Chad and France collapse <br>
---> Decrease in relations with several Arab and African countries <br>
---> Prestige +15 and popularity +2 <br>
---> FROLINAT gains the extraterritorial base trait as well as internal dissensions (they are divided over your annexation)`,
        effects: {
          budgetDelta: -15,
          prestigeDelta: 15,
          popularityDelta: 2,
          setFlags: ['chad_aflame_decided', 'chad_intervened', 'aouzou_annexed'],
          conditionalOutcomeKey: 'aouzou_protests',
          countryUpdates: [
            {
              countryId: 'chad',
              prestigeValueDelta: 5,
              relationDelta: -100,
              armedForcesDelta: 5,
              guerrilla: {
                id: 'frolinat',
                name: 'National Liberation Front of Chad',
                strength: 4,
                maxStrength: 7,
                alignment: 'Marxist',
                traits: ['ethnic', 'charismatic leader', 'marxism', 'extraterritorial base', 'internal dissent'],
              },
            },
            { countryId: 'france', relationDelta: -100 },
          ],
        },
      },
      {
        id: 'intervene_chad',
        label: 'Yes to the intervention only (-$5)',
        cost: 5,
        effectsText: ['Will hurt your relations with Chad and France - the Chadian guerrillas are growing and gain an extraterritorial base'],
        aftermathTitle: 'CHAD AFLAME',
        aftermathText: `FROLINAT enjoys our support - they have even moved their headquarters to Tripoli! <br>
They continue to grow amidst the cruel and corrupt crimes of the Chadian regime; meanwhile, the Eastern Bloc quietly lends its support to the rebels. <br>
Neither Chad nor its master France took very well to this, and France has reinforced its neocolonial contingent in the country. <br>
Never mind - this is a war of anti-neocolonialism that begins in Chad! <br> <br>

---> Relations with Chad and France decrease sharply <br>
---> FROLINAT gains the extraterritorial base trait`,
        effects: {
          budgetDelta: -5,
          setFlags: ['chad_aflame_decided', 'chad_intervened'],
          countryUpdates: [
            {
              countryId: 'chad',
              relationDelta: -60,
              armedForcesDelta: 3,
              guerrilla: {
                id: 'frolinat',
                name: 'National Liberation Front of Chad',
                strength: 4,
                maxStrength: 7,
                alignment: 'Marxist',
                relationWithEgypt: 40,
                traits: ['ethnic', 'charismatic leader', 'marxism', 'popular support', 'extraterritorial base'],
              },
            },
            { countryId: 'france', relationDelta: -60 },
          ],
        },
      },
      {
        id: 'no_chad',
        label: 'We are not going to interfere in Chad',
        effectsText: ['This is a fair choice, but you might have missed an opportunity here'],
        aftermathTitle: 'CHAD AFLAME',
        aftermathText: `We would much rather cooperate with our African and Arab brethren than conspire to overthrow them. <br>
The rebels should not be expecting any support from us.`,
        effects: {
          setFlags: ['chad_aflame_decided'],
        },
      },
    ],
  },

  // EVT REVOLUTIONARY ALGERIA, April 1968 (Pan-African independent version)
  {
    id: 'evt_algeria_revolutions_panafrican',
    title: 'A REVOLUTIONARY MECCA',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1968,
    triggerMonth: 4,
    requiresFlags: ['pan_african_pivot'],
    forbidsFlags: ['rev_mecca_1966_done', 'algeria_revolutions_pa_done'],
    description: `In the aftermath of their successful armed struggle for independence against the French colonialists, Algeria is rapidly becoming a center for those who wish to make revolution. <br>
Across the streets of Algiers, one can run into many legendary figures: the likes of Nelson Mandela, Mário Pinto de Andrade, Amilcar Cabral, Mário Soares, even the Black Panthers... <br>
National liberation movements seem to be making Algeria their home, from the Quebecois to Fatah to the Angolans. <br>
That status as a revolutionary capital was only underscored by Che Guevara's visit a few years ago. <br>
We are developing a close collaboration with the Algerian government, in pursuit of Pan-African, Pan-Arab, and revolutionary ideals. <br> <br>

---> The strength and maximum strength of all Pan-African and Nasserist guerrillas increases by 1 <br>
---> The strength and maximum strength of separatist guerrillas in Guinea-Bissau, Angola, Mozambique, and Namibia increases by 2 <br>
---> Any Pan-African or Nasserist guerrilla in a country bordering Algeria receives the 'extrateritorial base' trait <br>
---> Civil rights contestation in the US +1 <br>
---> Algeria prestige points value +5 <br>
---> Relations with Algeria +2`,
    choices: [
      {
        id: 'algeria_rev_pa_ok',
        label: 'Close',
        effectsText: ['Pan-African & liberation guerrillas strengthened · Algeria relations +2'],
        effects: {
          setFlags: ['algeria_revolutions_pa_done'],
          conditionalOutcomeKey: 'algeria_revolutionary_mecca_boost',
          countryUpdates: [{ countryId: 'algeria', prestigeValueDelta: 5, relationDelta: 30 }],
        },
      },
    ],
  },

  // EVT PANAF, July 1969 (Pan-African version)
  {
    id: 'evt_panaf_festival_panafrican',
    title: 'A PAN-AFRICAN CARNIVAL',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1969,
    triggerMonth: 7,
    requiresFlags: ['pan_african_pivot'],
    forbidsFlags: ['panaf_1969_done'],
    description: `Algiers has just played host to a spectacular ten-day festival celebrating African culture. <br>
The scale of the spectacle is enourmous: dignitaries from Palestine to the USA were all in attendance as the representatives of a continent's culture descended on Algiers. <br>
Algeria's president said in a speech that this festival was an "inseparable piece of the battles waged by the African people, be it for development or national liberation." <br>
The Pan-African Cultural Festival is a rousing success: it is a great victory for pan-Africanism and anti-colonialism as a whole! <br> <br>

---> Third world score +2 and prestige +5`,
    choices: [
      {
        id: 'panaf_pa_ok',
        label: 'Close',
        effectsText: ['Third world score +2 · Prestige +5'],
        effects: {
          thirdWorldDelta: 2,
          prestigeDelta: 5,
          setFlags: ['panaf_1969_done'],
        },
      },
    ],
  },

  // EVT 17 JULY REVOLUTION, July 1968
  {
    id: 'evt_17_july_baath',
    title: 'LESSER EVILS?',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1968,
    triggerMonth: 7,
    requiresFlags: ['pan_african_pivot', 'qasim_survived_1963'],
    forbidsFlags: ['returned_mideast_via_gaddafi', 'july17_baath_done'],
    description: `Finally, the erratic regime of Nasser's long-time enemy Abd al-Karim Qasim has been overthrown - unfortunately, the revolutionaries are also Nasser's longtime enemies: the Ba'ath Party! <br>
Only a year before, Syria's government was also toppled by a radical faction of the Ba'ath Party: its ascendancy within the Middle East is unmistakable. <br>
While disputes with the Ba'athists may have helped lead to the end of the UAR and the first Arab dream, perhaps it is time to bow to realpolitik and form friendships with these new strongmen. <br>
The Ba'ath and Nasser have tense relations but they are much better than the Zionists and the monarchies... right? <br>
Should we get back into the Middle East by way of the Ba'athists?`,
    choices: [
      {
        id: 'support_baath_1968',
        label: "It's time to swallow our pride (prestige -25)",
        effectsText: ['Iraq shifts back into your sphere of influence, improvement of relations with Syria and Iraq'],
        aftermathTitle: "WE BACK THE BA'ATH",
        aftermathText: `To the surprise of most observers, the Federation of Arab Republics under Nasser not only speedily recognized the new Iraqi government, but also publicly congratulated it and committed to a restoration of diplomatic relations! <br>
Our two countries' ties, left to rot under Qasim, are improving at a rapid rate. <br>
We have followed that up with increasing diplomatic ventures to Syria - finally, the frosty relations between Damascus and Cairo are warming. <br>
It will take a long time to fully heal the wounds left by the UAR, but the first steps have been taken. <br>
Other regimes in the Middle East are growing increasingly concerned of a possible Ba'ath-Nasser bloc heralding our return to Middle Eastern politics. <br> <br>

---> Iraq enters your sphere of influence (if it was not already) <br>
---> Relations +2 with Syria and Iraq <br>
---> Ba'athists seize power in Iraq <br>
---> The Ba'athist ideological contestation reaches new countries <br>
---> Your foreign policy switches to 'Pan-Arabism'`,
        effects: {
          prestigeDelta: -25,
          foreignPolicy: 'pan_arabism',
          setFlags: ['july17_baath_done', 'iraq_baath_1968'],
          clearFlags: ['pan_african_pivot'],
          conditionalOutcomeKey: 'july17_baath_spread',
          countryUpdates: [
            { countryId: 'iraq', inEgyptSphere: true, relationDelta: 30, government: 'Dictatorship', contestation: 'Baathism' },
            { countryId: 'syria', relationDelta: 30 },
          ],
        },
      },
      {
        id: 'dont_support_baath_1968',
        label: "The Ba'athist betrayal will always be remembered (prestige +10)",
        effectsText: ['You may have missed another opportunity to get back into the Middle Eastern arena'],
        aftermathTitle: 'LESSER EVILS?',
        aftermathText: `We must remember the role the Ba'athists had in the destruction of the UAR: they are no better than Israel or the Saudis. <br>
Their betrayal of President Nasser is not forgotten in the popular mind and no one is open to allying with the regimes in Syria and Iraq. <br>
Our splendid isolation from whatever happens in the Middle East continues...`,
        effects: {
          prestigeDelta: 10,
          setFlags: ['july17_baath_done', 'iraq_baath_1968'],
          countryUpdates: [{ countryId: 'iraq', government: 'Dictatorship', contestation: 'Baathism' }],
        },
      },
    ],
  },

  // EVT FIGHTING APARTHEID, April 1969
  {
    id: 'evt_fight_apartheid',
    title: 'AGAINST APARTHEID',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    triggerYear: 1969,
    triggerMonth: 4,
    requiresFlags: ['pan_african_pivot'],
    forbidsFlags: ['apartheid_decided'],
    description: `Our pan-Africanist overtures and policies would not be complete without rallying against the sad situation on the southern tip of the continent. <br>
Overt colonialism in Angola and Mozambique, ignominious minority rule in Rhodesia, and last but not least, segregation and apartheid in South Africa. <br>
The various countries of Africa are divided as to what direction to take the campaign against apartheid. <br>
One one side, there are the more concillatory plans: negotiations with the South Africans to peacefully end apartheid and improve the humanitarian situation of the native Africans. <br>
Then, there are those who prefer more militant methods - arming the liberation movements in South Africa to forcefully end the apartheid system. <br>
Which side should we pick in this great debate?`,
    choices: [
      {
        id: 'apartheid_peaceful',
        label: 'We should try peaceful solutions first (prestige +50)',
        effectsText: ['Prestige increases and the West approves'],
        aftermathTitle: 'THE LUSAKA MANIFESTO',
        aftermathText: `The arguments for a more peaceful route to the abolishment of apartheid have gotten through. <br>
Several Central and Southern African nations have convened in Lusaka, Zambia and produced a landmark document in the struggle for equality. <br>
The Lusaka Manifesto rejects racial discrimination and calls for majority rule in all the nations of southern Africa, and states that the Apartheid regime ought to be expelled from all international organizations. <br>
The free peoples of Africa have invited South Africa to negotiate rather than destroy, and to talk rather than kill. <br>
It has already been widely acclaimed across the world - the UN and OAU have both adopted it, and the West has reacted positively. <br>
However, there are shortcomings - South Africa has rejected the document, and the liberation movements are disappointed at the absence of direct support... <br> <br>

---> Prestige +50 <br>
---> Popularity +1 <br>
---> Third world score -2 <br>
---> Relations decrease with South Africa <br>
---> South Africa is embargoed`,
        effects: {
          prestigeDelta: 50,
          popularityDelta: 1,
          thirdWorldDelta: -2,
          setFlags: ['apartheid_decided', 'lusaka_manifesto_signed'],
          countryUpdates: [
            {
              countryId: 'south_africa',
              relationDelta: -45,
              guerrilla: {
                id: 'MK',
                name: 'uMkhonto we Sizwe',
                strength: 1,
                maxStrength: 3,
                alignment: 'Anti-Colonial',
                traits: ['minor guerrilla', 'ethnic', 'extraterritorial base'],
              },
            },
            {
              countryId: 'zimbabwe',
              guerrilla: {
                id: 'ZANU',
                name: 'Zimbabwe African National Union',
                strength: 2,
                maxStrength: 3,
                alignment: 'Marxist',
                traits: ['minor guerrilla', 'extraterritorial base', 'maoist'],
              },
            },
            {
              countryId: 'namibia',
              guerrilla: {
                id: 'SWAPO',
                name: 'SWAPO',
                strength: 2,
                maxStrength: 3,
                alignment: 'Separatist',
                traits: ['minor guerrilla', 'extraterritorial base'],
              },
            },
          ],
        },
      },
      {
        id: 'apartheid_militant',
        label: 'The struggle for liberation must be supported! (prestige +10/-$5)',
        cost: 5,
        effectsText: ["It's a more militant line, but it may be what the oppressed African people need"],
        aftermathTitle: 'THE WAR ON APARTHEID AND COLONIALISM',
        aftermathText: `The African nations have reluctantly accepted that all attempts for dialogue are dead in Southern Africa. <br>
Between colonialists' pathetic attempts to keep the chains on the Africans and odious racist systems designed to keep whites elevated, the entire foundations need to be torn down. <br>
The Mogadishu Declaration, signed by most of the continent, declares that "there is no way left to the liberation of Southern Africa except armed struggle."
The liberation movements are now enjoying a flood of overt aid from the free African nations as well as safe bases. <br>
Western powers have expressed their disapproval of the new African policy, but what rights do they have to criticize us? <br>
Very soon, all of Africa will be liberated! <br> <br>

---> Prestige +10 <br>
---> Third world score +3 <br>
---> Liberation movements appear in southern Africa, they are strongly empowered <br>
---> African nations will send aid to the liberation groups`,
        effects: {
          budgetDelta: -5,
          prestigeDelta: 10,
          thirdWorldDelta: 3,
          setFlags: ['apartheid_decided', 'mogadishu_declaration_signed'],
          conditionalOutcomeKey: 'mogadishu_declaration_boost',
          countryUpdates: [
            {
              countryId: 'south_africa',
              relationDelta: -60,
              guerrilla: {
                id: 'MK',
                name: 'uMkhonto we Sizwe',
                strength: 4,
                maxStrength: 7,
                alignment: 'Anti-Colonial',
                traits: ['ethnic', 'extraterritorial base'],
              },
            },
            {
              countryId: 'zimbabwe',
              guerrilla: {
                id: 'ZANU',
                name: 'Zimbabwe African National Union',
                strength: 4,
                maxStrength: 7,
                alignment: 'Marxist',
                traits: ['extraterritorial base', 'maoist'],
              },
            },
            {
              countryId: 'namibia',
              guerrilla: {
                id: 'SWAPO',
                name: 'SWAPO',
                strength: 4,
                maxStrength: 7,
                alignment: 'Separatist',
                traits: ['extraterritorial base'],
              },
            },
          ],
        },
      },
    ],
  },

  // EVT United North Africa, Untimed (Pan-Africanism goal)
  {
    id: 'evt_north_africa_united',
    title: 'NORTH AFRICA UNITED',
    imageVariant: 'briefing',
    requiresForeignPolicy: 'pan_africanism',
    requiresFlags: ['north_africa_united_ready'],
    forbidsFlags: ['north_africa_united_done'],
    description: `Another miracle has been achieved by the Federation of Arab Republics, and now the whole of North Africa is underneath the banner of Pan-Arabism. <br>
Just a few short years ago, nobody could have predicted the remarkable resurgence of President Nasser's fortunes, thought to be forever destroyed after the end of the UAR. <br>
Now, from the Atlantic to the Red Sea, from the gates of Europe to the heart of the continent, the entire nation is in celebration: in the Middle East the masses loudly cry out for the unification of the Arab states to be completed. <br>
This is a major victory in our African policy - perhaps it may be time to return to the Middle Eastern stage, stronger and more confident than ever before!`,
    choices: [
      {
        id: 'north_africa_united_ok',
        label: 'The Arab nation lives on and is victorious! (prestige +750 and +$5/turn)',
        effectsText: ['The dream is so close...'],
        aftermathTitle: 'NORTH AFRICA UNITED',
        aftermathText: `Not since the days of the Caliphate have the Arabs of Africa been united to this extent! <br> <br>

---> The North African nations become your protectorates <br>
---> Prestige +750 <br>
---> Popularity +12 <br>
---> Budget +$5/turn <br>
---> Nasserist oppositions appear in the Middle East <br>
---> Your sphere of influence returns to cover the Middle East <br>
---> Your foreign policy shifts back to Pan-Arabism`,
        effects: {
          prestigeDelta: 750,
          popularityDelta: 12,
          baseIncomeDelta: 5,
          foreignPolicy: 'pan_arabism',
          setFlags: ['north_africa_united_done', 'mideast_sphere_restored'],
          clearFlags: ['north_africa_united_ready', 'pan_african_pivot'],
          conditionalOutcomeKey: 'north_africa_united_effects',
        },
      },
    ],
  },

  // EVT DEATH OF NASSER, September 1970 (Pan-African version)
  {
    id: 'evt_death_of_nasser_panafrican',
    title: 'THE DEATH OF NASSER',
    imageVariant: 'warroom',
    triggerYear: 1970,
    triggerMonth: 9,
    requiresForeignPolicy: 'pan_africanism',
    forbidsFlags: ['nasser_passed', 'infitah_doom_triggered'],
    description: `[IF_FLAG:sudan_negotiating]Hours after the end of an important meeting relating to the Cairo peace conference, President Nasser suffered a massive heart attack and passed away soon after. <br>
The sense of grief is total: millions of Arabs and Africans are mourning the loss of one of the greatest leaders of our times. <br>
Across the streets of the Arab homeland, thousands of people pour out into the streets and five million mourners attended the funeral procession. <br>
Maybe he didn't get to achieve his dream of uniting the Arab world, but his many great achievements shall always be remembered. <br>
Nasser was not perfect, but he will without a doubt go down in history as the face of Egypt and the Arabs - his memory is immortal![/IF_FLAG][IF_NOT_FLAG:sudan_negotiating]Hours after the end of an important conference relating to the situation in Jordan, President Nasser suffered a massive heart attack and passed away soon after. <br>
The sense of grief is total: millions of Arabs and Africans are mourning the loss of one of the greatest leaders of our times. <br>
Across the streets of the Arab homeland, thousands of people pour out into the streets and five million mourners attended the funeral procession. <br>
Maybe he didn't get to achieve his dream of uniting the Arab world, but his many great achievements shall always be remembered. <br>
Nasser was not perfect, but he will without a doubt go down in history as the face of Egypt and the Arabs - his memory is immortal![/IF_NOT_FLAG]`,
    choices: [
      {
        id: 'nasser_death_pa_ok',
        label: 'The Arab people are orphaned',
        effectsText: ['The end of an era'],
        effects: {
          setFlags: ['nasser_passed'],
          removeTraits: ['discredited', 'swaggering', 'non_aligned_leader'],
          conditionalOutcomeKey: 'nasser_panafrican_succession',
        },
      },
    ],
  },
];
