import {
  EconomicPolicyId,
  ForeignPolicyId,
  PolicyDefinition,
  RnDProject,
  SocietyPolicyId,
} from '../types/game';

export const FOREIGN_POLICIES: PolicyDefinition<ForeignPolicyId>[] = [
  {
    id: 'non_interference',
    track: 'foreign',
    title: 'STRICT NON-INTERFERENCE',
    description:
      'We do not seek to interfere with anybody, and we do not expect to be interfered with either. <br>\n---> Arms race spendings: -$10/turn <br>\n---> Malus to diplomatic actions: -3 <br>\n---> Malus to subversive actions: -3',
    effectsSummary: [],
    monthlyCostDelta: -10,
    baseSwitchCost: 150,
    removalCooldownMonths: 12,
  },
  {
    id: 'positive_neutralism',
    track: 'foreign',
    title: 'POSITIVE NEUTRALISM',
    description:
      'Let us avoid foreign entanglements and push for friendship and cooperation between the two blocs. <br>\n---> Bonus to diplomatic actions with non-aligned and third-world countries: +1 <br>\n---> Yearly Third World score: +1',
    effectsSummary: [],
    monthlyCostDelta: 0,
    baseSwitchCost: 150,
    removalCooldownMonths: 12,
  },
  {
    id: 'aggressive_anti_imperialism',
    track: 'foreign',
    title: 'AGGRESSIVE ANTI-IMPERIALISM',
    description:
      'The imperialists will never be satisfied or satiated by concessions. We must push onwards and destroy them! <br>\nThis policy is locked if your Third-World score is below -5. <br>\n---> Bonus to diplomatic actions with non-aligned and third-world countries: +3 <br>\n---> Bonus to subversive actions in colonies and protectorates: +3 <br>\n---> Bonus to subversive actions in general: +1 <br>\n---> Yearly Third World score: +3 <br>\n---> Arms race spendings: +$5/turn <br>\n---> DEFCON -1 if you have nuclear weapons <br>\n---> Bonus to nuclear R&D <br>\n---> The USA will be much more hostile to you <br>\n---> The USSR will be slightly more hostile to you',
    effectsSummary: [],
    monthlyCostDelta: 5,
    baseSwitchCost: 150,
    removalCooldownMonths: 12,
  },
  {
    id: 'pan_arabism',
    track: 'foreign',
    title: 'PAN-ARABISM',
    description:
      'The Arab people must unite to defend against the evils of colonialism, imperialism, and Zionism. <br>\nAs long as Nasser is your leader or your country is an Arab Union, you will be able to switch here for only 100 prestige. <br>\n---> Bonus to diplomatic actions with Arab countries: +1 <br>\n---> Bonus to subversive actions with Arab countries: +2',
    effectsSummary: [],
    monthlyCostDelta: 0,
    baseSwitchCost: 100,
    removalCooldownMonths: 12,
  },
  {
    id: 'pan_africanism',
    track: 'foreign',
    title: 'PAN-AFRICANISM',
    description:
      'As the Arab World is proving less receptive to our diplomatic overtures, perhaps it may be time for a change in course. We will assume the mantle of leader of the Africans and push for a united continent. <br>\nIf either you chose to walk a different path or the African Union has been created, you will be able to switch here for only 100 prestige. <br>\n---> Bonus to diplomatic actions with African countries: +1 <br>\n---> Bonus to subversive actions with African countries: +2 <br>\n---> It is now possible to create pan-African guerrillas',
    effectsSummary: [],
    monthlyCostDelta: 0,
    baseSwitchCost: 150,
    removalCooldownMonths: 12,
  },
  {
    id: 'pro_soviet',
    track: 'foreign',
    title: 'PRO-SOVIET ALIGNMENT',
    description:
      "We are the standard-bearer of Arab socialism and the bulwark against Western imperialism. Let us move closer to the USSR. <br>\nThis policy is locked if you chose a pro-American alignment: move away from that first! <br>\n---> Bonus to diplomatic actions in the Soviet bloc: +1 <br>\n---> No restrictions to signing defense treaties with people's republics <br>\n---> Gradually increases economic development due to Soviet investments in heavy industry <br>\n(this synergizes well with the Heavy Industry economic policy) <br>\n---> Your military will be more effective due to Soviet arms and advisors <br>\n---> The USSR will be less hostile to you <br>\n---> The USA will be more hostile to you <br>\n---> Yearly Third World score: -1",
    effectsSummary: [],
    monthlyCostDelta: 0,
    baseSwitchCost: 150,
    removalCooldownMonths: 12,
  },
  {
    id: 'pro_american',
    track: 'foreign',
    title: 'PRO-AMERICAN ALIGNMENT',
    description:
      'We are the vanguard of the Arab World and the bulwark against godless Soviet communism. Let us move closer to the USA. <br>\nThis policy is locked if you chose a pro-Soviet alignment: move away from that first! <br>\n---> Bonus to diplomatic actions in the American bloc: +1 <br>\n---> Malus to diplomatic actions with non-aligned countries: -1 <br>\n---> Increases economic development due to American investments <br>\n(this synergizes well with the Light Industry or Infitah economic policies) <br>\n---> The USA will be less hostile to you <br>\n---> The USSR will be more hostile to you <br>\n---> Yearly Third World score: -1',
    effectsSummary: [],
    monthlyCostDelta: 0,
    baseSwitchCost: 150,
    removalCooldownMonths: 12,
  },
];

