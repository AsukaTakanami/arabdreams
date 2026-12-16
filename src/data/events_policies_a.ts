import { HistoricalEvent } from '../types/game';

export const POLICY_EVENTS_A: HistoricalEvent[] = [
  // Policy Evt 1: Five Year Plan, July 1960
  {
    id: 'evt_five_year_plan_1',
    title: 'THE FIRST FIVE-YEAR PLAN',
    imageVariant: 'briefing',
    triggerYear: 1960,
    triggerMonth: 7,
    forbidsFlags: ['five_year_1_done'],
    description:
      "The Ministry of Planning has prepared a framework for the nation's first Five-Year Plan. <br>\nIt is finally time to bring our country's industrial policy in a unified direction! <br>\nMany in the government, as well as Soviet experts, are advising investments in heavy industries. <br>\nHowever, there are always pockets of dissent, which are instead advocating for the development of the light industries. <br>\nThis is an important decision and will determine the nation's trajectory for the next five years: what should we choose?",
    choices: [
      {
        id: 'fyp1_heavy',
        label: 'Let us invest in heavy industry (prestige +100)',
        effectsText: [
          'Your economic policy shifts to Heavy Industrialization, and you will be penalized for shifting to another policy for a period of five years (Historical choice)',
        ],
        aftermathTitle: 'THE FIRST FIVE-YEAR PLAN',
        aftermathText:
          "Major construction works are beginning in order to upgrade the steel and cement production facilities at Helwan. <br>\nWe have also set up 'El-Nasr' a new state-owned automobile company, and its prerequisite factories. <br>\nChemicals and fertilizers are receiving new investments to support the agrarian economy. <br>\nInfrastructure is also being modernized and work on the Aswan Dam progresses at a feverish pace. <br>\nThe First Five-Year Plan is envisioned to double heavy industrial output: soon enough, we will become self-sufficient and totally independent of foreign imports! <br> <br>\n\n---> Your economic policy shifts to 'Heavy Industrialization' <br>\n---> Economic development +10 <br>\n---> Aswan Dam progress +5% <br>\n---> Switching economic policies will cost 100 extra prestige",
        effects: {
          prestigeDelta: 100,
          developmentDelta: 10,
          economicPolicy: 'heavy_industry',
          setFlags: ['five_year_1_done', 'five_year_plan_penalty'],
          clearFlags: ['five_year_plan_discount'],
          conditionalOutcomeKey: 'five_year_aswan_boost',
        },
      },
      {
        id: 'fyp1_light',
        label: 'Our attention must be on light industry (prestige +50)',
        effectsText: [
          'Your economic policy shifts to Light Industrialization, and you will be penalized for shifting to another policy for a period of five years',
        ],
        aftermathTitle: 'THE FIRST FIVE-YEAR PLAN',
        aftermathText:
          'In the end, the dissidents won out: the decision was made to focus on light industry. <br>\nThe Misr Spinning and Weaving textile company was nationalized and its facilities in El Mahalla are receiving an expansion. <br>\nSugar-refining and dairy-processing industries are enjoying increased support from state-backed cooperatives, and new production methods are being introduced. <br>\nFactories for producing household items like soaps, ceramics, and glassware are springing up along the outskirts of Cairo. <br>\nThe entire society is breathing anew! <br> <br>\n\n---> Your economic policy shifts to \'Light Industrialization\' <br>\n---> Economic development +5 <br>\n---> Popularity +10 <br>\n---> Switching economic policies will cost 100 extra prestige',
        effects: {
          prestigeDelta: 50,
          developmentDelta: 5,
          popularityDelta: 10,
          economicPolicy: 'light_industry',
          setFlags: ['five_year_1_done', 'five_year_plan_penalty'],
          clearFlags: ['five_year_plan_discount'],
        },
      },
      {
        id: 'fyp1_abolish',
        label: 'Let us abolish the Ministry of Planning (prestige -50)',
        effectsText: [
          "It's better to keep our options open and remain flexible: you will have a discount to switching economic policies",
        ],
        aftermathTitle: 'NO MORE FIVE-YEAR PLANS!',
        aftermathText:
          "It was really a puzzling decision when President Nasser decided to dissolve the Ministry of Planning. <br>\nThe stated reason was that it was 'unneeded' to pursue Egypt's current economic goals. <br>\nBut - what <i>are</i> Egypt's economic goals? Nobody knows, as the economy seems to be flying by the seat of its pants. <br> <br>\n\n---> Switching economic policies will cost 100 less prestige",
        effects: {
          prestigeDelta: -50,
          setFlags: ['five_year_1_done', 'five_year_plan_discount'],
          clearFlags: ['five_year_plan_penalty'],
        },
      },
    ],
  },

  // Policy Evt 2: 2nd Five Year Plan, July 1965
  {
    id: 'evt_five_year_plan_2',
    title: 'THE SECOND FIVE-YEAR PLAN',
    imageVariant: 'briefing',
    triggerYear: 1965,
    triggerMonth: 7,
    requiresFlags: ['five_year_1_done'],
    forbidsFlags: ['five_year_2_done'],
    description:
      "The Ministry of Planning has prepared another framework for the nation's second Five-Year Plan. <br>\nIt is rather similar to the last one, only aiming to continue the achievements of the first. <br>\nOf course, there are always dissenters who say that we need a change in course. <br>\nWhat will be our direction for the next five years?",
    choices: [
      {
        id: 'fyp2_heavy',
        label: 'Let us invest in heavy industry (prestige +100)',
        effectsText: [
          'Your economic policy shifts to Heavy Industrialization, and you will be penalized for shifting to another policy for a period of five years',
        ],
        aftermathTitle: 'THE SECOND FIVE-YEAR PLAN',
        aftermathText:
          "What's on the menu for this Five-Year Plan? <br>\nFurther investments into the Helwan industrial complex, the Abu Zaabal chemical factories, and heavy mechanization of agriculture, as well as a faster pace on the Aswan Dam. <br>\nIf everything goes right, we can soon foresee a doubling of the gross national product over the 1960-1970 period. <br> <br>\n\n---> Your economic policy shifts to 'Heavy Industrialization' <br>\n---> Economic development +10 <br>\n---> Aswan Dam progress +5% <br>\n---> Switching economic policies will cost 100 extra prestige",
        effects: {
          prestigeDelta: 100,
          developmentDelta: 10,
          economicPolicy: 'heavy_industry',
          setFlags: ['five_year_2_done', 'five_year_plan_penalty'],
          clearFlags: ['five_year_plan_discount'],
          conditionalOutcomeKey: 'five_year_aswan_boost',
        },
      },
      {
        id: 'fyp2_light',
        label: 'Our attention must be on light industry (prestige +50)',
        effectsText: [
          'Your economic policy shifts to Light Industrialization, and you will be penalized for shifting to another policy for a period of five years',
        ],
        aftermathTitle: 'THE SECOND FIVE-YEAR PLAN',
        aftermathText:
          "What's on the menu for this Five-Year Plan? <br>\nFurther investments into the El Mahalla textile factories, the Kom Ombo sugar processing facilities, the El Nasr glass and crystal works, and small workshops and handicraft industries. <br>\nIf everything goes right, we can soon foresee a doubling of the gross national product over the 1960-1970 period. <br> <br>\n\n---> Your economic policy shifts to 'Light Industrialization' <br>\n---> Economic development +5 <br>\n---> Popularity +10 <br>\n---> Switching economic policies will cost 100 extra prestige",
        effects: {
          prestigeDelta: 50,
          developmentDelta: 5,
          popularityDelta: 10,
          economicPolicy: 'light_industry',
          setFlags: ['five_year_2_done', 'five_year_plan_penalty'],
          clearFlags: ['five_year_plan_discount'],
        },
      },
      {
        id: 'fyp2_annual',
        label: 'Let us scale back the plans to annual ones (prestige -100)',
        effectsText: ['You will have a discount to switching economic policies (Historical choice)'],
        aftermathTitle: 'THE SECOND FIVE-YEAR PLAN',
        aftermathText:
          'It was eventually decided that after facing difficulties in carrying out the First Plan, the Second Five-Year Plan would have to be scrapped. <br>\nInstead, it will be replaced by a series of annual plans, smaller in scope and scale and easier to achieve. <br>\nOf course, this is a major defeat for the disciples of socialist economic principles within the government. <br> <br>\n\n---> Switching economic policies will cost 100 less prestige',
        effects: {
          prestigeDelta: -100,
          setFlags: ['five_year_2_done', 'five_year_plan_discount'],
          clearFlags: ['five_year_plan_penalty'],
        },
      },
    ],
  },

  // Policy Evt 3: 3rd Five Year Plan, July 1970
  {
    id: 'evt_five_year_plan_3',
    title: 'THE THIRD FIVE-YEAR PLAN',
    imageVariant: 'briefing',
    triggerYear: 1970,
    triggerMonth: 7,
    requiresFlags: ['five_year_2_done'],
    forbidsEconomicPolicy: 'economic_stagnation',
    forbidsFlags: ['five_year_3_done'],
    description:
      'Another year, another plan... <br>\nThe new document prepared by the Ministry of Planning has all the usual goals, with all the usual detractors. <br>\nWhich direction should we take our economy in the new decade?',
    choices: [
      {
        id: 'fyp3_heavy',
        label: 'Heavy industry! (prestige +100)',
        effectsText: [
          'Your economic policy shifts to Heavy Industrialization, and you will be penalized for shifting to another policy for a period of five years',
        ],
        aftermathTitle: 'THE THIRD FIVE-YEAR PLAN',
        aftermathText:
          "What's on the menu for this Five-Year Plan? <br>\nFurther investments into the Helwan industrial complex, nitrate fertilizer plants and aluminum smelters at Aswan, and increased production of ammunition and weapons... <br>\nLet us continue moving forward! <br> <br>\n\n---> Your economic policy shifts to 'Heavy Industrialization' <br>\n---> Economic development +8 <br>\n---> Your military becomes slightly more effective (hey, you are making your own armaments now!) <br>\n---> Switching economic policies will cost 100 extra prestige",
        effects: {
          prestigeDelta: 100,
          developmentDelta: 8,
          militaryDelta: 1,
          economicPolicy: 'heavy_industry',
          setFlags: ['five_year_3_done', 'five_year_plan_penalty'],
          clearFlags: ['five_year_plan_discount'],
        },
      },
      {
        id: 'fyp3_light',
        label: 'Light industry! (prestige +50)',
        effectsText: [
          'Your economic policy shifts to Light Industrialization, and you will be penalized for shifting to another policy for a period of five years',
        ],
        aftermathTitle: 'THE THIRD FIVE-YEAR PLAN',
        aftermathText:
          "What's on the menu for this Five-Year Plan? <br>\nFurther investments into the El Mahalla textile factories, the TeleMisr radio and television plants, dairy and beverage production, cotton and sugar processing, and household goods industries... <br>\nLet us continue moving forward! <br> <br>\n\n---> Your economic policy shifts to 'Light Industrialization' <br>\n---> Economic development +6 <br>\n---> Popularity +10 <br>\n---> Switching economic policies will cost 100 extra prestige",
        effects: {
          prestigeDelta: 50,
          developmentDelta: 6,
          popularityDelta: 10,
          economicPolicy: 'light_industry',
          setFlags: ['five_year_3_done', 'five_year_plan_penalty'],
          clearFlags: ['five_year_plan_discount'],
        },
      },
      {
        id: 'fyp3_none',
        label: "We don't need any more plans! (prestige -75)",
        effectsText: ['You will have a discount to switching economic policies'],
        aftermathTitle: 'THE THIRD FIVE-YEAR PLAN',
        aftermathText:
          "The first two Plans were all well and good, but they belong to the past era. <br>\nNow that a new decade is upon us, we must adopt a new economic strategy. <br>\nLet's keep our options open and adapt to the world situation: eventually, something may come along... <br> <br>\n\n---> Switching economic policies will cost 100 less prestige",
        effects: {
          prestigeDelta: -75,
          setFlags: ['five_year_3_done', 'five_year_plan_discount'],
          clearFlags: ['five_year_plan_penalty'],
        },
      },
    ],
  },

  // Policy Event 4: Warning Sign! Kept Heavy Industrialization on for 6 years
  {
    id: 'evt_drowning_in_steel',
    title: 'DROWNING IN STEEL',
    imageVariant: 'oil',
    requiresEconomicPolicy: 'heavy_industry',
    minPolicyMonths: 72,
    forbidsFlags: ['drowning_in_steel_done', 'miracle_on_nile_shield'],
    description:
      'Our great factory complexes continue to churn out steel, armaments, fertilizers, chemicals, cars... <br>\nEverything, it seems, but basic household items. <br>\nEmpty store shelves are becoming a common sight in many outlying villages, forcing the people to travel to the cities to buy needed products. <br>\nThe plans may call for a rapid heavy industrial buildup, but it seems that we forgot to consider the costs of such a thing... <br>\nPerhaps it might be time for a change in course? <br> <br>\n\n---> Popularity -5 <br>\n---> Prestige +50 (look at all the steel you made!)',
    choices: [
      {
        id: 'drowning_in_steel_ok',
        label: 'Perhaps it might be time for a change in course?',
        effectsText: ['Popularity -5 · Prestige +50'],
        effects: {
          popularityDelta: -5,
          prestigeDelta: 50,
          setFlags: ['drowning_in_steel_done', 'drowning_in_steel_active'],
        },
      },
    ],
  },

  // Policy Event 5: Kept Heavy Industrialization on for 8 years
  {
    id: 'evt_drowned_in_steel',
    title: 'DROWNED IN STEEL',
    imageVariant: 'warroom',
    requiresEconomicPolicy: 'heavy_industry',
    minPolicyMonths: 96,
    forbidsFlags: ['drowned_in_steel_done', 'miracle_on_nile_shield'],
    description:
      'The factories are turning out record amounts of steel and cement! Industrial growth has more than doubled! We are on track to surpass the European economies and end our dependence on foreign imports! <br> <br>\n\nThat is what the Al-Ahram newspapers have as their headlines, but the reality is bleak: <br>\nWe are facing a severe lack of consumer goods, even in the cities, and a booming black market has taken hold. <br>\nThis is compounded by a seemingly unending rate of population growth. <br>\nMeanwhile, the budget is screaming: despite the attempts to wean ourselves off foreign imports, we are only growing more and more dependent on importing the raw materials we need to produce all the steel, cement, and machinery... <br>\nWe had to expand food and fuel subsidies to placate the people, but that will probably only delay a reckoning. <br>\nIs there any way out of the crisis we have now found ourselves in? <br> <br>\n\n---> Popularity -25 <br>\n---> Corruption and imports +$5 <br>\n---> The economy is now stagnating',
    choices: [
      {
        id: 'drowned_in_steel_ok',
        label: 'The economy descends into stagnation...',
        effectsText: ['Popularity -25 · Corruption +$5 · Imports +$5 · Policy shifts to Economic Stagnation'],
        effects: {
          popularityDelta: -25,
          corruptionDelta: 5,
          economicPolicy: 'economic_stagnation',
          setFlags: ['drowned_in_steel_done'],
          conditionalOutcomeKey: 'imports_plus_5',
        },
      },
    ],
  },

  // Policy Event 6: Left Light Industrialization on for 4 years
  {
    id: 'evt_light_growing',
    title: 'A GROWING BUSINESS',
    imageVariant: 'oil',
    requiresEconomicPolicy: 'light_industry',
    minPolicyMonths: 48,
    forbidsFlags: ['light_growing_done'],
    description:
      'Our great factory complexes continue to churn out textiles, foodstuffs, ceramics, furnitures, appliances... <br>\nAnd it is proving to be a very lucrative business! <br>\nThe shelves are stocked with consumer goods and many are living the good life, courtesy of our industrial policy. <br>\nWe are beginning to export our excess clothing, as Egyptian cotton is gaining worldwide renown. <br>\nThe economy is running and nothing seems to be able to stop it! <br> <br>\n\n---> Economic development +10 <br>\n---> Popularity +5 <br>\n---> Imports -$5',
    choices: [
      {
        id: 'light_growing_ok',
        label: 'Egyptian cotton conquers the world!',
        effectsText: ['Economic development +10 · Popularity +5 · Imports -$5'],
        effects: {
          developmentDelta: 10,
          popularityDelta: 5,
          setFlags: ['light_growing_done'],
          conditionalOutcomeKey: 'imports_minus_5',
        },
      },
    ],
  },

  // Policy Event 7: Left Light Industrialization on for 6 years
  {
    id: 'evt_new_challenger',
    title: 'A NEW CHALLENGER!',
    imageVariant: 'oil',
    requiresEconomicPolicy: 'light_industry',
    minPolicyMonths: 72,
    forbidsFlags: ['new_challenger_done'],
    description:
      "We thought we could rest on our laurels and profit from the export of our cotton products. <br>\nHowever, a new competitor has arisen... <br>\nPolyester! <br> <br>\n\nThis insidious synthetic fabric is rapidly gaining popularity in the trendy fashion boutiques of Europe and North America. <br>\nIt is durable and doesn't wrinkle, shrink, or require any ironing at all. <br>\nPolyester has the potential to hit our cotton exports like an atomic bomb: it is clear that we must do something about this - but what?",
    choices: [
      {
        id: 'new_challenger_polyester',
        label: 'We must set up polyester production facilities (-$5/turn and prestige -50)',
        effectsText: [
          "Your economic policy shifts to 'Heavy Industrialization'. The cotton producers will be devastated, but... that's life!",
        ],
        aftermathTitle: 'THE NEW CHALLENGER WELCOMED',
        aftermathText:
          'We cannot fight the flow of change, so we may as well embrace it. Polyester is the future, after all! <br>\nThe large-scale production of polyester is a daunting task and requires expertise in the petrochemical field: this is no longer a mere light industry. <br>\nThe first facilities are in the works - thankfully, polyester is a petroleum by-product, and we certainly have enough petroleum for that task. <br>\nAlthough the cotton producers will suffer (and will require some subsidies), we will be able to ensure our dominance of the clothing business for many more decades. <br>\nSome, however, warn that our light sectors may not be able to weather the shock of the sudden shift in investment. <br> <br>\n\n---> Prestige -50 <br>\n---> Your economic policy shifts to \'Heavy Industrialization\' <br>\n---> Oil-producing regions of the Arab Union will have their development increase by 5 (hey, we need to build those facilities somewhere!)',
        effects: {
          prestigeDelta: -50,
          economicPolicy: 'heavy_industry',
          setFlags: ['new_challenger_done', 'sugar_switched'],
        },
      },
      {
        id: 'new_challenger_other',
        label: 'Let us shift towards exporting other items (prestige -100)',
        effectsText: [
          "Will remain on the path of light industrialization. The cotton producers will be devastated, but... that's life!",
        ],
        aftermathTitle: 'THE NEW CHALLENGER VICTORIOUS',
        aftermathText:
          'We cannot fight the flow of change: that is the way of the world... <br>\nOur cotton producers will no doubt suffer (and require some subsidies), but other sectors of the economy are still booming. Who says we cannot export ceramics and furniture, for example! <br>\nWe are also attempting to get the cotton farmers to switch to planting sugar instead, although they are still reluctant to make the change. <br>\nAlthough we may have conceded the clothing business, the world is a big place and we can still find customers for our new goods. <br>\nIn the meantime, the rest of the light industrial base can grow and mature under our oversight. <br> <br>\n\n---> Prestige -100 <br>\n---> Popularity -5 <br>\n---> Economic development +5',
        effects: {
          prestigeDelta: -100,
          popularityDelta: -5,
          developmentDelta: 5,
          setFlags: ['new_challenger_done', 'sugar_switched'],
        },
      },
    ],
  },

  // Policy Event 8: Left Light Industrialization on for 8 years
  {
    id: 'evt_sugar_over_steel',
    title: 'SUGAR OVER STEEL',
    imageVariant: 'oil',
    requiresEconomicPolicy: 'light_industry',
    minPolicyMonths: 96,
    forbidsFlags: ['sugar_over_steel_done'],
    description:
      "Our export industries are reaching new heights and the shelves are stocked as ever. <br>\nWe have successfully managed to make 'Egyptian sugar' a product as famous as the old Egyptian cotton - and it will be very unlikely some synthetic chemical can replace sugar! <br>\nHowever, the heavy industrial sector is lagging behind: steel production at Helwan has reached new lows and many factories are plagued by inefficiency. <br>\nPerhaps it may be time to switch up our priorities? Soon enough, we could begin exporting cars instead of clothes, and steel instead of sugar...",
    choices: [
      {
        id: 'sugar_switch_heavy',
        label: "Let's switch gears! (-$5/turn and prestige +50)",
        effectsText: [
          "Your economic policy shifts to 'Heavy Industrialization', and your economic development increases",
        ],
        aftermathTitle: 'STEEL OVER SUGAR',
        aftermathText:
          "Our light industries are developed enough to survive and thrive without extensive state backing. <br>\nIt's time to turn our attention towards the struggling heavy industries: an investment in modernizing the facilities at Helwan is in order. <br>\nMany new projects are being planned, and a training program has begun to bring our factory workers, used to producing furniture and ceramics, up to speed. <br>\nSome are lamenting this change in priorities, but it must be made clear: we cannot be stuck exporting cheap trinkets forever! It is time for our own automobiles, our own chemicals and fertilizers, our own radios and televisions to take center stage. <br> <br>\n\n---> Economic development +10 <br>\n---> Prestige +50 <br>\n---> Your economic policy shifts to 'Heavy Industrialization'",
        effects: {
          developmentDelta: 10,
          prestigeDelta: 50,
          economicPolicy: 'heavy_industry',
          setFlags: ['sugar_over_steel_done', 'sugar_shifted_to_heavy'],
        },
      },
      {
        id: 'sugar_keep_light',
        label: 'We must maintain our chokehold on the export market! (prestige -100)',
        effectsText: [
          'Will remain on the path of light industrialization, but your heavy industries are going to suffer',
        ],
        aftermathTitle: 'SUGAR STILL OVER STEEL',
        aftermathText:
          'We are occupying a profitable niche: why change? <br>\nNew investments are always being made, but they are going to incremental production improvements rather than risky leaps into uncharted territory. <br>\nIt is predictable and stable, and it also works: our light industries are positively thriving! <br>\nMeanwhile, the Helwan Steelworks unfortunately had to lay off another batch of workers - never mind, they can surely find employment at the nearby furniture shops! <br> <br>\n\n---> Prestige -100 <br>\n---> Popularity -5 <br>\n---> Economic development +5 <br>\n---> The rate of economic development from the \'Light Industrialization\' policy will speed up, but negative minor events may occur',
        effects: {
          prestigeDelta: -100,
          popularityDelta: -5,
          developmentDelta: 5,
          setFlags: ['sugar_over_steel_done', 'light_fast_growth'],
        },
      },
      {
        id: 'sugar_infitah_sale',
        label:
          'Let us accept foreign investment and loosen government oversight to revitalize our heavy industries (prestige -200)',
        effectsText: ["Your economic policy shifts to 'Infitah'"],
        aftermathTitle: 'FIRE SALE',
        aftermathText:
          'There must surely be a way to fix our industry without resorting to more spending, right? <br>\nState-led management has unfortunately brought the heavy industries to the brink of ruin - but this is where foreign investments and private business can come in. <br>\nWe are now organizing a sweeping fire sale of the underperforming heavy industries: first to go are the Helwan Steelworks, which was sold to a German consortium. <br>\nMeanwhile, the El-Nasr automobile factory passed into the hands of one of the Free Officers. <br>\nThis is a godsend to our industrial sector: outside help will soon bring our industries back from the brink! <br>\nThe people unfortunately see this as an abandonment of the workers and the very foundations of the Revolution, and are rapidly losing faith in our leadership. <br>\nWell, something had to change... <br> <br>\n\n---> Prestige -200 (you sold out!) <br>\n---> Popularity -20 <br>\n---> +$50 for this turn <br>\n---> Relations improve with several wealthy capitalist countries <br>\n---> Your economic policy shifts to \'Infitah\'',
        effects: {
          prestigeDelta: -200,
          popularityDelta: -20,
          budgetDelta: 50,
          economicPolicy: 'infitah',
          setFlags: ['sugar_over_steel_done'],
          conditionalOutcomeKey: 'fire_sale_effects',
        },
      },
    ],
  },

  // Policy Event 9: 10 years Light Industrialization without shifting
  {
    id: 'evt_too_much_sugar',
    title: 'TOO MUCH SUGAR IS A BAD THING',
    imageVariant: 'warroom',
    requiresEconomicPolicy: 'light_industry',
    minPolicyMonths: 120,
    forbidsFlags: ['too_much_sugar_done', 'miracle_on_nile_shield'],
    description:
      "By many metrics, our industrial policy has been a spectacular success. <br>\nEgyptian sugar gets the world moving, and when they're not moving? They're sitting on Egyptian chairs and dining on Egyptian tables. <br>\nWhy, then, does our economy seem to inexorably slow down? <br> <br>\n\nThe Helwan Steelworks just announced its insolvency, and several heavy industries are barely producing anything anymore, only surviving off of government subsidies. <br>\nThe export markets are now saturated and new competitors to our sugar are arising in Brazil and India. <br>\nGross National Product has nearly flatlined, and if trends continue, will begin a slow decline by 1975... <br>\nIs there any way out of the crisis we have now found ourselves in? <br> <br>\n\n---> Prestige -100 <br>\n---> Economic development -5 <br>\n---> Social policies +$5 <br>\n---> The economy is now stagnating",
    choices: [
      {
        id: 'too_much_sugar_ok',
        label: 'The economy grinds to a halt...',
        effectsText: ['Prestige -100 · Development -5 · Social spending +$5 · Policy shifts to Economic Stagnation'],
        effects: {
          prestigeDelta: -100,
          developmentDelta: -5,
          socialSpendingsDelta: 5,
          economicPolicy: 'economic_stagnation',
          setFlags: ['too_much_sugar_done'],
        },
      },
    ],
  },

  // Policy Event 10: 4 years Heavy Industrialization after shifting at year 8 (12 years total)
  {
    id: 'evt_miracle_on_the_nile',
    title: 'THE MIRACLE ON THE NILE RIVER',
    imageVariant: 'briefing',
    requiresEconomicPolicy: 'heavy_industry',
    requiresFlags: ['sugar_shifted_to_heavy'],
    minPolicyMonths: 48,
    forbidsFlags: ['miracle_on_nile_done'],
    description:
      'Our economists are clear: we are in the midst of an unprecedented era of growth. <br>\nThe light industrial sector has seemingly taken its deprioritization in stride: after all, people still eat sugar and wear cotton. <br>\nMeanwhile, our investments in the heavy industries has resulted in a veritable boom! <br>\nWe are now churning out steel and petrochemicals in record amounts, and the El Nasr cars, although still uncompetitive abroad, are the pride of the Arab people. <br>\nThere is nowhere to go but upwards and success is seemingly found everywhere we invest: we can perhaps begin to make strides in the fields of consumer electronics (radio, television), pharmaceuticals, or shipbuilding. <br> <br>\nThe education system, flawed though it may be, is compulsory and socialized: an educated populace is necessary for national development! <br>\nThe nation is becoming more and more modernized, as infrastructure is built out at a rapid pace and old traditions are losing importance. <br>\nThe people are working hard for the promise of a bright future, the shelves are fully-stocked, and the money is flowing: this is truly a second Golden Age! <br> <br>\n\n----> Prestige +1500 <br>\n----> Budget +$5 <br>\n----> Economic development +50 <br>\n----> Economic development of your protectorates +25 and neglect -10 <br>\n----> Popularity +25 and Muslim Brotherhood opposition -5 <br>\n----> Your economy will be shielded from negative events for a period of 10 years, and positive events will become more common. <br> <br>',
    choices: [
      {
        id: 'miracle_nile_ok',
        label: 'A second Golden Age dawns upon the Nile!',
        effectsText: [
          'Prestige +1500 · +$5/mo · Development +50 · Popularity +25 · Ikhwan -5 · 10-year stagnation immunity',
        ],
        effects: {
          prestigeDelta: 1500,
          baseIncomeDelta: 5,
          developmentDelta: 50,
          popularityDelta: 25,
          ikhwanDelta: -5,
          setFlags: ['miracle_on_nile_done', 'miracle_on_nile_shield'],
          conditionalOutcomeKey: 'miracle_protectorate_boost',
        },
      },
    ],
  },

  // Policy Event 11: Infitah food subsidies (3 years, Nasser only)
  {
    id: 'evt_infitah_food',
    title: 'AN END TO FOOD SUBSIDIES?',
    imageVariant: 'warroom',
    requiresEconomicPolicy: 'infitah',
    minPolicyMonths: 36,
    forbidsFlags: ['nasser_passed', 'infitah_food_done'],
    description:
      'We have to stabilize our budget somehow: the debts incurred from our foreign entanglements and our past faulty policies are building up. <br>\nLuckily, our new policy of openness to the world has given us new options. <br>\nThe IMF and World Bank are ready to approve new loans to us, but this comes with strings attached: <br>\nWe must end the government subsidies on foodstuffs and essential commodities. <br>\nOf course, this might risk a response from the people, but we have few other ways to cut back on spending. It is time for President Nasser to make a tough decision.',
    choices: [
      {
        id: 'infitah_cut_subsidies',
        label: "Let's end the government subsidies",
        effectsText: [
          "Will reduce your social spending, increase your economic development, and lock the 'Garden of Socialism' policy as long as you are pursuing Infitah. <br>\nOf course, that will not go over well with the people",
        ],
        effects: {
          setFlags: ['infitah_food_done', 'infitah_tried_cut_subsidies', 'garden_locked_under_infitah'],
          triggerNextEventId: 'evt_infitah_bread_riots',
        },
      },
      {
        id: 'infitah_keep_subsidies',
        label: 'We must protect our people (prestige +100 and $5/turn)',
        effectsText: ['Your social spending and popularity increases further'],
        aftermathTitle: 'THE SUBSIDIES CONTINUE',
        aftermathText:
          "The IMF's silly demands were promptly rejected - is this really the true face of Western capitalism? <br>\nOur people's well-being come before anything else, especially the conditions of international organizations. <br>\nLeading economists are saying that the subsidies must be expanded to keep up with a rapidly-growing population. The advocates of reform are crestfallen: we will not be able to liberalize our eocnomy quickly, if at all.<br>\nAnything for the people... <br> <br>\n\n---> Prestige +100 <br>\n---> Social expenses +$5/turn <br>\n---> Popularity +5 <br>\n---> Economic development -5",
        effects: {
          prestigeDelta: 100,
          socialSpendingsDelta: 5,
          popularityDelta: 5,
          developmentDelta: -5,
          setFlags: ['infitah_food_done'],
        },
      },
    ],
  },

  {
    id: 'evt_infitah_bread_riots',
    title: 'THE EGYPTIAN BREAD RIOTS',
    imageVariant: 'warroom',
    requiresFlags: ['infitah_tried_cut_subsidies'],
    forbidsFlags: ['infitah_bread_riots_done'],
    description:
      'The people of Egypt awoke to a nasty shock - prices on essential commodities have seemingly exploded overnight! <br>\nWhen all was calculated, the cost of living for an ordinary person increased by 15%. <br> <br>\n\nThis was all too much to bear: bereft of cheap flour, rice, cigarettes, gas, and baladi bread, factory workers are walking out en masse. <br>\nThey were soon followed by university students and left-wing groups, staging protests and riots across the entire country. <br>\nFrom Cairo to Luxor, and Aswan to Alexandria, the slogans are being shouted: "Heroes of the Suez, where is our breakfast?". "Thieves of the Infitah, the people of Egypt are famished!"\nRailway lines are cut, shops are ransacked, and the headquarters of the Arab Socialist Union were burned down by an angry mob. <br>\nAmazingly, the protestors seem to think President Nasser is being held hostage by a clique of reformist officers, and are attempting a march on the presidential palace to \'free\' their leader!',
    choices: [
      {
        id: 'infitah_riots_chaos',
        label: 'The nation is in chaos...',
        effectsText: ['Can anything calm down the mob?'],
        aftermathTitle: 'INFITAH INTERFERED',
        aftermathText:
          "President Nasser appeared on television to announce the resumption of the subsidy. <br>\nHis speech was worded very carefully, putting the blame on 'factions in the government' and 'foreign imperialists' who attempted to force Egypt into austerity. <br>\nAs to who exactly in the government pushed that policy?  The President remained silent. <br>\nThe riots immediately subsided and the people are going back to work and school, with a newfound confidence in their abilities. <br>\nThe World Bank loan was suspended, and we are effectively back at square one. <br>\nNow, we will have to balance the budget another way, while patching the wounds and healing the scars left by the riots. <br> <br>\n\n---> Prestige -200 <br>\n---> Popularity -5 <br>\n---> Your budget remains the same: it seems that is not yet the time to push forward with liberalization",
        effects: {
          prestigeDelta: -200,
          popularityDelta: -5,
          setFlags: ['infitah_bread_riots_done'],
        },
      },
    ],
  },

  // Policy Event 12: Infitah Doubts (3 years 2 months if tried to cut subsidies)
  {
    id: 'evt_infitah_doubts',
    title: 'DOUBTS (again)',
    imageVariant: 'briefing',
    requiresEconomicPolicy: 'infitah',
    requiresFlags: ['infitah_tried_cut_subsidies'],
    minPolicyMonths: 38,
    forbidsFlags: ['infitah_doubts_done'],
    description:
      "The widespread riots across the country have shaken President Nasser to the core. <br>\nIt is a pervasive belief in the streets that the government had failed its people and forsaken the promises of the 1952 revolution to make a quick buck. <br>\nBut even through everything, from the announcement of an Infitah policy to the bread intifada, the people have never lost faith in President Nasser. <br>\nThis comes despite the President's signature on the Infitah decree and his initial support of the subsidy cut. <br>\nInstead, the people's blame at the unpopular economic liberalization policies is directed at faceless bureaucrats and politicians - and they are calling for a harsh response from their leader! <br>\nPerhaps it might be time to reign in the reformists and listen to our people? <br>\nThe President is wracked with doubts - he signed off on the Infitah, after all. Is it really time to shut the doors again?",
    choices: [
      {
        id: 'infitah_doubts_close',
        label: "Let's close the doors and change our stance (prestige -50)",
        effectsText: [
          'You get a chance to shift to another economic policy. This will make returning to Infitah much more expensive in the future!',
        ],
        effects: {
          prestigeDelta: -50,
          setFlags: ['infitah_doubts_done', 'infitah_500_surcharge', 'infitah_setting_course_pending'],
          triggerNextEventId: 'evt_infitah_setting_course',
        },
      },
      {
        id: 'infitah_doubts_keep',
        label: 'We must keep the doors open (prestige +25)',
        effectsText: ['You will remain on the path of liberalization'],
        aftermathTitle: 'NO MORE DOUBTING!',
        aftermathText:
          "We started on the path of Infitah for a reason: to fix the economy through foreign investment and liberalization. <br>\nOpening the door gives us much-needed fresh air, but one still has to watch out for flies. <br>\nInfitah has its flaws, but we can surely make it work. A kinder, gentler policy, without cutting subsidies or totally giving up state control over the economy, would be the best way to progress. <br>\nThe Free Officers unanimously agreed on a revised Infitah program, more paced and maintaining most of the 'socialist' welfare policies, the gifts of the Revolution. <br>\nThat should dispel all doubts amongst the people and the government: Infitah is here to stay!  <br> <br>\n\n---> Prestige +25 <br>\n---> Popularity +2 <br>\n---> Economic development -5",
        effects: {
          prestigeDelta: 25,
          popularityDelta: 2,
          developmentDelta: -5,
          setFlags: ['infitah_doubts_done'],
        },
      },
    ],
  },

  {
    id: 'evt_infitah_setting_course',
    title: 'SETTING COURSE',
    imageVariant: 'briefing',
    requiresFlags: ['infitah_setting_course_pending'],
    forbidsFlags: ['infitah_setting_course_done'],
    description:
      'The President announced to the Free Officers that in the wake of the devastating bread riots, the Infitah program would be suspended. <br> <br>\n\n(It will now cost 500 prestige points to shift to Infitah again). <br> <br>\n\nNobody was in any mood to argue. <br>\nBut in its wake, what should take its place? <br>\nPresident Nasser thought for a while, and eventually decided...',
    choices: [
      {
        id: 'infitah_course_land',
        label: '... on returning to the roots and restarting land reform.',
        effectsText: ['Your economic policy shifts to Land Redistribution'],
        effects: {
          economicPolicy: 'land_redistribution',
          setFlags: ['infitah_setting_course_done'],
          clearFlags: ['infitah_setting_course_pending'],
        },
      },
      {
        id: 'infitah_course_heavy',
        label: '... to build up heavy industry.',
        effectsText: ['Your economic policy shifts to Heavy Industrialization'],
        effects: {
          economicPolicy: 'heavy_industry',
          setFlags: ['infitah_setting_course_done'],
          clearFlags: ['infitah_setting_course_pending'],
        },
      },
      {
        id: 'infitah_course_light',
        label: '... on a measured program of light industrialization.',
        effectsText: ['Your economic policy shifts to Light Industrialization'],
        effects: {
          economicPolicy: 'light_industry',
          setFlags: ['infitah_setting_course_done'],
          clearFlags: ['infitah_setting_course_pending'],
        },
      },
      {
        id: 'infitah_course_extractive',
        label: "... to focus on exploiting the country's oil fields.",
        requiresFlags: ['extractive_economy_unlocked'],
        effectsText: ['Your economic policy shifts to Extractive Economy'],
        effects: {
          economicPolicy: 'extractive_economy',
          setFlags: ['infitah_setting_course_done'],
          clearFlags: ['infitah_setting_course_pending'],
        },
      },
    ],
  },

  // Policy Event 13: Infitah tourism boom (4 years)
  {
    id: 'evt_infitah_tours',
    title: 'COME TO EGYPT!',
    imageVariant: 'briefing',
    requiresEconomicPolicy: 'infitah',
    minPolicyMonths: 48,
    forbidsFlags: ['infitah_tours_done'],
    description:
      'Foreign investors are flocking to Egypt - and they like what they see. <br>\nThey like it so much that they seem to want everybody to come here: foreign investment is pouring into the tourism industry. <br>\nNile cruises, ancient temples, Red Sea villas... <br>\nThe construction sector is booming as a result and visitors are arriving at a record pace! <br>\nOf course, building luxury houses for tourists is prioritized over building living quarters for the common person, and investor dollars seem to care little for the industrial or agricultural sectors, but we cannot be choosy about where this foreign windfall goes. <br> <br>\n\n---> Prestige +150 <br>\n---> Economic development +10 <br>\n---> Popularity -5',
    choices: [
      {
        id: 'infitah_tours_ok',
        label: 'Tourists flock to the Nile',
        effectsText: ['Prestige +150 · Economic development +10 · Popularity -5'],
        effects: {
          prestigeDelta: 150,
          developmentDelta: 10,
          popularityDelta: -5,
          setFlags: ['infitah_tours_done'],
        },
      },
    ],
  },

  // Policy Event 14: Infitah banking boom (5 years)
  {
    id: 'evt_infitah_bank',
    title: 'MAKING BANK',
    imageVariant: 'oil',
    requiresEconomicPolicy: 'infitah',
    minPolicyMonths: 60,
    forbidsFlags: ['infitah_bank_done'],
    description:
      "The new tax incentives and relaxation of government regulations has led to a veritable boom in the financial sector. <br>\nForeign banks are setting up branches in Egypt and capital from Western nations slowly but surely enters the country. <br>\nRemittances from overseas workers are also steadily growing: the government collects a tax from this lucrative source and reinvests it into urban development projects. <br>\nThe nation's doors are wide open and we can only grow from here: this is cause for celebration! <br> <br>\n\n---> Economic development +15 <br>\n---> Relations with Western countries increase",
    choices: [
      {
        id: 'infitah_bank_ok',
        label: 'Capital flows into Cairo',
        effectsText: ['Economic development +15 · Relations with Western countries increase'],
        effects: {
          developmentDelta: 15,
          setFlags: ['infitah_bank_done'],
          conditionalOutcomeKey: 'infitah_western_relations',
        },
      },
    ],
  },

  // Policy Event 15: Elites grow powerful (6 years)
  {
    id: 'evt_infitah_elites',
    title: 'NEW ELITES, SAME AS THE OLD ONES',
    imageVariant: 'briefing',
    requiresEconomicPolicy: 'infitah',
    minPolicyMonths: 72,
    forbidsFlags: ['infitah_elites_done'],
    description:
      'When Infitah was announced, it was promised that even the ordinary Egyptian could have a shot at wealth and prosperity, if he was entrepreneurial and hardworking enough. <br>\nUnfortunately, it seems that hard work isn\'t everything - it is money that makes the world go round! <br>\nThe old business elites, such as Osman Ahmad Osman of the Arab Contractors Company, have enough money to buy and consolidate their way into dominating the business world. Osman\'s group has put its fingers in every pie, from banking to food to construction. <br>\nJoining the pre-1952 elites are certain Free Officers such as Marshal Abdel Hakim Amer, who has managed to set up a large conglomerate, ostensibly in the food processing trade but in reality a money laundering scheme. <br>\nThe people cannot help but notice this: perhaps those elites were always there, but the Infitah has reinforced their power and made them more visible than ever before. <br>\nWhat can we say? That\'s just the way the world is... <br> <br>\n\n---> Popularity -10 <br>\n---> Corruption +$5 <br>\n---> Economic development +2',
    choices: [
      {
        id: 'infitah_elites_ok',
        label: "That's just the way the world is...",
        effectsText: ['Popularity -10 · Corruption +$5 · Economic development +2'],
        effects: {
          popularityDelta: -10,
          corruptionDelta: 5,
          developmentDelta: 2,
          setFlags: ['infitah_elites_done'],
        },
      },
    ],
  },

  // Policy Event 16: Tourism wrecked by Six-Day War defeat
  {
    id: 'evt_infitah_tour_cancelled',
    title: 'TOURIST TRAP!',
    imageVariant: 'warroom',
    requiresFlags: ['naksa_occurred', 'infitah_tours_done'],
    forbidsFlags: ['infitah_tour_cancelled_done'],
    description:
      "The outbreak of war with Israel and its disastrous conclusion has utterly wrecked the tourism sector. <br>\nWhen Israeli commandos are sabotaging power stations, when shells are raining down on both sides of the now-closed Suez, when dogfights are a common sight over the Egyptian skies - it is rather difficult to plan a vacation getaway. <br>\nThe Ministry of Tourism noted a ~95% decrease in visits, putting a substantial part of the service economy at risk. We will probably have to subsidize these businesses for the time being... <br>\nForeign investors - and their money - have fled the war, leaving behind half-finished villas and empty hotels. <br>\nAt least there are no more complaints about the bad behavior of the tourists... <br> <br>\n\n---> Economic development -10 <br>\n---> Popularity -4 <br>\n---> Social policy +$5 (will end after a ceasefire with Israel)",
    choices: [
      {
        id: 'infitah_tour_cancelled_ok',
        label: 'Wait out the storm on the Canal',
        effectsText: ['Economic development -10 · Popularity -4 · Social spending +$5 until ceasefire'],
        effects: {
          developmentDelta: -10,
          popularityDelta: -4,
          socialSpendingsDelta: 5,
          setFlags: ['infitah_tour_cancelled_done', 'infitah_tour_subsidy_active'],
        },
      },
    ],
  },

  // Policy Event 17: Lots of imports (7 years)
  {
    id: 'evt_infitah_imports',
    title: 'A FLOOD OF IMPORTS',
    imageVariant: 'oil',
    requiresEconomicPolicy: 'infitah',
    minPolicyMonths: 84,
    forbidsFlags: ['infitah_imports_done'],
    description:
      'Before the Infitah, there was a drive to produce everything we needed locally. <br>\nHow silly an idea that was! <br>\nWhy should people be forced to buy inferior Egyptain produce when a veritable smorgasbord of foreign goods awaits? <br>\nLow or zero tariffs on foreign wares help the people make up their minds: the imported stuff is so good that they are rapidly becoming status symbols despite their low price. <br>\nFrom Asian textiles beating out local ones, to American steel, fertilizers and cars rendering Egyptian products obsolete, many local industries are now going out of business. <br>\nThose unemployed workers get a State subsidy and eventually find jobs in the booming service sectors - so is it really that big a deal? <br> <br>\n\n---> Imports +$5 <br>\n---> Prestige -100 <br>\n---> Economic development -8',
    choices: [
      {
        id: 'infitah_imports_ok',
        label: 'Local industries fold under foreign competition',
        effectsText: ['Imports +$5 · Prestige -100 · Economic development -8'],
        effects: {
          prestigeDelta: -100,
          developmentDelta: -8,
          setFlags: ['infitah_imports_done'],
          conditionalOutcomeKey: 'imports_plus_5',
        },
      },
    ],
  },

  // Policy Event 18: Lots of emigrants (8 years)
  {
    id: 'evt_infitah_emigration',
    title: 'A FLOOD OF MIGRANTS',
    imageVariant: 'briefing',
    requiresEconomicPolicy: 'infitah',
    minPolicyMonths: 96,
    forbidsFlags: ['infitah_emigration_done'],
    description:
      'The economy is changing at a dizzying pace and many of the old industries are shutting down or becoming insolvent in the face of cheap foreign imports. <br>\nOf course, the State subsidizes what it can, but there are too many for our budget: we will have to grasp the large and let go of the small. <br>\nThe workers of the dying industries sometimes stay at home and find employment in more secure sectors, but usually end up migrating abroad to Western Europe or the Gulf. <br>\nThis is no mere trickle: it is a flood of tens of thousands of skilled workers per year. <br>\nAlthough the remittances eventually make their way back home and benefit the economy, is it really worth losing all those engineers, technicians, and laborers, who our education system has nurtured and developed for years? <br> <br>\n\n---> Prestige -50 <br>\n---> Economic development -10 <br>\n---> Economic development of the Gulf countries +10 <br>\n---> Economic development of Western European countries +1',
    choices: [
      {
        id: 'infitah_emigration_ok',
        label: 'Egypt’s skilled hands depart for foreign shores',
        effectsText: ['Prestige -50 · Economic development -10 · Gulf & Western Europe strengthened'],
        effects: {
          prestigeDelta: -50,
          developmentDelta: -10,
          setFlags: ['infitah_emigration_done', 'infitah_migration_telex_active'],
        },
      },
    ],
  },

  // Policy Event 19: 10 years of Infitah - THE NASSERIST DREAM IS DEAD
  {
    id: 'evt_infitah_doom',
    title: 'THE NASSERIST DREAM IS DEAD',
    imageVariant: 'warroom',
    requiresEconomicPolicy: 'infitah',
    minPolicyMonths: 120,
    forbidsFlags: ['infitah_doom_done', 'miracle_on_nile_shield'],
    description:
      'GDP growth reaches new heights! Foreign investment skyrockets! Cheap foreign products in every store, and foreign luxuries on every corner! Egypt is living the good life! <br> <br>\n\nThat is what the Al-Ahram newspapers have as their headlines, but the reality is bleak: <br>\nThe main beneficiaries of the economic reform are the elites, old and new. <br>\nOsman Ahmad Osman\'s group just gained monopoly of the state food industry, and sells the food to the poor at a marked-up rate. Abdel Hakim Amer drives around the new financial district of Cairo in a flashy Mercedes, carefully avoiding the growing slums at the city\'s outskirts. <br>\nThe lower and middle classes are suffering, their jobs destroyed by imports and their wages eroded by inflation, leaving them no recourse but to emigrate or perhaps retreat into the mosques, disheartened at the state of the material world. <br>\nState subsidies are gradually being eliminated: a loaf of bread costing one piastre is replaced by a non-subsidized one with a higher price and a supposedly higher quality. The people are, at this point, too sapped to resist. <br>\nAs the Nasserist social policies from the Revolution are reverted or abolished one by one, what is left for the people of Egypt? Their faith in their president, once unshakable, has shattered beyond all recognition. <br>  <br>\n\nThe President paces his palace in the middle of the night with a heavy heart and aching head. Where did it all go wrong...? <br> <br>\n\n---> Popularity -30 <br>\n---> Corruption and imports +$5 <br>\n---> Economic development +25 <br>\n---> Muslim Brotherhood opposition +3 <br>\n---> The \'Garden of Socialism\' societal policy is now locked <br>\n---> Your society policy now shifts to \'Dying Dream\'',
    choices: [
      {
        id: 'infitah_doom_ok',
        label: 'Where did it all go wrong...?',
        effectsText: [
          "Popularity -30 · Corruption & Imports +$5 · Development +25 · Ikhwan +3 · Society shifts to 'Dying Dream'",
        ],
        effects: {
          popularityDelta: -30,
          corruptionDelta: 5,
          developmentDelta: 25,
          ikhwanDelta: 3,
          societyPolicy: 'dying_dream',
          setFlags: ['infitah_doom_done', 'garden_of_socialism_locked', 'infitah_nasser_doom_timer'],
          conditionalOutcomeKey: 'imports_plus_5',
        },
      },
    ],
  },

  // Nasser Death after Infitah is complete (Ver 8 - 2 months after the dream is dead)
  {
    id: 'evt_nasser_death_v8',
    title: 'THE DEATH OF NASSER',
    imageVariant: 'warroom',
    requiresFlags: ['nasser_death_v8_ready'],
    forbidsFlags: ['nasser_passed'],
    description:
      'Hours after the end of an ASU meeting on continuing the Infitah reform, President Nasser suffered a massive heart attack and passed away soon after. <br>\nIt was not unexpected: he was suffering from a series of health issues including diabetes. <br>\nBesides, for most, Nasser - the idea of him, at least - died long ago. <br>\nAcross the streets of Egypt, thousands of people pour out and two million attended the funeral procession. <br>\nThey seem to be mourning their future rather than their past... <br>\nThere is little to look forward to anymore for the downtrodden populace, who are very apprehensive at the President\'s successor.',
    choices: [
      {
        id: 'nasser_death_v8_choice',
        label: 'They have already mourned a long time ago',
        effectsText: ["Nasser's cause died, but his body lived on... until today"],
        aftermathTitle: 'THE DEATH OF NASSER',
        aftermathText:
          'Vice President Anwar El Sadat has succeeded Nasser as the nation\'s leader: this was also a foregone conclusion, as he was one of the biggest advocates for economic reform. <br>\nSadat (whose devotion to his boss was such that he even had a heart attack at Nasser\'s funeral) makes blathering speeches about the Infitah continuing, much to the delight of the political elites and foreign investors. <br>\nThe common man listens little to them, having already turned off the television in disgust the moment his face appeared on the screen. <br>\nThere will be no revival of Nasserism, no return to the golden days of the fifties, no way to bring back the dream. <br> <br>\n\nThis is simple reality, and it awaits at the end of every dream.',
        effects: {
          newLeader: 'Anwar El Sadat',
          setFlags: ['nasser_passed'],
          clearFlags: ['nasser_death_v8_ready'],
          endGameStatus: 'DEFEAT',
          endGameTitle: 'THE DEATH OF NASSER',
          endGameReason:
            'This is simple reality, and it awaits at the end of every dream.',
        },
      },
    ],
  },

  // Policy Event 20: Concessions to Islamists turned on for 1 year
  {
    id: 'evt_pious_president',
    title: 'A PIOUS PRESIDENT',
    imageVariant: 'briefing',
    requiresSocietyPolicy: 'islamist_concessions',
    minPolicyMonths: 12,
    forbidsFlags: ['pious_president_done'],
    description:
      "It has been a while since President Nasser's inadvertent Islamic turn. <br>\nState media portrays him as a pious man, never missing a Friday prayer and regularly going on hajj. <br>\nMeanwhile, some minor laws such as restrictions on alcohol sales have pleased Islamist groups, who are calling on the government to go even further and faster. <br> <br>\n\n---> Prestige +50 <br>\n---> Popularity +2 <br>\n---> Muslim Brotherhood opposition +1",
    choices: [
      {
        id: 'pious_president_ok',
        label: 'The faithful take note of Cairo’s piety',
        effectsText: ['Prestige +50 · Popularity +2 · Muslim Brotherhood strength +1'],
        effects: {
          prestigeDelta: 50,
          popularityDelta: 2,
          ikhwanDelta: 1,
          setFlags: ['pious_president_done'],
        },
      },
    ],
  },

  // Policy Event 21: Concessions to Islamists turned on for 2 years
  {
    id: 'evt_islamists_cross_lines',
    title: 'ISLAMISTS CROSSING THE LINES',
    imageVariant: 'warroom',
    requiresSocietyPolicy: 'islamist_concessions',
    minPolicyMonths: 24,
    forbidsFlags: ['islamists_cross_lines_done'],
    description:
      "Islamist groups have noticed the increased laxing of restrictions and punishments, their chains progressively becoming more and more loose - and are fully exploiting it! <br>\nThe fact that President Nasser no longer mocks their proposed hijab laws on television and many of their vocal activists have been released from prison have brought much wind into the fundamentalists' sails. <br>\nHowever, instead of simply being grateful that they are no longer bring actively suppressed, they are instead whipping up trouble en masse. <br>\nNow, demonstrations by the Muslim Brotherhood against this or that political issue and government policy are a common sight in Cairo and other major cities. <br>\nSooner or later, an assassin will attempt to get to President Nasser, and then we will be forced to restart the repression. We might as well start a decisive crackdown now, while the people are still unreceptive to the Muslim Brothers' siren calls.",
    choices: [
      {
        id: 'islamists_crackdown',
        label: 'Bring them back where they belong (prestige -100)',
        effectsText: [
          "Switches the societal policy to 'Militarized Society' and permanently locks the 'Concessions to Islamists' societal policy",
        ],
        aftermathTitle: 'ISLAMISTS CROSSING THE LINES',
        aftermathText:
          "The Mukhabarat, only waiting for the 'go' signal from the government, quickly pounced on the Ikhwan. <br>\nAnd not a moment too soon: they were in the middle of organizing an anti-Nasser protest! <br>\nThese demagogues, who want nothing less than to bring us back to the dark ages of ignorance and superstition, were roughed up and marched back to their old prison cells, which were thoughtfully kept empty. <br>\nAs long as the spirit of the 1952 Revolution remains in our people, the Muslim Brotherhood's forked tongues will never be able to reach them! <br> <br>\n\n---> Prestige -100 <br>\n---> Muslim Brotherhood opposition -10 <br>\n---> Societal policy is now 'Militarized Society' <br>\n---> There will be no more concessions to the Islamists: that policy is locked as long as Nasser is alive",
        effects: {
          prestigeDelta: -100,
          ikhwanDelta: -10,
          societyPolicy: 'militarized_society',
          setFlags: ['islamists_cross_lines_done', 'islamist_concessions_locked'],
        },
      },
      {
        id: 'islamists_tolerate',
        label: 'These criticisms are wholesome (prestige -50)',
        effectsText: [
          'Muslim Brotherhood opposition increases and they will begin to protest again. They will become more entrenched in society!',
        ],
        aftermathTitle: 'ISLAMISTS CROSSING THE LINES',
        aftermathText:
          'Some lines were simply made to be crossed. <br>\nWhich ones, though? The Muslim Brothers are now attempting to find that out. <br>\nA novel event has just occurred in Cairo: an anti-Nasser protest! <br>\nThe few hundred or so Brothers that showed up were endlessly harrassed and harangued by a huge crowd of people, who shouted obscenities and hurled rotten food at them. <br>\nNevertheless, they marched onward, their faces stoic and their heads high - and they are here to stay. <br> <br>\n\n---> Prestige -50 <br>\n---> Muslim Brotherhood opposition +2 <br>\n---> Popularity -2 <br>\n---> The \'Concessions to Islamists\' societal policy will no longer stop the Muslim Brotherhood from protesting <br>\n---> It will now cost 100 more prestige to change away from that Policy',
        effects: {
          prestigeDelta: -50,
          ikhwanDelta: 2,
          popularityDelta: -2,
          setFlags: ['islamists_cross_lines_done', 'islamist_stage_2', 'islamist_protests_allowed'],
        },
      },
    ],
  },

  // Policy Event 22: Releasing Qutb (and other guys) (4 years)
  {
    id: 'evt_free_qutb',
    title: 'LET MY BROTHERS GO!',
    imageVariant: 'briefing',
    requiresSocietyPolicy: 'islamist_concessions',
    minPolicyMonths: 48,
    forbidsFlags: ['free_qutb_done'],
    description:
      "Even as the Muslim Brotherhood's star (and crescent) continues to rise, their main leaders still rot in prison - namely, General Guide Hassan al-Hudaybi and the leading radical ideologue Sayyid Qutb. <br>\nIts members have noticed this state of affairs, and have lately been protesting for the release of al-Hudaybi and Qutb. <br>\nBoth these influential and dangerous personalities are writing their manifestoes from prison, and will surely make waves around the Islamic world once those are inevitably smuggled out. <br>\nIt might be more prudent to give in before the Brotherhood's demonstrations continue to grow. <br>\nBesides, we can always re-arrest them later on if they prove to be more trouble than they're worth!",
    choices: [
      {
        id: 'free_qutb_yes',
        label: 'Fine, they win! (prestige -50)',
        effectsText: [
          'Most likely, Muslim Brotherhood opposition increases and they are (very) temporarily satisfied',
        ],
        aftermathTitle: "A BROTHERS' QUARREL",
        aftermathText:
          "The government has caved in to the Islamists' demands and released both Hassan al-Hudaybi and Sayyid Qutb from prison. <br>\nA large crowd of Brothers showed up outside their prisons, carrying the two influential leaders away on their shoulders while shouting 'Allahu Akbar!' <br>\nHowever... it seems that the group hug did not last long. <br> <br>\n\nThe two are already beginning to clash: al-Hudaybi does not believe in Qutb's more radical rhetoric that 'takfir' - declaring another Muslim of being an apostate - is needed to bring forth an Islamic revival. <br>\nPerhaps this seeming defeat could actually present an opportunity for us! <br>\nThe internal divisions in the Brotherhood prevent them from mobilizing against us, and the most moderate members are beginning to accept our rule. <br> <br>\n\n---> Prestige -50 <br>\n---> Muslim Brotherhood strength -5 <br>\n---> The Muslim Brothers are facing a division and will not be able to stage any protests for a period of one year",
        effects: {
          prestigeDelta: -50,
          ikhwanDelta: -5,
          setFlags: ['free_qutb_done', 'qutb_freed', 'ikhwan_divided_pause'],
          clearFlags: ['islamist_protests_allowed'],
        },
      },
      {
        id: 'free_qutb_no',
        label: "They stay in prison, and don't make us throw away the key! (prestige +10)",
        effectsText: [
          "Muslim Brotherhood opposition increases - it looks like there's no winning with this one",
        ],
        aftermathTitle: 'THE BROTHERS ARE NOT LET GO',
        aftermathText:
          "In times like these, we must not bend to the Islamists' demands. <br>\nQutb and al-Hudaybi were jailed for a reason, after all! <br>\nThis does not discourage the Ikhwan at all - on the contrary... <br>\nLarge protests, thousands-strong, are now rocking Cairo and other major cities. The people glare at the Brothers from a distance, but that does little to stop their march. <br> <br>\n\n---> Prestige +10 <br>\n---> Muslim Brotherhood strength +4",
        effects: {
          prestigeDelta: 10,
          ikhwanDelta: 4,
          setFlags: ['free_qutb_done'],
        },
      },
    ],
  },

  // Policy event 23: Qutb Death (5 years, only if Qutb freed)
  {
    id: 'evt_qutb_dead',
    title: 'THE SUSPICIOUS DEATH OF SAYYID QUTB',
    imageVariant: 'warroom',
    requiresSocietyPolicy: 'islamist_concessions',
    requiresFlags: ['qutb_freed'],
    minPolicyMonths: 60,
    forbidsFlags: ['qutb_dead_done'],
    description:
      "A major event has shocked the Islamist community of Egypt! <br>\nThe ideologue Sayyid Qutb, promoting a form of radical takfirism and locked in a power struggle for control of the Muslim Brotherhood, has been found dead in an alleyway in Alexandria, with three gunshot wounds in the back of his head. <br>\nThe Mukhabarat released a short statement on his death, stating that the government conducted an investigation on the Qutb murder and that it was most likely done by a disgruntled moderate Ikhwan member. <br>\nOf course, the Muslim Brothers did not believe that one bit, and are now closing ranks to jointly condemn the government for what they call a cowardly assassination! <br>\nThey are already calling for 'an eye for an eye' - perhaps it would be best to beef up President Nasser's security detail. <br> <br>\n\n---> Prestige -100 <br>\n---> Muslim Brotherhood opposition +3 <br>\n---> The Muslim Brotherhood will begin protesting again",
    choices: [
      {
        id: 'qutb_dead_ok',
        label: 'Beef up presidential security',
        effectsText: [
          'Prestige -100 · Muslim Brotherhood strength +3 · Brotherhood protests resume',
        ],
        effects: {
          prestigeDelta: -100,
          ikhwanDelta: 3,
          setFlags: ['qutb_dead_done', 'islamist_protests_allowed'],
          clearFlags: ['ikhwan_divided_pause'],
        },
      },
    ],
  },

  // Policy Event 24: Islamists integrated (6 years)
  {
    id: 'evt_islamists_integrated',
    title: 'THEY LIVE IN A SOCIETY',
    imageVariant: 'briefing',
    requiresSocietyPolicy: 'islamist_concessions',
    minPolicyMonths: 72,
    forbidsFlags: ['islamists_integrated_done'],
    description:
      "It seems that the Muslim Brotherhood, due to our concessions, has become integrated into wider society. <br>\nThe Brothers' demonstrations in Cairo are now a weekly event, and nobody bats an eye anymore when they come out on the streets. <br>\nIslamic charities help out the poor, who slowly but surely turn their adorations from President Nasser to the Brotherhood. <br>\n[IF_FLAG:qutb_freed]Not even the Qutb affair, which has arguably only strengthened the Brotherhood's unity, could stop their momentum! <br>\n[/IF_FLAG]Most worryingly for the Mukhabarat, the number of registered members - not afraid to show their political affiliations anymore - is skyrocketing. <br> <br>\n\n---> Prestige -50 <br>\n---> Popularity -7 <br>\n---> The 'Concessions to Islamists' societal policy will now increase the strength of Muslim Brotherhood by 2/year and decrease popularity by 4/year\n---> It will cost 100 more prestige to switch away from that Policy",
    choices: [
      {
        id: 'islamists_integrated_ok',
        label: 'The Brotherhood entrenches itself in Egyptian life',
        effectsText: ['Prestige -50 · Popularity -7 · Stage III Islamist Concessions active'],
        effects: {
          prestigeDelta: -50,
          popularityDelta: -7,
          setFlags: ['islamists_integrated_done', 'islamist_stage_3'],
        },
      },
    ],
  },

  // Policy Event 25: Brothers fight Israel (8 years)
  {
    id: 'evt_ikhwans_and_israel',
    title: 'THE IKHWAN AND ISRAEL',
    imageVariant: 'warroom',
    requiresSocietyPolicy: 'islamist_concessions',
    minPolicyMonths: 96,
    forbidsFlags: ['ikhwans_and_israel_done'],
    description:
      "The rise of Palestinian nationalism and the fight against Zionism are both hot topics within the Muslim Brotherhood. <br>\nAlthough the current Palestinian movements - the PLO, Fatah, and some communist offshoots - are secular in nature, the Brotherhood believes that Islam should be an indelible part of the Palestinian identity. <br>\nTo that end, they have formed their own Palestinian armed group: the Harakat al-Muqawamah al-Islamiyyah (Islamic Resistance Movement), or just 'Hamas' for short. <br>\nHamas operates in the Gaza Strip, where their charity initiatives help the displaced Palestinian people and drive recruitment. <br>\nInterestingly, despite the militant anti-Zionist stance of Hamas, Israel is covertly supporting this development to balance against the far more powerful secular Palestinian factions. <br> <br>\n\n---> Hamas and the 'Radical Islamism' opposition appears in Israel and the West Bank <br>\n---> Muslim Brotherhood strength +5 <br>\n---> The 'Concessions to Islamists' societal policy will now increase the strength of Muslim Brotherhood by 4/year and routinely increase the strength of Hamas <br>\n---> It will cost 250 more prestige to switch away from that Policy <br>\n---> <b>If you get too close to Israel, the Brotherhood and Hamas may retaliate!</b>",
    choices: [
      {
        id: 'ikhwans_and_israel_ok',
        label: 'Hamas organizes in Gaza and the West Bank',
        effectsText: ['Hamas spawns · Muslim Brotherhood +5 · Stage IV Islamist Concessions active'],
        effects: {
          ikhwanDelta: 5,
          setFlags: ['ikhwans_and_israel_done', 'islamist_stage_4', 'hamas_founded'],
          conditionalOutcomeKey: 'spawn_hamas',
        },
      },
    ],
  },

  // Policy Event 26: Concessions to Islamists left on for 10 years
  {
    id: 'evt_the_spiral',
    title: 'THE SPIRAL',
    imageVariant: 'warroom',
    requiresSocietyPolicy: 'islamist_concessions',
    minPolicyMonths: 120,
    forbidsFlags: ['the_spiral_done'],
    description:
      "The Muslim Brotherhood has now grown beyond all government control. <br>\nThey have now begun to demand full democracy and that free elections be held! <br>\nProtests tens of thousands strong are clashing with the police every day, not to mention the occassional riot which burns down a city block. <br>\nPresident Nasser, whose diehard supporters among the people lose faith by the hour, and the Free Officers have effectively lost touch with the Egyptian street. <br>\nThe situation is deteriorating rapidly and there are reports of Islamist infiltration within the Army, the government, and even the Mukhabarat. <br>\nMedia in the West is characterizing all this as a 'struggle for democracy' by the brave Egyptians against an autocratic regime! Do they even know what we're dealing with?",
    choices: [
      {
        id: 'the_spiral_ok',
        label: 'Our days are numbered... (prestige -500)',
        effectsText: ['We gave an inch; they took a mile.'],
        aftermathTitle: 'THE SPIRAL',
        aftermathText:
          "The Brotherhood, one by one, usurps the functions of the government. <br> <br>\n\n---> Prestige -500 <br>\n---> Popularity -40 <br>\n---> The 'Concessions to Islamists' societal policy will now increase the strength of Muslim Brotherhood by 5/year and decrease popularity by 8/year <br>\n---> It costs 750 more prestige to switch from this Policy",
        effects: {
          prestigeDelta: -500,
          popularityDelta: -40,
          setFlags: ['the_spiral_done', 'islamist_stage_5'],
        },
      },
    ],
  },

  // Policy Event 27: Shot up by Muslim Brotherhood (fires in July after Hamas founded + Israel deal/detente)
  {
    id: 'evt_parade_to_remember',
    title: 'A PARADE TO REMEMBER',
    imageVariant: 'warroom',
    requiresFlags: ['hamas_founded', 'ikhwan_revenge_israel_triggered', 'is_month_july'],
    forbidsFlags: ['parade_to_remember_done', 'nasser_passed'],
    description:
      "President Nasser, the Free Officers, and several leading members of the ASU are attending a parade in Cairo to commemorate another anniversary of the Revolution. <br>\nAs the tanks roll and soldiers march down the square, the President takes some time to ruminate on his past policies: <br>\nThey have conceded a great deal of things to the Islamists, but gotten little out of it. <br>\nInstead, the Muslim Brothers have only become emboldened - making demands, sparking riots, forming armed militias in Palestine... <br>\nHis dealings with Israel - an attempt to steer the nation out of the abyss - have made him especially unpopular among the Islamist militants, and there are already calls for jihad against the government. <br>\nSomething will have to be done about them.",
    choices: [
      {
        id: 'parade_soldiers_march',
        label: 'The soldiers march onwards',
        effectsText: ['Are they also thinking what we are thinking?'],
        aftermathTitle: 'A PARADE TO REMEMBER',
        aftermathText:
          'A plan for annihilating the Muslim Brotherhood and its offshoots is in order: <br>\nThe Brotherhood\'s leaders would be invited for a meeting with the President, where they would instead be promptly arrested. <br>\nThe Mukhabarat would strike against the more recalcitrant ones and continue down the chain of command, employing lethal force as necessary: we do not mind making 1000 Sayyid Qutbs. <br>\nIn conjunction, the Army would be deployed to the cities and the Gaza Strip to maintain order and disarm the Hamas militias. <br>\nThe prison system will run at full speed and we will have to construct more to fill with all the fundamentalists rampaging around the country. <br> <br>\n\nPresident Nasser is pulled from his thoughts by a truckload of soldiers stopping in front of the stands. <br>\nThey are dismounting from the truck and approaching the President: Nasser thinks to stand and give them a salute. <br> <br>\n\nA single cry fills the air: <br>\n"Allahu Akbar!"',
        aftermathButtonLabel: 'Those were the last words President Nasser ever heard',
        effects: {
          setFlags: ['parade_to_remember_done', 'nasser_assassination_parade_ready'],
          triggerNextEventId: 'evt_nasser_assassination_parade',
        },
      },
    ],
  },

  {
    id: 'evt_nasser_assassination_parade',
    title: 'THE ASSASSINATION OF NASSER',
    imageVariant: 'warroom',
    requiresFlags: ['nasser_assassination_parade_ready'],
    forbidsFlags: ['nasser_assassination_parade_done'],
    description:
      'The President was struck by a barrage of bullets. <br>\nHe was dead before he hit the ground. <br>\nMeanwhile, the assassins continued firing into the stands, until they were neutralized by the rest of the soldiers present at the parade. <br> <br>\n\nRadical elements of the Muslim Brotherhood are believed to be behind the Nasser assassination, with the presumed motive of stopping a detente with Israel. <br>\nVice President Anwar Sadat, wounded in the attack, nevertheless takes the helm of a state in utter chaos. <br>\nReports are coming in of pandemonium: a raid on the Military Technical College elsewhere in Cairo, rebels taking control of the Mukhabarat HQ in Asyut, a total Hamas takeover of Gaza... <br> <br>\n\nEgypt stared into the abyss, and the abyss stares back.',
    choices: [
      {
        id: 'nasser_shot_game_over',
        label: '...',
        effectsText: ['The Brotherhood has spoken.'],
        effects: {
          setFlags: ['nasser_assassination_parade_done', 'nasser_passed'],
          clearFlags: ['nasser_assassination_parade_ready'],
          endGameStatus: 'DEFEAT',
          endGameTitle: 'GAME OVER',
          endGameReason: 'The Brotherhood has spoken.',
        },
      },
    ],
  },
];
