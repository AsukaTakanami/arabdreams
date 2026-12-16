import { HistoricalEvent } from '../types/game';

export const CORE_EVENTS_LATE: HistoricalEvent[] = [
  // EVT Nasser Johnson, January 1965
  {
    id: 'evt_johnson_treatment',
    title: 'THE JOHNSON TREATMENT',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1965,
    triggerMonth: 1,
    forbidsFlags: ['alt_goldwater_1965', 'alt_jfk_1965', 'us_1965_reaction_done'],
    description: `Everything has been going wrong for our relationship with the USA ever since President Kennedy was assassinated. <br>
The new president Johnson cares little for the Arab World's problems and is a whole-hearted supporter of Israel. <br>
Kennedy's death drove Nasser into a deep mehancholy while the US rebukes all our attempts to mend relations: exasperated by our support of Congolese rebels as well as our stance on Vietnam, the Americans see fit to cut off all aid to us! <br>
Thankfully, the Soviets stepped in and replaced the wheat shipments that used to be sent by the Americans. <br>
[IF_COUNTRY_EXISTS:saudi]On the foreign front, the US tries everything it can to deteriorate our position: with American help, King Faisal is building an Islamist and anti-Nasser coalition. <br> [/IF_COUNTRY_EXISTS]
It is clear to all that the goodwill of the Kennedy years is definitively over: an angry Nasser declares that if they don't like our behavior then they can get lost! <br> <br>

---> Prestige -50 <br>
---> Third world score +1`,
    choices: [
      {
        id: 'johnson_treatment_ok',
        label: 'Proceed',
        effectsText: ['Prestige -50 · Third World Score +1 · USA Relations drop'],
        effects: {
          prestigeDelta: -50,
          thirdWorldDelta: 1,
          setFlags: ['us_1965_reaction_done', 'us_cut_wheat_aid'],
          countryUpdates: [
            { countryId: 'usa', relationDelta: -25 },
            { countryId: 'ussr', relationDelta: 10 },
          ],
        },
      },
    ],
  },

  {
    id: 'evt_goldwater_reaction',
    title: "WE KNOW HE'S NUTS! (alt-hist)",
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1965,
    triggerMonth: 1,
    requiresFlags: ['alt_goldwater_1965'],
    forbidsFlags: ['us_1965_reaction_done'],
    description: `Everything has been going wrong for our relationship with the USA ever since President Goldwater was elected. <br>
Of Jewish descent himself, the new president Goldwater cares little for the Arab World's problems and is a whole-hearted supporter of Israel. <br>
Washington paints us as an agent of international communism - our support of Congolese rebels as well as our stance on Vietnam gives them little doubt. The Americans have seen fit to cut off all aid to us! <br>
Ironically, their stance has only pushed us further into the arms of the communists; the Soviets stepped in and replaced the wheat shipments that used to be sent by the Americans. <br>
We have no doubt that the Americans are gearing up to build an anti-Nasser coalition in the Middle East... <br>
It is clear to all that the goodwill of the Kennedy years is definitively over: an angry Nasser declares that if they don't like our behavior then they can get lost! <br> <br>

---> Third world score +2 <br>
---> The USA will be more hostile to you`,
    choices: [
      {
        id: 'goldwater_reaction_ok',
        label: 'Proceed',
        effectsText: ['Third World Score +2 · USA becomes more hostile'],
        effects: {
          thirdWorldDelta: 2,
          setFlags: ['us_1965_reaction_done', 'us_cut_wheat_aid'],
          countryUpdates: [
            { countryId: 'usa', relationDelta: -35 },
            { countryId: 'ussr', relationDelta: 15 },
          ],
        },
      },
    ],
  },

  {
    id: 'evt_kennedy_reaction',
    title: 'THE GREY EMINENCE (alt-hist)',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1965,
    triggerMonth: 1,
    requiresFlags: ['alt_jfk_1965'],
    forbidsFlags: ['us_1965_reaction_done'],
    description: `It seems as if the attempted assassination on President Kennedy's life has permanently altered him: he has withdrawn inward, relying on his brother for advice. <br>
Unfortuantely, the brother in question, Robert F. Kennedy is an ardent supporter of Israel and has already pledged to come to its defense in event of any attack. <br>
Under his influence, Washington casts the blame on us for intiating the Arab-Israeli conflict and the presidential correspondences have completely stopped. <br>
Such is the extent of the U-turn that they have halted wheat shipments to us entirely - thankfully, the Soviets stepped in to fill the gap. <br>
Perhaps soon, Kennedy will come to his senses - but for now, we will unfortunately have to write off America as an ally. <br> <br>

---> Third world score +2 <br>
---> The USA will be more hostile to you <br>
---> The USA concludes defense agreements with Israel`,
    choices: [
      {
        id: 'kennedy_reaction_ok',
        label: 'Proceed',
        effectsText: ['Third World Score +2 · USA Relations drop'],
        effects: {
          thirdWorldDelta: 2,
          setFlags: ['us_1965_reaction_done', 'us_cut_wheat_aid'],
          countryUpdates: [
            { countryId: 'usa', relationDelta: -30 },
            { countryId: 'israel', relationDelta: -10 },
          ],
        },
      },
    ],
  },

  // EVT Concessions to Soviets, August 1965
  {
    id: 'evt_sov_concessions_1965',
    title: 'MOSCOW PLAYS HARDBALL',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1965,
    triggerMonth: 8,
    forbidsFlags: ['sov_concessions_1965_done'],
    description: `Noticing our tilt towards the Soviets, especially our dependence on them for wheat shipments, a Chinese delegation led by Zhou Enlai arrived in Cairo two months ago to inform Nasser that he must stop the Soviets from attending the second Bandung conference and reminding him of their $80 million loan. <br>
However, $80 million is really nothing compared to 300,000 tons of wheat which Moscow provided: and after some small public concessions for the Chinese sake, the Soviets saw what was going on and reduced their shipment to 200,000 tons, and required us to pay it back with interest! <br>
They angrily told us that 'food was stolen out of the mouths of the Soviet people to rescue yours'; the entire wheat deal is on the line! <br>
Without the Soviet shipments, we only have forty days of food supply - and really, the Chinese haven't done much for us at all...`,
    choices: [
      {
        id: 'cave_to_soviets',
        label: 'We must cave to the Soviets (prestige -100)',
        effectsText: [
          'Third world score decreases sharply and the Chinese relations deteriorate two levels',
          '(Historical choice)',
        ],
        aftermathTitle: 'A FILTHY TRANSACTION',
        aftermathText: `A "filthy transaction": that is what the Chinese embassy in Moscow called the ensuing 'deal' between Nasser and the Soviets. <br>
Not only did Moscow forgive half our debt, they have also assured us the planned wheat shipments of 300,000 tons will be going forward! <br>
In exchange, we publicly called for the USSR's attendance in the upcoming second Bandung conference in a joint communiqué. <br>
The Chinese are being extremely ridiculous about it, saying Nasser has no care for Sino-Egyptian relations and that his 'class nature' explains his rightwards shift. Not only that, but they haughtily declared that one day we will come back begging to them! <br>
What has China done for us anyway, aside from giving us pocket change and attempting to use us as a battering ram? <br> <br>

---> Third world score -4 and prestige -100 <br>
---> Relations with China -2 <br>
---> If your foreign policy is 'Aggressive Anti-Imperialism', it shifts to 'Pro-Soviet Alignment'`,
        effects: {
          prestigeDelta: -100,
          thirdWorldDelta: -4,
          conditionalOutcomeKey: 'sov_concessions_cave',
          setFlags: ['sov_concessions_1965_done'],
          countryUpdates: [
            { countryId: 'china', relationDelta: -25 },
            { countryId: 'ussr', relationDelta: 15 },
          ],
        },
      },
      {
        id: 'back_china_wheat',
        label: 'China is right: the Soviets cannot be humored (prestige +100)',
        effectsText: ['Read the text of the event carefully before proceeding with this option'],
        aftermathTitle: "A 'CLEAN' TRANSACTION",
        aftermathText: `Fine: China may be right about Soviet intentions, but if they want us to do something about it, they must give us something in return! <br>
Nasser drove a hard bargain in talks with Beijing: if they want our support so badly, they will need to make up for the almost-certain loss of Soviet aid through loans and food shipments. <br>
Sveral stressful rounds of negotiations later, a deal was finally hammered out: we will receive 250,000 tons of grain and 200,000 tons of rice, as well as another 80$ million loan. <br>
That should solve most of our urgent problems, but an unpopular rationing system will still need to be implemented in order to conserve our scarce foodstuffs (the Chinese shipments are not as reliable as the Soviet ones). <br>
After we denounced Soviet plans to join the second Bandung conference, Moscow immediately cancelled its wheat shipments and attempted to call in its debt: but, thanks to our new Chinese partners, we have enough leverage to resist their pressure! Perhaps Beijing was right after all... <br> <br>

---> Third world score +4 and prestige +100 <br>
---> Popularity -30 (you still needed to introduce a very unpopular rationing system to stave off famine) <br>
---> Relations with China +2 and economic treaties are signed <br>
---> If China is a player, it gains 100 prestige <br>
---> If your foreign policy is 'Pro-Soviet Alignment', it shifts to 'Aggressive Anti-Imperialism'`,
        effects: {
          prestigeDelta: 100,
          thirdWorldDelta: 4,
          popularityDelta: -30,
          conditionalOutcomeKey: 'sov_concessions_china',
          setFlags: ['sov_concessions_1965_done'],
          countryUpdates: [
            { countryId: 'china', relationDelta: 30, hasEconomicTreaty: true },
            { countryId: 'ussr', relationDelta: -25 },
          ],
        },
      },
    ],
  },

  // EVT BS - Non Aligned Summit (no lasting UAR), Oct 1964
  {
    id: 'evt_nam_summit_fail_1964',
    title: 'THE BURDENS OF THE THIRD WORLD',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1964,
    triggerMonth: 10,
    minThirdWorld: 3,
    requiresNoProtectorate: true,
    forbidsFlags: ['nam_summit_1964_done', 'uar_formed'],
    description: `The third world nations have gathered in Cairo for the 2nd summit of the non-aligned movement. <br>
Nasser has been elected as the chairperson of the Non-Aligned Movement - effectively the leader of the Third World! <br>
Aside from that, the conference achieved nothing; few truly believe the empty gestures about resisting imperialism. <br>
We are isolated on the world stage: the USA is growing more hostile to us, the USSR is angry at our anti-communism, and Islamism is slowly gaining more power in the Middle East. Our greatest ally abroad is Yugoslavia, but Marshal Tito can offer little to us but advice. <br>
The days of Bandung where it was believed that the Third World could stand up to the superpowers are over. <br> <br>

---> Prestige +25 <br>
---> Third world score +2`,
    choices: [
      {
        id: 'nam_fail_ok',
        label: 'Proceed',
        effectsText: ['Prestige +25 · Third World Score +2'],
        effects: {
          prestigeDelta: 25,
          thirdWorldDelta: 2,
          setFlags: ['nam_summit_1964_done'],
        },
      },
    ],
  },

  // EVT BSa - Non Aligned Summit - Success (in Arab union), Oct 1964
  {
    id: 'evt_nam_summit_1964',
    title: 'THE LEADER OF THE THIRD WORLD!',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1964,
    triggerMonth: 10,
    minThirdWorld: 3,
    requiresAnyProtectorate: true,
    forbidsFlags: ['nam_summit_1964_done'],
    description: `The third-world nations have gathered in Cairo for the 2nd summit of the non-aligned movement. <br>
It seems the victories only continue for Nasser as he has been elected chairperson of the Non-Aligned Movement - effectively the leader of the Third World! <br>
Coming only nine years after the glory days of Bandung, Nasser has managed to amass a huge following within the Arab world during this time. His defiance in the face of imperialism, resistance to the diktats of the superpowers, and the first steps toward a united Arab nation are inspirations to all! <br>
The Third World leaders look up to Nasser (Sukarno is even inviting us to his new "CONEFO" organization) and are counting on him to be the vanguard of the unaligned bloc. <br>
It's a great responsibility, being leader of the Arabs and now the Third World - we must rise to this occasion. <br> <br>

---> Prestige +100 <br>
---> Popularity +2 <br>
---> Third world score +5 <br>
---> You get a bonus to diplomacy with non-aligned nations, relations with the leading third-world countries increase <br>
---> You can switch to the 'Aggressive Anti-Imperialism' and 'Positive Neutralism' foreign policies free of charge!`,
    choices: [
      {
        id: 'accept_nam_chair',
        label: 'Proceed',
        effectsText: [
          'Prestige +100 · Popularity +2 · Third World Score +5.',
          'Gains Non-Aligned Leader trait.',
        ],
        effects: {
          prestigeDelta: 100,
          popularityDelta: 2,
          thirdWorldDelta: 5,
          addTraits: ['non_aligned_leader'],
          setFlags: ['nam_leader', 'nam_summit_1964_done'],
          countryUpdates: [
            { countryId: 'indonesia', relationDelta: 15 },
            { countryId: 'yugoslavia', relationDelta: 15 },
            { countryId: 'india', relationDelta: 15 },
            { countryId: 'ghana', relationDelta: 15 },
          ],
        },
      },
    ],
  },

  // EVT BT - Field Marshal Amer, March 1962
  {
    id: 'evt_amer_1962',
    title: 'ABDEL HAKIM',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'cuba_libre_1959', 'double_front_1959'],
    triggerYear: 1962,
    triggerMonth: 3,
    forbidsFlags: ['amer_eliminated', 'amer_1962_done'],
    description: `Field Marshal Abdel Hakim Amer, the Egyptian Army's Chief of Staff (as well as one of Egypt's vice presidents), is becoming a real problem. <br>
He is the main man responsible for the subpar performance of our forces in the Suez crisis: still, he blames us for provoking an 'unnecessary war'! <br>
Although popular in Syria as a figurehead of unity, his behavior is much less well-received within Egypt itself. <br>
The general has created a giant deep state network in the high command and the intelligence apparatus: him and his cronies hold wild parties and open the way for corruption on a massive scale within the government. <br>
Is he planning a coup? Nasser plans to take back the military command, but moving against such a close friend of his pains him...`,
    choices: [
      {
        id: 'fire_amer_1962',
        label: 'Amer must go! (-$5)',
        cost: 5,
        effectsText: ['Who must go?'],
        aftermathTitle: 'THE STANDOFF!',
        aftermathText: `Enough is enough, it's time to gut this crooked system! <br>
For the first time, Amer is confronting us directly and is rallying his fellow officers. <br>
We must call on Nasser's loyal followers in the military and the Egyptian people - this act of treason by the enemies of the revolution must be resisted!`,
        effects: {
          budgetDelta: -5,
          setFlags: ['amer_1962_done', 'amer_standoff_pending'],
          triggerNextEventId: 'evt_amer_standoff',
        },
      },
      {
        id: 'turn_blind_eye_amer',
        label: 'Turn a blind eye... (prestige -50)',
        effectsText: [
          'Decline in popularity and prestige: your military will be less effective',
          '(Historical choice)',
        ],
        aftermathTitle: 'THE SECOND EGYPT',
        aftermathText: `After a heated meeting, Abdel Hakim Amer left for the western deserts and along with several of his cronies tendered their resignations. <br>
Although it would have been an excellent opportunity to finally get rid of the rot, Nasser seems to have balked at splitting with his old friend... <br> <br>

General Amer, unsullied by opposition, continues building his own clique. <br>
With the help of intelligence head Salah Nasr, Amer crafts a separate fiefdom loyal only to himself and gets involved in increasingly corrupt ventures like the drug trade. <br>
In fact, one can say that two Egypts have been created - one on the surface, shown to the outside world, under Nasser, and another utterly unscrupulous one under Amer: the world of clubs and parties that Amer lives in is totally unknown to Nasser. <br>
Most Egyptians, however, know and disapprove completely of the hedonism of the Amer clique. <br>
Amer's ambitions also deny Nasser the knowledge of important developments within the military: the so-called 'Free Officers' under the field marshal consider themselves above the law and certainly care very little for military discipline or training their troops... <br>
How could the bright promises of the Egyptian revolution have degenerated like this? <br> <br>

---> Prestige -50 <br>
---> Popularity of Nasser -4 <br>
---> Your military will be less effective
---> Your society policy shifts to 'Military Deep State' <br>`,
        effects: {
          prestigeDelta: -50,
          popularityDelta: -4,
          militaryDelta: -2,
          societyPolicy: 'military_deep_state',
          setFlags: ['amer_1962_done', 'amer_kept_1962'],
        },
      },
    ],
  },

  {
    id: 'evt_amer_standoff',
    title: 'THE STANDOFF!',
    imageVariant: 'warroom',
    requiresFlags: ['amer_standoff_pending'],
    forbidsFlags: ['amer_standoff_resolved'],
    description: `Enough is enough, it's time to gut this crooked system! <br>
For the first time, Amer is confronting us directly and is rallying his fellow officers. <br>
We must call on Nasser's loyal followers in the military and the Egyptian people - this act of treason by the enemies of the revolution must be resisted!`,
    choices: [
      {
        id: 'amer_standoff_suspense',
        label: 'What a suspense!',
        effectsText: ['Hurry and click to see what happens next'],
        effects: {
          conditionalOutcomeKey: 'amer_standoff_resolve',
          clearFlags: ['amer_standoff_pending'],
          setFlags: ['amer_standoff_resolved'],
        },
      },
    ],
  },

  {
    id: 'evt_amer_nasser_win',
    title: 'NASSER VICTORIOUS!',
    imageVariant: 'warroom',
    requiresFlags: ['amer_win_pending'],
    forbidsFlags: ['amer_eliminated'],
    description: `Amer's loyalists surrounded the presidential palace and called on us to capitulate to them! <br>
Thankfully, the timely intervention of loyalists in the military, as well as immense pro-Nasser demonstrations in the streets, forced the rogue general to stand down. <br>
We will show mercy to Amer and his cronies - a life of house arrest awaits them and their spots will be filled by more competent commanders: <br>
Free Officer Kamal el-Din Hussein will take Amer's place as Chief of Staff (hopefully he will prove to be more capable than his predecessor), while promising officers like Saad el-Shazly are rapidly promoted. <br>
The only serious threat to our rule is defeated and we are now free to concentrate on more pressing matters! <br> <br>

---> Your military will be much more effective  <br>
---> Corruption -$10 <br>
---> Popularity +5 <br> <br>

<i> (NB: if subsequent events still mention 'field marshal Amer', that is an error on my part) </i>`,
    choices: [
      {
        id: 'amer_win_ok',
        label: 'Proceed',
        effectsText: ['Military Competence +3 · Corruption -$10 · Popularity +5'],
        effects: {
          militaryDelta: 3,
          corruptionDelta: -10,
          popularityDelta: 5,
          setFlags: ['amer_eliminated'],
          clearFlags: ['amer_win_pending'],
        },
      },
    ],
  },

  {
    id: 'evt_amer_nasser_lose',
    title: 'THE REIGN OF THE GENERALS',
    imageVariant: 'warroom',
    requiresFlags: ['amer_lose_pending'],
    forbidsFlags: ['amer_kept_1962'],
    description: `Amer's loyalists surrounded the presidential palace and called on us to capitulate to them! <br>
Unfortunately, our own loyalists in the military were taken down by pro-Amer forces... <br>
We had no choice but to accept the demands of the field marshal. <br>
Essentially, Nasser has become a puppet in all but name, becoming the face to represent Egypt abroad while Amer and his clique are the ones that handle things in the country. <br>
The regime's spoiled child has grown fangs and claws: we should never have promoted that worthless general! <br> <br>

---> Nasser is discredited  <br>
---> Prestige -250 <br>
---> Popularity is divided by 2 <br>
---> Your military will be less effective <br>
---> Your society policy shifts to 'Military Deep State' <br>`,
    choices: [
      {
        id: 'amer_lose_ok',
        label: 'Proceed',
        effectsText: ['Nasser becomes Discredited · Prestige -250 · Popularity halved'],
        effects: {
          prestigeDelta: -250,
          popularityDivide: 2,
          militaryDelta: -2,
          societyPolicy: 'military_deep_state',
          addTraits: ['discredited'],
          setFlags: ['amer_kept_1962'],
          clearFlags: ['amer_lose_pending'],
        },
      },
    ],
  },

  // EVT END OF MUSLIM BROTHERHOOD
  {
    id: 'evt_muslim_brothers_gone',
    title: 'THE END OF THE MUSLIM BROTHERHOOD',
    imageVariant: 'briefing',
    requiresFlags: ['ikhwan_eradicated_ready'],
    forbidsFlags: ['ikhwan_disabled'],
    description: `With our rapid expansion across the Arab world, it comes as no surprise that the Muslim Brotherhood, one of Nasser's greatest opponents, has become one of the casualties. <br>
Vanquished from Arabia and Africa, the leaders who have not been executed or imprisoned in crackdown after crackdown have been forced into exile, furiously denouncing our policies as leading the Arabs into another age of ignorance. <br>
Although assassins affiliated with the Ikhwan attempt to kill Nasser every now and then, they have ceased to exist as an organized political movement and indeed it seems political Islam's appeal is collapsing in the face of our victories. <br>
In the struggle with these modern-day Kharijites, we have come out on top: now is the time to drive forward and achieve our dream! <br> <br>

---> Prestige +50 <br>
---> Popularity +2 <br>
---> The Muslim Brotherhood mechanics are disabled`,
    choices: [
      {
        id: 'ikhwan_gone_ok',
        label: 'Proceed',
        effectsText: ['Prestige +50 · Popularity +2 · Muslim Brotherhood mechanics disabled'],
        effects: {
          prestigeDelta: 50,
          popularityDelta: 2,
          setIkhwan: 0,
          setFlags: ['ikhwan_disabled'],
          clearFlags: ['ikhwan_active', 'ikhwan_eradicated_ready'],
        },
      },
    ],
  },

  // EVT Liquidate Feudalism, May 1966
  {
    id: 'evt_liquidate_feudalism',
    title: 'LIQUIDATE FEUDALISM!',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1966,
    triggerMonth: 5,
    forbidsFlags: ['liquidate_feudalism_done'],
    description: `A government labor activist has been murdered by landowners - who are no doubt attempting to retain their grip on the rural peasants. <br>
This cannot do: Nasser has ordered the creation of a high committee to completely and utterly liquidate all remnants of feudalism from Egypt! <br>
With Abdel Hakim Amer at its helm, the committee begins what can only be called a massive witch hunt against the enemies of reform: hundreds throughout the country were subjected to investigation and large amounts of land were expropriated by the government. <br>
The ache is deep and thousands of so-called feudalists have been charged and found guilty of circumventing the land reform laws. <br>
The heavy-handed campaign of repression only highlights the government's failure to tend to conditions in the countryside. <br> <br>

---> Prestige -25 <br>
---> Popularity -2 <br>
---> You get to shift to the 'Land Redistribution' economic policy for only 100 prestige <br>
---> The high command has been given yet another responsibility: if Abdel Hakim Amer is still field marshal, the army's effectiveness decreases`,
    choices: [
      {
        id: 'liquidate_feudalism_ok',
        label: 'Proceed',
        effectsText: ['Prestige -25 · Popularity -2 · Cheaper Land Redistribution unlocked'],
        effects: {
          prestigeDelta: -25,
          popularityDelta: -2,
          conditionalOutcomeKey: 'liquidate_feudalism_amer_check',
          setFlags: ['liquidate_feudalism_done', 'cheap_land_redistribution'],
        },
      },
    ],
  },

  // EVT Disillusionment (Adrift on the Nile), April 1966
  {
    id: 'evt_adrift_on_nile',
    title: 'ADRIFT ON THE NILE',
    imageVariant: 'briefing',
    triggerYear: 1966,
    triggerMonth: 4,
    requiresFlags: ['adrift_eligible'],
    forbidsFlags: ['adrift_published'],
    description: `Anis Zaki, a disillusioned and apathetic civil servant, is reprimanded by his boss for poor work performance. <br>
By night, he joins a group of cynical intellectuals, artists, and middle-class Egyptians, dissatisfied with reality, disconnected from the world and trapped in a deep spiritual stagnation, in a houseboat on the Nile. <br>
There, they smoke kief, talk, and flirt aimlessly, wiling away the evenings in a haze of narcotics. <br>
Their conversation topics are varied - the American war in Vietnam, the problems with the government food cooperatives, corruption, socialism - but they always take on a profoundly meandering, pessimistic, and helpless tone. <br>
The aimless lives of Zaki's group take a turn for the worse - when, in a midnight excursion, they run somebody over with their car - and try to forget it ever happened. <br> <hr> <br>

This provocative book, "Adrift on the Nile", by author Naguib Mahfouz, quickly has its distribution curtailed by the government. But the word is already out, and more than a few readers are finding it strike a chord within them...`,
    choices: [
      {
        id: 'only_a_book',
        label: 'This is only a book...',
        effectsText: ['And yet...'],
        aftermathTitle: 'ADRIFT ON THE NILE',
        aftermathText: `To a disenchanted intellectual class, totally alienated with their work, their nation's struggles, and their Revolution's ideals, <i>Adrift on the Nile</i> is quickly becoming a must-read. <br>
Of course, they are nothing more than a minority of spoiled loudmonths, right? <br>
...Right? <br> <br>

"When calamities multiply, they cancel each other out, <br>
and a strange, intoxicating happiness will befall you. <br>
And you can laugh from a heart <br>
that no longer knows fear." <br>
- Naguib Mahfouz <br> <br>

---> Prestige -75 <br>
---> Popularity -4 <br>
---> If the neglect system is active, neglect in all Arab Union provinces +2 <br>
(if you have the 'Dying Dream' societal policy, those effects are doubled)`,
        effects: {
          conditionalOutcomeKey: 'adrift_nile_effects',
          setFlags: ['adrift_published'],
        },
      },
    ],
  },

  // EVT GANEFO, October 1966
  {
    id: 'evt_ganefo_1966',
    title: 'GANEFO',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1966,
    triggerMonth: 10,
    minThirdWorld: 5,
    forbidsFlags: ['ganefo_1966_decided'],
    description: `The privilege of hosting the 2nd Games of the New Emerging Forces (GANEFO) has been given to us! <br>
An Indonesian initiative, the first GANEFO was held in Jakarta after the country was expelled by the International Olympic Committee for its brave stand against the Zionist entity.
Nations from across the second and third worlds participated in the 1963 Games and will doubtlessly join the next edition. <br>
The theme of GANEFO is solidarity: unlike Western Olympian competition, the GANEFO provides a venue for the peoples of the third world to show their support for each other! <br>
Planned for December of next year, we have no time to lose if we want to prepare for the Games. <br>`,
    choices: [
      {
        id: 'host_ganefo',
        label: 'Onward! No retreat! (-$5/turn and prestige +50)',
        effectsText: ['We will surpass the Olympics!'],
        aftermathTitle: 'THE UAR WILL HOST THE GANEFO',
        aftermathText: `There was no question in hosting the next edition of the Games. <br>
Already, preparations are beginning: Cairo is taking on a festive atmosphere as sporting venues are constructed and renovated across the capital. <br>
For this decision, the International Olympic Committee expelled us, but what do they know? Sukarno was right: they are nothing but tools of the imperialists and colonialists to keep the Third World down. <br> <br>

---> Third world score +2 <br>
---> If all goes well, the 2nd GANEFO will be held in December 1967`,
        effects: {
          prestigeDelta: 50,
          thirdWorldDelta: 2,
          setFlags: ['ganefo_planned', 'ganefo_1966_decided'],
        },
      },
      {
        id: 'decline_ganefo',
        label: 'Unfortunately, we have too many problems (prestige -25)',
        effectsText: ['And not enough money...', '(Historical choice)'],
        aftermathTitle: 'WE CANNOT HOST THE GANEFO',
        aftermathText: `We have many financial difficulties: the costs of hosting the Games would strain our budget beyond all repair. <br>
Not to mention tensions with Israel that threaten to spiral at any moment... We made the correct choice to pull out. <br>
Undaunted, Cambodia hosts the second edition of the GANEFO, including only Asian countries. <br>
The Chinese are due to host the next Games, but with the upheavals across their nation, the state of the competition itself is uncertain. This sad decline of the once-prestigious GANEFO is clear; it will likely end as a footnote of history. <br> <br>

---> Third world score -1`,
        effects: {
          prestigeDelta: -25,
          thirdWorldDelta: -1,
          setFlags: ['ganefo_1966_decided'],
        },
      },
    ],
  },

  // EVT GANEFO CANCELLED, July 1967
  {
    id: 'evt_ganefo_cancelled',
    title: 'NO BREAD AND NO GAMES',
    imageVariant: 'briefing',
    triggerYear: 1967,
    triggerMonth: 7,
    requiresFlags: ['ganefo_planned', 'naksa_occurred'],
    forbidsFlags: ['ganefo_resolved'],
    description: `As the sheer scale of defeat against Israel makes itself clear, Egypt begins to grapple with the dawning reality. <br>
We can no longer afford to host the expensive and ostentatious Games of the New Emerging Forces (GANEFO) - the treasury is almost empty and preparation of venues has been at a complete halt ever since the Naksa began. <br>
With our pulling out, the future of the Games itself is in the balance: they were eventually postponed to 1970, to be held in Pyongyang. It is doubtful whether the North Koreans are actually going to go through with it, however... <br>
Anyways, the revolutionary third-world spirit of Bandung is dying: Tito is on the backfoot, Sukarno is washed up, Nkrumah is gone, Nehru is dead, and we have been discredited by our shameful loss. The leaders of the third world no longer believe in the lofty ideals of solidarity and are throwing their lot in with the superpowers left and right. <br>
Our priorities now lie with the coming struggle against the illegitimate entity and the liberation of the Sinai - we can have no more costly distractions. <br> <br>

---> End of the preparations for the GANEFO <br>
---> Third world score -1`,
    choices: [
      {
        id: 'ganefo_cancel_ok',
        label: 'Proceed',
        effectsText: ['GANEFO preparations cancelled · Third World Score -1'],
        effects: {
          thirdWorldDelta: -1,
          clearFlags: ['ganefo_planned'],
          setFlags: ['ganefo_resolved'],
        },
      },
    ],
  },

  // EVT GANEFO HELD, December 1967
  {
    id: 'evt_ganefo_games',
    title: 'THE GAMES OF THE NEW EMERGING FORCES',
    imageVariant: 'briefing',
    triggerYear: 1967,
    triggerMonth: 12,
    requiresFlags: ['ganefo_planned'],
    forbidsFlags: ['naksa_occurred', 'ganefo_resolved'],
    description: `The second edition of the GANEFO has just commenced in Cairo! <br>
Although preparations were fraught with several difficulties, including multiple war scares that would have cancelled the Games entirely, we pulled through. Visitors to the UAR are in delight at the modernity of Cairo and the best that Arab and Egyptian culture has to offer. <br>
Officially opening the competition in Nasser Stadium, President Nasser praised the enduring unity of the Third World against imperialist aggression, and called for continued cultural exchange amongst the developing nations. The spirit of Bandung is still alive! <br>
More than 70 nations and 4,000 athletes from across the globe are competing, including much of Africa and most of the Arab and communist worlds. <br>
Naturally, the arrival of the Palestinian team draws large cheers from the crowds. Although forgotten by the Olympics, the Palestinian athletes still have a place where they can hold their head high!`,
    choices: [
      {
        id: 'ganefo_games_win',
        label: 'We have shown our best side to the world (prestige +250)',
        effectsText: ['At least, to the third world...'],
        aftermathTitle: 'THE GAMES OF THE NEW EMERGING FORCES',
        aftermathText: `The International Olympic Committee has found its threats to participating nations increasingly ineffective: the Japanese, Italians, and Soviets sent large contingents to the Games. <br>
China has swept the medal tables, but we have secured second place, with an impressive 73 total. The USSR achieved third, continuing their series of athletic triumphs. <br>
Everybody leaves in high spirits and good feelings and the next GANEFO is scheduled for 1970 in Beijing. <br> <br>

---> Prestige +250 <br>
---> Popularity +10 <br>
---> Third world score +4 <br>
---> End of the preparations for the GANEFO`,
        effects: {
          prestigeDelta: 250,
          popularityDelta: 10,
          thirdWorldDelta: 4,
          ussrPrestigeDelta: 5,
          clearFlags: ['ganefo_planned'],
          setFlags: ['ganefo_resolved', 'ganefo_1967_held'],
        },
      },
    ],
  },

  // EVT BV - Defense pact with Syria, November 1966
  {
    id: 'evt_syria_defense_1966',
    title: 'THE DEFENSE OF SYRIA',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1966,
    triggerMonth: 11,
    requiresFlags: ['syria_independent_no_defense'],
    forbidsFlags: ['syria_defense_1966_decided'],
    description: `Syria has just undergone a new and bloody coup - the people who have just taken power in Damascus are the country's most radical leadership yet: aggressive, neo-Ba'athist, and Marxist-oriented. <br>
They call for the liberation of Palestine, as well as a mass popular struggle against Zionism and 'reactionary' Arab states. <br>
Of course, they were bound to support the Palestinian freedom fighters, and violent incidents along the Syria-Israel border have steadily increased. <br>
We don't want to get dragged into a war with Israel, but we must support the Syrians against impending plots (the Soviets are also urging us to form a defense alliance in the hopes that we can be able to moderate the Syrian radicals).`,
    choices: [
      {
        id: 'sign_syria_pact_1966',
        label: "Let's sign a defense pact with Syria! (prestige +50)",
        effectsText: [
          'Nasser is back! Defensive treaties are signed with Syria and popularity increases by a moderate amount',
          '(Historical choice)',
        ],
        aftermathTitle: 'THE DEFENSE OF SYRIA',
        aftermathText: `The Egyptian foreign ministry has just announced that "Damascus does not stand alone against imperialist plots." <br>
Relations have rebounded with astonishing speed and the restoration of diplomatic links was soon followed up by the creation of a defense alliance between us and Syria: any aggression on one state will also be taken as an attack on the other! <br>
After some years of relative inactivity, Nasser has once again rose to the forefront as the defender of the Arabs: no doubt the prestige of the Egyptian leader has gained an immense boost.`,
        effects: {
          prestigeDelta: 50,
          popularityDelta: 7,
          setFlags: ['syria_defense_pact', 'syria_defense_1966_decided'],
          countryUpdates: [{ countryId: 'syria', hasDefenseTreaty: true, relationDelta: 30 }],
        },
      },
      {
        id: 'refuse_syria_pact_1966',
        label: 'We are not getting dragged into a disaster! (prestige -75)',
        effectsText: ['Perhaps you may be correct, but not supporting fellow Arab states is a bad look'],
        aftermathTitle: 'THE DEFENSE OF SYRIA',
        aftermathText: `The Syrians can provoke Israel whenever or however they want, but when the imperialists inevitably strike back, they shouldn't come crying to us! <br>
We flat-out told them that we will not interfere in case of a conflict between Syria and Israel. <br>
A disappointed Syrian leadership announced to the rest of the Middle East that Nasser has joined the 'reactionaries', having lost his appetite for the liberation of Palestine: angry demonstrations rock the capital!`,
        effects: {
          prestigeDelta: -75,
          popularityDelta: -10,
          setFlags: ['syria_defense_1966_decided'],
          countryUpdates: [{ countryId: 'syria', relationDelta: -20 }],
        },
      },
    ],
  },

  // EVT BW - Expel UNEF, May 1967
  {
    id: 'evt_expel_unef_1967',
    title: 'INTO THE ABYSS',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 5,
    requiresFlags: ['syria_defense_pact'],
    forbidsFlags: ['unef_1967_decided', 'suez_lost'],
    description: `The Syrians and Israelis just got into an air clash over the Golan Heights: six Syrian fighter jets got shot down and Damascus was subjected to a humiliating show of aerial superiority when the Israeli Air Force flew over the city. <br>
Recognizing the military superiority that Israel has over them, the Syrians remind us of our defense alliance and call for our military assistance! <br>
Meanwhile, the Soviets have given grave warnings to us (through Syria) that Israel is massing their forces along the Syrian border - obviously, they plan to attack our friends! <br>
It's time to expel the United Nations Emergency Force, established after the Suez Crisis, so that our forces can establish themselves on the Israeli border and give them a stern warning. <br> <br>

We are fully aware of the risks, but the situation is such that backing down will have deleterious effects on our popularity...`,
    choices: [
      {
        id: 'expel_unef_now',
        label: 'We must defend the Syrians! Expel the UNEF! (prestige +250)',
        effectsText: [
          'People do not want words - they want the sound of battle - the battle of destiny.',
          '(Historical choice)',
        ],
        aftermathTitle: 'NASSER EXPELS UNEF!',
        aftermathText: `It is in a highly charged atmosphere that Nasser made the demand to UN Secretary General U Thant to withdraw the UNEF force on the border with Israel. <br>
Our demands were accepted, and the UN troops are evacuating in earnest! <br>
Unfortunately, U Thant told us that he would also be withdrawing the UNEF force at Sharm El Sheikh: we had no plans for this and it represents a dangerous escalation to the Israelis who see the withdrawal as the first steps to a blockade of the Gulf of Aqaba. <br>
Still, we are confident that this display of force will be able to get the Israelis to back down from their designs on Syria. <br>
We have already assured the superpowers that this event should not spiral into conflict as two of our divisions take up defensive positions on the Israeli border. <br> <br>

---> Prestige +250 <br>
---> Popularity of Nasser +5 <br>
---> This will bring you closer towards war with Israel`,
        effects: {
          prestigeDelta: 250,
          popularityDelta: 5,
          setFlags: ['unef_expelled', 'unef_1967_decided'],
          countryUpdates: [
            { countryId: 'syria', relationDelta: 20 },
            { countryId: 'israel', relationDelta: -20 },
          ],
          triggerNextEventId: 'evt_close_straits_1967',
        },
      },
      {
        id: 'hide_behind_unef',
        label: "Let's find a diplomatic solution (prestige -500)",
        effectsText: ['Is Nasser hiding behind the UNEF?'],
        aftermathTitle: 'NASSER IS SILENT!',
        aftermathText: `To many in the Arab world, the various gesticulations coming from Cairo mean absolutely nothing, as long as these tough words are not backed up with any action. <br>
We are accused by our fellow Arabs of cowardice, of hiding behind the UNEF forces while Israel terrorizes its neighbors with impunity! <br>
These baseless claims are no doubt made up by King Faisal and his Islamist goons, but they seem to be working and Nasser's popularity is nosediving.

---> Prestige -500 <br>
---> Popularity of Nasser -15`,
        effects: {
          prestigeDelta: -500,
          popularityDelta: -15,
          setFlags: ['unef_1967_decided'],
          countryUpdates: [
            { countryId: 'syria', relationDelta: -20 },
            { countryId: 'jordan', relationDelta: -10 },
          ],
        },
      },
    ],
  },

  // EVT BX - Close the Straits, May 1967
  {
    id: 'evt_close_straits_1967',
    title: 'CLOSE THE STRAITS!',
    imageVariant: 'warroom',
    requiresFlags: ['unef_expelled'],
    forbidsFlags: ['straits_1967_decided'],
    description: `The UN forces have evacuated from Sharm El Sheikh overlooking the mouth of the Tiran Straits: an Egyptian force reluctantly takes their place. <br>
Our presence in the strategic area is seen as a serious threat by Israel and we know that any infringements on their navigation through the strait will be seen as an act of war: after all, 90% of Israel's oil flows through the Straits of Tiran... <br>
However, if we want Israel to really get the message not to threaten the Arab world, we need a great show of force and blockading the Tiran Straits may just be what we need. <br>
Field Marshal Amer wants us to blockade the straits, confident that the army will be able to weather the storm of an attack. <br> <br>

We are fully aware of the risks, but the situation is such that backing down will have deleterious effects on our popularity...`,
    choices: [
      {
        id: 'block_tiran_straits',
        label: "Let's block the straits! (prestige +250)",
        effectsText: [
          'People do not want words - they want the sound of battle - the battle of destiny.',
          '(Historical choice)',
        ],
        aftermathTitle: 'THE STRAITS OF TIRAN ARE CLOSED',
        aftermathText: `Israel will definitely find itself in dire straits with the closure of this strategic chokepoint! <br>
Starting now, all ships flying Israeli flags or carrying strategic materials will be barred from entering the Straits: there is no doubt that Tel-Aviv is panicking as much of the country's imports pass through the area. <br>
The Arabs are going wild: Nasser is battling Israel and winning. This represents the first real challenge to Israeli arrogance and and all its provocative actions against the Arabs since 1948. <br>
Caught up in the heat of the moment, King Hussein of Jordan has signed defense treaties with us while the Iraqis are sending an armored division; even the Saudis sent a brigade to help us. <br>
We are still committed to maintaining peace but the possibility of war grows larger day by day as Nasser makes fiery speeches calling for the destruction of Israel and the liberation of the Palestinian people. <br> <br>

---> Prestige +250 <br>
---> Popularity of Nasser +10 <br>
---> Defense agreements are signed with Jordan <br>
---> Nasser gains the 'hawk' trait <br>
---> Your foreign policy shifts to 'Aggressive Anti-Imperialism' <br>
---> Your society policy shifts to 'Popular Mobilization'
---> This will bring you closer towards war with Israel <br>`,
        effects: {
          prestigeDelta: 250,
          popularityDelta: 10,
          defconDelta: -1,
          foreignPolicy: 'aggressive_anti_imperialism',
          societyPolicy: 'popular_mobilization',
          addTraits: ['hawk'],
          setFlags: ['straits_closed', 'straits_1967_decided'],
          countryUpdates: [
            { countryId: 'jordan', hasDefenseTreaty: true, relationDelta: 20 },
            { countryId: 'syria', relationDelta: 10 },
            { countryId: 'iraq', relationDelta: 10 },
            { countryId: 'israel', relationDelta: -60 },
          ],
          triggerNextEventId: 'evt_preemptive_strike_1967',
        },
      },
      {
        id: 'keep_straits_open',
        label: "Let's calm the game (prestige -500)",
        effectsText: ["By refusing to challenge Israel's arrogance, you leave the Arab states at the mercy of Tel-Aviv."],
        aftermathTitle: 'NASSER THE COWARD?',
        aftermathText: `Nasser has announced his intentions for a negotiated settlement on the issue. <br>
Perhaps if Israel allowed the Palestinian refugees to return to their homeland, this could have been avoided. <br>
The cries of coward and traitor begin, surely spread by King Faisal and his Islamist crooks, but our commitment to peace in the region will not waver. <br> <br>

---> Prestige -500 <br>
---> Nasser gains the 'swaggering' trait <br>
---> Popularity of Nasser -25`,
        effects: {
          prestigeDelta: -500,
          popularityDelta: -25,
          defconDelta: 1,
          addTraits: ['swaggering'],
          setFlags: ['straits_1967_decided'],
          countryUpdates: [
            { countryId: 'syria', relationDelta: -30 },
            { countryId: 'jordan', relationDelta: -20 },
            { countryId: 'iraq', relationDelta: -10 },
          ],
        },
      },
    ],
  },

  // EVT BY - Preemptive Strike, May 1967
  {
    id: 'evt_preemptive_strike_1967',
    title: 'OPERATION FAJR',
    imageVariant: 'warroom',
    requiresFlags: ['straits_closed'],
    forbidsFlags: ['fajr_1967_decided'],
    description: `"The armies of Egypt, Jordan and Syria are poised on the borders of Israel ... to face the challenge, while standing behind us are the armies of Iraq, Algeria, Kuwait, Sudan and the whole Arab nation. This act will astound the world. <br>
Today they will know that the Arabs are arranged for battle, the critical hour has arrived. We have reached the stage of serious action and not of more declarations." <br> <br>

- Gamal Abdel Nasser <br> <br>

Field Marshal Amer wants to launch an attack on Israel: anticipating an Israeli assault on our forces, he is calling for a first strike. <br>
Operation Fajr (Dawn) calls for a strike on Israeli airfields, destroying the Israeli air force, and then following up with strategic bombing of ports and cities. After that, the combined Arab armies will invade Israel and cut the country in half in a thrust through the Negev desert. <br>
While Israel may have superior equipment, Amer believes that armed with the element of surprise, we can catch the IDF off balance and deal a crippling blow. <br>
It's a bold plan, but it's contrary to Nasser's strategy. Nasser says that if there should be a war, it should be Israel that would start it, so that Egypt could gain international sympathy and so Israel would be seen as an aggressor nation. <br>
We would not want to provide a pretext for an Israeli offensive or alienate our Soviet allies, do we? <br>
Time is quickly running out: we must decide whether to strike now!`,
    choices: [
      {
        id: 'launch_operation_fajr',
        label: 'This time, we will be the ones to start the war! (-$25)',
        cost: 25,
        effectsText: ['The Arab States launch an attack on Israel: will the element of surprise manage to overcome superior foes?'],
        effects: {
          budgetDelta: -25,
          conditionalOutcomeKey: 'operation_fajr_strike',
          setFlags: ['fajr_launched', 'fajr_1967_decided'],
        },
      },
      {
        id: 'wait_for_israel',
        label: "Let's wait and see...",
        effectsText: ['Will you avoid war?', '(Historical choice)'],
        effects: {
          conditionalOutcomeKey: 'wait_1967_crisis',
          setFlags: ['waited_1967', 'fajr_1967_decided'],
        },
      },
    ],
  },

  {
    id: 'evt_fajr_barakah',
    title: 'BARAKAH',
    imageVariant: 'warroom',
    requiresFlags: ['fajr_victory_pending'],
    forbidsFlags: ['naksa_occurred', 'barakah_occurred'],
    description: `The aerial operations were a complete success and the Israeli Air Force has been practically obliterated! <br>
Our newfound air supremacy was quickly exploited and strategic bombing targeting cities, ports, and military bases began, as well as the Negev Nuclear Center to prevent Israel from gaining any nuclear weapons. <br>
The combined armies of Egypt, Syria, and Jordan are quickly descending on the stunned IDF forces who just hours before were so convinced of their victory. <br>
Israel is calling for the superpowers' help and large amounts of condemnations are pouring down from Moscow and Washington. <br>
We are pushing deep into Israel: can Palestine be liberated?`,
    choices: [
      {
        id: 'fajr_barakah_yalla',
        label: 'Yalla!',
        effectsText: ['Truly you are blessed by Allah!'],
        effects: {
          setFlags: ['barakah_occurred'],
          clearFlags: ['fajr_victory_pending'],
          triggerNextEventId: 'evt_samson_option',
        },
      },
    ],
  },

  {
    id: 'evt_fajr_nakba',
    title: 'NAKBA',
    imageVariant: 'warroom',
    requiresFlags: ['fajr_defeat_pending'],
    forbidsFlags: ['naksa_occurred', 'barakah_occurred'],
    description: `When our air forces reached the enemy airfields in order to knock out the IAF, they were met with a hail of bullets: the Israelis had already scrambled their fighters! <br>
Instead of surpising our adversaries, we were the ones to be shocked and our attack waves were soon destroyed. <br>
With their newfound aerial supremacy, Israel started bombing our demoralized land force: our units ended up retreating from the border to more defensive positions. <br>
Now, Israel is preparing for an offensive on all fronts, and many are doubtful whether we can endure the imminent blow. <br> <br>

---> The result of the Israeli offensive will be known next month`,
    choices: [
      {
        id: 'fajr_nakba_ok',
        label: 'Proceed',
        effectsText: ['Awaits the Israeli offensive in June 1967'],
        effects: {
          setFlags: ['june_1967_war_inevitable', 'iaf_air_supremacy'],
          clearFlags: ['fajr_defeat_pending'],
        },
      },
    ],
  },

  {
    id: 'evt_calm_before_storm',
    title: 'THE CALM BEFORE THE STORM?',
    imageVariant: 'warroom',
    requiresFlags: ['calm_before_storm_pending'],
    forbidsFlags: ['naksa_occurred', 'barakah_occurred'],
    description: `We may have lost a golden opportunity to strike. <br>
Even with our restraint, it seems like the Israelis are heading towads war and a national unity government has formed amongst the Zionists. <br>
In Tel-Aviv and West-Jerusalem, the people are digging trenches and filling sandbags, while in the Sinai, we are hurriedly preparing our forward defenses. <br>
Arab leaders and generals make bombastic statements about Israel's coming destruction and any hope for peace is gone. <br>
It looks like we'll have to fight them on the battlefield... <br> <br>

---> A war with Israel is inevitable`,
    choices: [
      {
        id: 'calm_before_ok',
        label: 'Proceed',
        effectsText: ['War with Israel begins next month'],
        effects: {
          setFlags: ['june_1967_war_inevitable'],
          clearFlags: ['calm_before_storm_pending'],
        },
      },
    ],
  },

  {
    id: 'evt_calm_after_storm',
    title: 'THE CALM AFTER THE STORM?',
    imageVariant: 'briefing',
    requiresFlags: ['calm_after_storm_pending'],
    forbidsFlags: ['naksa_occurred', 'barakah_occurred'],
    description: `Amazingly, both us and the Israelis seem to be backing down from our provocations. <br>
War hawks on both sides are angered, but thankfully, peace seems to be prevailing; we made the right choice when we chose not to attack. <br>
The two superpowers stepped in, in the hopes of damping the powderkeg. The USA and USSR are now urging peace and negotiations. <br>
Coexistence between the Arabs and Israelis is impossible: in truth, we only backed down because of the Tzahal's strength... <br> <br>

---> War with Israel is avoided!: DEFCON +1 <br>
---> Third world score -2 <br>
---> Popularity of Nasser -25 (this is expected...) <br>
---> Nasser gains the 'Bluffer' trait <br>
---> Your foreign policy shifts again to 'Positive Neutralism' <br>
---> Your society policy shifts again to 'Garden of Socialism' <br>
---> Relations decrease with many Arab countries`,
    choices: [
      {
        id: 'calm_after_ok',
        label: 'Proceed',
        effectsText: ['War with Israel is avoided · Popularity -25 · Bluffer trait'],
        effects: {
          defconDelta: 1,
          thirdWorldDelta: -2,
          popularityDelta: -25,
          foreignPolicy: 'positive_neutralism',
          societyPolicy: 'garden_of_socialism',
          addTraits: ['bluffer'],
          clearFlags: ['calm_after_storm_pending'],
          setFlags: ['war_1967_avoided'],
          countryUpdates: [
            { countryId: 'syria', relationDelta: -30 },
            { countryId: 'jordan', relationDelta: -20 },
            { countryId: 'iraq', relationDelta: -10 },
            { countryId: 'lebanon', relationDelta: -10 },
          ],
        },
      },
    ],
  },

  // EVT CA - Operation Focus, June 1967
  {
    id: 'evt_operation_focus',
    title: 'OUR AIR FORCE IS DESTROYED!',
    imageVariant: 'warroom',
    triggerYear: 1967,
    triggerMonth: 6,
    requiresFlags: ['air_focus_lost_pending'],
    forbidsFlags: ['naksa_occurred', 'barakah_occurred', 'june_air_battle_done'],
    description: `Catastrophic news from the Sinai! <br>
A surprise attack by the Israeli Air Force caught us off guard, and the Zionists managed to totally wreck our air forces... <br>
Around 300 of our 400 combat aircraft were destroyed in the space of three hours... Almost all of our air fleet was caught on the ground; those lucky planes that survived could not take off because of a new type of bomb that ripped up the runways. <br>
It is clear to all that the Israelis have achieved a decisive victory: under the cover of air supremacy, the IDF starts advancing into the Sinai...`,
    choices: [
      {
        id: 'operation_focus_continue',
        label: 'We can still win...',
        effectsText: ['The war becomes a lot harder - hurry and click to see the results of the Israeli offensive!'],
        effects: {
          conditionalOutcomeKey: 'six_day_land_war',
          clearFlags: ['air_focus_lost_pending'],
          setFlags: ['june_air_battle_done', 'iaf_air_supremacy'],
        },
      },
    ],
  },

  // EVT CB - Operation Failure, June 1967
  {
    id: 'evt_operation_failure',
    title: "ISRAEL'S AIR ATTACK FAILS!",
    imageVariant: 'warroom',
    triggerYear: 1967,
    triggerMonth: 6,
    requiresFlags: ['air_focus_won_pending'],
    forbidsFlags: ['naksa_occurred', 'barakah_occurred', 'june_air_battle_done'],
    description: `The treacherous Zionists tried to attack our air bases in the Sinai! <br>
In a stroke of luck, our Jordanian allies' radar detected waves of enemy aircraft approaching us and managed to warn us in time. <br>
Thus, the Israeli Air Force, under the illusion that we were unaware, flew right into a trap: we managed to shoot down over 80 enemy planes! <br>
With a third of their air force shot down and another third damaged, it seems that we will be enjoying air superiority for the remainder of the war. <br>
Undeterred, the IDF starts advancing into the Sinai...`,
    choices: [
      {
        id: 'operation_failure_continue',
        label: "We're going to punish them!",
        effectsText: ['Hurry and click to see the results of the Israeli offensive!'],
        effects: {
          conditionalOutcomeKey: 'six_day_land_war',
          clearFlags: ['air_focus_won_pending'],
          setFlags: ['june_air_battle_done'],
        },
      },
    ],
  },

  // EVT CC - 6 DAY WAR - Israeli Victory, June 1967
  {
    id: 'evt_six_day_naksa',
    title: 'AN-NAKSA',
    imageVariant: 'warroom',
    requiresFlags: ['naksa_pending'],
    forbidsFlags: ['naksa_occurred', 'barakah_occurred'],
    description: `After six days of torture, the dust has finally settled over the battlefield. <br>
The militaries of Egypt, Jordan, and Syria have practically ceased to exist; the IDF's advance has suceeded on all fronts. We have taken 20,000 casualties - the Zionists have lost less than a thousand! <br>
Israel has now seized the West Bank, the Golan Heights, the Gaza Strip, and most ignominiously, the entire Sinai peninsula. <br>
A flurry of ethnic violence breaks out across the Middle East: 300,000 Palestinians were forced to flee from the West Bank and 100,000 Syrians forced from the Golan, and across the Arab world, angry mobs attack Jewish neighborhoods and synagouges. <br>
It's the greatest ever setback for the Pan-Arab movement; the shattered dreams will never be achieved.`,
    choices: [
      {
        id: 'endure_naksa',
        label: "It's over... (-$50 / prestige -2000)",
        effectsText: ['Will you ever recover your former glory?'],
        aftermathTitle: 'AN-NAKSA',
        aftermathText: `---> Prestige -750 <br>
---> Popularity of Nasser/2 <br>
---> Stability of Israel is at the maximum, Jordan and Syrian stability drops <br>
---> Stability of all Arab countries decreases <br>
---> The Muslim Brotherhood gains popularity <br>
---> Israel occupies the Sinai and the Golan Heights <br>
---> DEFCON -1 <br>
---> Your society policy shifts to 'Dying Dream'
Nasser's sway over the Arab people is waning... <i> Several countries lose the 'Nasserism' ideological contestation </i>`,
        effects: {
          budgetDelta: -50,
          prestigeDelta: -750,
          popularityDivide: 2,
          suezIncomeDelta: -5,
          ikhwanDelta: 4,
          defconDelta: -1,
          societyPolicy: 'dying_dream',
          addTraits: ['sinai_occupied'],
          setFlags: ['naksa_occurred'],
          clearFlags: ['naksa_pending', 'june_1967_war_inevitable'],
          countryUpdates: [
            { countryId: 'israel', stabilityDelta: 2, prestigeValueDelta: 15 },
            { countryId: 'syria', stabilityDelta: -2, armedForcesDelta: -5, contestation: null },
            { countryId: 'jordan', stabilityDelta: -2, armedForcesDelta: -5, contestation: null },
            { countryId: 'morocco', stabilityDelta: -1, contestation: null },
            { countryId: 'algeria', stabilityDelta: -1, contestation: null },
            { countryId: 'tunisia', stabilityDelta: -1, contestation: null },
            { countryId: 'oman', stabilityDelta: -1, contestation: null },
            { countryId: 'uae', stabilityDelta: -1, contestation: null },
            { countryId: 'qatar', stabilityDelta: -1, contestation: null },
            { countryId: 'kuwait', stabilityDelta: -1, contestation: null },
            { countryId: 'iraq', stabilityDelta: -1, contestation: null },
            { countryId: 'saudi', stabilityDelta: -1, contestation: null },
          ],
        },
      },
    ],
  },

  // EVT CD - 6 DAY WAR - Israel is defeated, June 1967
  {
    id: 'evt_six_day_barakah',
    title: 'BARAKAH',
    imageVariant: 'warroom',
    requiresFlags: ['barakah_pending'],
    forbidsFlags: ['naksa_occurred', 'barakah_occurred'],
    description: `The IDF offensive was soundly defeated in the face of stiff Arab resistance! <br>
[IF_FLAG:iaf_air_supremacy]Despite the destruction of our air force, we managed to hold out and drive the invader back! <br>[/IF_FLAG]
Now, the combined armies of Egypt, Syria, and Jordan are quickly counterattacking the stunned IDF forces who just hours before were so convinced of their victory. <br>
Israel is calling for the superpowers' help but they do not get any: after all, it was them who struck first. <br>
We are pushing deep into Israel: can Palestine be liberated?`,
    choices: [
      {
        id: 'yalla_barakah',
        label: 'Yalla! (prestige +100 and -$50)',
        effectsText: ['Truly you are blessed by Allah!'],
        effects: {
          budgetDelta: -50,
          prestigeDelta: 100,
          setFlags: ['barakah_occurred'],
          clearFlags: ['barakah_pending', 'june_1967_war_inevitable'],
          triggerNextEventId: 'evt_samson_option',
        },
      },
    ],
  },

  // Samson Option
  {
    id: 'evt_samson_option',
    title: 'THE SAMSON OPTION',
    imageVariant: 'warroom',
    requiresFlags: ['barakah_occurred'],
    forbidsFlags: ['samson_resolved'],
    description: `The sight of a mushroom cloud blossoming over the Sinai desert has brought Arab offensive operations to a complete halt. <br>
It seems that we were too late to stop Israel from gaining nuclear weapons. <br>
High Command has lost all composure and moves to speculating: where will the next bomb fall? On Cairo? The Aswan Dam? Perhaps a tactical strike on our spearheads? Arab leaders in a state of panic declared an immediate ceasefire on the front while the furious superpowers attempt to restrain both sides and call for peace. <br>
With this revelation, it seems that we will never be able to defeat Israel through conventional means: not even the most hawkish leader wants a nuclear bomb on their capital. <br>
Still, we have shown to all the Arabs that we will not take Israeli provocations lying down, and Nasser's popularity has skyrocketed across the Arab homeland! <br> <br>

---> Prestige +400 <br>
---> Popularity of Nasser +10 and third world score +3 <br>
---> Israel's nuclear weapons are revealed <br>
---> DEFCON -4 <br>
---> If the West Bank is under Israeli occupation, it is released <br>
---> Relations increase with Arab states`,
    choices: [
      {
        id: 'nuclear_ceasefire',
        label: 'Proceed',
        effectsText: ['Prestige +400 · Popularity +10 · Third World Score +3 · Nuclear program revealed'],
        effects: {
          prestigeDelta: 400,
          popularityDelta: 10,
          thirdWorldDelta: 3,
          defconDelta: -4,
          addTraits: ['nerves_of_steel'],
          unlockRnD: ['arab_nukes'],
          setFlags: ['samson_resolved', 'israel_nukes_revealed'],
          countryUpdates: [
            { countryId: 'israel', relationDelta: -60, addTraits: ['Nuclear Power'] },
            { countryId: 'jordan', relationDelta: 20 },
            { countryId: 'syria', relationDelta: 30 },
            { countryId: 'iraq', relationDelta: 10 },
            { countryId: 'lebanon', relationDelta: 10 },
            { countryId: 'algeria', relationDelta: 10 },
          ],
        },
      },
    ],
  },

  // EVT Return of Suez Canal, Nov 1968
  {
    id: 'evt_return_of_suez',
    title: 'THE RETURN OF THE SUEZ',
    imageVariant: 'oil',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1968,
    triggerMonth: 11,
    forbidsFlags: ['suez_nationalized', 'naksa_occurred', 'return_suez_done'],
    description: `At long last, the terms of the 1954 Anglo-British agreement have been followed through: the Suez Canal is now in our hands! <br>
The Suez handover is marked with much fanfare and celebration - through negotiations, we achieved what force of arms certainly could not. <br>
Our patience in the Suez issue, once derided by our enemies, has been proven correct!`,
    choices: [
      {
        id: 'suez_returned_ok',
        label: 'Our flag will fly proudly over it! (prestige +50 and +$5/turn)',
        effectsText: ['Remember when you backed down from Suez? At least that wasn\'t in vain!'],
        aftermathTitle: 'THE RETURN OF THE SUEZ',
        aftermathText: `---> Popularity +3 <br>
---> Prestige +50 <br>
---> +$5/turn <br>
---> Economic development +10 <br>
---> Relations with UK +2`,
        effects: {
          popularityDelta: 3,
          prestigeDelta: 50,
          suezIncomeDelta: 5,
          developmentDelta: 10,
          setFlags: ['return_suez_done'],
          countryUpdates: [{ countryId: 'uk', relationDelta: 20 }],
        },
      },
    ],
  },

  // EVT BZ - Saudi Arabia joins UAR, untimed
  {
    id: 'evt_arabia_joins_uar',
    title: 'ARABIA JOINS THE UNITED ARAB REPUBLIC',
    imageVariant: 'oil',
    requiresFlags: ['arabia_uar_pending'],
    forbidsFlags: ['arabia_uar_joined'],
    description: `In what can only be called a miracle, what was once the most ardent anti-Nasser regime in the Middle East has been brought down, and it is a free and unchained Arabian people that greet Nasser upon his visit to Riyadh. <br>
The homeland of the Arabs has been liberated from the despotic monarchy that had been occupying it! <br>
An absolute majority in the newly-established republic have voted in favor of unification with the UAR, and any observer could see why, given the size of the overjoyed crowds all across the nation. <br>
We are now in control of some of the world's most productive oil fields: the profits gained from the likes of Ghawar and Safaniya will be better put to benefit the Arab people. <br>
Along with the oil, the holiest cities of Islam are in our hands: control of the cities of Mecca and Medina puts us at the center of the Islamic world. <br>
Nothing can stop us now: it is time to press forward and unite the long-divided Arab lands!`,
    choices: [
      {
        id: 'arabia_joins_uar_ok',
        label: 'The springtime of Arab peoples (prestige +400 and +$10/turn)',
        effectsText: ['The dream is in our grasp!'],
        aftermathTitle: 'ARABIA JOINS THE UNITED ARAB REPUBLIC',
        aftermathText: `Of course, we are not unopposed: the last of the Sauds still in the country are forming an insurgency against us, supported by the remnants of the Muslim Brotherhood. <br>
Defeating these Islamists will not be easy, but we have already come this far: we shall bring peace to the Arabian peninsula. <br>
Meanwhile, a storm is brewing abroad: the old Saudi regime had oil trades with many nations which are now wanting to renegotiate those deals. <br> <br>

---> Arabia becomes your protectorate <br>
---> +$10 from oil profits <br>
---> Prestige +400 <br>
---> Popularity of Nasser +15 <br>
---> Guerrillas appear in Arabia, though Nasserist guerrillas there are dismantled (their job is done) <br>
<i> With its base gone, political Islam's power starts to collapse - the 'Rigorous Islam' ideological contestation disappears and the 'Concessions to Islamists' society policy is locked</i>`,
        effects: {
          prestigeDelta: 400,
          popularityDelta: 15,
          baseIncomeDelta: 10,
          clearFlags: ['arabia_uar_pending'],
          setFlags: ['arabia_uar_joined', 'islamist_appeasement_locked'],
          conditionalOutcomeKey: 'arabia_uar_society_shift',
          countryUpdates: [
            {
              countryId: 'saudi',
              name: 'Arabia',
              bloc: 'PLAYER',
              government: 'Republic',
              inEgyptSphere: true,
              isProtectorate: true,
              contestation: null,
              guerrillas: [
                {
                  id: 'arabia_muslim_brotherhood',
                  name: 'Muslim Brotherhood',
                  flag: '🏴',
                  strength: 3,
                  maxStrength: 5,
                  alignment: 'Islamist',
                  relationWithEgypt: -90,
                  relationWithUSA: 20,
                  relationWithUSSR: -80,
                  traits: ['Islamist', 'Anti-Communist', 'Coalition', 'Fanaticism'],
                },
                {
                  id: 'house_of_saud',
                  name: 'House of Saud',
                  flag: '🇸🇦',
                  strength: 6,
                  maxStrength: 12,
                  alignment: 'Royalist',
                  relationWithEgypt: -100,
                  relationWithUSA: 40,
                  relationWithUSSR: -80,
                  traits: ['Anti-Communist', 'Coalition'],
                },
              ],
            },
          ],
          triggerNextEventId: 'evt_saudi_oil',
        },
      },
    ],
  },

  // EVT SAUDI OIL
  {
    id: 'evt_saudi_oil',
    title: 'THE CURSE OF OIL',
    imageVariant: 'oil',
    requiresFlags: ['arabia_uar_joined'],
    forbidsFlags: ['arabia_oil_decided'],
    description: `Naturally, with the integration of former Saudi Arabia into the United Arab Republic, we have come into the possession of enormous amounts of oil. <br>
While the oil may bring us great profit, it is a double-edged sword: exacerbating the division of the Arabs into rich and poor as well as intensifying imperialist interests in the region. <br>
Now, those said imperialist interests are rearing their ugly head once more: the Americans demand to know the fate of their lucrative oil trade and of the oil giant Aramco. <br>
It is tempting to tell them to get lost, but with tensions already very high over our integration of the area, it may be better to let America continue to do its business...`,
    choices: [
      {
        id: 'dont_nationalize_oil',
        label: 'Let the Americans do business (prestige -75)',
        effectsText: ['Decrease of prestge and popularity while the third world score significantly decreases. Arabian neglect increases'],
        aftermathTitle: 'BUSINESS IS BUSINESS',
        aftermathText: `After many heated debates and quarrels on the topic, we have reluctantly agreed to let the oil continue flowing as usual and Aramco continues its operations. <br>
For the American consumer, almost nothing will change: they will still get exorbitant amounts of oil, even if the controller of those oil fields is different. <br>
This policy helps make the liberation of Arabia more palatable to the US but is seen by the people as a betrayal of the anti-imperialist principles that we stand for.`,
        effects: {
          prestigeDelta: -75,
          popularityDelta: -5,
          thirdWorldDelta: -5,
          setFlags: ['arabia_oil_decided'],
          countryUpdates: [{ countryId: 'saudi', neglectDelta: 5 }],
        },
      },
      {
        id: 'nationalize_oil',
        label: 'Nationalize the oil! (prestige +100 and +$10/turn)',
        effectsText: [
          'The oil belongs to the Arab people! DEFCON and Arabian neglect decreases, while your prestige, popularity, and budget all increase. Third world score skyrockets - expect the USA to be very hostile to you!',
        ],
        aftermathTitle: 'ARAB OIL FOR THE ARABS!',
        aftermathText: `Nasser was adamant about it: the American oil companies will be nationalized without compensation! <br>
Chanting the slogan of 'Arab oil for the Arabs', a surging crowd of people immediately moved to occupy the oil wells and expulse the foreign owners. <br>
This show of Arab independence and anti-imperialism will be an inspiration for all the Third World and the profits gained from Aramco's operations will help strengthen the nation further .<br>
Washington is in uproar and is scrambling to find alternatives as the energy market is thrown into chaos. <br>
Some in the government worry of coups or assassinations plotted by the Americans: what they do not know is that if the Westerners get rid of Nasser, they will surely unleash the undying hatred of the Arab people against them. <br> <br>

---> Prestige +100 <br>
---> Popularity of Nasser +6 <br>
---> DEFCON -1 <br>
---> Neglect of Arabia -10 <br>
---> Third world score +10 <br>
---> Budget +$10/turn and American budget -$15/turn <br>
---> You touched America's oil: The US AI will make bringing you down its priority`,
        effects: {
          prestigeDelta: 100,
          popularityDelta: 6,
          defconDelta: -1,
          thirdWorldDelta: 10,
          baseIncomeDelta: 10,
          conditionalOutcomeKey: 'nationalize_aramco_shift',
          setFlags: ['arabia_oil_decided', 'aramco_nationalized'],
          countryUpdates: [
            { countryId: 'saudi', neglectDelta: -10 },
            { countryId: 'usa', relationDelta: -50 },
          ],
        },
      },
    ],
  },

  // EVT FREE PRINCES
  {
    id: 'evt_free_princes',
    title: 'THE FREE PRINCES',
    imageVariant: 'briefing',
    requiresFlags: ['arabia_uar_joined', 'free_princes_eligible'],
    forbidsFlags: ['free_princes_decided'],
    description: `We must not forget the help of friends within the Saud family to overthrow the monarchy; the 'Free Princes' (Arab National Liberation Movement), composed of the more liberal-minded elements within the royal family, proved an invaluable asset to us. <br>
They helped provide information on the state of the monarchy, delivered needed supplies to anti-Saud rebels, and, what's more, they sided with us when push came to shove and stood against the wretched Saudi system! <br>
Unfortunately, they are now demanding their cut of the deal... <br>
Their leader, Talal bin Abdulaziz Al Saud, is seeking the establishment of a constitutional monarchy in Arabia - with him at the head! <br>
We could gain a loyal collaborator in the area to rule in our stead, but that clashes with the anti-monarchy views of Nasser - did we not call to depose all kings, sultans and emirs in the region?`,
    choices: [
      {
        id: 'bring_back_sauds',
        label: "Let's bring in the Free Princes! (prestige -25)",
        effectsText: ["Arabia becomes a constitutional monarchy (don't worry, you still get the oil money!) and stability increases, prestige and popularity decreases slightly"],
        aftermathTitle: 'THE FREE PRINCES',
        aftermathText: `The Red Prince has taken up the reins and has now ascended to the vacant Arabian throne. <br>
He has pledged loyalty to Nasser and the Pan-Arab cause, and is quickly getting down to business, working with our officials and his fellow Free Princes to establish a constitution where equality before the rule of law is respected. <br>
It's a direct contradiction to our anti-monarchial rhetoric; even though King Talal may geniunely be trying his best to improve the lives of his people and to work with us, many can't help but view him with suspicion. <br>
Nasser has declined to comment on this stunning new development within the Arab World.`,
        effects: {
          prestigeDelta: -25,
          popularityDelta: -2,
          setFlags: ['free_princes_decided'],
          countryUpdates: [{ countryId: 'saudi', government: 'Monarchy', stabilityDelta: 1 }],
        },
      },
      {
        id: 'dont_bring_back_sauds',
        label: 'We oppose monarchy in all forms! (prestige +50)',
        effectsText: ['Prestige and popularity increases, but is it worth it? The Saudi guerrilla increases in strength and Arabian neglect increases'],
        aftermathTitle: 'THE UNFREE PRINCES',
        aftermathText: `We had to reject the offer of the Free Princes: the entire Al Saud family must go! <br>
For Talal and his group, who had become increasingly embittered with Nasser, this was the final straw, and they angrily left the meeting. We found out too late that they had snuck into Arabia soon after... <br>
A week later, Prince Talal and his allies resurfaced once more - in the camp of the Saudi resistance! He declared that he was 'entirely wrong' about joining Nasser and vowed to expel us from Arabia. <br>
So this is how it ends... We'll just have to defeat him on the battlefield!`,
        effects: {
          prestigeDelta: 50,
          popularityDelta: 2,
          setFlags: ['free_princes_decided'],
          countryUpdates: [{ countryId: 'saudi', neglectDelta: 5 }],
        },
      },
    ],
  },

  // EVT CE - Resignation of Nasser, June 1967
  {
    id: 'evt_nasser_resigns_1967',
    title: 'THE RESIGNATION OF PRESIDENT NASSER',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 6,
    requiresFlags: ['naksa_occurred'],
    forbidsFlags: ['nasser_resignation_decided'],
    description: `A tired and almost lifeless President Nasser has appeared on television to inform the Arab people about their defeat. <br>
He accepted all responsibility for the grave setback, and dropped a bombshell: <br> <br>

"In accordance with Article 110 of the Provisional Constitution promulgated in March 1964 I have entrusted my colleague, friend and brother Zakaria Mohieddin with taking over the point of President and carrying out the constitutional provisions on this point. <br>
After this decision, I place all I have at his disposal in dealing with the grave situation through which our people are passing…" <br> <br>

Gamal Abdel Nasser is resigning as President in favor of Vice President Zakaria Mohieddin! <br>
There is only one problem: Mohieddin wasn't even informed about it and indeed refused to take the post! <br>
Should we still go through with Nasser's resignation?`,
    choices: [
      {
        id: 'nasser_resigns_end',
        label: "It's time to resign",
        effectsText: ['The game ends immediately. Reality awaits at the end of every dream'],
        aftermathTitle: 'THE RESIGNATION OF PRESIDENT NASSER',
        aftermathText: `"I have taken a decision with which I need your help. I have decided to withdraw totally and for good from any official post or political role, and to return to the ranks of the masses, performing my duty in their midst, like any other citizen. <br>
This is a time for action, not grief. ... My whole heart is with you, and let your hearts be with me. May God be with us—hope, light, and guidance in our hearts." <br> <br>

- Gamal Abdel Nasser <br> <br>

Nasser was adamant about it: it was time for him to go and not even the protests of the people could change that. <br>
Since Vice President Mohieddin refused to take Nasser's place, the task then falls to Vice President Ali Sabri, who is a strong proponent of socialism. <br>
Nasser has departed the role of president and Prime Minister, and is now left with what is essentially an advisory role. <br>
With the failure against Israel and the resignation of Gamal Abdel Nasser, Pan-Arabism is effectively dead, but perhaps President Sabri could lead the nation into the future.`,
        effects: {
          setFlags: ['nasser_resignation_decided'],
          endGameStatus: 'DEFEAT',
          endGameTitle: 'THE RESIGNATION OF PRESIDENT NASSER',
          endGameReason:
            'With the failure against Israel and the resignation of Gamal Abdel Nasser, Pan-Arabism is effectively dead, but perhaps President Sabri could lead the nation into the future.',
        },
      },
      {
        id: 'nasser_stays_1967',
        label: 'We will stay until the end',
        effectsText: [
          'The game will continue until the end date - will you be able to make up for your spectacular losses?',
          '(Historical choice)',
        ],
        aftermathTitle: 'NASSER WILL STAY!',
        aftermathText: `In reaction to Nasser's resignation, hundreds of thousands across the Arab world took to the streets to demonstrate their support for President Nasser and to oppose his resignation, chanting "We are your soldiers, Gamal!" <br>
Faced with the great popular motion, Nasser had no choice but to retract his resignation, only a day after its announcement. <br>
We will lead the Egyptian and Arab people until the end!`,
        effects: {
          popularityDelta: 5,
          setFlags: ['nasser_stayed_1967', 'nasser_resignation_decided'],
        },
      },
    ],
  },

  // EVT CF - The Voice of the Arabs lies!, July 1967
  {
    id: 'evt_voice_of_arabs_lies',
    title: 'THE LIES OF THE ARABS',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 7,
    requiresFlags: ['naksa_occurred'],
    forbidsFlags: ['voice_of_arabs_lies_done'],
    description: `The Voice of the Arabs radio station has gotten into some very hot water! <br>
During the beginning of the Naksa, the radio station took the charge in reporting false information about the state of the war, saying that a great victory was imminent. <br>
Of course, most Arabs believed every word and a large victory celebration even took place in Jeddah - until the devastating reality began to dawn on the people. <br>
The radio station said so little about the real state of affairs that many, from the shopkeepers in the souks to the Free Officers, even took to listening to Israeli radio to find out the truth! <br>
It's clear that the Voice of the Arabs can no longer be trusted and its popularity is fast collapsing. <br> <br>

---> You lose your bonus to aligning, threatening, and subversive actions <br>
---> Nasser has become discredited <br>`,
    choices: [
      {
        id: 'voice_lies_ok',
        label: 'Proceed',
        effectsText: ['Voice of the Arabs bonus lost · Nasser becomes Discredited'],
        effects: {
          removeTraits: ['voice_of_arabs'],
          addTraits: ['discredited'],
          setFlags: ['voice_of_arabs_lies_done'],
        },
      },
    ],
  },

  // EVT CG - Your economy is kaput!, July 1967
  {
    id: 'evt_economy_crashes_1967',
    title: 'THE ECONOMY IS CRASHING!',
    imageVariant: 'oil',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 7,
    requiresFlags: ['naksa_occurred'],
    forbidsFlags: ['economy_crashed_1967'],
    description: `The Nasserist economic system that had worked so well in the years before has now been brought to a crashing halt. <br>
Its benefits began to decline around 1965, and the disastrous conflict with Israel has only sped up the process... <br>
Now, the economy is practically wrecked; our main money-maker, the Suez Canal, is shuttered to stop Israel from using it, and the oil fields of the Sinai are now in Israeli control. <br>
In addition, a huge migration from the Canal cities like Port Said and Ismalia to the overcrowded Cairo is now in progress, further complicating things... <br>
Investments are nosediving, debt has skyrocketed and major expenditures need to be cut: spending has been slashed across the board, aside from the military which sees its allowance surge. <br>
We will have to deal with this crisis soon enough, but for the time being, our budget is severely limited.`,
    choices: [
      {
        id: 'tighten_belts',
        label: 'It all comes tumbling down',
        effectsText: ['A castle built on sand... can things get any worse?'],
        aftermathTitle: 'THE ECONOMY IS CRASHING!',
        aftermathText: `Gone are the days of GDP doubling every six years - it is time to tighten our belts for the struggles ahead. <br> <br>

---> Budget -$10 <br>
---> Economic development -40 <br>
---> Positive economic events will no longer occur <br>
---> Your economic policy shifts to 'Economic Stagnation' <br>`,
        effects: {
          budgetDelta: -10,
          developmentDelta: -40,
          economicPolicy: 'economic_stagnation',
          setFlags: ['economy_crashed_1967', 'positive_econ_blocked'],
        },
      },
    ],
  },

  // EVT CH - Arab Aid to Egypt, August 1967 (Saudi monarchy)
  {
    id: 'evt_arab_aid_1967',
    title: 'WE ARE (NOT) ALONE',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 8,
    requiresFlags: ['naksa_occurred', 'saudi_is_monarchy'],
    forbidsFlags: ['khartoum_aid_done'],
    description: `The nations of the Arab world are meeting in Khartoum, Sudan to discuss the aftermath of the Naksa (the Syrians, as usual, boycotted the meeting). <br>
With our great humiliation at the hands of the Zionists, all eyes are on King Faisal: the backwards but oil-rich Saudi Arabia is expected to assume leadership of the Arabs. <br>
Much attention is being paid to the supposed Faisal-Nasser detente and indeed the two leaders drove through Khartoum with their hands clasped together as crowds cheered them on. <br>
At Khartoum, it seems that the death of Arab nationalism is unfolding... Pan-Arabism as a political force is spent and from the ashes rises an Islamic tide. <br>
It is made easier to stomach due to an annual $280 million loan to us granted by the Saudis, the Kuwaitis, and the Libyans to help soften the economic blow. <br>
We are now beholden to the very same states that our revolutionary onslaught was aimed at... From here on, the petrodollars begin to dominate Middle Eastern politics.`,
    choices: [
      {
        id: 'accept_arab_aid_monarchy',
        label: 'The Arab world has our back! (+$5/turn)',
        effectsText: [
          '+$5 in budget per turn (it won\'t undo all the damage but it will greatly help); relations increase with the countries that are granting you aid',
        ],
        aftermathTitle: 'WE ARE (NOT) ALONE',
        aftermathText: `We can no longer escape our economic problems and struggles at home with grand démarches or foreign policy victories - the harsh reality is rapidly closing in. <br> <br>

---> Your budget increases +$5 <br>
---> Relations increase with Saudi Arabia, Kuwait, and Libya (+1) <br>
---> Egypt prestige -50 <br>
---> Your foreign policy shifts back to 'Pan-Arabism' <br>
---> You can now manually sign defense treaties with monarchies`,
        effects: {
          arabAidDelta: 5,
          prestigeDelta: -50,
          foreignPolicy: 'pan_arabism',
          setFlags: ['khartoum_aid_done', 'can_defense_with_monarchies'],
          countryUpdates: [
            { countryId: 'saudi', relationDelta: 15 },
            { countryId: 'kuwait', relationDelta: 15 },
            { countryId: 'libya', relationDelta: 15 },
          ],
        },
      },
    ],
  },

  // EVT CHalt - Arab Aid to Egypt (alternate), August 1967
  {
    id: 'evt_arab_aid_alt_1967',
    title: 'WE ARE NOT ALONE',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 8,
    requiresFlags: ['naksa_occurred', 'arab_aid_alt_eligible'],
    forbidsFlags: ['khartoum_aid_done', 'saudi_is_monarchy'],
    description: `The nations of the Arab world are meeting in Khartoum, Sudan to discuss the aftermath of the Naksa (the Syrians, as usual, boycotted the meeting). <br>
With our great humiliation at the hands of the Zionists, Nasser was reluctant to even partake in the summit, fearing public wrath. <br>
Thankfully, the usual effervescent reception of the Arab crowds have reassured him: we entered Khartoum with our heads held high. <br>
Our oil-rich Arab friends, in solidarity with our struggles, have agreed to provide us an annual $300 million loan to soften the economic blow! <br>
This period of difficulties will not shatter our unity, but only bring it to further heights than ever before!`,
    choices: [
      {
        id: 'accept_arab_aid_alt',
        label: 'The Arab world has our back! (+$5/turn)',
        effectsText: [
          '+$5 in budget per turn (it won\'t undo all the damage but it will greatly help); relations increase with the countries that are granting you aid',
        ],
        aftermathTitle: 'WE ARE NOT ALONE',
        aftermathText: `Now, onto the pressing issues of the national economy... <br> <br>

---> Your budget increases +$5 <br>
---> Relations increase with the countries granting you aid +1, you can check who they are on the telex <br>
---> Your foreign policy shifts back to 'Pan-Arabism' <br>
---> Egypt prestige +10`,
        effects: {
          arabAidDelta: 5,
          prestigeDelta: 10,
          foreignPolicy: 'pan_arabism',
          setFlags: ['khartoum_aid_done'],
          countryUpdates: [
            { countryId: 'libya', relationDelta: 15 },
            { countryId: 'kuwait', relationDelta: 15 },
            { countryId: 'iraq', relationDelta: 15 },
          ],
        },
      },
    ],
  },

  // New EVT - A meeting, Aug 1967
  {
    id: 'evt_important_meeting_1967',
    title: 'A VERY IMPORTANT MEETING',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 8,
    requiresFlags: ['naksa_occurred'],
    forbidsFlags: ['asu_meeting_started'],
    description: `President Nasser has called the ASU's Supreme Executive Committee for a very important meeting. <br>
The current political system is not working: petty tyrants, incompetents, and defeatists have managed to rise to the top, right under our nose. <br>
Worse, none of the ASU's politicians spoke out about those rampant abuses of power. <br>
Perhaps it is due to the single-party rule? <br>
Nasser does not believe he has ten more years left in him, and so we must eventually ensure the system will prevent an incompetent or ignorant person or clique of persons from rising to power. <br>`,
    choices: [
      {
        id: 'asu_self_criticism',
        label: 'Let the ASU conduct its self-criticism',
        effectsText: ['The meeting continues'],
        effects: {
          setFlags: ['asu_meeting_started'],
          triggerNextEventId: 'evt_important_meeting_2_1967',
        },
      },
    ],
  },

  {
    id: 'evt_important_meeting_2_1967',
    title: 'A VERY IMPORTANT MEETING',
    imageVariant: 'briefing',
    requiresFlags: ['asu_meeting_started'],
    forbidsFlags: ['asu_meeting_decided'],
    description: `The present system has reached its limits and a new one must be formed. <br>
President Nasser believes that opposing viewpoints need to be allowed. <br>
To do that, we must bring in the old Free Officers who oppose our current course, like Abdel Latif Boghdadi and Kamal el-Din Hussein, in order to form an opposition party. <br>
Parliament would be dissolved and elections would be held at the end of the year between the two parties: Nasser's ASU and the opposition. <br>
If this is carried out, not only will we bring the Egyptian people closer to democracy, but we will also prevent a permanent dictatorship. <br>
After giving a day for the rest of the Executive Committee to ruminate on things, a second meeting has assembled. What will the final decision be?`,
    choices: [
      {
        id: 'asu_second_party',
        label: 'We need a second party',
        effectsText: ['What will happen next?'],
        aftermathTitle: 'ONE-AND-A-HALF PARTIES',
        aftermathText: `Let us begin the process of setting up a new opposition party. They would be granted the same privileges of the ASU, including their own newspaper. <br>
But... the plan has already hit a critical snag! <br>
Boghdadi and Hussein, contacted by the government, refused to partake in the opposition party! <br>
They said that Nasser's immense popularity would render any opposition ineffective. <br>
Instead, the ASU split itself into two wings, an opposition one under Zakaria Mohieddin and a government one under Anwar Sadat, with President Nasser above the fray. <br>
Hopefully, this will be enough for other viewpoints to flourish... <br> <br>

---> This may have an effect on post-Nasser power struggles (the current system does not really matter as long as Nasser is alive)`,
        effects: {
          setFlags: ['asu_meeting_decided', 'one_and_a_half_parties'],
        },
      },
      {
        id: 'asu_further_discussions',
        label: 'Further discussions must take place',
        effectsText: ['A missed opportunity or simple common sense?', '(Historical choice)'],
        aftermathTitle: 'A REJECTED PROPOSAL',
        aftermathText: `Zakaria Mohieddin was the first to speak up: adding a second party, with the consequential government infighting, would undoubtedly paralyze us at a critical time such as this. <br>
Each party would be lurking. waiting for the other one to make a mistake, stirring up the people and competing for their interests - without considering the public good. <br>
Sedki Sulayman is next to bat: the popularity of President Nasser would make it practically impossible for the opposition party to gain power. <br>
They are soon joined by Hussein el-Shafei, Anwar Sadat, and Ali Sabri: this is a simple reaction to military defeat and the more important thing right now is to mobilize the people to fight against the enemy on our lands. <br>
The discussion continued for hours and hours, and the President quickly realized that his proposals had fallen flat. <br> <br>

---> This may have an effect on post-Nasser power struggles (the current system does not really matter as long as Nasser is alive)`,
        effects: {
          setFlags: ['asu_meeting_decided'],
        },
      },
    ],
  },

  // EVT CI - Khartoum Resolution, September 1967
  {
    id: 'evt_khartoum_resolution',
    title: 'THE KHARTOUM RESOLUTION',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 9,
    requiresFlags: ['naksa_occurred'],
    forbidsFlags: ['khartoum_resolution_done'],
    description: `The Arab League summit in Khartoum has just concluded, and a common policy has been achieved. <br>
There will be: <br>
No Peace, <br>
No Recognition, and <br>
No Negotiations with Israel. <br>
There are some other things included in the document produced after the summit, like the creation of an Arab development fund and the elimination of all foreign bases in the Arab states, but the 'three nos' policy against Israel is undoubtedly the most important. <br>
Israel, as deceitful as ever, paints our new resolution as a rejection of a peaceful solution and said that they had voted to give up the Sinai and Golan back in June. <br> <br>

---> Popularity of Nasser +2`,
    choices: [
      {
        id: 'khartoum_res_ok',
        label: 'Proceed',
        effectsText: ['Popularity +2 · Israel Relations -40'],
        effects: {
          popularityDelta: 2,
          setFlags: ['khartoum_resolution_done'],
          countryUpdates: [{ countryId: 'israel', relationDelta: -40 }],
        },
      },
    ],
  },

  // EVT - Instability in the UAR, August 1967
  {
    id: 'evt_uar_instability_1967',
    title: 'A CRISIS OF CONFIDENCE',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 8,
    requiresFlags: ['naksa_occurred'],
    requiresAnyProtectorate: true,
    forbidsFlags: ['uar_instability_1967_done'],
    description: `Following the absolute defeat suffered at the hands of the Israelis, the mood in the Arab Homeland is mournful. <br>
Nasserism is losing its ideological sway: that much is clear. <br>
But to fill this void, no one knows - Nasser is still a beloved leader and opposition, though growing, still cannot pose a threat to him. <br>
Still, in the outlying provinces of the UAR, pro-independence factions are gaining more ground (probably helped by the superpowers...), as well as all manner of new systems and thoughts - one thing is for sure: the Arab nation is facing its greatest challenge yet. <br> <br>

---> All your protectorates' stability -1 <br>
---> American or Soviet oppositions may appear in your protectorates <br>
---> Neglect of all provinces +10 <br>
---> Kurdish nationalism is reinvigorated: if you own Iraq, expect a revolt in the near future`,
    choices: [
      {
        id: 'uar_instability_ok',
        label: 'Proceed',
        effectsText: ['Protectorate stability -1 · All provinces Neglect +10'],
        effects: {
          conditionalOutcomeKey: 'uar_crisis_confidence_1967',
          setFlags: ['uar_instability_1967_done'],
        },
      },
    ],
  },

  // EVT CJ - Amer's end, September 1967
  {
    id: 'evt_amer_end_1967',
    title: 'THE END OF FIELD MARSHAL AMER',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 9,
    requiresFlags: ['naksa_occurred'],
    forbidsFlags: ['amer_eliminated', 'amer_end_1967_done'],
    description: `The fun-loving Field Marshal Abdel Hakim Amer has proven to be our greatest liability. <br>
He has been the main man responsible for our army's failings; this woefully inept marshal totally chickened out in the Sinai when the Israelis turned up the heat. <br>
At the height of the conflict, Amer essentially suffered a nervous breakdown, faking reports, begging Nasser for more time, losing track of units, botching communications... <br>
The generals were treated to an embarrassing shouting match between Nasser and Amer when the President arrived at military headquarters to assess the situation. <br>
At home, it seems that the people know more about Amer's corrupt activities than Nasser does, and they are aching for some punishment! <br>
Enough is enough; it's time to drain the swamp of this 'friend' of ours!`,
    choices: [
      {
        id: 'rebuild_high_command',
        label: 'Good riddance! (prestige -5)',
        effectsText: ['Popularity increases, corruption decreases, and your army will be much more effective'],
        aftermathTitle: 'THE END OF FIELD MARSHAL AMER',
        aftermathText: `For what is probably the first time in his life, Amer is actually putting up a fight! <br>
While he may already have been fired, his officer friends are making trouble for us and are demanding his reinstatement: <br>
Never mind, we will fire them as well! <br>
This is proof that Amer and his cronies are planning a coup against Nasser and he was put under house arrest while many of his friends were given lengthy prison sentences. <br>
His sad tale ended when he committed suicide while in custody, reportedly taking poison: the loss of a former friend hurts Nasser greatly. <br> <br>

---> Prestige -5 <br>
---> Corruption -$10 <br>
---> Popularity of Nasser +3 <br>
---> Your military will be much more effective`,
        effects: {
          prestigeDelta: -5,
          corruptionDelta: -10,
          popularityDelta: 3,
          militaryDelta: 3,
          setFlags: ['amer_eliminated', 'amer_end_1967_done'],
        },
      },
    ],
  },

  // EVT CK - Towards the Bomb, July 1967
  {
    id: 'evt_towards_the_bomb_1967',
    title: 'TOWARDS THE BOMB',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 7,
    requiresFlags: ['barakah_occurred'],
    forbidsFlags: ['towards_bomb_done'],
    description: `With the despicable usage of a nuclear weapon on our territory, President Nasser has seen fit to undertake the nation's nuclear weapons program. <br>
Israel can no longer claim to be innocent: their hand has been revealed and we must act in self-defense by developing our own bomb. <br>
Back in 1961, our first nuclear reactor (ETRR-1) was built with Soviet assistance, and Nasser is now contacting the Soviets asking for help in advancing our nuclear research. <br>
The Soviets, just as shocked as we were at the Zionist aggression, quickly agreed to provide technical advisors and even a prototype nuclear missile! <br>
Our nation's best nuclear scientists and experts are working day and night to create the ultimate weapon: very soon, the Arabs will have the bomb! <br> <br>

---> You can now research nuclear weapons <br>
---> Third world score -3`,
    choices: [
      {
        id: 'towards_bomb_ok',
        label: 'Proceed',
        effectsText: ['Unlocks Arab Nuclear Weapons in R&D · Third World Score -3'],
        effects: {
          thirdWorldDelta: -3,
          unlockRnD: ['arab_nukes'],
          setFlags: ['towards_bomb_done'],
        },
      },
    ],
  },

  // EVT CL - Soviet Reliance, October 1967
  {
    id: 'evt_soviet_help_1967',
    title: 'THE SOVIET HELP?',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 10,
    requiresFlags: ['naksa_occurred'],
    forbidsFlags: ['soviet_help_1967_decided'],
    description: `In the wake of the great setback against Israel, Nasser points the finger at America: diplomatic relations have been severed as Nasser alleges close cooperation between the two. <br>
Of course, this provides the perfect opportunity for the communists to step in: Soviet arms and aid are always welcome! <br>
Plus, they also severed diplomatic ties to the illegitimate Israeli nation, did they not? <br>
However... should we really pursue such a path and start relying on the USSR? Were we not also opposed to communism? After the Arab rout, those noble statements about third-world leadership and the like are sounding less and less appealing...`,
    choices: [
      {
        id: 'accept_soviet_help_1967',
        label: 'We accept the Soviets with open arms! (prestige -50)',
        effectsText: ['It is time to stop dreaming', '(Historical choice)'],
        aftermathTitle: 'THE SOVIET HELP!',
        aftermathText: `It's all right: we do not have to like communism to forge a close friendship with the Russians. <br>
Much rejoicing was had over the arrival of fresh Soviet arms by way of sea and air to replace our losses - other Arab countries are also grateful at the military aid provided. <br>
Nasser has now fully tilted towards the communists in the Cold War and the balancing act we once played between the two blocs is a thing of the past. <br>
The less charitable paint the increased dependence of the USSR as our nation becoming a Soviet client state... <br> <br>

---> Prestige -50 and Soviet prestige +100 <br>
---> Your military will be sligntly more effective <br>
---> Third world score -4 <br>
---> The USSR will be less aggressive towards you <br>
---> Your foreign policy shifts to 'Soviet Alignment' <br>`,
        effects: {
          prestigeDelta: -50,
          ussrPrestigeDelta: 100,
          militaryDelta: 1,
          thirdWorldDelta: -4,
          foreignPolicy: 'pro_soviet',
          addTraits: ['soviet_client'],
          setFlags: ['soviet_aid_accepted', 'soviet_help_1967_decided'],
          countryUpdates: [{ countryId: 'ussr', relationDelta: 25 }],
        },
      },
      {
        id: 'reject_soviet_help_1967',
        label: 'We cannot become dependent on the communists! (prestige +25)',
        effectsText: ['No, you will not have many friends among the superpowers, but perhaps the third world is all you need'],
        aftermathTitle: 'THE SOVIET HELP?',
        aftermathText: `We kindly turned down their offer of arms shipments. <br>
Nasser will instead find other partners like China to purchase equipment from. <br>
Their arms may not be as advanced as what the Soviets have, but there is much less risk of imperialist strings attached.`,
        effects: {
          prestigeDelta: 25,
          thirdWorldDelta: 2,
          setFlags: ['soviet_help_1967_decided'],
          countryUpdates: [{ countryId: 'china', relationDelta: 15 }],
        },
      },
    ],
  },

  // EVT CM - Try the UAR again, November 1967
  {
    id: 'evt_try_uar_again_1967',
    title: "LET'S TRY THIS UNION THING AGAIN",
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1967,
    triggerMonth: 11,
    requiresFlags: ['barakah_occurred'],
    forbidsProtectorates: ['syria'],
    forbidsFlags: ['uar_2_1967_decided'],
    description: `With our technical victory over Israel (after all, they were forced to break out nuclear weapons) a wave of celebration and euphoria sweeps the Arab homeland once more. <br>
Popular riots occurred in Jeddah which were suppressed while in Jordan, the armed forces was sent in to deal with the crowds and Amman looks more like an army camp than a city. <br>
In Syria, massive demonstrations occur all across the nation calling for a renewed union between our two countries. <br>
The situation is such that Syrian leader Salah Jadid is rapidly losing control of the situation and some Ba'ath Party members, caught up in the heat of the moment, are also breaking ranks and openly backing a union between the Arab nations. <br>
Former Syrian army chief Ziad al-Hariri has just arrived in Damascus from his self-imposed exile: he is a staunch Arab nationalist and a supporter of Nasser and his arrival draws large crowds. <br>
There could be a great opportunity here for us...`,
    choices: [
      {
        id: 'depose_syria_uar_2',
        label: 'Depose the Syrian government and move in! (-$10/prestige +150)',
        cost: 10,
        effectsText: ['The UAR is formed if it wasn\'t before, and Syria becomes your protectorate'],
        aftermathTitle: "LET'S TRY THIS UNION THING AGAIN",
        aftermathText: `Enough is enough: with a little prodding from us, Ziad al-Hariri, along with the help of some prominent Ba'ath Party members and army generals overthrew Salah Jadid and took power in Damascus! <br>
Faced with the popular pressure (and some behind-the-scenes diplomatic wrangling), the new government announced that it would be joining into a union with Egypt. <br>
A United Arab Republic is reformed once more! <br>
Of course, we will have to make some promises to the Ba'ath Party and get into some tricky compromises, but, for the first time in many years, a concrete pan-Arab victory has been achieved. <br>
Let the despots, the colonialists, the imperialists, and their collaborators tremble: Nasser is back! <br> <br>

---> Prestige +150 <br>
---> Popularity of Nasser +5 <br>
---> Stability of Jordan -2 (if it is not a republic), Stability of Saudi Arabia -1 (if it is not a republic) <br>
---> Syria becomes your protectorate <br>
---> The United Arab Republic is formed (if it was not before) <br>
---> Oppositions appear all over the Arab world`,
        effects: {
          budgetDelta: -10,
          prestigeDelta: 150,
          popularityDelta: 5,
          foreignPolicy: 'pan_arabism',
          conditionalOutcomeKey: 'uar_2_syria_annex',
          setFlags: ['uar_formed', 'uar_2_1967_decided'],
        },
      },
      {
        id: 'stay_away_syria_uar_2',
        label: 'Let us stay away from the Syrian situation',
        effectsText: ['You are offered destiny and choose to run away?'],
        aftermathTitle: 'CORRECTIVE MOVEMENTS',
        aftermathText: `In an attempted revolution, Ziad al-Hariri tried to march on the presidential compound. <br>
He soon met his end, along with hundreds of other people, when the beleaguered Syrian army opened fire on the crowds. <br>
The whole thing soon sputtered out as it became clear that without the support of the army, the revolution would fail. <br>
Syrian politics are as chaotic as ever, and Minister of Defense Hafez al-Assad overthrew Jadid in a palace coup in the fallout of the suppresion. <br>
Some think we may have missed our last, best chance to integrate Syria and launch an Arab union...`,
        effects: {
          setFlags: ['uar_2_1967_decided'],
          countryUpdates: [
            {
              countryId: 'syria',
              relationDelta: -15,
              government: 'Dictatorship',
              stabilityDelta: 2,
              opposition: null,
            },
          ],
        },
      },
    ],
  },

  // EVT CN - Karameh Battle, March 1968
  {
    id: 'evt_karameh_1968',
    title: 'KARAMEH',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1968,
    triggerMonth: 3,
    requiresFlags: ['naksa_occurred'],
    forbidsFlags: ['karameh_done'],
    description: `It seems that the Israelis are not so invincible after all! <br>
After several harrassment operations by Palestinian fedayeen hiding out in Jordan, the IDF had enough and launched an assault on the Jordanian town of Karameh, the base of the PLO fighters. <br>
Using paratroopers, tanks, APCs, helicopters, jet fighters, and bombers, it seemed like an easy win for Israel and indeed that is what Defense Minister Moshe Dayan predicted. <br>
However, those ill-trained and underequpped Palestinians fought tenaciously and held their ground until the Jordanian army could join them. <br>
Facing this unexpected resistance, the Israelis withdrew in shame, suffering heavy losses in the process. <br>
If every Arab fought like the Palestinians did at Karameh, there would have been no doubt as to the victor in the war last year.`,
    choices: [
      {
        id: 'karameh_heroes',
        label: 'They are true heroes!',
        effectsText: ['How come the Palestinians fought bravely while the mighty Egyptian army completely folded?'],
        aftermathTitle: 'KARAMEH',
        aftermathText: `It seems as if the Arabs have a new hero, much to Nasser's detriment as he watches what seems to be his replacement from afar. <br>
Across the Arab world, volunteers are flocking to join Fatah; long lines of men in Arab cities waiting to be enlisted by the fedayeen are a common sign, and the guerrillas' valor is extolled in mosques, schools, and the streets. <br>
Never mind that the town's name, Karameh, means 'dignity' in Arabic: the symbolic victory of the 'battle for dignity' has been forever imprinted into the Arab psyche. <br>
Tired of unending defeat from Nakba to Naksa, the Palestinian resistance becomes ever more fanatic: <br>
Fatah grows at spectacular speed and its commander Yasser Arafat is thrust into the limelight as the Jordanian government's concern grows... <br> <br>

---> Prestige -10 <br>
---> Palestinian guerrillas in Jordan grow larger <br>
---> All Palestinian groups gain the 'fanaticism' trait and Fatah gains the 'charismatic leader' trait`,
        effects: {
          prestigeDelta: -10,
          conditionalOutcomeKey: 'karameh_fatah_boost',
          setFlags: ['karameh_done'],
        },
      },
    ],
  },

  // EVT CO - Soviet Naval Bases in Egypt, January 1968
  {
    id: 'evt_soviet_bases_1968',
    title: 'SHOULD WE HOUSE SOVIET BASES?',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1968,
    triggerMonth: 1,
    requiresFlags: ['soviet_aid_accepted'],
    forbidsFlags: ['soviet_bases_1968_decided'],
    description: `We can not forget the Soviets' support to us in the Naksa; when the Israelis were getting ready to march on Syria, the Soviets warned them to stop, and soon enough, a ceasefire was hurriedly signed. <br>
Soviet shipments of arms continue as more and more Arab armies are sporting Soviet-made equipment. <br>
Now, we could perhaps take the next step in our relationship and give the Soviets naval bases in the country. <br>
It's a very bold move, but those bases would ward off Israeli attacks and give us the means by which we will be launching the next war to liberate the Sinai.`,
    choices: [
      {
        id: 'grant_soviet_bases',
        label: 'Let the Russians set up shop! (prestige -100)',
        effectsText: [
          'Soviet naval bases are now present in Egypt and the Soviets will randomly give you economic aid',
          '(Historical choice)',
        ],
        aftermathTitle: 'SOVIETS ON THE SUEZ',
        aftermathText: `Let's give the Soviets what they've been wanting for years: naval bases in Alexandria, Port Said, and Marsa Matruh. <br>
The last hopes of a balancing game are now gone as the Soviet navy begins arriving in the new facilities. <br>
Even better, 1,500 Soviet military advisors are arriving to assist our army! <br>
[IF_FLAG:nam_leader]It's the death of Nasser's supposed Third-World leadership: if even the chairman of the Non-Aligned Movement got sucked into one of the blocs, what more of other nations? <br> [/IF_FLAG]
Strangely enough, this did not kill off our popularity as much as we thought it would: indeed, the Syrian, Iraqi, and Algerian leaders are also offering their naval facilities to the Soviets! <br> <br>

--> The Soviets will randomly aid you <br>
--> Your Third World score is set to -10 (you are now fully committed to one of the superpowers!) <br>
--> The USSR will no longer stick its nose into your affairs, no matter how high the Third World score gets <br>
--> Nasser's popularity -2, and prestige -100`,
        effects: {
          prestigeDelta: -100,
          popularityDelta: -2,
          setThirdWorld: -10,
          arabAidDelta: 5,
          militaryDelta: 2,
          removeTraits: ['soviet_client'],
          addTraits: ['soviet_base'],
          setFlags: ['soviet_bases_egypt', 'soviet_bases_1968_decided'],
          countryUpdates: [
            { countryId: 'ussr', relationDelta: 30 },
            { countryId: 'iraq', relationDelta: 10 },
            { countryId: 'syria', relationDelta: 10 },
            { countryId: 'algeria', relationDelta: 10 },
          ],
        },
      },
      {
        id: 'refuse_soviet_bases',
        label: 'We have gone far enough with the Soviets',
        effectsText: ['Foreign bases? In Egypt? What is the madness? Are we not good anti-imperialists?'],
        aftermathTitle: 'NO BASES',
        aftermathText: `Soviet bases in Egypt would represent a huge provocation to the West that would not be ignored. <br>
Let's not try to attract too much attention to us and focus on the Sinai problem.`,
        effects: {
          setFlags: ['soviet_bases_1968_decided'],
        },
      },
    ],
  },

  // Special EVT Pharaoh (popularity === 100 && prestige >= 3000)
  {
    id: 'evt_peoples_pharaoh',
    title: "THE PEOPLE'S PHARAOH",
    imageVariant: 'briefing',
    minPopularity: 100,
    prestigeReq: 3000,
    forbidsFlags: ['peoples_pharaoh_done'],
    description: `After a series of great victories across the Arab homeland, Nasser's popularity only continues to surge. <br>
Admired for his wildly successful domestic and foreign policies, the people of the Middle East look up to him as the one to unify the disparate Arab lands. <br>
Protests demanding unification with Egypt only grow in size and from the snow-capped mountains of Morocco to the desert sands of Oman, a common dream is emerging: will Nasser be able to seize the chance? <br> <br>

<i> This event occurred because your popularity and prestige skyrocketed! </i>`,
    choices: [
      {
        id: 'peoples_pharaoh_ok',
        label: 'The Arab peoples are about to be united! (prestige +1000)',
        effectsText: ['The dream is in reach - make it a reality!'],
        aftermathTitle: "THE PEOPLE'S PHARAOH",
        aftermathText: `---> Prestige +1000 <br>
---> Egyptian oppositions appear all across your sphere of influence! <br>
---> If you already have oppositions, those countries are instead destabilized <br>
---> You will be able to switch society policy to 'Popular Mobilization' free of charge!`,
        effects: {
          prestigeDelta: 1000,
          conditionalOutcomeKey: 'peoples_pharaoh_wave',
          setFlags: ['peoples_pharaoh_done', 'free_popular_mobilization'],
        },
      },
    ],
  },

  // Special EVT Nassermania (popularity > 80)
  {
    id: 'evt_nassermania',
    title: 'NASSERMANIA',
    imageVariant: 'briefing',
    minPopularity: 81,
    forbidsFlags: ['nassermania_done'],
    description: `Nasser's charm and charisma has captured the entire Arab world. <br>
The common men huddle around the radio, in the backstreets and basements of a hundred different cities, just to listen to what the Arab leader has to say next. <br>
Printing presses across the homeland continually churn out pictures of Nasser, which are immediately displayed by his supporters in their homes, in public spaces, or in protests. <br>
Going to the cinema to watch footage of Nasser's speeches is now a popular pastime. <br>
A delirious frenzy of excitement has washed over an entire people! <br> <br>

<i> This event occurred because your popularity skyrocketed! </i>`,
    choices: [
      {
        id: 'nassermania_ok',
        label: 'Gamal - beloved of millions! (prestige +500)',
        effectsText: ['We march in his footsteps!'],
        aftermathTitle: 'NASSERMANIA',
        aftermathText: `"Gamal, beloved of millions – Gamal! <br>
We’re marching in your footsteps – marching – Gamal. We’re rising toward the light – we’re advancing toward the good. <br>
We’re with you, beloved of millions! <br>
We’re the millions – we’re the millions! <br> <br>

We’re awakening the East in its entirety – its valleys and mountains. <br>
Founded on its people, its heroes. <br>
With the hero of the Arab nation – we’re the millions. In light, blessing and freedom – we’re the millions. Gamal, beloved of millions." <br>
- A 1958 song <br> <br>

---> Prestige +500 <br>
---> Egyptian oppositions appear in 5 random Arab countries <br>
---> You will be able to switch society policy to 'Popular Mobilization' for only 100 prestige`,
        effects: {
          prestigeDelta: 500,
          conditionalOutcomeKey: 'nassermania_wave',
          setFlags: ['nassermania_done', 'cheap_popular_mobilization'],
        },
      },
    ],
  },

  // EVT - Bar Lev Line, March 1968
  {
    id: 'evt_bar_lev_line',
    title: 'THE BAR-LEV LINE',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1968,
    triggerMonth: 3,
    requiresFlags: ['naksa_occurred'],
    forbidsFlags: ['bar_lev_done'],
    description: `The Zionist army, tired of constant artillery bombardment and having set up in the Sinai for a long time, is beginning construction work on a chain of fortifications along the Suez Canal. <br>
Israeli Chief of Staff Haim Bar-Lev initiated the program and gives his name to the defensive works - the "Bar-Lev Line".
Its main feature is to be a massive, continuous sand wall along the length of the canal, supported by another, smaller concrete wall. <br>
Several strongpoints along the Bar-Lev Line are to be set up by the IDF, with enough bunkers, artillery, and mortar to foil a hastily-organized crossing. <br>
Naturally, Tel-Aviv is extremely optimistic, and boasts about turning the Canal area into a graveyard for Egyptian soldiers. <br>
God willing, we will find a way to breach the Zionists' walls and reclaim the Sinai! <br> <br>

---> Israel stability +1 <br>
---> Israel gains an advantage in the future war`,
    choices: [
      {
        id: 'bar_lev_ok',
        label: 'Proceed',
        effectsText: ['Israel Stability +1 · Bar-Lev Line constructed'],
        effects: {
          setFlags: ['bar_lev_done', 'bar_lev_constructed'],
          countryUpdates: [{ countryId: 'israel', stabilityDelta: 1 }],
        },
      },
    ],
  },

  // EVT CP - War of Attrition, October 1968
  {
    id: 'evt_war_of_attrition',
    title: 'A WAR OF ATTRITION',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1968,
    triggerMonth: 10,
    requiresFlags: ['naksa_occurred'],
    forbidsFlags: ['war_of_attrition_started'],
    description: `The Zionists may have won the battle, but they will not win the war! <br>
Ever since the Israelis took positions on the other side of the Suez Canal, we have given them no rest: constantly bombarding them with heavy artillery, while in the sky great battles occur between our daring pilots and the Israelis. <br>
Ships are sunk, cities are bombed, and yet no one makes any headway... <br>
By bogging down the IDF in attrition warfare, we deplete their stocks of manpower and equipment in order to make the inevitable liberation of the Sinai easier.`,
    choices: [
      {
        id: 'wage_attrition',
        label: 'The war will be bloody! (-$5)',
        cost: 5,
        effectsText: ['We will bleed them dry for the Sinai'],
        aftermathTitle: 'A WAR OF ATTRITION',
        aftermathText: `The Israeli Air Force retaliated strongly and launched a bold attack into Egypt itself: the bridge at Qena was wrecked and Israeli paratroopers sabotaged the power stations at Nag Hammadi. <br>
Cairo was plunged into a blackout and Nasser is forced to halt offensive operations for a few months. <br>
Once we get the power back up and running and once the defenses are constructed we will have our revenge! <br> <br>

---> A costly and inconclusive war is being fought in the Sinai`,
        effects: {
          budgetDelta: -5,
          setFlags: ['war_of_attrition_active', 'war_of_attrition_started'],
        },
      },
    ],
  },

  // EVT Helwan-300, May 1969
  {
    id: 'evt_helwan_300',
    title: 'THE HELWAN HA-300',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1969,
    triggerMonth: 5,
    forbidsFlags: ['helwan_300_decided'],
    description: `The Helwan HA-300, our planned supersonic interceptor, is stalling! <br>
It has a long and storied past - a project of Messerschmitt himself, which he designed while working for the Spanish aviation. We managed to acquire the blueprints in 1959 and moved the development of the project to Helwan. <br>
Here, however, it continues running into troubles. The E-300 aircraft engine, fully made and designed in Egypt, is facing teething problems. <br>
Over budget and behind schedule, the program is facing what seems to be the final nails in its coffin after the German engineers were forced to leave Egypt after death threats by Mossad. <br>
Can we still get the HA-300 to soar, or is it doomed to crash and burn?`,
    choices: [
      {
        id: 'scrap_helwan_300',
        label: 'Put that hunk of junk in the scrapyard (prestige -50)',
        effectsText: ['What a waste of perfectly good money!', '(Historical choice)'],
        aftermathTitle: 'THE HELWAN HA-300',
        aftermathText: `A combination of financial and political difficulties laid the HA-300 project to rest. <br>
Moving forward, we will instead purchase foreign aircraft rather than go through the costly and difficult process of creating an indigenous design. <br>
It would be much lighter on the treasury anyway...`,
        effects: {
          prestigeDelta: -50,
          setFlags: ['helwan_300_decided'],
        },
      },
      {
        id: 'fund_helwan_300',
        label: 'Redouble our efforts! (-$5/turn)',
        effectsText: ['Arms race spending increases, and your military becomes more effective'],
        aftermathTitle: 'THE HELWAN HA-300',
        aftermathText: `Our top engineers have been put to the task: fix the HA-300 as soon as possible! <br>
Even more money is being thrown at the project, from salary increases to hiring more engineers and constructing more manufacturing plants. <br>
It is a long and arduous path, but we are confident that a truly Egyptian aircraft will fly, protecting the skies above the Arab homeland. <br>
Even if we don't achieve instant results, more investments into the military-scientific-industrial complex will always pay off in the long run. <br> <br>

---> Arms race spending +$5/turn <br>
---> Your military becomes more effective (not because the HA-300 is flying, but as a consequence of the increased investments into the sector)`,
        effects: {
          militaryDelta: 1,
          setFlags: ['helwan_300_decided', 'helwan_300_upkeep'],
        },
      },
    ],
  },

  // EVT CQ - 1 September Revolution, September 1969
  {
    id: 'evt_libya_revolution_1969',
    title: 'THE 1 SEPTEMBER REVOLUTION',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1969,
    triggerMonth: 9,
    requiresFlags: ['libya_is_monarchy'],
    forbidsFlags: ['libya_september_1_done'],
    description: `While oil may have been found in Libya in 1959, almost none of those benefits went to the people and the oil money ended up getting concentrated in the hands of those in power. <br>
Now, tensions have boiled over and a group of young army men called the Free Officers Movement gained control of several major cities in the nation. <br>
King Idris of Libya, in Turkey for medical treatment, appears to have abdicated and his designated heir renounced the throne before being placed under house arrest: a Libyan Revolutionary Command Council has been set up and its first announcement is to declare a republic! <br>
Indeed, there are many similarities between the Libyan revolution and the one in Egypt over fifteen years ago... <br>
Their leader Captain Muammar Gaddafi is promoted to Colonel and is now the ruler of Libya: how will this young Arab nationalist make an impact on the world?`,
    choices: [
      {
        id: 'libya_gaddafi_welcome',
        label: 'The Arab revolution is not dead! (prestige +75)',
        effectsText: ['Prestige +75 and popularity +2, Libya becomes a friendly dictatorship'],
        aftermathTitle: 'THE 1 SEPTEMBER REVOLUTION',
        aftermathText: `Colonel Gaddafi practically worships Nasser: it's good to have a victory in times like these. <br>
The Arab nationalist takeover in an oil-rich desert nation rang alarm bells in Saudi Arabia which quickly busted a Nasserite coup attempt by air force members. <br>
Our two countries are quickly becoming fast friends: Nasser said of Gaddafi that he was just like him when he was younger. <br>
The spirit of Omar Al-Mukhtar lives on - perhaps one day, Muammar Gaddafi may be the man leading the charge of Arab nationalism.`,
        effects: {
          prestigeDelta: 75,
          popularityDelta: 2,
          setFlags: ['libya_september_1_done'],
          countryUpdates: [
            {
              countryId: 'libya',
              government: 'Dictatorship',
              bloc: 'NON_ALIGNED',
              inEgyptSphere: true,
              relationDelta: 50,
            },
            { countryId: 'saudi', opposition: null },
          ],
        },
      },
    ],
  },

  // EVT - Quadrilateral Conference, September 1969
  {
    id: 'evt_quad_conference_1969',
    title: 'A MEETING OF FOUR',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1969,
    triggerMonth: 9,
    requiresFlags: ['naksa_occurred'],
    forbidsFlags: ['quad_conference_done'],
    description: `Part of the reason for the Naksa was the practically zero coordination between the Arab militaries. <br>
To that end, we have just met with the leaders and defense ministers of Syria, Jordan, and Iraq, in order to discuss the preparation of an eastern front in the coming reckoning with Israel. <br>
We agreed to set up a unified military command to facilitate coordination of troops. In fact, we are already taking steps to unify our naval and air forces with the Syrian ones!  <br>
By troop count alone, our militaries can mobilize two million men and four thousand tanks, far surpassing the Israelis. The Iraqis are proposing two phases of war - a defensive one, where everybody stands their ground even if Damascus or Amman is captured, and then a liberatory one, where the combined Arab forces will go on the offensive and utterly crush the Zionist entity. <br>
The Arabs are finally cooperating: the Syrians agreed to send a tank division to the Jordanian front, and the Iraqis are pledging to build more air bases. <br>
On the last day of the meeting, a Sudanese delegation arrived and promised to reorganize and re-arm their army within two years' time in order to take part in the fighting. <br>
God willing, with our Arab brethren standing by us, we will be victorious! <br> <br>

---> Relations with Syria, Iraq, and Jordan +2 <br>
---> Relations with Sudan +1 <br>
---> You gain an advantage in the future war with Israel`,
    choices: [
      {
        id: 'quad_conf_ok',
        label: 'Proceed',
        effectsText: ['Arab coordination strengthens'],
        effects: {
          militaryDelta: 1,
          setFlags: ['quad_conference_done'],
          countryUpdates: [
            { countryId: 'syria', relationDelta: 20 },
            { countryId: 'iraq', relationDelta: 20 },
            { countryId: 'jordan', relationDelta: 20 },
            { countryId: 'sudan', relationDelta: 10 },
          ],
        },
      },
    ],
  },

  // EVT - Operation Raviv (Zaafarana Fail), September 1969
  {
    id: 'evt_zaafarana_fail',
    title: 'ZAAFARANA',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1969,
    triggerMonth: 9,
    requiresFlags: ['war_of_attrition_active'],
    forbidsFlags: ['zaafarana_done'],
    description: `The Israelis have conducted an outrageous raid on the Red Sea coast! <br>
Under cover of darkness, an armored IDF attack force was dropped off at El Hafair. The perfidious Zionists were masquerading as our troops, using captured Egyptian uniforms, T-55s, and BTR-50s! <br>
They proceeded to make their way south over a distance of 80km, easily overcoming the scattered resistance along their drive. <br>
Eventually, they entered the sleepy town of Zaafarana, destroying the radar stations and military outposts with the help of air support. They were successfully extracted after dealing a hundred casualties. <br>
President Nasser was so shocked by the raid that he suffered a heart attack: upon recovery, he ordered a largely-ineffective airstrike as retaliation. <br>
If we were confident in our newly-armed military's abilities to confront the enemy, perhaps it would be better to think again... <br> <br>

---> Prestige -50 <br>
---> Popularity -2 <br>
---> Israeli raids will become more frequent`,
    choices: [
      {
        id: 'zaafarana_fail_ok',
        label: 'Proceed',
        effectsText: ['Prestige -50 · Popularity -2'],
        effects: {
          prestigeDelta: -50,
          popularityDelta: -2,
          setFlags: ['zaafarana_done', 'israeli_raids_frequent'],
        },
      },
    ],
  },

  // Failed Operation Raviv (Zaafarana Alt Win), September 1969
  {
    id: 'evt_zaafarana_win',
    title: 'ZAAFARANA',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1969,
    triggerMonth: 9,
    minMilitary: 6,
    requiresFlags: ['war_of_attrition_active'],
    forbidsFlags: ['zaafarana_done'],
    description: `We have eliminated an Israeli raiding party on the Red Sea coast!
Under cover of darkness, an armored IDF attack force was dropped off at El Hafair. The perfidious Zionists were masquerading as our troops, using captured Egyptian uniforms, T-55s, and BTR-50s! <br>
Thankfully, our nearby armored divisions immediately responded, moving from north and south and trapping the raiders at the coast. Anti-air crews were alerted and shot down many Israeli A-4 Skyhawks sent to save the operation. <br>
The Israeli force was liquidated and its commandos are now rotting in our prisons. <br>
President Nasser is pleased at his military's capabilities, and ordered a bombing raid on Israeli positions in the Sinai as retaliation: they have hit most of their targets. <br>
With this victory, we have made the Zionists think twice about striking us again! <br> <br>

---> Prestige +75 <br>
---> Popularity +5 <br>
---> Israeli raids will become less frequent`,
    choices: [
      {
        id: 'zaafarana_win_ok',
        label: 'Proceed',
        effectsText: ['Prestige +75 · Popularity +5'],
        effects: {
          prestigeDelta: 75,
          popularityDelta: 5,
          setFlags: ['zaafarana_done', 'israeli_raids_rare'],
        },
      },
    ],
  },

  // EVT CR - Rogers Plan, July 1970
  {
    id: 'evt_rogers_plan_1970',
    title: 'THE ROGERS PLAN',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1970,
    triggerMonth: 7,
    requiresFlags: ['naksa_occurred', 'war_of_attrition_active'],
    forbidsFlags: ['rogers_plan_decided'],
    description: `[IF_FLAG:soviet_bases_egypt]In the Sinai, the war is quickly heating up, as the Soviets are providing advanced SAM systems to us, and Soviet pilots are even fighting (and dying) against Israel! <br> [/IF_FLAG]
To prevent an unstoppable escalation of tensions, the American Secretary of State William Rogers has put forward his plan for peace in Palestine. <br>
He calls for the implementation of UNSC Resolution 242, supporting 'land for peace' (peace between the Arab states and Israel if Israel withdraws from the land it has occupied) and a just solution to the refugee problem. <br>
Also included is an immediate ceasefire in the Suez. <br>
Israel's vocal opposition to this plan is no surprise at all, and so do the Arab states who did not support the UN resolution (Syria, Iraq, Palestine, and others...) <br>
Still, this war of attrition is costly in lives, money, and equipment, and King Hussein of Jordan seems to be supporting a peace. Should we support the Rogers Plan?`,
    choices: [
      {
        id: 'accept_rogers_plan',
        label: "Let's support the Rogers Plan! (prestige +50)",
        effectsText: [
          'The Arabs will not like this, but it represents a very real step towards peace',
          '(Historical choice)',
        ],
        aftermathTitle: 'NASSER ACCEPTS THE ROGERS PLAN!',
        aftermathText: `Nasser has dropped his bombshell: the United Arab Republic will be accepting the Rogers Plan! <br>
Traditional Arab policies as well as the Khartoum resolutions are thrown aside: the Arab world is in uproar! <br>
[IF_NOT_FLAG:vp_boghdadi]Vice President Anwar Sadat refused to accept his boss's position and retreated back to his home village in protest. <br> [/IF_NOT_FLAG]
Also in opposition are several Arab countries and the PLO: when Arafat used his Cairo radio station to criticize us, it was speedily shut down. Even the Harakiyyin (Arab Nationalist Movement) has come out against us. <br>
With Nasser of all people accepting the ceasefire plan, Israel tones down its intransigence and is also moving towards acceptance. <br> <br>

---> Prestige +50 <br>
---> Relations decrease with several Arab countries, as well as the Palestinian guerrillas <br>
---> Popularity of Nasser -10 <br>
---> Third world score -4 <br>
---> Several of your oppositions disappear <br>
---> The War of Attrition should end soon`,
        effects: {
          prestigeDelta: 50,
          popularityDelta: -10,
          thirdWorldDelta: -4,
          setFlags: ['rogers_accepted', 'rogers_plan_decided'],
          countryUpdates: [
            { countryId: 'syria', relationDelta: -15, opposition: null },
            { countryId: 'iraq', relationDelta: -15, opposition: null },
            { countryId: 'algeria', relationDelta: -15, opposition: null },
            { countryId: 'libya', relationDelta: -15, opposition: null },
            { countryId: 'sudan', relationDelta: -15, opposition: null },
          ],
        },
      },
      {
        id: 'reject_rogers_plan',
        label: 'No negotiations with Israel! (prestige -25)',
        effectsText: ['What was taken by force can only be restored by force'],
        aftermathTitle: 'NASSER REJECTS THE ROGERS PLAN',
        aftermathText: `It was to be expected that Nasser would reject the Rogers plan. <br>
The Khartoum Resolution made it very clear that there would be no negotiation, recognition, or peace with the Zionist entity. <br>
As long as Israel exists on those rightful Arab lands, they will have no rest. <br>
The Americans blast us for our intransigence...`,
        effects: {
          prestigeDelta: -25,
          setFlags: ['rogers_plan_decided'],
          countryUpdates: [{ countryId: 'usa', relationDelta: -15 }],
        },
      },
    ],
  },

  // EVT CS - Sadat or Boghdadi, June 1970
  {
    id: 'evt_sadat_or_boghdadi',
    title: 'SADAT OR BOGHDADI?',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1970,
    triggerMonth: 6,
    requiresFlags: ['naksa_occurred'],
    forbidsFlags: ['vp_decided'],
    description: `It is time to start seriously considering replacing Anwar El Sadat as Vice President. <br>
He is simply a poseur who has reportedly taken many bribes from the Saudis; Sadat has now become a liability. <br>
Instead, we will make Abdel Latif Boghdadi our second-in-command: another fellow Free Officer, he resigned in 1962 in protest of our closeness to the Soviets, but perhaps now is the time to bring him back. <br>
Boghdadi will be visiting the USSR to judge the alliance between our two countries, but right now we need to decide: should Sadat be sacked?`,
    choices: [
      {
        id: 'appoint_boghdadi_vp',
        label: 'Sadat must go!',
        effectsText: ['Abdel Latif Boghdadi becomes second-in-command, third world score +3'],
        aftermathTitle: 'VICE PRESIDENT BOGHDADI',
        aftermathText: `Anwar Sadat has been removed as Vice President and has instead been reinstated as the Speaker of the National Assembly. <br>
This move effectively puts him out of the running as the nation's next president: instead, the number-2 slot will be filled by Abdel Latif, a competent administrator in his own right. <br>
For the time being, he has toned down the criticisms of the USSR, but he still prefers a closer relationship with the US. <br>
Much to the detriment of the pan-Arabists in the government, the new vice president supports an 'Egypt first' policy. <br> <br>

---> Third-world score +3`,
        effects: {
          thirdWorldDelta: 3,
          setFlags: ['vp_boghdadi', 'vp_decided'],
        },
      },
      {
        id: 'keep_sadat_vp',
        label: 'We can keep him as vice-president',
        effectsText: [
          "Sadat will stay, that probably won't affect anything anyway",
          '(Historical choice)',
        ],
        aftermathTitle: 'VICE PRESIDENT SADAT',
        aftermathText: `It has been decided that Anwar Sadat must stay in the vice-presidency. <br>
We cannot have Boghdadi, with his criticisms of the Soviets, sink our growing friendship with the USSR at a time when we need it the most. <br>
Sadat does not have much charisma or popularity: we can get back to the issue of succession at a later date.`,
        effects: {
          setFlags: ['vp_sadat', 'vp_decided'],
        },
      },
    ],
  },

  // EVT CT - Vice President, June 1970 (if won 6 day war)
  {
    id: 'evt_vice_president_alt',
    title: 'THE NEXT ARAB VICE PRESIDENT',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1970,
    triggerMonth: 6,
    requiresFlags: ['barakah_occurred'],
    forbidsFlags: ['vp_decided'],
    description: `It is getting obvious that we need to replace Anwar El Sadat as second-in-command: he has become a liability, taking many bribes from the Saudis. He also lacks charisma and popularity; only Allah knows what may happen if we let that man take power. <br>
There are several potential candidates for the position: <br>
- Marshal Abdel Hakim Amer, the hero of the '67 war who correctly advocated for a first strike on Israeli positions. <br>
- Ali Sabri, served as intelligence director and vice president as well as prime minister; regarded as a diehard socialist. <br>
- Zakaria Mohieddin, who once served as Prime Minister and Vice President: he takes a pro-American stance and strongly rejects socialist economics. <br>
- Hafez al-Assad, an interesting option for sure: one of the top Syrian generals, he performed admirably against Israel. Making him Vice President would surely draw the UAR closer together. <br>
We can only choose one to help us lead the UAR into the future: who will we pick?`,
    choices: [
      {
        id: 'vp_pick_amer',
        label: 'Marshal Amer will lead us to greatness!',
        forbidsFlags: ['amer_eliminated'],
        effectsText: ['Abdel Hakim Amer will be promoted to second-in-command'],
        aftermathTitle: 'VICE PRESIDENT AMER',
        aftermathText: `Due to his stunning victory against Israel, it was obvious that Field Marshal Abdel Hakim Amer, Nasser's close friend, would become second-in-command of the UAR. <br>
His appointment is not without controversy - he has apparently been involved in numerous corrupt ventures and many are concerned about increased army control over politics. <br>
Nasser brushes off these concerns - he has put much faith in his new successor. <br>
For his part, Amer celebrates the appointment through a wild party with his army colleagues.`,
        effects: {
          setFlags: ['vp_amer', 'vp_alt', 'vp_decided'],
        },
      },
      {
        id: 'vp_pick_sabri',
        label: 'Ali Sabri is the man we need!',
        effectsText: ['Ali Sabri will be promoted to second-in-command'],
        aftermathTitle: 'VICE PRESIDENT SABRI',
        aftermathText: `Ali Sabri has been chosen as Nasser's second-in-command for his role in overseeing the nation's economy. <br>
The pick also means that the UAR will be drawing closer to the USSR for the foreseeable future: no doubt some analyst in Langley is cursing the appointment right now. <br>
People are wary at Ali Sabri's claims to economic growth considering that it was his muddled policies that lead to a lengthy period of economic chaos... these are silently swept under the rug.`,
        effects: {
          thirdWorldDelta: -2,
          setFlags: ['vp_sabri', 'vp_alt', 'vp_decided'],
        },
      },
      {
        id: 'vp_pick_mohieddin',
        label: 'Zakaria Mohieddin will steer us through the times ahead!',
        effectsText: ['Zakaria Mohieddin will be promoted to second-in-command'],
        aftermathTitle: 'VICE PRESIDENT MOHIEDDIN',
        aftermathText: `Surprising news from Cairo - Zakaria Mohieddin has been picked as second-in-command! <br>
Regarded as a dark horse, Mohieddin is without a doubt the most pro-Western of the Free Officers, leading some to believe that Nasser may have picked him to reduce the power of the hardline socialists. <br>
As Prime Minister, he stopped Ali Sabri's ineffective programs, purged the bureaucracy, raised taxes and prices, cut subsidies, encouraged private investment, and negotiated with both the monarchs of the Gulf for oil and the Americans for grain. <br>
He will be quite the pragmatic leader for sure... <br>
There is no doubt some analyst in Moscow is cursing the appointment right now - the UAR will be drawing closer to the USA for the foreseeable future.`,
        effects: {
          thirdWorldDelta: -1,
          setFlags: ['vp_mohieddin', 'vp_alt', 'vp_decided'],
        },
      },
      {
        id: 'vp_pick_assad',
        label: 'Hafez al-Assad will unite our peoples!',
        requiresProtectorates: ['syria'],
        effectsText: ['Hafez al-Assad will be promoted to second-in-command'],
        aftermathTitle: 'VICE PRESIDENT ASSAD',
        aftermathText: `In the interests of national unity, Syrian general Hafez al-Assad has been promoted to Nasser's second-in-command. <br>
A surprising but smart choice - after all, Assad is a war hero due to his excellent command of the Syrian army against Israel. Picking a Syrian as the Vice President also helps to combat some of the Egypt-centric politics of the UAR. <br>
While he may not be as flashy as some of the other candidates for vice president, there's no doubt that Assad will help keep the Arab people united.`,
        effects: {
          setFlags: ['vp_assad', 'vp_alt', 'vp_decided', 'syria_coup_blocked'],
          countryUpdates: [{ countryId: 'syria', stabilityDelta: 1, neglectDelta: -25 }],
        },
      },
    ],
  },

  // EVT CU - War of Attrition Ends, August 1970
  {
    id: 'evt_war_attrition_ceasefire',
    title: 'THE END OF THE WAR OF ATTRITION',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'lost_illusions_1964'],
    triggerYear: 1970,
    triggerMonth: 8,
    requiresFlags: ['rogers_accepted'],
    forbidsFlags: ['war_of_attrition_ended'],
    description: `Israel eventually agreed to the Rogers Plan: after all, if we, who had much more to lose, accepted it, what more of them? <br>
Now, a ceasefire has been put into place: both sides are not allowed to change the military status quo within 50 miles of the front lines. <br>
However, we are not playing by the rules and new SAM batteries are being moved to the front: they will give us a great advantage in a future war with Israel. <br>
After all, next year will be the year where we cross the canal! <br> <br>

---> The War of Attrition is over (DEFCON +1) <br>
---> You gain an advantage in the future war with Israel`,
    choices: [
      {
        id: 'war_attrition_end_ok',
        label: 'Proceed',
        effectsText: ['War of Attrition ends · DEFCON +1 · SAM shield in place'],
        effects: {
          defconDelta: 1,
          militaryDelta: 1,
          clearFlags: ['war_of_attrition_active'],
          setFlags: ['war_of_attrition_ended'],
        },
      },
    ],
  },

  // Alternate Black September (PLO takeover), Sep 1970
  {
    id: 'evt_black_september_alt',
    title: 'BLACK SEPTEMBER',
    imageVariant: 'warroom',
    triggerYear: 1970,
    triggerMonth: 9,
    requiresFlags: ['black_september_alt_ready'],
    forbidsFlags: ['black_september_done'],
    description: `It seems that the scale of the PLO's growth was absolutely unprecedented: it had indeed grown more powerful than the Jordanian army itself! <br>
Never mind the foreign intervention from the Syrian army that undoubtedly helped the PLO. <br>
The fighting was fierce, but in the end, against all odds, the Palestinians came out on top! <br>
Now, as the PLO settles in Amman, an awkward situation is inevitable: The Palestinians now have their own state. <br>
Israel knows what to do about it: now that there is a Palestinian nation, they can go live there! The scale of evictions in Israel is massive as the government essentially forces Palestinians into Jordan. <br> <br>

---> Palestinians take over Jordan; stability of the nation -2 <br>
---> Syrian troops are in Jordan <br>
---> A royalist remnant guerrilla is present in the country <br>
---> Palestinian guerrillas everywhere are strengthened <br>
---> Israeli stability -1`,
    choices: [
      {
        id: 'black_september_alt_ok',
        label: 'Proceed',
        effectsText: ['PLO takes over Jordan ·Triggers Black October next month'],
        effects: {
          clearFlags: ['black_september_alt_ready'],
          setFlags: ['black_september_done', 'black_september_alt_occurred'],
          countryUpdates: [
            {
              countryId: 'jordan',
              flag: '🇵🇸',
              government: 'Republic',
              stabilityDelta: -2,
              guerrillas: [
                {
                  id: 'hashemite_remnants',
                  name: 'Hashemite Kingdom of Jordan',
                  flag: '🇯🇴',
                  strength: 2,
                  maxStrength: 4,
                  alignment: 'Royalist',
                  relationWithEgypt: -40,
                  relationWithUSA: 40,
                  relationWithUSSR: -40,
                  traits: ['Charismatic Leader', 'Sanctuary', 'Heavy Weapons'],
                },
              ],
            },
            { countryId: 'israel', stabilityDelta: -1 },
          ],
        },
      },
    ],
  },

  // EVT ISRAEL JOINS IN, October 1970
  {
    id: 'evt_black_october',
    title: 'BLACK OCTOBER',
    imageVariant: 'warroom',
    triggerYear: 1970,
    triggerMonth: 10,
    requiresFlags: ['black_september_alt_occurred'],
    forbidsFlags: ['black_october_done'],
    description: `Judging that the Jordanian state was careening rapidly towards disintegration, the Zionist entity's occupation forces have seen fit to conduct another audacious land grab! <br>
Israeli troops are now occupying the port of Aqaba - Jordan's only outlet to the sea - as well as the strategic Gilead Heights to completely prevent the Jordan Valley from being shelled. <br>
Hot on the heels of their occupation of the West Bank, Sinai, and Golan Heights, the perfidious Zionists attempt to justify this latest brazen attack by claiming a buffer zone was needed to prevent 'Palestinian terrorists' from using those areas. <br>
Palestinian civillians, meanwhile, who were forced to move to the West Bank and then to Jordan, are now forced to move once again from the new areas under Israeli occupation. <br>
For the rudderless Arab homeland in the wake of Abdel Nasser's untimely death, this is yet another humiliation.`,
    choices: [
      {
        id: 'black_october_choice',
        label: "The Zionists can't control themselves! (prestige -100)",
        effectsText: ['Even their buffer zones need their own buffer zones!'],
        aftermathTitle: 'BLACK OCTOBER',
        aftermathText: `What remains of the country is coalescing behind Fatah and the Palestinian resistance, and even the Hashemite remnants have seen fit to put a halt to their attacks to present a united front against this latest insult. <br>
Additional troops from Syria have been dispatched, responding to the PLO's cry for help - and were soon afterwards joined by emergency Iraqi and Saudi contingents, who now stand off in an uneasy truce against each other (and Israel). <br>
The UN also seems to be joining the party and negotiations are beginning to deploy an observation force in the Gilead Heights: the situation is rapidly becoming even more convoluted. <br>
And where are we in all this? Our energies, for the moment, are focused on reclaiming our own territory from the despicable thieves of Tel-Aviv. <br> <br>

---> Prestige -100 <br>
---> Syrian, Iraqi, and Saudi troops in Jordan +1 <br>
---> The Hashemite guerrillas now have the 'wait-and-see' and 'negotiations' traits <br>
---> Economic development of Jordan -50 <br>
---> Israel is now considered to occupy the Gilead Heights`,
        effects: {
          prestigeDelta: -100,
          setFlags: ['black_october_done', 'israel_gilead_occupied'],
          countryUpdates: [{ countryId: 'jordan', addTraits: ['israel_gilead'] }],
        },
      },
    ],
  },

  // EVT CV - Death Of Nasser, September 1970 (7 Versions)
  {
    id: 'evt_nasser_death_v1',
    title: 'THE DEATH OF NASSER',
    imageVariant: 'warroom',
    triggerYear: 1970,
    triggerMonth: 9,
    requiresFlags: ['nasser_death_v1'],
    forbidsFlags: ['nasser_passed'],
    description: `Hours after the end of an Arab summit in Cairo on the Jordan issue, President Nasser suffered a massive heart attack and passed away soon after. <br>
The sense of grief is total: millions of Arabs are mourning the loss of one of the greatest leaders of our times. <br>
Across the streets of the Arab world, thousands of people pour out into the streets and five million mourners attended the funeral procession. <br>
Maybe he didn't get to achieve his dream of uniting the Arabs, and indeed he suffered a great humiliation at the hands of the Israelis, but his spectacular successes like the retaking of the Suez, the construction of the Aswan High Dam, and the formation of the United Arab Republic shall always be remembered. <br>
Nasser was not perfect, but he will without a doubt go down in history as the face of Egypt and the Arabs - his memory will last ten thousand years!`,
    choices: [
      {
        id: 'nasser_death_v1_choice',
        label: 'The Arab people are orphaned',
        effectsText: ['The end of an era'],
        aftermathTitle: 'THE DEATH OF NASSER',
        aftermathText: `[IF_FLAG:vp_boghdadi]Vice President Abdel Latif Boghdadi has succeeded Nasser as the nation's leader: he lacks the charisma and popularity of his predecessor and Nasser's supporters believe that he is just a transitional leader, who will easily be manipulated. <br>
In all the government, he is undoubtedly the most pro-Western, but without any political base can do little but promise to faithfully follow in the footsteps of his predecessor. <br>
At times, he seems like an even more fervent Arab nationalist than Nasser himself... <br>
Boghdadi makes blathering speeches about Egypt being the vanguard of the Arab revolutionary march, much to the delight of Nasser's loyalists, while also fostering a closer relationship with the Americans behind the scenes. <br>
He was known for the undertaking of several infrastructure projects during his time in the Nasser government, even earning him the title of 'Pavement Boghdadi': perhaps he could try to continue those feats. <br>
One wonders if he will ever be able to emerge from his predecessor's shadow. <br> <br>

---> New leader: Abdel Latif Boghdadi[/IF_FLAG][IF_FLAG:vp_alt]"The aspiration for Arab unity began before Abdel Nasser and will remain after Abdel Nasser. <br>
I always used to tell you that the nation remains and that the individual – whatever his role and however great his contribution to the causes of his homeland – is only a tool of the popular will and not its creator." <br> <br>

- Gamal Abdel Nasser <br> <br>

It is in this solemn mood that Vice President of the UAR [LEADER_NAME] succeeded Nasser as the Arab Homeland's leader. <br>
Certainly, Nasser's chosen successor has some big shoes to fill... <br>
While it is guaranteed that he will never achieve the towering heights that his predecessor did, perhaps successfully keeping the Arab union together will be enough of a triumph. <br>
Maybe some day, [LEADER_NAME] will be able to move out of Nasser's shadow. <br> <br>

---> New leader: [LEADER_NAME] <br>
---> Some of your policies may have shifted (and the policy cooldown just reset as well)[/IF_FLAG][IF_NOT_FLAG:vp_boghdadi][IF_NOT_FLAG:vp_alt]Vice President Anwar El Sadat has succeeded Nasser as the nation's leader: he lacks the charisma and popularity of his predecessor and Nasser's supporters believe that he is just a transitional leader, who will easily be manipulated. <br>
The 'Colonel Yes-man' without any political base can do little but promise to faithfully follow in the footsteps of his predecessor. <br>
At times, he seems like an even more fervent Arab nationalist than Nasser himself... <br>
Sadat (whose devotion to his boss was such that he even had a heart attack at Nasser's funeral) makes blathering speeches about Egypt being the vanguard of the Arab revolutionary march, much to the delight of Nasser's loyalists. <br>
One wonders if he will ever be able to emerge from his predecessor's shadow. <br> <br>

---> New leader: Anwar Sadat[/IF_NOT_FLAG][/IF_NOT_FLAG]`,
        effects: {
          conditionalOutcomeKey: 'nasser_succession_transition',
          removeTraits: ['discredited', 'swaggering', 'non_aligned_leader'],
          setFlags: ['nasser_passed'],
        },
      },
    ],
  },

  {
    id: 'evt_nasser_death_v2',
    title: 'THE DEATH OF NASSER',
    imageVariant: 'warroom',
    triggerYear: 1970,
    triggerMonth: 9,
    requiresFlags: ['nasser_death_v2'],
    forbidsFlags: ['nasser_passed'],
    description: `Hours after the end of an Arab summit in Cairo on the Jordan issue, President Nasser suffered a massive heart attack and passed away soon after. <br>
The sense of grief is immense: hundreds of thousands of Egyptians are mourning the loss of one of their greatest leaders. <br>
Across the streets of Egypt, thousands of people pour out into the streets and two million mourners attended the funeral procession. <br>
One may characterize his presidency as a failure: failings against the British, the Israelis, failing to unite the Arabs - and yes, he was certainly not up to the task, but his successes, like the wide-reaching social reforms, should be remembered and celebrated all the same. <br>
Nasser was not perfect, but he will without a doubt go down in history as the face of Egypt - his memory will last a hundred years!`,
    choices: [
      {
        id: 'nasser_death_v2_choice',
        label: 'The Egyptian people are orphaned',
        effectsText: ['The end of an era'],
        aftermathTitle: 'THE DEATH OF NASSER',
        aftermathText: `[IF_FLAG:vp_boghdadi]Vice President Abdel Latif Boghdadi has succeeded Nasser as the nation's leader: he lacks the charisma and popularity of his predecessor and Nasser's supporters believe that he is just a transitional leader, who will easily be manipulated. <br>
In all the government, he is undoubtedly the most pro-Western, but without any political base can do little but promise to faithfully follow in the footsteps of his predecessor. <br>
At times, he seems like an even more fervent Arab nationalist than Nasser himself... <br>
Boghdadi makes blathering speeches about Egypt being the vanguard of the Arab revolutionary march, much to the delight of Nasser's loyalists, while also fostering a closer relationship with the Americans behind the scenes. <br>
He was known for the undertaking of several infrastructure projects during his time in the Nasser government, even earning him the title of 'Pavement Boghdadi': perhaps he could try to continue those feats. <br>
One wonders if he will ever be able to emerge from his predecessor's shadow. <br> <br>

---> New leader: Abdel Latif Boghdadi[/IF_FLAG][IF_FLAG:vp_alt]"The aspiration for Arab unity began before Abdel Nasser and will remain after Abdel Nasser. <br>
I always used to tell you that the nation remains and that the individual – whatever his role and however great his contribution to the causes of his homeland – is only a tool of the popular will and not its creator." <br> <br>

- Gamal Abdel Nasser <br> <br>

It is in this solemn mood that Vice President of the UAR [LEADER_NAME] succeeded Nasser as the Arab Homeland's leader. <br>
Certainly, Nasser's chosen successor has some big shoes to fill... <br>
While it is guaranteed that he will never achieve the towering heights that his predecessor did, perhaps successfully keeping the Arab union together will be enough of a triumph. <br>
Maybe some day, [LEADER_NAME] will be able to move out of Nasser's shadow. <br> <br>

---> New leader: [LEADER_NAME] <br>
---> Some of your policies may have shifted (and the policy cooldown just reset as well)[/IF_FLAG][IF_NOT_FLAG:vp_boghdadi][IF_NOT_FLAG:vp_alt]Vice President Anwar El Sadat has succeeded Nasser as the nation's leader: he lacks the charisma and popularity of his predecessor and Nasser's supporters believe that he is just a transitional leader, who will easily be manipulated. <br>
The 'Colonel Yes-man' without any political base can do little but promise to faithfully follow in the footsteps of his predecessor. <br>
At times, he seems like an even more fervent Arab nationalist than Nasser himself... <br>
Sadat (whose devotion to his boss was such that he even had a heart attack at Nasser's funeral) makes blathering speeches about Egypt being the vanguard of the Arab revolutionary march, much to the delight of Nasser's loyalists. <br>
One wonders if he will ever be able to emerge from his predecessor's shadow. <br> <br>

---> New leader: Anwar Sadat[/IF_NOT_FLAG][/IF_NOT_FLAG]`,
        effects: {
          conditionalOutcomeKey: 'nasser_succession_transition',
          removeTraits: ['discredited', 'swaggering', 'non_aligned_leader'],
          setFlags: ['nasser_passed'],
        },
      },
    ],
  },

  {
    id: 'evt_nasser_death_v3',
    title: 'THE DEATH OF NASSER',
    imageVariant: 'warroom',
    triggerYear: 1970,
    triggerMonth: 9,
    requiresFlags: ['nasser_death_v3'],
    forbidsFlags: ['nasser_passed'],
    description: `Hours after the end of an Arab summit in Cairo, President Nasser suffered a massive heart attack and passed away soon after. <br>
The sense of grief is total: hundreds of thousands of Arabs are mourning the loss of one of their greatest leaders. <br>
Across the streets of Egypt, tens of thousands of people pour out into the streets and three million mourners attended the funeral procession. <br>
While he may have failed in his dream in uniting the Arabs, the moment that his armies, along with a united coalition of Arabs, braved the Israelis - and won - will forever be remembered. <br>
Never mind his spectacular triumph against the invaders at the Suez... <br>
Nasser was not perfect, but he will without a doubt go down in history as the face of Egypt - his memory will last a thousand years!`,
    choices: [
      {
        id: 'nasser_death_v3_choice',
        label: 'The Egyptian people are orphaned',
        effectsText: ['The end of an era'],
        aftermathTitle: 'THE DEATH OF NASSER',
        aftermathText: `[IF_FLAG:vp_boghdadi]Vice President Abdel Latif Boghdadi has succeeded Nasser as the nation's leader: he lacks the charisma and popularity of his predecessor and Nasser's supporters believe that he is just a transitional leader, who will easily be manipulated. <br>
In all the government, he is undoubtedly the most pro-Western, but without any political base can do little but promise to faithfully follow in the footsteps of his predecessor. <br>
At times, he seems like an even more fervent Arab nationalist than Nasser himself... <br>
Boghdadi makes blathering speeches about Egypt being the vanguard of the Arab revolutionary march, much to the delight of Nasser's loyalists, while also fostering a closer relationship with the Americans behind the scenes. <br>
He was known for the undertaking of several infrastructure projects during his time in the Nasser government, even earning him the title of 'Pavement Boghdadi': perhaps he could try to continue those feats. <br>
One wonders if he will ever be able to emerge from his predecessor's shadow. <br> <br>

---> New leader: Abdel Latif Boghdadi[/IF_FLAG][IF_FLAG:vp_alt]"The aspiration for Arab unity began before Abdel Nasser and will remain after Abdel Nasser. <br>
I always used to tell you that the nation remains and that the individual – whatever his role and however great his contribution to the causes of his homeland – is only a tool of the popular will and not its creator." <br> <br>

- Gamal Abdel Nasser <br> <br>

It is in this solemn mood that Vice President of the UAR [LEADER_NAME] succeeded Nasser as the Arab Homeland's leader. <br>
Certainly, Nasser's chosen successor has some big shoes to fill... <br>
While it is guaranteed that he will never achieve the towering heights that his predecessor did, perhaps successfully keeping the Arab union together will be enough of a triumph. <br>
Maybe some day, [LEADER_NAME] will be able to move out of Nasser's shadow. <br> <br>

---> New leader: [LEADER_NAME] <br>
---> Some of your policies may have shifted (and the policy cooldown just reset as well)[/IF_FLAG][IF_NOT_FLAG:vp_boghdadi][IF_NOT_FLAG:vp_alt]Vice President Anwar El Sadat has succeeded Nasser as the nation's leader: he lacks the charisma and popularity of his predecessor and Nasser's supporters believe that he is just a transitional leader, who will easily be manipulated. <br>
The 'Colonel Yes-man' without any political base can do little but promise to faithfully follow in the footsteps of his predecessor. <br>
At times, he seems like an even more fervent Arab nationalist than Nasser himself... <br>
Sadat (whose devotion to his boss was such that he even had a heart attack at Nasser's funeral) makes blathering speeches about Egypt being the vanguard of the Arab revolutionary march, much to the delight of Nasser's loyalists. <br>
One wonders if he will ever be able to emerge from his predecessor's shadow. <br> <br>

---> New leader: Anwar Sadat[/IF_NOT_FLAG][/IF_NOT_FLAG]`,
        effects: {
          conditionalOutcomeKey: 'nasser_succession_transition',
          removeTraits: ['discredited', 'swaggering', 'non_aligned_leader'],
          setFlags: ['nasser_passed'],
        },
      },
    ],
  },

  {
    id: 'evt_nasser_death_v4',
    title: 'THE DEATH OF NASSER',
    imageVariant: 'warroom',
    triggerYear: 1970,
    triggerMonth: 9,
    requiresFlags: ['nasser_death_v4'],
    forbidsFlags: ['nasser_passed'],
    description: `Hours after the end of an Arab summit in Cairo, President Nasser suffered a massive heart attack and passed away soon after. <br>
The sense of grief is total: hundreds of thousands of Arabs are mourning the loss of one of their greatest leaders. <br>
Across the streets of the Arab homeland, tens of thousands of people pour out into the streets and four million mourners attended the funeral procession. <br>
His ambitious Suez gamble may have failed, as well as his dreams of a greater Arab union, but his successes, like the ambitious social reforms, the Aswan Dam, and the formation of the United Arab Republic will surely stand the test of time. <br>
Nasser was not perfect, but he will without a doubt go down in history as the face of Egypt and the Arabs - his memory will last a thousand years!`,
    choices: [
      {
        id: 'nasser_death_v4_choice',
        label: 'The Egyptian people are orphaned',
        effectsText: ['The end of an era'],
        aftermathTitle: 'THE DEATH OF NASSER',
        aftermathText: `[IF_FLAG:vp_boghdadi]Vice President Abdel Latif Boghdadi has succeeded Nasser as the nation's leader: he lacks the charisma and popularity of his predecessor and Nasser's supporters believe that he is just a transitional leader, who will easily be manipulated. <br>
In all the government, he is undoubtedly the most pro-Western, but without any political base can do little but promise to faithfully follow in the footsteps of his predecessor. <br>
At times, he seems like an even more fervent Arab nationalist than Nasser himself... <br>
Boghdadi makes blathering speeches about Egypt being the vanguard of the Arab revolutionary march, much to the delight of Nasser's loyalists, while also fostering a closer relationship with the Americans behind the scenes. <br>
He was known for the undertaking of several infrastructure projects during his time in the Nasser government, even earning him the title of 'Pavement Boghdadi': perhaps he could try to continue those feats. <br>
One wonders if he will ever be able to emerge from his predecessor's shadow. <br> <br>

---> New leader: Abdel Latif Boghdadi[/IF_FLAG][IF_FLAG:vp_alt]"The aspiration for Arab unity began before Abdel Nasser and will remain after Abdel Nasser. <br>
I always used to tell you that the nation remains and that the individual – whatever his role and however great his contribution to the causes of his homeland – is only a tool of the popular will and not its creator." <br> <br>

- Gamal Abdel Nasser <br> <br>

It is in this solemn mood that Vice President of the UAR [LEADER_NAME] succeeded Nasser as the Arab Homeland's leader. <br>
Certainly, Nasser's chosen successor has some big shoes to fill... <br>
While it is guaranteed that he will never achieve the towering heights that his predecessor did, perhaps successfully keeping the Arab union together will be enough of a triumph. <br>
Maybe some day, [LEADER_NAME] will be able to move out of Nasser's shadow. <br> <br>

---> New leader: [LEADER_NAME] <br>
---> Some of your policies may have shifted (and the policy cooldown just reset as well)[/IF_FLAG][IF_NOT_FLAG:vp_boghdadi][IF_NOT_FLAG:vp_alt]Vice President Anwar El Sadat has succeeded Nasser as the nation's leader: he lacks the charisma and popularity of his predecessor and Nasser's supporters believe that he is just a transitional leader, who will easily be manipulated. <br>
The 'Colonel Yes-man' without any political base can do little but promise to faithfully follow in the footsteps of his predecessor. <br>
At times, he seems like an even more fervent Arab nationalist than Nasser himself... <br>
Sadat (whose devotion to his boss was such that he even had a heart attack at Nasser's funeral) makes blathering speeches about Egypt being the vanguard of the Arab revolutionary march, much to the delight of Nasser's loyalists. <br>
One wonders if he will ever be able to emerge from his predecessor's shadow. <br> <br>

---> New leader: Anwar Sadat[/IF_NOT_FLAG][/IF_NOT_FLAG]`,
        effects: {
          conditionalOutcomeKey: 'nasser_succession_transition',
          removeTraits: ['discredited', 'swaggering', 'non_aligned_leader'],
          setFlags: ['nasser_passed'],
        },
      },
    ],
  },

  {
    id: 'evt_nasser_death_v5',
    title: 'THE DEATH OF NASSER',
    imageVariant: 'warroom',
    triggerYear: 1970,
    triggerMonth: 9,
    requiresFlags: ['nasser_death_v5'],
    forbidsFlags: ['nasser_passed'],
    description: `Hours after the end of an Arab summit in Cairo, President Nasser suffered a massive heart attack and passed away soon after. <br>
The sense of grief is total: millions of Arabs are mourning the loss of one of their greatest leaders. <br>
Across the streets of the Arab homeland, hundreds of thousands of people pour out into the streets and five million mourners attended the funeral procession. <br>
The late president will always be remembered as the sword of Allah - the one who, like a miracle, defeated the tripartite aggressors, and continued to press the offensive, driving into Palestine and retaking Al-Quds! <br>
It is unfortunate however that the regrettable events that took place soon afterward have left a black stain on his reputation in the rest of the world. <br>
Nasser was not perfect, but he will without a doubt go down in history as the face of Arab military prowess - his memory will last ten thousand years!`,
    choices: [
      {
        id: 'nasser_death_v5_choice',
        label: 'The Arab people are orphaned',
        effectsText: ['The end of an era'],
        aftermathTitle: 'THE DEATH OF NASSER',
        aftermathText: `[IF_FLAG:vp_boghdadi]Vice President Abdel Latif Boghdadi has succeeded Nasser as the nation's leader: he lacks the charisma and popularity of his predecessor and Nasser's supporters believe that he is just a transitional leader, who will easily be manipulated. <br>
In all the government, he is undoubtedly the most pro-Western, but without any political base can do little but promise to faithfully follow in the footsteps of his predecessor. <br>
At times, he seems like an even more fervent Arab nationalist than Nasser himself... <br>
Boghdadi makes blathering speeches about Egypt being the vanguard of the Arab revolutionary march, much to the delight of Nasser's loyalists, while also fostering a closer relationship with the Americans behind the scenes. <br>
He was known for the undertaking of several infrastructure projects during his time in the Nasser government, even earning him the title of 'Pavement Boghdadi': perhaps he could try to continue those feats. <br>
One wonders if he will ever be able to emerge from his predecessor's shadow. <br> <br>

---> New leader: Abdel Latif Boghdadi[/IF_FLAG][IF_FLAG:vp_alt]"The aspiration for Arab unity began before Abdel Nasser and will remain after Abdel Nasser. <br>
I always used to tell you that the nation remains and that the individual – whatever his role and however great his contribution to the causes of his homeland – is only a tool of the popular will and not its creator." <br> <br>

- Gamal Abdel Nasser <br> <br>

It is in this solemn mood that Vice President of the UAR [LEADER_NAME] succeeded Nasser as the Arab Homeland's leader. <br>
Certainly, Nasser's chosen successor has some big shoes to fill... <br>
While it is guaranteed that he will never achieve the towering heights that his predecessor did, perhaps successfully keeping the Arab union together will be enough of a triumph. <br>
Maybe some day, [LEADER_NAME] will be able to move out of Nasser's shadow. <br> <br>

---> New leader: [LEADER_NAME] <br>
---> Some of your policies may have shifted (and the policy cooldown just reset as well)[/IF_FLAG][IF_NOT_FLAG:vp_boghdadi][IF_NOT_FLAG:vp_alt]Vice President Anwar El Sadat has succeeded Nasser as the nation's leader: he lacks the charisma and popularity of his predecessor and Nasser's supporters believe that he is just a transitional leader, who will easily be manipulated. <br>
The 'Colonel Yes-man' without any political base can do little but promise to faithfully follow in the footsteps of his predecessor. <br>
At times, he seems like an even more fervent Arab nationalist than Nasser himself... <br>
Sadat (whose devotion to his boss was such that he even had a heart attack at Nasser's funeral) makes blathering speeches about Egypt being the vanguard of the Arab revolutionary march, much to the delight of Nasser's loyalists. <br>
One wonders if he will ever be able to emerge from his predecessor's shadow. <br> <br>

---> New leader: Anwar Sadat[/IF_NOT_FLAG][/IF_NOT_FLAG]`,
        effects: {
          conditionalOutcomeKey: 'nasser_succession_transition',
          removeTraits: ['discredited', 'swaggering', 'non_aligned_leader'],
          setFlags: ['nasser_passed'],
        },
      },
    ],
  },

  {
    id: 'evt_nasser_death_v6',
    title: 'THE DEATH OF NASSER',
    imageVariant: 'warroom',
    triggerYear: 1970,
    triggerMonth: 9,
    requiresFlags: ['nasser_death_v6'],
    forbidsFlags: ['nasser_passed'],
    description: `Hours after the end of an Arab summit in Cairo, President Nasser suffered a massive heart attack and passed away soon after. <br>
The sense of grief is total: millions of Arabs are mourning the loss of one of their greatest leaders. <br>
Across the streets of the Arab homeland, hundreds of thousands of people pour out into the streets and six million mourners attended the funeral procession. <br>
During his presidency, Egypt rose to become a true great power - capable of defeating any invader that trespasses on its land, as the British, French, and lately Israelis have come to learn. <br>
The United Arab Republic was proclaimed - and while Nasser only achieved limited unity and didn't live to see his great dream of a united state from the Atlantic to the Indian Oceans come true, there's no doubt that his successor will lead the Arabs into a united state. <br>
Nasser was not perfect, but he will without a doubt go down in history as the face of Egypt and the Arab world - his memory is immortal!`,
    choices: [
      {
        id: 'nasser_death_v6_choice',
        label: 'The Arab people are orphaned',
        effectsText: ['Will there ever be another leader like him?'],
        aftermathTitle: 'THE DEATH OF NASSER',
        aftermathText: `[IF_FLAG:vp_boghdadi]Vice President Abdel Latif Boghdadi has succeeded Nasser as the nation's leader: he lacks the charisma and popularity of his predecessor and Nasser's supporters believe that he is just a transitional leader, who will easily be manipulated. <br>
In all the government, he is undoubtedly the most pro-Western, but without any political base can do little but promise to faithfully follow in the footsteps of his predecessor. <br>
At times, he seems like an even more fervent Arab nationalist than Nasser himself... <br>
Boghdadi makes blathering speeches about Egypt being the vanguard of the Arab revolutionary march, much to the delight of Nasser's loyalists, while also fostering a closer relationship with the Americans behind the scenes. <br>
He was known for the undertaking of several infrastructure projects during his time in the Nasser government, even earning him the title of 'Pavement Boghdadi': perhaps he could try to continue those feats. <br>
One wonders if he will ever be able to emerge from his predecessor's shadow. <br> <br>

---> New leader: Abdel Latif Boghdadi[/IF_FLAG][IF_FLAG:vp_alt]"The aspiration for Arab unity began before Abdel Nasser and will remain after Abdel Nasser. <br>
I always used to tell you that the nation remains and that the individual – whatever his role and however great his contribution to the causes of his homeland – is only a tool of the popular will and not its creator." <br> <br>

- Gamal Abdel Nasser <br> <br>

It is in this solemn mood that Vice President of the UAR [LEADER_NAME] succeeded Nasser as the Arab Homeland's leader. <br>
Certainly, Nasser's chosen successor has some big shoes to fill... <br>
While it is guaranteed that he will never achieve the towering heights that his predecessor did, perhaps successfully keeping the Arab union together will be enough of a triumph. <br>
Maybe some day, [LEADER_NAME] will be able to move out of Nasser's shadow. <br> <br>

---> New leader: [LEADER_NAME] <br>
---> Some of your policies may have shifted (and the policy cooldown just reset as well)[/IF_FLAG][IF_NOT_FLAG:vp_boghdadi][IF_NOT_FLAG:vp_alt]Vice President Anwar El Sadat has succeeded Nasser as the nation's leader: he lacks the charisma and popularity of his predecessor and Nasser's supporters believe that he is just a transitional leader, who will easily be manipulated. <br>
The 'Colonel Yes-man' without any political base can do little but promise to faithfully follow in the footsteps of his predecessor. <br>
At times, he seems like an even more fervent Arab nationalist than Nasser himself... <br>
Sadat (whose devotion to his boss was such that he even had a heart attack at Nasser's funeral) makes blathering speeches about Egypt being the vanguard of the Arab revolutionary march, much to the delight of Nasser's loyalists. <br>
One wonders if he will ever be able to emerge from his predecessor's shadow. <br> <br>

---> New leader: Anwar Sadat[/IF_NOT_FLAG][/IF_NOT_FLAG]`,
        effects: {
          conditionalOutcomeKey: 'nasser_succession_transition',
          removeTraits: ['discredited', 'swaggering', 'non_aligned_leader'],
          setFlags: ['nasser_passed'],
        },
      },
    ],
  },

  {
    id: 'evt_nasser_death_v7',
    title: 'THE DEATH OF NASSER',
    imageVariant: 'warroom',
    triggerYear: 1970,
    triggerMonth: 9,
    requiresFlags: ['nasser_death_v7'],
    forbidsFlags: ['nasser_passed'],
    description: `Hours after the end of an Arab summit in Cairo, President Nasser suffered a massive heart attack and passed away soon after. <br>
The sense of grief is total: tens of millions of Arabs are mourning the loss of their greatest leader since Muhammad's times. <br>
Across the Arab Homeland, millions of people pour out into the streets and seven million mourners attended the funeral procession. <br>
It is easy to see why: after all, the man who united their people is dead. In less than fifteen years, President Nasser had succeeded beyond his wildest dreams. He faced the seemingly insurmountable challenges of the colonialists, the Israelis, the superpowers - and prevailed. <br>
Nasser will, without a doubt, go down in history as the Arab World's uniter - he has truly become legend. <br>
Even in death, he lives on - Nasser's legacy will shine upon our people forever.`,
    choices: [
      {
        id: 'nasser_death_v7_choice',
        label: 'Eternity is yours, Gamal!',
        effectsText: ['You live, Abu Khalid, you live!'],
        aftermathTitle: 'THE DEATH OF NASSER',
        aftermathText: `[IF_FLAG:vp_boghdadi]Vice President Abdel Latif Boghdadi has succeeded Nasser as the nation's leader: he lacks the charisma and popularity of his predecessor and Nasser's supporters believe that he is just a transitional leader, who will easily be manipulated. <br>
In all the government, he is undoubtedly the most pro-Western, but without any political base can do little but promise to faithfully follow in the footsteps of his predecessor. <br>
At times, he seems like an even more fervent Arab nationalist than Nasser himself... <br>
Boghdadi makes blathering speeches about Egypt being the vanguard of the Arab revolutionary march, much to the delight of Nasser's loyalists, while also fostering a closer relationship with the Americans behind the scenes. <br>
He was known for the undertaking of several infrastructure projects during his time in the Nasser government, even earning him the title of 'Pavement Boghdadi': perhaps he could try to continue those feats. <br>
One wonders if he will ever be able to emerge from his predecessor's shadow. <br> <br>

---> New leader: Abdel Latif Boghdadi[/IF_FLAG][IF_FLAG:vp_alt]"The aspiration for Arab unity began before Abdel Nasser and will remain after Abdel Nasser. <br>
I always used to tell you that the nation remains and that the individual – whatever his role and however great his contribution to the causes of his homeland – is only a tool of the popular will and not its creator." <br> <br>

- Gamal Abdel Nasser <br> <br>

It is in this solemn mood that Vice President of the UAR [LEADER_NAME] succeeded Nasser as the Arab Homeland's leader. <br>
Certainly, Nasser's chosen successor has some big shoes to fill... <br>
While it is guaranteed that he will never achieve the towering heights that his predecessor did, perhaps successfully keeping the Arab union together will be enough of a triumph. <br>
Maybe some day, [LEADER_NAME] will be able to move out of Nasser's shadow. <br> <br>

---> New leader: [LEADER_NAME] <br>
---> Some of your policies may have shifted (and the policy cooldown just reset as well)[/IF_FLAG][IF_NOT_FLAG:vp_boghdadi][IF_NOT_FLAG:vp_alt]Vice President Anwar El Sadat has succeeded Nasser as the nation's leader: he lacks the charisma and popularity of his predecessor and Nasser's supporters believe that he is just a transitional leader, who will easily be manipulated. <br>
The 'Colonel Yes-man' without any political base can do little but promise to faithfully follow in the footsteps of his predecessor. <br>
At times, he seems like an even more fervent Arab nationalist than Nasser himself... <br>
Sadat (whose devotion to his boss was such that he even had a heart attack at Nasser's funeral) makes blathering speeches about Egypt being the vanguard of the Arab revolutionary march, much to the delight of Nasser's loyalists. <br>
One wonders if he will ever be able to emerge from his predecessor's shadow. <br> <br>

---> New leader: Anwar Sadat[/IF_NOT_FLAG][/IF_NOT_FLAG]`,
        effects: {
          conditionalOutcomeKey: 'nasser_succession_transition',
          removeTraits: ['discredited', 'swaggering', 'non_aligned_leader'],
          setFlags: ['nasser_passed'],
        },
      },
    ],
  },

  // EVT CW - Abu Simbel, untimed (Asawan Dam >= 50%)
  {
    id: 'evt_abu_simbel',
    title: 'SAVE ABU SIMBEL!',
    imageVariant: 'briefing',
    requiresFlags: ['abu_simbel_eligible'],
    forbidsFlags: ['abu_simbel_done'],
    description: `As the great Aswan Dam grows ever closer to completion, so too do the concerns over its effects grow in turn. <br>
The Abu Simbel temples, a majestic relic of the ancient Egyptian civilization, are at risk of flooding! <br>
We can't let these cultural treasures disappear under the waters of modernity - funding is being put together to relocate the temples to higher ground. <br>
Of course, such a monumental task takes time...`,
    choices: [
      {
        id: 'abu_simbel_save',
        label: 'The going gets tougher (-$5)',
        cost: 5,
        effectsText: ['The Aswan Dam will progress slower for 2 years'],
        aftermathTitle: 'SAVE ABU SIMBEL!',
        aftermathText: `We are receiving help from UNESCO and foreign countries to relocate Abu Simbel and other archaeological sites; the painstaking work of moving an entire monument brick by brick begins. <br>
Of course, it is not only the old temples that must be moved: 100,000 people will be displaced by the rising Nile waters (the Nubian people will be bearing the brunt of it) and we need to find a place to resettle them. <br>
There's nothing to regret: the benefits of the Aswan dam will outweigh the costs 100 times over! <br> <br>

--> Progress on the Aswan Dam gets slower for 2 years <br>
--> Several countries are helping these efforts (check on the telex)`,
        effects: {
          budgetDelta: -5,
          setFlags: ['abu_simbel_done', 'abu_simbel_slowdown'],
          countryUpdates: [
            { countryId: 'spain', relationDelta: 10 },
            { countryId: 'netherlands', relationDelta: 10 },
            { countryId: 'west_germany', relationDelta: 10 },
            { countryId: 'italy', relationDelta: 10 },
            { countryId: 'france', relationDelta: 10 },
          ],
        },
      },
    ],
  },

  // EVT CX - Arab Economic Organization, untimed
  {
    id: 'evt_caeu',
    title: 'THE COUNCIL OF ARAB ECONOMIC UNITY',
    imageVariant: 'oil',
    requiresFlags: ['caeu_eligible'],
    forbidsFlags: ['caeu_done'],
    description: `Following our economic offensive across the Middle East, the various Arab nations have seen fit to create a pan-Arab economic bloc! <br>
The development and economic integration of the region will surely be brought into overdrive with the new free trade zone across the whole Middle East, and plans are already in the making to establish a unified Arab currency (a herculean task indeed). <br>
We can now hopefully move on from the legacy of imperialism and colonialism - the scars of Sykes-Picot and other humiliations are healed and the region can definitely defend itself against aggression. <br>
Many are hopeful that the CAEU will be the first step towards a true Arab political union, though that may be many years or decades away. <br>
The announcement of the economic union is met with a stunned silence from Moscow and Washington: they did not expect such monumental change to happen so quickly!`,
    choices: [
      {
        id: 'caeu_rise_together',
        label: 'The Arab people shall rise together! (prestige +500 and +$5/turn)',
        effectsText: ['Congratulations! A bright future lies ahead for the Arab homeland as prestige and relations with Arab countries improve'],
        aftermathTitle: 'THE COUNCIL OF ARAB ECONOMIC UNITY',
        aftermathText: `Perhaps one day, the Arab people may become as prosperous as they were in the days of the dazzling medieval caliphates... <br> <br>

---> Prestige +500 <br>
---> Popularity +10 <br>
---> +$5/month - the union is already having a positive effect on the national economy <br>
---> Economic development +40 <br>
---> Stability and relations with all Arab countries +1 <br>
---> Third world score +5 <br>
---> Positive economic events will occur more often <br>
---> If you were in economic stagnation, you are immediately brought out and shifted to Infitah`,
        effects: {
          prestigeDelta: 500,
          popularityDelta: 10,
          baseIncomeDelta: 5,
          developmentDelta: 40,
          thirdWorldDelta: 5,
          clearFlags: ['positive_econ_blocked'],
          setFlags: ['caeu_done', 'caeu_econ_boost'],
          conditionalOutcomeKey: 'caeu_arab_integration',
        },
      },
    ],
  },

  // SPECIAL EVT FOR ONE AND A HALF PARTIES OPTION, November 1970
  {
    id: 'evt_true_opposition_1970',
    title: 'A TRUE OPPOSITION',
    imageVariant: 'briefing',
    triggerYear: 1970,
    triggerMonth: 11,
    requiresFlags: ['one_and_a_half_parties', 'naksa_occurred'],
    forbidsFlags: ['true_opposition_1970_done'],
    description: `[IF_FLAG:vp_boghdadi]The political system of the ASU following the 1967 reform can been characterized by a split between government and opposition wings, with the president acting as an ostensibly neutral figure. <br>
Although this might have worked in the days of Nasser, times have changed. <br>
President Boghdadi, without much political power or charisma, is forced to rely more and more on the government wing led by Vice President Kamal el-Din Hussein. <br>
Meanwhile, the opposition wing has coalesced behind Vice President Ali Sabri, who is beginning to grow more and more suspicious of Boghdadi's intentions. Though they were once content under Nasser to make only token criticisms, they have now become much bolder than before. <br>
It will be a tough road ahead if Boghdadi wants to take sole power.[/IF_FLAG][IF_NOT_FLAG:vp_boghdadi]The political system of the ASU following the 1967 reform can been characterized by a split between government and opposition wings, with the president acting as an ostensibly neutral figure. <br>
Although this might have worked in the days of Nasser, times have changed. <br>
President Sadat, without much political power or charisma, is forced to rely more and more on the government wing led by Vice President Hussein El-Shafei. <br>
Meanwhile, the opposition wing has coalesced behind Vice President Ali Sabri, who is beginning to grow more and more suspicious of Sadat's intentions. Though they were once content under Nasser to make only token criticisms, they have now become much bolder than before. <br>
It will be a tough road ahead if Sadat wants to take sole power.[/IF_NOT_FLAG]`,
    choices: [
      {
        id: 'true_opp_ok',
        label: 'Proceed',
        effectsText: ['Ali Sabri rallies the ASU opposition wing'],
        effects: {
          setFlags: ['true_opposition_1970_done', 'ali_sabri_favored'],
        },
      },
    ],
  },

  // EVT CY - An epilogue (Sadat), December 1970
  {
    id: 'evt_epilogue_sadat',
    title: 'THE DAYS OF SADAT',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955', 'cuba_libre_1959', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1970,
    triggerMonth: 12,
    forbidsFlags: ['vp_boghdadi'],
    description: `After elections in October, Anwar Sadat is settling into his new role as Egypt's president. <br>
Limited reforms are occurring - tapping of political opponents' phones was immediately halted, and the state's custodianship of private property was lifted. <br>
The country that Nasser has left to Sadat is in a sorry state: foreign policy, having been personally directed by that charismatic president, is rudderless, and the economy is completely destroyed. <br>
The treasury is empty and the nation is almost bankrupt: <br>
The Americans are saying that Egypt will soon be down on its knees economically and Sadat is particularly concerned at their reports stating that out-of-control population growth would inevitably lead to societal collapse. <br>
Our first priorities must be to rebuild the shattered economy and army and reverse the disgrace and humiliation of 1967. <br> <br>

As for all of those 'Nasserists' that believe the President is easy to get rid of - they will soon be proven very wrong.`,
    choices: [
      {
        id: 'epilogue_sadat_end',
        label: 'We will salvage Egypt, whatever the cost',
        effectsText: ['The era of Nasser and its lofty dreams is over - only cruel, unforgiving reality awaits us now'],
        effects: {
          endGameStatus: 'VICTORY',
          endGameTitle: 'THE DAYS OF SADAT',
          endGameReason:
            'The era of Nasser and its lofty dreams is over - only cruel, unforgiving reality awaits us now',
        },
      },
    ],
  },

  // EVT CZ - Boghdadi epilogue, December 1970
  {
    id: 'evt_epilogue_boghdadi',
    title: 'THE AGE OF BOGHDADI',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955', 'cuba_libre_1959', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1970,
    triggerMonth: 12,
    requiresFlags: ['vp_boghdadi'],
    description: `After elections in October, Abdel Latif Boghdadi is settling into his new role as Egypt's president. <br>
Reforms including political and economic liberalization remain limited for now; Nasser's diehard followers are blocking further pushes. <br>
The more President Boghdadi looks around, the more disillusioned he gets with the effects of the Nasserist project: <br> <br>

Had Nasser died in 1960, his achievements would have been immortal. Had he died in 1965, he would still have been a great man, but flawed. Alas, he died in 1970 - what can one say? <br>
His legacy is now one of disaster: the populace is terrorized by the Mukhabarat, the nation has been left dependent on the Soviets for everything, and the economy is on the verge of collapse. <br>
Even if we don't get humiliated again by Israel or eaten by the Soviet bear 'protecting' us, we will surely go bankrupt if we let things continue on their current path... <br>
Our first priorities must be to rebuild the shattered economy and army and reverse the disgrace and humiliation of 1967. <br> <br>

As for all of those 'Nasserists' who are attempting to stop us - we must get rid of them, no matter what it takes.`,
    choices: [
      {
        id: 'epilogue_boghdadi_end',
        label: 'We will salvage Egypt, whatever the cost',
        effectsText: ['The era of Nasser and its naive dreams is over - only cruel, unforgiving reality awaits us now'],
        effects: {
          endGameStatus: 'VICTORY',
          endGameTitle: 'THE AGE OF BOGHDADI',
          endGameReason:
            'The era of Nasser and its naive dreams is over - only cruel, unforgiving reality awaits us now',
        },
      },
    ],
  },
];