export const SOCIETY_POLICIES: PolicyDefinition<SocietyPolicyId>[] = [
  {
    id: 'militarized_society',
    track: 'society',
    title: 'MILITARIZED SOCIETY',
    description:
      'The Army is the guardian of the people and the shield against imperialism. We must always maintain a war footing and never let down our guard. <br>\nSwitching to this policy will only cost 100 prestige. <br>\n---> Arms race spendings: +$5/turn <br>\n---> Your military will be more effective <br>\n---> Yearly popularity: -1',
    effectsSummary: [],
    monthlyCostDelta: 5,
    baseSwitchCost: 100,
    removalCooldownMonths: 12,
  },
  {
    id: 'popular_mobilization',
    track: 'society',
    title: 'POPULAR MOBILIZATION',
    description:
      'The people of Egypt and the Arab World must unite as one and bring down their oppressors! <br>\n---> Immediate decrease in relations with Arab countries <br>\n---> Bonus to subversive actions within your sphere of influence: +2 <br>\n---> Bonus to subversive actions within the Arab world: +1 <br>\n---> Malus to diplomatic actions within your sphere of influence: -2\n---> Malus to diplomatic actions within the Arab world: -1',
    effectsSummary: [],
    monthlyCostDelta: 0,
    baseSwitchCost: 150,
    removalCooldownMonths: 12,
  },
  {
    id: 'garden_of_socialism',
    track: 'society',
    title: 'GARDEN OF SOCIALISM',
    description:
      "Let us move forward in building socialism for our Motherland of heroes, scholars, and workers. A green orchard is blooming amidst the harsh desert! <br>\n---> Social spendings: +$5/turn <br>\n---> Yearly popularity: +3 <br>\n---> Bonus to diplomatic actions with people's republics: +1 <br>\n---> The USSR will be slightly less hostile to you <br>\n---> The USA will be slightly more hostile to you",
    effectsSummary: [],
    monthlyCostDelta: 5,
    baseSwitchCost: 150,
    removalCooldownMonths: 12,
  },
  {
    id: 'pharaonic_projects',
    track: 'society',
    title: 'PHARAONIC PROJECTS',
    description:
      'The whole of society will be mobilized to complete grander and grander construction works. These wonders of engineering will shine throughout the centuries as a testament to our prowess! <br>\nSwitching to this policy will only cost 100 prestige. <br>\n---> Industrial spendings: +$5/turn <br>\n---> Mega-projects such as the Aswan Dam will progress faster <br>\n---> Bonus to development from economic aid',
    effectsSummary: [],
    monthlyCostDelta: 5,
    baseSwitchCost: 100,
    removalCooldownMonths: 12,
  },
  {
    id: 'islamist_concessions',
    track: 'society',
    title: 'CONCESSIONS TO ISLAMISTS',
    description:
      'With the rise of political Islam, perhaps it may be time to adopt a more concillatory attitude towards the Muslim Brotherhood. We can start by releasing political prisoners and adopting a more conservative stance on societal issues. <br>\nTime will tell if this will be enough... <br>\n---> Muslim Brotherhood opposition: +10 <br>\n---> Social spendings: -$5/turn <br>\n---> Corruption: -$5 <br>\n---> Yearly popularity: -2 <br>\n---> The Muslim Brotherhood will not cause troubles <br>\n---> You will receive no penalty to subverting countries influenced by the Radical Islam opposition',
    effectsSummary: [],
    monthlyCostDelta: -5,
    baseSwitchCost: 300,
    removalCooldownMonths: 12,
  },
  {
    id: 'military_deep_state',
    track: 'society',
    title: 'MILITARY DEEP STATE',
    description:
      'The consistent prioritization of military over civilian affairs has led to the emergence of a pervasive deep state network of corrupt generals, bureaucrats, and Mukhabarat agents. They have become entrenched in all aspects of society: <br>\nGetting these generals back into their barracks will not be an easy task. <br> <br>\n\nIt will cost 500 prestige and 24 turns to get rid of this policy. <br>\n---> Corruption: +$5\n---> Arms race spendings: +$5/turn <br>\n---> Your military will be much less effective <br>\n---> Muslim Brotherhood opposition will be suppressed (-5)\n---> On the bright side, you get a free intelligence agency action!',
    effectsSummary: [],
    monthlyCostDelta: 10,
    baseSwitchCost: 500,
    removalCooldownMonths: 24,
  },
  {
    id: 'dying_dream',
    track: 'society',
    title: 'DYING DREAM',
    description:
      'The dream of unity is dying. <br>\nWherever one goes, there seems to be no way forward, no way out of the hole that we have now found ourselves in. The hollow promises of Pan-Arabism mean nothing anymore, as Cairo descends into a stupor and posters of the President are silently cursed. <br>\nCan we really get the people to believe again? <br>\n\nIt will cost 500 prestige and 24 turns to get rid of this policy. <br>\n---> Yearly popularity: -5 <br>\n---> Malus to subversive actions in the Arab World: -3 <br>\n---> Increases Muslim Brotherhood opposition (+3)',
    effectsSummary: [],
    monthlyCostDelta: 0,
    baseSwitchCost: 500,
    removalCooldownMonths: 24,
  },
];

