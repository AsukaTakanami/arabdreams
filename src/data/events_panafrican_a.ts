import { HistoricalEvent } from '../types/game';

export const PANAFRICAN_EVENTS_A: HistoricalEvent[] = [
  // EVT UNION OF AFRICAN STATES, DEC 1961
  {
    id: 'evt_union_of_african_states',
    title: 'THE UNION OF AFRICAN STATES',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    triggerYear: 1961,
    triggerMonth: 12,
    requiresFlags: ['pan_african_pivot'],
    forbidsFlags: ['uas_decided'],
    description: `While the Egyptian populace is beginning to accept the new, Africa-focused policy of Nasser, shifts in the political situation of West Africa promise to bring about a tangible victory for Pan-Africanism! <br>
Only four months ago, the nations of Guinea, Mali, and Ghana joined together in a loose Union of African States, providing collective security and shared diplomatic and economic activities. <br>
The Ghanaian president Kwame Nkrumah hopes that the UAS will be the nucleus for a United States of Africa. <br>
However, several problems are plauging the new union - Ghana is separated from the other members and there is no infrastructure to speak of between Guinea and Mali. <br>
Add the linguistic differences between the member states... Nasser is reminded of the UAR's failure and wants the UAS to work: we desperately need a foreign policy success right now.`,
    choices: [
      {
        id: 'uas_economic',
        label: 'We need to encourage economic cooperation between the African nations',
        effectsText: [
          'Economic agreements are signed with Ghana, Guinea, and Mali - if you can sign economic agreements with all of West Africa, it would be a significant victory for you!',
        ],
        aftermathTitle: 'THE UNION OF AFRICAN STATES',
        aftermathText: `After some significant diplomatic pressuring, the three leaders finally started getting things done and a unified economic council was worked out between the countries. <br>
We also took the opportunity to help the West African nations in their goal of economic integration: Egyptian construction teams are being sent to Guinea to construct a road to Mali. <br>
It's no rush to unify the area - the lessons of the UAR's collapse will help in making sure that the UAS stands the test of time. <br>
After all, a nation must be able to sort out its own problems and stand on its own feet before attempting to join with others, should it not? <br>
Other West African countries are expressing interest in our ventures and if we manage to score success with the whole region, a great victory could be attained. <br> <br>

---> Popularity +2 <br>
---> Rewards await you if you manage to sign economic treaties with all of West Africa`,
        effects: {
          popularityDelta: 2,
          setFlags: ['uas_decided', 'uas_economic_path'],
          countryUpdates: [
            { countryId: 'ghana', hasEconomicTreaty: true, stabilityDelta: 1, relationDelta: 30 },
            { countryId: 'guinea', hasEconomicTreaty: true, stabilityDelta: 1, relationDelta: 30 },
            { countryId: 'mali', hasEconomicTreaty: true, stabilityDelta: 1, relationDelta: 30 },
          ],
        },
      },
      {
        id: 'uas_military',
        label: 'Light the spark of revolution across West Africa! (prestige +50/-$10)',
        cost: 10,
        effectsText: [
          'West Africa must be united no matter what! You can now create guerrillas in West Africa - if you can sign defense agreements with all of them, it would be a significant victory for you!',
        ],
        aftermathTitle: 'THE WEST AFRICAN REVOLUTION',
        aftermathText: `We must unite West Africa through force of arms! <br>
The region's governments do not care at all about the greater good that unification would bring: they simply want to hold on to power. As these governments become more entrenched, unification becomes less likely, so we must act now! <br>
From Dakar to Lagos, Radio Cairo broadcasts its messages of dissent against those who oppose union - the ultimate goal is for Nasser to gain the following of the African street and launch pan-African revolutions across the whole region. <br>
Even Nkrumah is opposing our actions, not to mind the other African leaders who are in uproar... We will no doubt face many challenges along the way, but it is worth it to finally dissolve the artificial barriers that divide the lands of Africa and attain the unity the region so desperately needs. <br> <br>

---> You can now create guerrillas in West Africa - relations decrease with all nations in the area <br>
---> Popularity +5 <br>
---> Third world score +3 <br>
---> Prestige value of West African states increases <br>
---> Your foreign policy shifts to 'Aggressive Anti-Imperialism' <br>
---> Great rewards await you if you manage to sign defense treaties with all of West Africa`,
        effects: {
          budgetDelta: -10,
          prestigeDelta: 50,
          popularityDelta: 5,
          thirdWorldDelta: 3,
          foreignPolicy: 'aggressive_anti_imperialism',
          setFlags: ['uas_decided', 'uas_military_path', 'west_africa_guerrillas_unlocked'],
          conditionalOutcomeKey: 'uas_west_africa_revolution',
        },
      },
    ],
  },

  // EVT WEST AFRICAN ECONOMIC ORGANIZATION (ECOWAS)
  {
    id: 'evt_ecowas',
    title: 'ECOWAS',
    imageVariant: 'briefing',
    requiresFlags: ['ecowas_ready'],
    forbidsFlags: ['ecowas_formed'],
    description: `We have done it: today, the various nations of West Africa have banded together to create an Economic Community of West African States! (we are an observer member) <br>
A true regional economic union has been founded, which should kickstart economic development and integration of the region so that they may finally move on from the debilitating effects of colonialism. Steps are already being made to establish a unified currency for the area. <br>
It is also a great front for our pan-African policy... through this we economically tie the West African nations to Egypt (accusations of neocolonialism are denied). <br>
The patient efforts of our diplomacy are finally bearing fruit and there is real hope that there may one day be an economic organization for all of Africa. <br> <br>

---> Prestige +250 and popularity +4 <br>
---> Economic development +20 <br>
---> Stability and relations with West African countries +1 <br>
---> Third world score +5 <br>
---> If you were in economic stagnation, you are immediately brought out and shifted to Infitah <br>
---> Can you sign economic treaties with all African nations?`,
    choices: [
      {
        id: 'ecowas_ok',
        label: 'Close',
        effectsText: ['Prestige +250 · Popularity +4 · Development +20 · Third World Score +5'],
        effects: {
          prestigeDelta: 250,
          popularityDelta: 4,
          developmentDelta: 20,
          thirdWorldDelta: 5,
          setFlags: ['ecowas_formed'],
          clearFlags: ['ecowas_ready'],
          conditionalOutcomeKey: 'ecowas_region_bonus',
        },
      },
    ],
  },

  // EVT AFRICAN ECONOMIC UNION
  {
    id: 'evt_african_economic_union',
    title: 'THE AFRICAN ECONOMIC UNION',
    imageVariant: 'briefing',
    requiresFlags: ['african_econ_union_ready'],
    forbidsFlags: ['african_econ_union_formed'],
    description: `From Cape Town to Cairo, from Dakar to Djibouti, all of Africa has joined into a unified economic body! <br>
The development and economic integration of the continent will surely be brought into overdrive with the cross-continent economic zone, and plans are already in the making to establish a unified African currency (a herculean task indeed). <br>
We can now hopefully move on from the legacy of imperialism and colonialism - the scars of the Berlin Conference and other humiliations are healed and the continent can definitely defend itself against neocolonialism. <br>
Many are hopeful that the AEU will be the first step towards a true African political union, though that may be many years or decades away. <br>
The announcement of the economic union is met with a stunned silence from Moscow and Washington: they did not expect such monumental change to happen so quickly!`,
    choices: [
      {
        id: 'aeu_celebrate',
        label: 'The first breaths of a unified continent (prestige +1500 and +$10/month)',
        effectsText: ['Congratulations! Prestige and popularity skyrockets - a bright future lies ahead for Africa'],
        aftermathTitle: 'THE AFRICAN ECONOMIC UNION',
        aftermathText: `Perhaps the next century will be an African one... <br> <br>

---> Prestige +1500 <br>
---> Popularity +15 <br>
---> +$10/month - the union is already having a positive effect on the national economy <br>
---> Economic development +80
---> Stability and relations with all African countries +1 <br>
---> Third world score +10 <br>
---> Many countries in Africa gain the Pan-Africanism ideological contestation <br>
---> If you were in economic stagnation, you are immediately brought out and shifted to Infitah <br>
---> Positive economic events will occur more often`,
        effects: {
          prestigeDelta: 1500,
          popularityDelta: 15,
          baseIncomeDelta: 10,
          developmentDelta: 80,
          thirdWorldDelta: 10,
          setFlags: ['african_econ_union_formed'],
          clearFlags: ['african_econ_union_ready'],
          conditionalOutcomeKey: 'aeu_continent_bonus',
        },
      },
    ],
  },

  // EVT WEST AFRICAN UNION
  {
    id: 'evt_west_african_union',
    title: 'THE WEST AFRICAN UNION',
    imageVariant: 'briefing',
    requiresFlags: ['wau_ready'],
    forbidsFlags: ['west_african_union_formed'],
    description: `Today makes a momentous event in the history of Africa: the various nations of the region have bonded together to create a Union of West African States! <br>
Frenzied celebrations line the streets of the continent as Pan-Africanism enjoys its greatest victory yet. <br>
While a full political integration is still far off, the new union's constitution provides for a unified foreign policy and army, as well as economic integration of the region so that they may finally move on from the debilitating effects of colonialism. <br>
It's a great personal triumph for Nasser as well: our new foreign policy is vindicated as we challenged the old order in West Africa and won! Those power-hungry despots and imperialist puppets have been swept away by the popular revolution - hopefully, those scenes shall be repeated all across the continent. <br> <br>

---> Prestige +300 and popularity +8, third world score +1 <br>
---> Stability and relations with West African countries +1 <br>
---> The strength and maximum strength of every Pan-African guerrilla +2 <br>
---> The strength and maximum strength of every guerrilla in an African colony +2 <br>
---> Many countries in Africa gain the Pan-Africanism ideological contestation`,
    choices: [
      {
        id: 'wau_ok',
        label: 'Close',
        effectsText: ['Prestige +300 · Popularity +8 · Third World Score +1'],
        effects: {
          prestigeDelta: 300,
          popularityDelta: 8,
          thirdWorldDelta: 1,
          setFlags: ['west_african_union_formed'],
          clearFlags: ['wau_ready'],
          conditionalOutcomeKey: 'wau_region_bonus',
        },
      },
    ],
  },

  // EVT CASABLANCA GROUP, Jan 1962
  {
    id: 'evt_casablanca_vs_monrovia',
    title: 'CASABLANCA V. MONROVIA',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    triggerYear: 1962,
    triggerMonth: 1,
    requiresFlags: ['pan_african_pivot'],
    forbidsFlags: ['casablanca_monrovia_done'],
    description: `A few months ago, we and six other countries met in the Moroccan city of Casablanca. <br>
Algeria, Ghana, Guinea, Libya, Mali, Morocco, and the UAR were all present at the conference - all leaders involved share a common vision of systematic integration and unification of the African countries in order to triumph against colonialism and increase the continent's standing in the world. <br>
No sooner had the conference at Casablanca ended than multiple African countries met at Monrovia - they also share the Pan-African vision, but are more moderate in their goals, favoring the continued independence of the new African states. <br>
It was inevitable that the two sides would come to blows... though we have our similarities, it is hard to reconcile them with the unification debate and especially the Algeria controversy (they are backing the French). <br>
A furious Ghanaian press calls the Monrovia conference a bogus one and calls out the Liberians as American puppets, while the Nigerian news hits back by calling Nkrumah a megalomaniac who secretly wants to grow Ghana's borders... <br>
The lines in the sand have been drawn but some believe that the two groups could still reach an agreement.`,
    choices: [
      {
        id: 'casablanca_unite',
        label: 'Africa Must Unite! (prestige +10)',
        effectsText: [
          'Improvement of relations with the Casablanca Group countries - deterioration of relations with the Monrovia Group countries (and there are a lot of them)',
        ],
        effects: {
          prestigeDelta: 10,
          setFlags: ['casablanca_monrovia_done'],
          conditionalOutcomeKey: 'casablanca_monrovia_relations',
        },
      },
    ],
  },

  // EVT CONGO CRISIS, Dec 1961
  {
    id: 'evt_congo_crisis',
    title: 'THE CONGOLESE CRISIS',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    triggerYear: 1961,
    triggerMonth: 12,
    requiresFlags: ['pan_african_pivot'],
    requiresCountryIds: ['congo'],
    forbidsFlags: ['congo_crisis_decided'],
    description: `The situation in the Congo is a confusing one! <br>
After the untimely assassination of the anti-imperialist hero and Congolese prime minister Patrice Lumumba, his followers regrouped in the eastern city of Stanleyville, far out of the reach of the disappointing new government. <br>
However, the 'Free Republic of the Congo' is in trouble: its prime minister Antoine Gizenga is in hot water after his militias committed atrocities against UN troops. <br>
Following our Pan-African shift, he has broken off negotiations with the government, but rumor has it that his own government is turning against him... <br>
This cannot do: we will send emergency aid and advisors to Gizenga so that the Pan-African light in the Congo must not go out! <br>
In this issue, we face an unexpected challenger - Kwame Nkrumah! He has refused to withdraw the Ghanaian contingent from the UN Congo forces and asserts that the logistics problems of keeping Stanleyville stocked with military aid would result in a failure of the whole operation...`,
    choices: [
      {
        id: 'support_gizenga',
        label: 'We need to support the free government in Stanleyville (-$25)',
        cost: 25,
        effectsText: [
          'A true civil war boils in the Congo! Nkrumah is angered, while Congolese rebel groups are strengthened',
        ],
        aftermathTitle: 'THE CONGOLESE CRISIS',
        aftermathText: `The UAR as well as other like-minded African countries quickly organized to send military aid to the Gizenga government: old equipment of all types are arriving by way of Sudan while Egyptian military advisors station in Stanleyville to help train and ensure loyalty of the militias. <br>
Nkrumah was right about the logistical issues - the way through Sudan is long and crosses extremely unfavourable territory and between bottlenecks, breakdowns, and bandit raids less than half of the delivered weapons made it to the Congo. <br>
Ghana was not at all happy about this considering their UN peacekeeping participation and absolutely refused to offer any kind of aid. <br>
Its fellow union members Guinea and Mali lambasted Nkrumah's stubborness and the UAS has emerged significantly weakened from the infighting. <br>
We are harshly criticized at the UN but their strongly-worded letters cannot stop the growing swell of Pan-Africanism. <br> <br>

---> Third world score +2 <br>
---> A pan-Africanist guerrilla appears in the Congo`,
        effects: {
          budgetDelta: -25,
          thirdWorldDelta: 2,
          setFlags: ['congo_crisis_decided', 'congo_gizenga_supported'],
          conditionalOutcomeKey: 'congo_gizenga_support',
          countryUpdates: [
            {
              countryId: 'congo',
              relationDelta: -30,
              stabilityDelta: -1,
              armedForcesDelta: 2,
              guerrilla: {
                id: 'freerepubliccongo',
                name: 'Free Republic of the Congo',
                strength: 4,
                maxStrength: 10,
                alignment: 'Pan-Africanist',
                traits: ['pan-Africanist', 'sanctuary'],
              },
            },
            { countryId: 'ghana', relationDelta: -15 },
            { countryId: 'mali', relationDelta: 15 },
            { countryId: 'guinea', relationDelta: 15 },
          ],
        },
      },
      {
        id: 'dont_support_gizenga',
        label: 'President Nkrumah is right (prestige -50)',
        effectsText: [
          'Maybe, but your African allies are angered... the Congolese rebels will most likely be crushed',
        ],
        aftermathTitle: 'THE CONGOLESE CRISIS',
        aftermathText: `In the end, we were swayed over to Nkrumah's view: better to abandon the doomed military adventure and focus on more realistic goals. <br>
Ghana's fellow union membrs Guinea and Mali lambasted Nkrumah's stubborness and our 'backstabbing': the UAS has emerged significantly weakened from the infighting. <br>
The troubles for Gizenga only grow as the Congolese parliament is calling for his arrest and the disbandment of his increasingly disloyal militias. <br> <br>

---> A weak guerrilla appears in the Congo`,
        effects: {
          prestigeDelta: -50,
          setFlags: ['congo_crisis_decided', 'congo_gizenga_abandoned'],
          countryUpdates: [
            {
              countryId: 'congo',
              armedForcesDelta: 2,
              guerrilla: {
                id: 'freerepubliccongo',
                name: 'Free Republic of the Congo',
                strength: 2,
                maxStrength: 4,
                alignment: 'Pan-Africanist',
                traits: ['pan-Africanist', 'underequipped'],
              },
            },
            { countryId: 'ghana', relationDelta: 15 },
            { countryId: 'mali', relationDelta: -15 },
            { countryId: 'guinea', relationDelta: -15 },
          ],
        },
      },
    ],
  },

  // EVT AL ZAIM, Feb 1963
  {
    id: 'evt_al_zaim',
    title: "AL-ZA'IM",
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    triggerYear: 1963,
    triggerMonth: 2,
    requiresFlags: ['pan_african_pivot'],
    forbidsFlags: ['iraq_coup_1963_done', 'al_zaim_done'],
    description: `In the absence of Egyptian influence, Iraq is rapidly becoming the main powerbroker in the Middle East. <br>
Abd al-Karim Qasim, the military strongman of Iraq and Nasser's enemy, is exploiting his new-found position in the Arab world to its full effect. <br>
A coup attempt by Nasserist officers was recently foiled, and Qasim is finding himself sucked into the escalating war in Yemen, taking the mantle as the defender of Arabs against imperialism. <br>
Baghdad makes threatening declerations about Kuwait and Khuzestan being part of Iraq, inflaming regional tensions even further. <br>
There are some talks on unity between Syria and Iraq on the mutual basis of resisting imperialism and Zionism, but it is almost certainly a doomed prospect because no one can decide who will lead such a union. <br>
Saudi Arabia, feeling threatened by a belligerent northern neighbor, just signed defense agreements with Kuwait; with the Saudis and Qasim occupied with each other, we are free to pursue our goals in Africa.`,
    choices: [
      {
        id: 'al_zaim_qasim',
        label: 'A rising star in the Arab world (prestige -50)',
        effectsText: ["It's a good thing we stayed out of that mess!"],
        aftermathTitle: "AL-ZA'IM",
        aftermathText: `---> Prestige -50, popularity -2 (Iraq is overtaking you in the Arab world) <br>
---> Stability of Iraq +2 and the Egyptian oppositions are wiped out <br>
---> Iraq will now arm struggles in Yemen, Palestine, and Algeria <br>
---> Saudi troops arrive in Kuwait`,
        effects: {
          prestigeDelta: -50,
          popularityDelta: -2,
          setFlags: ['al_zaim_done', 'qasim_survived_1963'],
          countryUpdates: [
            { countryId: 'iraq', stabilityDelta: 2, opposition: null },
            { countryId: 'kuwait', hasDefenseTreaty: true, armedForcesDelta: 3 },
          ],
        },
      },
    ],
  },

  // EVT ORGANIZATION OF AFRICAN UNITY, May 1963 (Pan-Africanism path)
  {
    id: 'evt_oau_panafrican',
    title: 'TIME FOR AN AFRICAN UNITY ORGANIZATION?',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963'],
    triggerYear: 1963,
    triggerMonth: 5,
    requiresFlags: ['pan_african_pivot'],
    forbidsFlags: ['oau_decided'],
    description: `The rivalry between the Casablanca and Monrovia blocs and their differing interpretations of Pan-Africanism threaten to tear the continent apart. <br>
In order to cool the tensions, the Ivorian, Guinean, and Senegalese presidents are calling for a summit on African unity to bring together the two groups as soon as possible. <br>
Now, a conference in Addis Ababa, Ethiopia is being planned to end the blocs logic and to form an agreement on the unity of Africa. <br>
Should we put our personal differences aside and compromise with the Monrovia bloc?`,
    choices: [
      {
        id: 'oau_yes',
        label: "It's time to sit down with our fellow Africans (prestige +150)",
        effectsText: ['We have our disagreements, but we can put them aside for the good of the continent'],
        aftermathTitle: 'THE AFRICAN UNITY ORGANIZATION',
        aftermathText: `32 countries - the largest meeting of African heads of state yet - were present at the conference. <br>
There, the two groups came to a peace: immediate political unity was rejected (after all it is nearly impossible) in favor of consultation and functional cooperation. <br>
An African Unity Organization was set up with its primary aims being: <br>
- To coordinate and intensify the cooperation of African nations to achieve a better life for its people, <br>
- To defend the sovereignty, territorial integrity, and independence of all African states, <br>
- To eradicate all forms of colonialism and white minority rule on the continent. <br>
The OAU will also stay neutral in terms of world affairs in order to avoid getting dragged into the Cold War. <br>
Only 75 years after the Berlin Conference, Africans are once more taking their destiny into their own hands! <br> <br>

---> Prestige +150, popularity +3 <br>
---> Third world score +3 <br>
---> Several African countries gain the non-aligned trait`,
        effects: {
          prestigeDelta: 150,
          popularityDelta: 3,
          thirdWorldDelta: 3,
          setFlags: ['oau_decided', 'oau_joined', 'oau_founded', 'pan_african_discounted'],
          conditionalOutcomeKey: 'oau_joined_africa',
        },
      },
      {
        id: 'oau_no',
        label: 'This is a sham! The Casablanca Group will boycott the meeting! (prestige -100)',
        effectsText: ['Boycotting a meeting of fellow African leaders... surely this will not backfire at all'],
        aftermathTitle: 'A STUBBORN PRESIDENT',
        aftermathText: `Nasser did not accept the invitation and the UAR sent no delegation to the Addis Ababa conference. <br>
More reluctantly, the Casablanca Group nations also boycotted the meeting, just like they did for conferences in Monrovia and Lagos. <br>
The strategy of non-participation backfired spectacularly when an African Unity Organization was established at Addis Ababa. <br>
Ethiopian Emperor Haile Selassie deplored the intransigence of the Casablanca powers and announced that they could join the new organization any time. <br>
The absence of the two Pan-African giants Nkrumah and Nasser at the meeting where the closest thing to an Pan-African organization was created... needless to say, this is a great humiliation for us. <br> <br>

---> Prestige -100, third world score +4 <br>
---> Relations decrease with several African countries <br>
---> Several African countries gain the non-aligned trait`,
        effects: {
          prestigeDelta: -100,
          thirdWorldDelta: 4,
          setFlags: ['oau_decided', 'oau_boycotted', 'pan_african_discounted'],
          conditionalOutcomeKey: 'oau_boycotted_africa',
        },
      },
    ],
  },

  // EVT ORGANIZATION OF AFRICAN UNITY, May 1963 (Non-Pan-African standard version)
  {
    id: 'evt_oau_standard',
    title: 'THE AFRICAN UNITY ORGANIZATION',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963'],
    triggerYear: 1963,
    triggerMonth: 5,
    forbidsFlags: ['pan_african_pivot', 'oau_decided'],
    description: `32 countries - the largest meeting of African heads of state yet - were present at the conference. <br>
There, the two groups came to a peace: immediate political unity was rejected (after all it is nearly impossible) in favor of consultation and functional cooperation. <br>
An African Unity Organization was set up with its primary aims being: <br>
- To coordinate and intensify the cooperation of African nations to achieve a better life for its people, <br>
- To defend the sovereignty, territorial integrity, and independence of all African states, <br>
- To eradicate all forms of colonialism and white minority rule on the continent. <br>
The OAU will also stay neutral in terms of world affairs in order to avoid getting dragged into the Cold War. <br>
Only 75 years after the Berlin Conference, Africans are once more taking their destiny into their own hands!`,
    choices: [
      {
        id: 'oau_standard_ok',
        label: 'Close',
        effectsText: ['Prestige +25 · Popularity +1 · Pan-Africanism policy is now discounted'],
        effects: {
          prestigeDelta: 25,
          popularityDelta: 1,
          setFlags: ['oau_decided', 'oau_joined', 'oau_founded', 'pan_african_discounted'],
          conditionalOutcomeKey: 'oau_joined_africa',
        },
      },
    ],
  },

  // EVT EAST AFRICAN FEDERATION START, JUNE 1963
  {
    id: 'evt_east_african_federation_start',
    title: 'DREAMS OF FEDERATION',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963'],
    triggerYear: 1963,
    triggerMonth: 6,
    requiresFlags: ['pan_african_pivot'],
    forbidsFlags: ['eaf_started'],
    description: `The East African leaders have just met with stunning results - they have announced their desire to federate by the end of the year! <br>
Kenya, Uganda, Tanganyika, and the tiny state of Zanzibar will be brought under one nation. <br>
Unfortunately, it seems that such a federation is easier said than done... Squabbles over economic integration and tribal concerns threaten to sink the whole project before it gets off the ground. <br>
We can't let a great victory for Pan-Africanism slip out of our reach! Any and all means must be used to ensure a federation in East Africa.`,
    choices: [
      {
        id: 'eaf_begin',
        label: 'We need them to stick together!',
        effectsText: ['Unity is harder than it looks'],
        aftermathTitle: 'DREAMS OF FEDERATION',
        aftermathText: `Radio Cairo begins its Swahili broadcasts educating the East African people on the virtues of federation, while on the diplomatic front, we are meeting with the East African leaders in order to hash out their disputes. <br>
Still, it seems that with every passing day, the momentum for a federation is decreasing... <br>
It is clear: we must act fast! <br> <br>

---> By signing economic treaties with AND creating oppositions in Kenya, Uganda, and Tanganyika, we can ensure a federation. <br>
---> If we are not able to pull it off by 1964, all chances of a unification will disappear.`,
        effects: {
          setFlags: ['eaf_started'],
        },
      },
    ],
  },

  // EVT EAST AFRICAN FEDERATION SUCCESS, FEBRUARY 1964
  {
    id: 'evt_east_african_federation_success',
    title: 'THE EAST AFRICAN FEDERATION',
    imageVariant: 'briefing',
    triggerYear: 1964,
    triggerMonth: 2,
    requiresFlags: ['eaf_success_ready'],
    forbidsFlags: ['eaf_resolved'],
    description: `An auspicious announcement from the Swahili shores: the four nations of East Africa will unite into one! <br>
The joyful crowds overwhelm the streets of the continent, supportive of the unification: it's yet another victory for pan-Africanism. <br>
Nasser, widely seen as the man who helped make the union a reality, even travelled to Tanganyika on a state visit to congratulate the people and leaders of East Africa. <br>
Behind the celebrations and the promises of a better future, the situation in East Africa is still unenviable: economic integration and ensuring stability are the top priorities of the new state. <br>
The UAR will no doubt support its brother nation in the quest for African unity. <br> <br>

---> The East African Federation is formed <br>
---> Prestige +150, popularity +2, third-world score +2`,
    choices: [
      {
        id: 'eaf_success_ok',
        label: 'Close',
        effectsText: ['East African Federation formed · Prestige +150 · Popularity +2 · Third World Score +2'],
        effects: {
          prestigeDelta: 150,
          popularityDelta: 2,
          thirdWorldDelta: 2,
          setFlags: ['eaf_resolved', 'eaf_formed'],
          clearFlags: ['eaf_success_ready'],
          countryUpdates: [
            {
              countryId: 'tanzania',
              name: 'East African Federation',
              prestigeValueDelta: 5,
              relationDelta: 30,
            },
            { countryId: 'kenya', stabilityDelta: -3 },
            { countryId: 'uganda', stabilityDelta: -3 },
          ],
        },
      },
    ],
  },

  // EVT EAST AFRICAN FEDERATION FAILS, APRIL 1964
  {
    id: 'evt_east_african_federation_failure',
    title: 'THE MOMENTUM PASSES',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963'],
    triggerYear: 1964,
    triggerMonth: 4,
    requiresFlags: ['eaf_started'],
    forbidsFlags: ['eaf_resolved', 'eaf_formed', 'eaf_success_ready'],
    description: `Unfortunately, the East African countries were not able to solve their problems in time. <br>
Nasser's attempts to mediate things failed and soon the Kenyan and Ugandan leaders came out against the idea of federation. <br>
It seems all momentum has passed for such a union: it's a regrettable setback in our pan-African policy. <br>
Nevertheless, Tanganyika and Zanzibar announced that they would be uniting into a Tanzanian republic - not all hope for African unity is lost. <br> <br>

---> Prestige -25`,
    choices: [
      {
        id: 'eaf_failure_ok',
        label: 'Close',
        effectsText: ['Prestige -25 · Tanzania unites Tanganyika & Zanzibar'],
        effects: {
          prestigeDelta: -25,
          setFlags: ['eaf_resolved', 'eaf_failed'],
          countryUpdates: [{ countryId: 'tanzania', name: 'Tanzania', prestigeValueDelta: 5 }],
        },
      },
    ],
  },

  // EVT SAND WAR, October 1963
  {
    id: 'evt_sand_war',
    title: 'WAR IN THE SAND',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963'],
    triggerYear: 1963,
    triggerMonth: 10,
    requiresFlags: ['pan_african_pivot'],
    forbidsFlags: ['sand_war_decided'],
    forbidsProtectorates: ['morocco', 'algeria'],
    description: `The irredentist aspirations of the Moroccans have spiraled into a war with Algeria. <br>
Algeria's economy is still trying to recover from the war and the Algerian army, though skilled in guerrilla warfare, has very few heavy weapons; its performance suffers further from the fact that several of these weapons are obsolete and come from a diverse array of sources. <br>
Morocco has total technological superiority... modern tanks and planes are used with impunity on the Algerians. <br>
We will never aid Morocco: the war after all is between the conservative Moroccan monarchy and the revolutionary, Arab nationalist Algerian government. <br>
The only question here is how much of our equipment should be sent to Algeria?`,
    choices: [
      {
        id: 'sand_war_little',
        label: 'Send only what we can spare',
        effectsText: ['Our army also needs equipment after all!'],
        aftermathTitle: 'WAR IN THE SAND',
        aftermathText: `We have decided to send some caches of old arms to the Algerians. <br>
These obsolete weapons should be right at home in the Algerian armory... <br>
Of course, they did not help much and the Algerians suffered several military defeats before a contingent of well-equipped Cuban forces arrived to drive back the Moroccans. <br>
It is likely that our contribution to the war will be forgotten in favor of Cuba's... the failure to sufficiently aid an Arab and African brother against attack will be a black mark on us for sure. <br> <br>

---> War between Algeria and Morocco <br>
---> If Cuba is a people's republic, it will send troops to Algeria`,
        effects: {
          setFlags: ['sand_war_decided'],
          conditionalOutcomeKey: 'sand_war_little_help',
        },
      },
      {
        id: 'sand_war_lots',
        label: 'We will send troops and heavy weaponry! (-$5)',
        cost: 5,
        effectsText: ['Fill Algeria with fire and destroy the occupiers!'],
        aftermathTitle: 'WAR IN THE SAND',
        aftermathText: `Egyptian troops and defense weaponry have been sent to Algeria in order to help them against the Moroccan menace. <br>
We arrived just in time to stall an enemy offensive at Tindouf! <br>
Cuban troops are also arriving at Oran to help safeguard the Algerian revolution, while other Arab and African nations refused to recognize the Moroccan border claims. <br>
In Algeria the war is very popular and even in rebellious regions people are taking up arms for the government. <br>
The war is becoming a costly blunder for Morocco, and the Algerians are beginning to recapture the territory taken. <br> <br>

---> War between Algeria and Morocco <br>
---> Troops are sent to Algeria and their military is bolstered; relations with Algeria +2 <br>
---> If Cuba is a people's republic, it will send troops to Algeria`,
        effects: {
          budgetDelta: -5,
          setFlags: ['sand_war_decided', 'sand_war_troops_sent'],
          conditionalOutcomeKey: 'sand_war_lots_help',
          countryUpdates: [
            { countryId: 'algeria', armedForcesDelta: 4, relationDelta: 30, stabilityDelta: 1 },
            { countryId: 'morocco', relationDelta: -45 },
          ],
        },
      },
    ],
  },

  // EVT PEACE IN ALGERIA, UNTIMED (after Sand War troops sent)
  {
    id: 'evt_peace_in_algeria',
    title: 'PEACE IN ALGERIA?',
    imageVariant: 'briefing',
    triggerYear: 1964,
    triggerMonth: 1,
    requiresFlags: ['sand_war_troops_sent'],
    forbidsFlags: ['sand_war_peace_done'],
    description: `Our valiant troops, fighting along with the Algerians and Cubans, successfully crushed the invaders and defended the Algerian revolution! <br>
The situation is looking tense and things could escalate into a wider war. <br>
In this climate of unease, the Cuban and Algerian forces are planning a major offensive - 'Operacion Dignidad' - to drive away the last of the enemy forces in the country and to continue the war into Morocco itself! <br>
We could also join in the planned operation: maybe the destruction of the Moroccan army would be enough for a popular revolution against the monarchy? <br>
The newly-created Organization of African Unity wants none of it and is loudly calling for peace.`,
    choices: [
      {
        id: 'algeria_accept_peace',
        label: "Let's negotiate a peace with the Moroccans (prestige +50)",
        effectsText: ['The Sand War ends and the troops are sent home, prestige +50'],
        aftermathTitle: 'PEACE IN ALGERIA',
        aftermathText: `The Algerian president suspended the planned offensive operation in order to pursue negotiations. <br>
After a productive meeting in Bamako, a ceasefire and demilitarized zones along the border were put into place. Very soon, a peace treaty should be signed to end the war <br>
Notably, the demilitarized zones are to be supervised by a joint OAU (Organization of African Unity) peacekeeping force, the first of its kind undertaken by the union. <br>
Relations between the two countries have been trashed, perhaps for decades, while the King's dreams of a Greater Morocco are left in the dust. <br> <br>

---> The war ends and your men are sent back home`,
        effects: {
          prestigeDelta: 50,
          popularityDelta: 1,
          setFlags: ['sand_war_peace_done'],
        },
      },
      {
        id: 'algeria_no_peace',
        label: 'There can be no peace until the enemy is crushed! (prestige -25 and -$10)',
        cost: 10,
        effectsText: ['Are you so sure that no one else will intervene?'],
        aftermathTitle: 'OPERACION DIGNIDAD',
        aftermathText: `The joint Algerian-Cuban-Egyptian offensive was wildly successful: all its objectives were achieved and a Cuban spearhead even captured the town of Berguent on the Moroccan side of the border. <br>
However, the political fallout is immense... <br>
We are coming under heavy fire from the OAU, the Arab League, and the UN! <br>
During the battle we captured some enemy plans that clearly showed the Moroccan aims to launch a second offensive in the area: this should help justify the renewed assault as one of self-defense. <br>
Although we and the Cubans wanted to continue the fight all the way to Casablanca, Algeria, not wanting to attract more negative international attention, quickly declared its intent to end the war and is now in the process of signing a ceasefire. <br>
Morocco's army has been destroyed, and without it, what else can keep their people in line? The feelings of humiliation in the country are huge and the King is quickly losing his grip on a nation that is set to slide into civil war. <br> <br>

---> The war ends and your men are sent back home <br>
---> Deterioration of relations with several African and Arab countries <br>
---> Your foreign policy shifts to 'Aggressive Anti-Imperialism' <br>
---> Morocco is destabilized and its army decimated; it will soon fall into civil war`,
        effects: {
          budgetDelta: -10,
          prestigeDelta: -25,
          popularityDelta: 2,
          thirdWorldDelta: 1,
          foreignPolicy: 'aggressive_anti_imperialism',
          setFlags: ['sand_war_peace_done', 'operacion_dignidad_done'],
          conditionalOutcomeKey: 'operacion_dignidad_fallout',
          countryUpdates: [{ countryId: 'morocco', relationDelta: -100, stabilityDelta: -5, armedForcesDelta: -8 }],
        },
      },
    ],
  },

  // EVT ETHIOPIA, September 1963
  {
    id: 'evt_source_of_the_nile',
    title: 'THE SOURCE OF THE NILE',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963'],
    triggerYear: 1963,
    triggerMonth: 9,
    requiresFlags: ['pan_african_pivot'],
    forbidsFlags: ['source_of_nile_done'],
    description: `Relations between us and Ethiopia have been strained for as long as Ethiopia has existed: even as far back as 1874 our two countries were at war. <br>
Disputes over the use of the Nile's waters is the main factor in driving emnity: if the Ethiopians were to obstruct the flow of the Nile, millions of Egyptians downstream would suffer the consequences. <br>
We cannot bear this happening - Ethiopia needs to be neutralized by any means possible! <br>
Thus, a plan is developed to intensify our propaganda and aid to guerrilla groups and nations opposed to the Ethiopian state.`,
    choices: [
      {
        id: 'against_ethiopia',
        label: 'We need to secure our water resources through any means possible! (-$25 and prestige -10)',
        cost: 25,
        effectsText: ['Several guerrillas and countries are armed, Ethiopia is destabilized, and relations with Ethiopia collapse'],
        aftermathTitle: 'PROTECTING THE NILE',
        aftermathText: `The Nile is our life - we are fully justified in doing anything we can to protect the river that Egypt depends on. <br>
Propaganda rolls out: newspapers call Ethiopia a colonialist empire that is unjustly occupying minority regions, and Radio Cairo ferments religious and ethnic tensions. <br>
On the world stage, the Somali army is turning into a competent fighting force with our help, and insurgencies in Eritrea and the Ogaden are aided by Egyptian equipment. <br>
Ethiopia is incensed at the provocations and Emperor Haile Selassie says that without Nasser's incitement, the Somalians would not dare to anger them. <br>
Our final goal is to keep Ethiopia so unstable and underdeveloped that it will not even think about laying a finger on the Nile's source.`,
        effects: {
          budgetDelta: -25,
          prestigeDelta: -10,
          setFlags: ['source_of_nile_done', 'ethiopia_targeted'],
          conditionalOutcomeKey: 'protecting_the_nile_effects',
          countryUpdates: [
            { countryId: 'ethiopia', stabilityDelta: -1, relationDelta: -45, prestigeValueDelta: 5 },
            { countryId: 'somalia', armedForcesDelta: 2, maxArmedForcesDelta: 2, relationDelta: 30, prestigeValueDelta: 5 },
          ],
        },
      },
      {
        id: 'not_against_ethiopia',
        label: "Let's wait and see instead...",
        effectsText: ['Nothing happens, though you leave the field wide open for Ethiopian interference in the Nile'],
        aftermathTitle: 'THE SOURCE OF THE NILE',
        aftermathText: `Rather than strike the first blow at Ethiopia, it is better to wait until they have provoked us: this way we garner domestic and international sympathy for our cause. <br>
Some talk of rewriting the Sudan-Egypt water-sharing agreement to include Ethiopia, but neither country wants to see its share of the Nile water decreased. <br>
In the meantime, let us temporize...`,
        effects: {
          setFlags: ['source_of_nile_done'],
        },
      },
    ],
  },

  // EVT ETHIOPIA-SOMALI WAR, February 1964
  {
    id: 'evt_ethiopia_somali_war',
    title: 'A CLASH IN ETHIOPIA!',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1964,
    triggerMonth: 2,
    requiresFlags: ['ethiopia_targeted'],
    forbidsFlags: ['ethiopia_somali_war_done'],
    description: `The Ethiopian government's crackdowns in Ogaden and oppression of the Somali populations could no longer be tolerated by Somalia: today, the Somali Army attacked the Ethiopians along the border. <br>
A border clash is quickly brewing and has the potential to escalate into a full-scale war... <br>
Somalia openly proclaims its irredentist desire to unite its disparate peoples into a Greater Somalia, claiming regions of Kenya, Ethiopia, and Djibouti. <br>
This is a perfect opportunity for us! <br>
We can aid the Somalis in their struggle and ensure that Ethiopia will never come back from this war in one piece.`,
    choices: [
      {
        id: 'ethiopia_war_support',
        label: 'Somalia has our back! (-$25 and prestige -25)',
        cost: 25,
        effectsText: ['The Somali army is armed and aided: we will deal the coup de grace to the collapsing Ethiopian empire!'],
        aftermathTitle: 'A CLASH IN ETHIOPIA!',
        aftermathText: `A shipment of our most advanced military equipment is already on the way to Somalia, and planes stocked with ammunition are sent to the Somali army to aid the fight. <br>
While Somalia's status as an Arab nation is questionable, it is a matter of religious solidarity as well as taking down a common enemy. <br>
The Organization of African Unity, which had begun so promisingly, is in shambles: the clear violation of the OAU Charter coupled with our support for Somalia serves to further divide the nations of Africa. <br>
Meanwhile, Ethiopia is hurriedly rushing its army to the battlefield: will the Somalis be able to defeat them?`,
        effects: {
          budgetDelta: -25,
          prestigeDelta: -25,
          setFlags: ['ethiopia_somali_war_done', 'somalia_aided_1964'],
          conditionalOutcomeKey: 'ethiopia_war_criticism',
          countryUpdates: [
            { countryId: 'ethiopia', relationDelta: -100, prestigeValueDelta: 5 },
            { countryId: 'somalia', armedForcesDelta: 3, maxArmedForcesDelta: 3, relationDelta: 45, prestigeValueDelta: 5 },
          ],
        },
      },
      {
        id: 'ethiopia_war_against',
        label: 'We cannot support such a war (prestige +25)',
        effectsText: ['Peace must be maintained in Africa'],
        aftermathTitle: 'A CLASH IN ETHIOPIA!',
        aftermathText: `We came out strongly against this war: it's in clear violation of the Organization of African Unity's guiding principles against war to solve border conflicts. <br>
The Somalis are no better than the Ethiopians in this regard. <br>
It's time to wash our hands of this whole mess: the Somalians are very disappointed at our lack of support while the Ethiopians note our silence. <br>
A large Ethiopian force is making its way towards the battlefield - Somalia has definitely bitten off more than it can chew!`,
        effects: {
          prestigeDelta: 25,
          setFlags: ['ethiopia_somali_war_done'],
          countryUpdates: [
            { countryId: 'ethiopia', relationDelta: 15 },
            { countryId: 'somalia', relationDelta: -30 },
          ],
        },
      },
    ],
  },

  // EVT ETHIOPIA COLLAPSE, UNTIMED
  {
    id: 'evt_ethiopia_collapse',
    title: 'THE END OF ETHIOPIA',
    imageVariant: 'warroom',
    requiresFlags: ['somalia_aided_1964', 'ethiopia_collapsed_ready'],
    forbidsFlags: ['ethiopia_collapsed_done'],
    description: `As the dust settles over the Ogaden, one thing is clear - Somalia has completely won. <br>
The battered Ethiopian army, with its morale shattered and organization in shambles, can do little else but turn against their Emperor who lead them into such a war. <br>
In addition to this, Radio Cairo's subversive operations are finally paying off and tensions within the country have boiled over: a confusing array of ethnic and political groups battle it out over the ruins of Ethiopia. <br>
We have succeeded in securing the Nile's waters for many years, but at what cost? The blood of an entire nation is on our hands. <br>
Mogadishu, overjoyed at the success of the Ogaden war, looks to unite with the rest of the Somali territories...`,
    choices: [
      {
        id: 'ethiopia_collapse_ok',
        label: 'It all returns to nothing',
        effectsText: ['Do you still think you did the correct thing?'],
        aftermathTitle: 'THE END OF ETHIOPIA',
        aftermathText: `---> Defense agreements are signed with Somalia <br>
---> Ethiopia collapses into a huge civil war <br>
---> Foreign troops arrive in Ethiopia <br>
---> Somali separatists appear in Kenya and Djibouti <br>
---> Prestige points value of Somalia +5 <br>
---> If Somaliland exists, it will be invaded by Somalia <br> <br>

(note: Somalia should own Ogaden but the borders probably won't be drawn... just pretend it is!)`,
        effects: {
          setFlags: ['ethiopia_collapsed_done'],
          clearFlags: ['ethiopia_collapsed_ready'],
          conditionalOutcomeKey: 'ethiopia_total_collapse',
          countryUpdates: [
            { countryId: 'somalia', hasDefenseTreaty: true, stabilityDelta: 3, prestigeValueDelta: 5 },
          ],
        },
      },
    ],
  },

  // EVT LIBYAN COUP, MARCH 1965
  {
    id: 'evt_march_21_libya',
    title: 'THE MARCH 21 REVOLUTION',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1965,
    triggerMonth: 3,
    requiresFlags: ['pan_african_pivot'],
    forbidsFlags: ['libya_march21_done'],
    forbidsProtectorates: ['libya'],
    description: `The oil found in Libya had done nothing but enrich those in power: this rampant corruption has ended up galvanizing the people and the army into action! <br>
Shortly after midnight, the Libyan Free Officers' Movement staged a coup and were successful in capturing the major cities. <br>
[IF_GOV:libya:Monarchy]King Idris, abroad at the time of the coup, seems to have accepted his deposition and has formally abdicated; his son renounced the throne before being placed under house arrest. Thus ends the Libyan monarchy. <br> [/IF_GOV]All eyes are on Libya's new leaders: a Revolutionary Command Council lead by the young army officer Muammar Gaddafi. <br>
Indeed, the coup is a very peculiar one - all its heads are young, inexperienced, and virturally unknown. Despite that, we have immediately recognized the new Libyan government!`,
    choices: [
      {
        id: 'mar21_ok',
        label: 'The Arab revolution is not yet dead! (prestige +100)',
        effectsText: ['Opportunities in Libya await!'],
        aftermathTitle: 'THE MARCH 21 REVOLUTION',
        aftermathText: `The first ambassadors to arrive in Libya were shocked at just how inexperienced the new Libyan leadership was - much time had to be spent calming down an overexcited Gaddafi who repeatedly talked about his plans for Arab unity. <br>
Gaddafi himself said "We have carried out the revolution. Now it is time for Nasser to tell us what to do." <br>
At times his overflowing praise is almost embarrassing... <br>
Naturally, we could not pass this opportunity on and a delegation is hurriedly being prepared to talk the cold, hard, facts about unity - the ultimate goal is a reforged United Arab Republic that has learned from its past mistakes in Syria.`,
        effects: {
          prestigeDelta: 100,
          popularityDelta: 4,
          setFlags: ['libya_march21_done', 'libya_revolutionary_government'],
          countryUpdates: [
            {
              countryId: 'libya',
              government: 'Dictatorship',
              bloc: 'NON_ALIGNED',
              inEgyptSphere: true,
              relationDelta: 50,
              stabilityDelta: 4,
              opposition: null,
              guerrilla: null,
              removeTraits: ['Corruption'],
            },
          ],
        },
      },
    ],
  },

  // EVT UNIFICATION NEGOTIATIONS, JAN 1966
  {
    id: 'evt_libya_leaders',
    title: 'TOO YOUNG AND TOO SIMPLE?',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1966,
    triggerMonth: 1,
    requiresFlags: ['libya_march21_done'],
    forbidsFlags: ['libya_leaders_decided'],
    forbidsProtectorates: ['libya'],
    description: `It's only been a few days after the Egyptian delegation arrived in Tripoli and already significant problems are arising with the prospects of unity. <br>
To put it simply, Muammar Gaddafi is somewhat of a firebrand; too young, too simple, and sometimes naive, he will have to be sidelined if unification ever occurs. <br>
However, some of the Libyan government officials can stay: after all, the quick foiling of counter-coup attempts and the shrewd negotiations with the Libyan oil companies are all signs of astute statesmanship, are they not? <br>
Still, keeping Gaddafi as a provincial governor in Libya would certainly help ensure a smooth unification. <br>
What should we tell the eager Libyans?`,
    choices: [
      {
        id: 'gaddafi_must_go',
        label: "We're afraid Gaddafi needs to have a reduced role (prestige +25)",
        effectsText: ['Unification is inevitable... though Libya will not take it lightly'],
        aftermathTitle: 'TOO YOUNG AND TOO SIMPLE?',
        aftermathText: `Of Gaddafi, President Nasser said that "he is a nice boy, but hopelessly naive." <br>
The stunned Gaddafi was told that while he could remain in the army, he would have to step aside as leader to make way for more experienced politicians. <br>
Gaddafi can always get into politics in a few years or perhaps decades... but he is definitely not suitable for the job right now. <br>
Libya's revolutionary leader swallowed his pride and accepted our terms - to make the transition smoother we can keep some of the most competent Libyan officials in our administration. <br> <br>

---> Prestige +25 <br>
---> Libyan relations -2 <br>
---> Stability of Libya +1`,
        effects: {
          prestigeDelta: 25,
          setFlags: ['libya_leaders_decided', 'gaddafi_sidelined', 'far_formation_ready'],
          countryUpdates: [{ countryId: 'libya', relationDelta: -30, stabilityDelta: 1 }],
        },
      },
      {
        id: 'gaddafi_must_stay',
        label: 'Gaddafi can stay and govern Libya',
        effectsText: ['Unification is inevitable... increase in Libyan relations with you. In the long run this choice might be very important'],
        aftermathTitle: 'TOO YOUNG AND TOO SIMPLE?',
        aftermathText: `We have to learn from our past experiences with union - we can't just boss around others and expect to get what we want! <br>
Gaddafi, inexperienced in world affairs as he may be, will be our partner in governing Libya as part of the United Arab Republic. <br>
In fact, most of the Libyan government is keeping their posts... the only thing that seems to change is the flag that they are to serve under. <br>
Nasser touts this as a great example of compromise while for Gaddafi, it is a dream come true. <br> <br>

---> Relations with Libya +1 <br>
---> Third world score +1 <br>
---> Some interesting events may happen`,
        effects: {
          thirdWorldDelta: 1,
          setFlags: ['libya_leaders_decided', 'gaddafi_kept', 'far_formation_ready'],
          countryUpdates: [{ countryId: 'libya', relationDelta: 15 }],
        },
      },
    ],
  },

  // EVT FEDERATION OF ARAB REPUBLICS, FEB 1966
  {
    id: 'evt_far_formation',
    title: 'THE FEDERATION OF ARAB REPUBLICS',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1966,
    triggerMonth: 2,
    requiresFlags: ['far_formation_ready'],
    forbidsFlags: ['far_formed'],
    description: `Mass celebrations line the streets of Cairo, Tripoli, and the Arab homeland as Gamal Abdel Nasser announced the unification of Egypt and Libya in a Federation of Arab Republics. <br>
Meeting with Muammar Gaddafi, the two pan-Arab heroes' historic speech in the Libyan capital was almost inaudible from the cheers of the enormous throngs of people surrounding them. <br>
With this unification, we gain access to the rich oil deposits of Libya: our budgetary problems are solved! <br>
Moreover, we are in a great position to influence the nations of the Maghreb - Tunisia and Algeria may soon end up in our orbit. <br>
Pan-Arabism may have taken a beating in Syria in 1961, but now it has returned with a vengeance!`,
    choices: [
      {
        id: 'far_formation_ok',
        label: 'We will lead the Arab people once more! (+$5/turn and prestige +200)',
        effectsText: ['The dream has returned, and we will march towards it'],
        aftermathTitle: 'THE FEDERATION OF ARAB REPUBLICS',
        aftermathText: `The FAR's establishment has been met with stony silence from the nations of the Middle East. <br>
It's obvious that these despots and imperialists would take offense to the return of Pan-Arabism - never mind, Nasser's followers are overjoyed! <br>
Riots devour the streets of Tunisia, whose embattled president is forced to suppress Nasserist movements calling for the country to join the FAR. <br> <br>

---> Your nation's name and flag changes <br>
---> Libya becomes your protectorate <br>
---> +$5/turn and prestige +200, third-world score +2 <br>
---> Nasserist guerrillas in Tunisia and Algeria (if they exist) are strengthened, though Nasserist guerrillas in Libya are dismantled <br>
---> Nasser's popularity +10 <br>
---> Stability of Tunisia -1 and the appearance of an Egyptian opposition (if it is not aligned with the FAR already)`,
        effects: {
          newNationName: 'Federation of Arab Republics',
          prestigeDelta: 200,
          baseIncomeDelta: 5,
          thirdWorldDelta: 2,
          popularityDelta: 10,
          setFlags: ['far_formed', 'uar_formed'],
          clearFlags: ['far_formation_ready'],
          conditionalOutcomeKey: 'far_formed_effects',
          countryUpdates: [
            {
              countryId: 'libya',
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

  // EVT FALL OF NKRUMAH, FEB 1966
  {
    id: 'evt_fall_of_nkrumah',
    title: 'THE FALL OF NKRUMAH',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1966,
    triggerMonth: 2,
    requiresFlags: ['pan_african_pivot'],
    forbidsFlags: ['west_african_union_formed', 'nkrumah_fall_done'],
    description: `Alarming news from Ghana: Kwame Nkrumah, the sacred cow of Pan-Africanism, has just been deposed in a bloody military coup! <br>
The country had been sliding into dictatorship for many months now: in 1964, a rigged referendum made Nkrumah's CPP the only legal party, and became president for life. <br>
Police and military forces, deeply Anglophilic and pro-Western in their views, had become dissatisfied with the Ghanaian dictator and chose his state visit to China as the time to strike. <br>
Nkrumah, for his part, has taken exile in Guinea, and there he lobbies us to restore his rule and force out the new government of Ghana.`,
    choices: [
      {
        id: 'support_nkrumah',
        label: 'We need to get the Africans to oppose this new government! (-$10)',
        cost: 10,
        effectsText: ['Will the people of the continent rally to your side?'],
        effects: {
          budgetDelta: -10,
          setFlags: ['nkrumah_fall_done'],
          conditionalOutcomeKey: 'nkrumah_support_roll',
        },
      },
      {
        id: 'dont_support_nkrumah',
        label: "It's too late to stop things in Ghana (prestige -50)",
        effectsText: ['Are you moving away from Pan-Africanism?'],
        aftermathTitle: 'THE FALL OF NKRUMAH',
        aftermathText: `It is too late to support Nkrumah's bid, and in truth, the backsliding into dictatorship had been quite an embarrassment for Pan-Africanists... <br>
There might be no chance of returning to Ghana, but at least Nkrumah has been named the honorary co-president of Guinea: a high honor indeed. <br>
Such is the fate of one of the great African leaders of our time: meanwhile, the new Ghanaian regime aligns itself towards the Western bloc.`,
        effects: {
          prestigeDelta: -50,
          thirdWorldDelta: -1,
          setFlags: ['nkrumah_fall_done'],
          countryUpdates: [
            {
              countryId: 'ghana',
              bloc: 'USA_SPHERE',
              government: 'Dictatorship',
              relationDelta: -30,
              stabilityDelta: 2,
            },
          ],
        },
      },
    ],
  },

  // EVT MAY REVOLUTION, MAY 1966
  {
    id: 'evt_may_revolution_sudan',
    title: 'THE MAY REVOLUTION',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1966,
    triggerMonth: 5,
    requiresFlags: ['far_formed'],
    forbidsFlags: ['may_revolution_sudan_done'],
    forbidsProtectorates: ['sudan'],
    description: `The situation in Sudan is rapidly degenerating: between a civil war in the south, a cycle of coups and civilian governments, and finally the Arab nationalist wave caused by the formation of the FAR, the country is cracking. <br>
It is in this anarchaic state that Colonel Jaafar Nimeiry and his Free Officers organization, inspired by the Egyptian and Libyan revolutions, launched a military coup to depose the unstable government. <br>
The Khartoum garrison under his command revolted and took over the capital city: resistance to the coup quickly melted away. <br>
Nimeiry sets up a National Revolutionary Command Council to govern the country; its programs and policies take a socialist and pan-Arabist line, including nationalizations, land reform, and a negotiated ending to the civil war. <br>
We have recognized the new Sudanese government: let us hope that our countries' friendship shall last forever!`,
    choices: [
      {
        id: 'may_revolution_ok',
        label: 'The Arab homeland is embracing revolution! (prestige +75)',
        effectsText: ['Day by day, our victories grow'],
        aftermathTitle: 'THE MAY REVOLUTION',
        aftermathText: `Paranoia grips the Maghreb as governments from Monastir to Marrakesh fear that they may be the next to be engulfed by the inexorable storm of Arabism. <br> <br>

---> Prestige +75 and popularity +1 <br>
---> Sudan becomes a dictatorship aligned on Egypt; stability +3 <br>
---> The Sudanese guerrillas gain the 'wait and see' trait <br>
---> Tunisia, Algeria, Morocco, Mauritania (if they have bad relations with you) gain the 'paranoia' trait`,
        effects: {
          prestigeDelta: 75,
          popularityDelta: 1,
          setFlags: ['may_revolution_sudan_done', 'sudan_war_ongoing'],
          conditionalOutcomeKey: 'may_revolution_effects',
          countryUpdates: [
            {
              countryId: 'sudan',
              government: 'Dictatorship',
              bloc: 'NON_ALIGNED',
              inEgyptSphere: true,
              relationDelta: 45,
              stabilityDelta: 3,
            },
          ],
        },
      },
    ],
  },

  // EVT SUDANESE SPIRAL, July 1966
  {
    id: 'evt_sudanese_spiral',
    title: 'THE SUDANESE SPIRAL',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1966,
    triggerMonth: 7,
    requiresFlags: ['may_revolution_sudan_done'],
    forbidsFlags: ['sudanese_spiral_decided'],
    description: `The Sudanese government has long been battling separatists in the south of the country: Southern discontent with percieved Arab northern domination and oppression has led to a fiery conflict. <br>
There was real hope that the war would end with the recent coup and a resumption of negotiations, but it seems that things have broken down... <br>
A troop surge in affected regions is beginning, and the Sudanese government is determined to solve the southern problem once and for all! <br>
With that in mind, Sudan is asking us to station troops in the north of the country. <br>
We will not engage in battle with the Anyanya; our orders would simply be to garrison North Sudan in order to free up Sudanese troops for the south.`,
    choices: [
      {
        id: 'sudan_war_join',
        label: "Let's help our Sudanese friends! (prestige +50/$5)",
        effectsText: ['Goodbye my darling, hello to Sudan!'],
        aftermathTitle: 'THE SUDANESE SPIRAL',
        aftermathText: `Several formations of Arab troops have stationed in the north of Sudan; the Sudanese garrisons in those areas can then proceed on to the south of the country to deal with the insurgency. <br>
Unfortunately, the new Sudanese government is decried by the Southerners as another example of Arab imperialism and colonization: the stationing of our men has only fueled their arguments. <br>
Sudan is beset on all sides by threats: the Anyanya separatists in the south, and scattered resistance to the coup in the north. <br>
Hopefully, when all is said and done, the country will be able to make it out of this in one piece. <br> <br>

---> Sudan will be split into two as long as Anyanya exists <br>
---> 5 Egyptian troops in North Sudan while half of Sudan's armed forces are sent to the south of the country <br>
---> Prestige +50, and relations with Sudan +3 <br>
---> Prestige points value of North and South Sudan +5
---> Anyanya gains popular support`,
        effects: {
          prestigeDelta: 50,
          budgetDelta: 5,
          setFlags: ['sudanese_spiral_decided', 'sudan_war_intervened', 'sudan_troops_north'],
          conditionalOutcomeKey: 'sudan_spiral_join_effects',
          countryUpdates: [{ countryId: 'sudan', relationDelta: 45, prestigeValueDelta: 5 }],
        },
      },
      {
        id: 'sudan_war_dont_join',
        label: "There's no need to rush into this (prestige -25)",
        effectsText: ['Maybe, but the Sudanese were expecting more: prestige decreases'],
        aftermathTitle: 'THE SUDANESE SPIRAL',
        aftermathText: `We cannot get carried away in Sudan and we have no resources to spare to help them. <br>
President Nimeiry has expressed a deep disappointment at having to prosecute the war on his own. <br>
Still, a military garrison could quickly turn into a fully-fledged intervention - we made the right choice here.`,
        effects: {
          prestigeDelta: -25,
          setFlags: ['sudanese_spiral_decided'],
          conditionalOutcomeKey: 'sudan_spiral_skip_effects',
          countryUpdates: [{ countryId: 'sudan', relationDelta: -30 }],
        },
      },
    ],
  },

  // EVT LIBYAN SUGGESTION, February 1967
  {
    id: 'evt_libyan_suggestion',
    title: 'A LIBYAN SUGGESTION',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 2,
    requiresFlags: ['gaddafi_kept', 'syria_baath_independent'],
    forbidsFlags: ['libyan_suggestion_done'],
    forbidsDefenseTreaties: ['syria'],
    description: `The governor of Libya Muammar Gaddafi notices our waning commitment to Middle Eastern politics - and is fully against it! <br>
He has hatched a plan to get back into the Middle Eastern game again: <br>
The threat of Israel to the Arab countries is well-known, and many in the area are seeking our leadership once more. <br>
Syria, once a bastion of reaction and anti-Nasserism, recently had its government overthrown in a Ba'ath coup - thus, the stars have aligned to conclude an alliance with Damascus. <br>
One day, Gaddafi says, Syria may even rejoin our Federation of Arab Republics as an equal partner. <br>
However... can we really trust the Syrians? They have betrayed us once before, and their radical and aggressive Ba'ath government may be more of a liability than an asset.`,
    choices: [
      {
        id: 'libyan_suggestion_accept',
        label: 'Gaddafi is right: we need to return to the Middle East (prestige +50)',
        effectsText: [
          'A defense agreement is concluded with Syria and Iraq shifts back into your sphere of influence, will necessarily antagonize several countries in the region',
        ],
        aftermathTitle: 'A LIBYAN SUGGESTION',
        aftermathText: `It came as a great surprise for many when Nasser and the Syrian government announced a defensive alliance! <br>
Finally, Syria is no longer alone in its struggle against Zionism and imperialism - much to the delight of the jubilant crowds across the our two nations. <br>
The reactionary Middle Eastern regimes, having taken for granted our departure, are scrambling to contain the wave of Nasserist and pan-Arabist agitation. <br>
Iraq's government in particular is greatly angered - in one move we have undercut their claims to Middle Eastern leadership. <br>
However, there is one worrying cloud that hangs over the celebrations: complete silence from Israel. <br> <br>

---> Defense agreements are signed with Syria and relations with Syria +3 <br>
---> Popularity of Nasser +5 <br>
---> Iraq, Saudi Arabia, Israel, Lebanon, and Jordan are antagonized: relations -1 <br>
---> Iraq returns to your sphere of influence <br>
---> Your foreign policy shifts back to 'Pan-Arabism'`,
        effects: {
          prestigeDelta: 50,
          popularityDelta: 5,
          foreignPolicy: 'pan_arabism',
          setFlags: ['libyan_suggestion_done', 'returned_mideast_via_gaddafi'],
          clearFlags: ['pan_african_pivot'],
          countryUpdates: [
            { countryId: 'syria', hasDefenseTreaty: true, relationDelta: 45 },
            { countryId: 'iraq', inEgyptSphere: true, relationDelta: -15 },
            { countryId: 'saudi', relationDelta: -15 },
            { countryId: 'israel', relationDelta: -15 },
            { countryId: 'lebanon', relationDelta: -15 },
            { countryId: 'jordan', relationDelta: -15 },
          ],
        },
      },
      {
        id: 'libyan_suggestion_reject',
        label: 'After all the Syrians have done?',
        effectsText: ['Syria has given us nothing but tears'],
        aftermathTitle: 'A LIBYAN SUGGESTION',
        aftermathText: `A lasting military alliance with the Syrians? The same Syrians that caused the Arab dream to fall? <br>
That will not be happening any time soon! <br>
We may have common interests against Israel, but apart from that we could not be any more different from the radical and Marxist-oriented Ba'ath regime. <br>
In the end, the fateful decision to focus on Africa was the correct one.`,
        effects: {
          setFlags: ['libyan_suggestion_done', 'rejected_libyan_suggestion'],
        },
      },
    ],
  },

  // EVT LIBYAN OIL, April 1967
  {
    id: 'evt_libyan_oil',
    title: 'ALL THE OIL IN LIBYA',
    imageVariant: 'oil',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 4,
    requiresProtectorates: ['libya'],
    forbidsFlags: ['libyan_oil_done'],
    description: `Libya's unification with Egypt into the FAR has not stopped the development and exploitation of its oil wealth, on the contrary... <br>
The great fields of black gold across the desert have given us a steady stream of revenue that increases by the month. <br>
More new deposits are always being found and it may be time to start looking offshore for possible sites. <br>
Combine this with steadily growing oil prices and you have a recipe for giant stacks of cash!`,
    choices: [
      {
        id: 'libya_oil_ok',
        label: 'Now, what to do with all this money... (+$5/turn)',
        effectsText: ["Our coffers are flooded and our pipelines are full, it's the good life!"],
        effects: {
          oilIncomeDelta: 5,
          setFlags: ['libyan_oil_done'],
          conditionalOutcomeKey: 'libyan_oil_upgrade',
          countryUpdates: [{ countryId: 'libya', neglectDelta: -3 }],
        },
      },
    ],
  },
];