export const ECONOMIC_POLICIES: PolicyDefinition<EconomicPolicyId>[] = [
  {
    id: 'land_redistribution',
    track: 'economic',
    title: 'LAND REDISTRIBUTION',
    description:
      'The people are the masters of the land, and it is high time they take control of what belongs to them. <br>\n---> Slowly increases economic development over time <br>\n---> Yearly popularity: +4 <br>\n---> Agricultural spendings: +$5/turn',
    effectsSummary: [],
    monthlyCostDelta: 5,
    baseSwitchCost: 150,
    removalCooldownMonths: 12,
  },
  {
    id: 'heavy_industry',
    track: 'economic',
    title: 'HEAVY INDUSTRIALIZATION',
    description:
      'Iron, steel, and automobiles move the world, and it is time for us to do the same. <br>\nThe only way for us to progress is to fire up the forges of industry and produce the heavy machinery and materials we need to make us truly self-sufficient and independent of foreign interests.  <br>\n---> Industrial spendings: +$10/turn <br>\n---> Increases economic development over time <br>\n(the rate is increased further if you chose a pro-Soviet alignment) <br>\n---> Certain industry-related mega-projects will complete faster',
    effectsSummary: [],
    monthlyCostDelta: 10,
    baseSwitchCost: 150,
    removalCooldownMonths: 12,
  },
  {
    id: 'light_industry',
    track: 'economic',
    title: 'LIGHT INDUSTRIALIZATION',
    description:
      'Heavy industries are useless if we have not built the prerequisite light industries. We must prioritize the needs of our people first - consumer goods, foodstuffs, and textiles are key. <br>\n---> Industrial spendings: +$5/turn\n---> Slowly increases economic development over time <br>\n(the rate is increased further if you chose a pro-American alignment)',
    effectsSummary: [],
    monthlyCostDelta: 5,
    baseSwitchCost: 150,
    removalCooldownMonths: 12,
  },
  {
    id: 'infitah',
    track: 'economic',
    title: 'INFITAH',
    description:
      "The State has strangled the people's initiative for too long. Let us cut the waste, open the doors to the world, and let investors and enterpreneurship take care of the rest. <br>\n---> Industrial spendings: -$10/turn <br>\n---> Agricultural spendings: -$5/turn <br>\n---> Corruption: +$5 <br>\n---> Yearly popularity: -3 <br>\n---> Rapidly increases economic development over time <br>\n(the rate is increased further if you chose a pro-American alignment)",
    effectsSummary: [],
    monthlyCostDelta: -10,
    baseSwitchCost: 150,
    removalCooldownMonths: 12,
  },
  {
    id: 'extractive_economy',
    track: 'economic',
    title: 'EXTRACTIVE ECONOMY',
    description:
      'We are blessed with oil and gas, why not use it? <br>\n"My grandfather rode a camel, my father rode a camel, I drive a Mercedes, my son drives a Land Rover, his son will drive a Land Rover, but his son will ride a camel." <br>\n<i>- Sheikh Rashid bin Saeed Al Maktoum of Dubai</i> <br>\nLocked until you control at least 2 oil-producing regions! <br>\n---> Budget: +$20/turn\n---> Corruption: +$5\n---> Oil-producing areas of the Arab Union will slowly develop their economy over time <br>\n---> Your national economy will not develop!',
    effectsSummary: [],
    monthlyCostDelta: -15,
    baseSwitchCost: 150,
    removalCooldownMonths: 12,
  },
  {
    id: 'economic_stagnation',
    track: 'economic',
    title: 'ECONOMIC STAGNATION',
    description:
      "The nation is no longer growing like it used to. Whether due to a faulty industrial policy, a crippling defeat, an overbearing military, or a combination of all of the above, we are mired in stagnation. The great cities of the nation are degenerating into slums as the country's best economists struggle to find a way out of the desert.  <br>\nKickstarting the economy again will not be an easy task. <br> <br>\n\nIt will cost 500 prestige and 24 turns to get rid of this policy. <br>\n---> Yearly popularity: -5 <br>\n---> Muslim Brotherhood opposition increases (+5) <br>\n---> Your national economy will not develop!",
    effectsSummary: [],
    monthlyCostDelta: 0,
    baseSwitchCost: 500,
    removalCooldownMonths: 24,
  },
];

export const INITIAL_RND_PROJECTS: RnDProject[] = [
  {
    id: 'aswan_dam',
    title: 'Aswan Dam',
    description:
      'Due to the aid from the superpowers, we have secured additional funding! <br>\n--> Third World score -1 <br>\n--> +$5/turn <br>\n--> The \'Pharaonic Projects\' society policy unlocks <br>\n--> A new project appears in R&D (you are expected to use the extra $5 on the dam!) <br>\n--> If you do not fund the dam there will be consequences for your popularity: the government cannot fulfill its promises!',
    progress: 0,
    monthlyCost: 5,
    active: false,
    unlocked: false,
    completed: false,
    prestigeReward: 500,
  },
  {
    id: 'arab_nukes',
    title: 'Arab Nuclear Program (Inshas)',
    description:
      'Back in 1961, our first nuclear reactor (ETRR-1) was built with Soviet assistance, and Nasser is now contacting the Soviets asking for help in advancing our nuclear research. <br>\nOur nation\'s best nuclear scientists and experts are working day and night to create the ultimate weapon: very soon, the Arabs will have the bomb!',
    progress: 0,
    monthlyCost: 10,
    active: false,
    unlocked: false,
    completed: false,
    prestigeReward: 350,
  },
  {
    id: 'qattara_canal',
    title: 'Qattara Project',
    description:
      'German engineer Friedrich Bessler has proposed a grandiose scheme: the digging of a canal from the Mediterranean Sea to the below-sea-level Qattara Depression in order to generate hydroelectricity. <br>\nPrestige when reached: 500',
    progress: 0,
    monthlyCost: 10,
    active: false,
    unlocked: false,
    completed: false,
    prestigeReward: 500,
  },
  {
    id: 'dubai_socialist_city',
    title: 'Dubai Socialist City',
    description:
      "Completing this project will not only grant prestige, but also increase your monthly budget by 5, your popularity by 10, and increase the UGR's wealth by one level while setting its Neglect to 0.<br>\nThis project is only available as long as the United Gulf Republics are part of the UAR. <br>\nPrestige when reached: 200",
    progress: 0,
    monthlyCost: 5,
    active: false,
    unlocked: false,
    completed: false,
    prestigeReward: 200,
  },
  {
    id: 'gulf_causeway',
    title: 'Gulf Causeway',
    description:
      'Completing this project will not only grant prestige, but also grants 10 popularity, 50 development points to both Arabia and Qatar, increase their stability by 1 and decrease their neglect by 30.<br>\nThis project is only available as long as both Arabia and Qatar are part of the UAR. <br>\nPrestige when reached: 500',
    progress: 0,
    monthlyCost: 5,
    active: false,
    unlocked: false,
    completed: false,
    prestigeReward: 500,
  },
  {
    id: 'gulf_causeway_abridged',
    title: 'Gamal Abdel Nasser Causeway',
    description:
      "Completing this project will not only grant prestige, but also grants 5 popularity, 25 development points to both Arabia and Qatar, increase their stability by 1 and decrease their neglect by 15.<br>\nThis project is only available as long as both Arabia and Qatar are part of the UAR. <br> <br>\n\nPrestige when reached: 200 <br> <br>\n\nThis R&D's progress will be slower before: 1982 <br>\nThis R&D's progress will be faster after: 1986",
    progress: 0,
    monthlyCost: 5,
    active: false,
    unlocked: false,
    completed: false,
    prestigeReward: 200,
  },
  {
    id: 'al_wahda_bridge',
    title: 'Al-Wahda Bridge',
    description:
      "Completing this project will not only grant prestige, but also grants 10 popularity and 15 development points in both Egypt and Arabia, as well as decreasing Arabia's neglect by 15. <br>\nThis project is only available as long as Arabia is part of the UAR. <br>\nPrestige when reached: 300",
    progress: 0,
    monthlyCost: 5,
    active: false,
    unlocked: false,
    completed: false,
    prestigeReward: 300,
  },
  {
    id: 'jubail_yanbu',
    title: 'Jubail and Yanbu Industrial Cities',
    description:
      "Completing this project will not only grant prestige, but also increase your monthly budget by 10, your popularity by 5, and increase Arabia's wealth by one level as well as decrease its neglect by 30.<br>\nThis project is only available as long as Arabia part of the UAR. <br>\nPrestige when reached: 100",
    progress: 0,
    monthlyCost: 5,
    active: false,
    unlocked: false,
    completed: false,
    prestigeReward: 100,
  },
  {
    id: 'sudan_nile_canal',
    title: 'Nile Canal',
    description:
      "This grand project will divert the Nile's course to bypass the Sudd swamps, granting increased water flows to the North and Egypt and allowing uninterrupted riverine navigation all the way to Khartoum. <br>\nCompleting this project will not only grant prestige, but also increase your popularity by 5, increase your economic development by 10 points, grant 25 economic development points to Sudan and decrease its neglect by 20 points. <br>\nThis project is only available as long as (south) Sudan is part of the UAR. <br>\nKeep in mind that, as with any large-scale engineering project, the environment may be affected in unexpected ways. <br>\nPrestige when reached: 150",
    progress: 0,
    monthlyCost: 5,
    active: false,
    unlocked: false,
    completed: false,
    prestigeReward: 150,
  },
];
