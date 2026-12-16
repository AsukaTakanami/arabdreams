import { HistoricalEvent } from '../types/game';

export const PANARAB_EVENTS_B: HistoricalEvent[] = [
  // EVT AH - Nationalization in Syria, June 1961
  {
    id: 'evt_syrian_economy',
    title: 'THE SYRIAN ECONOMY',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    triggerYear: 1961,
    triggerMonth: 6,
    requiresProtectorates: ['syria'],
    forbidsFlags: ['syria_left_uar', 'syrian_economy_done'],
    description: `Our current economic policy in Syria is to bring it more in line with the Egyptian economy, where most of the wealth is controlled by the state on socialist principles. <br>
Nasser is planning a new wave of nationalizations in the northern province to achieve such a goal. <br>
However, this could have devastating ramifications on the Syrian economy, which until now has been built mainly on private enterprises with very little state intervention. <br>
In fact, a few years before our countries merged, the IBRD (International Bank for Reconstruction and Development) concluded that Syria's rapid economic growth was almost entirely due to private enterprise! >br>
Should we still attempt to make Syria conform, or will our two lands entertain separate economic policies?`,
    choices: [
      {
        id: 'syria_econ_nationalize',
        label: 'We must nationalize and ensure the state controls the Syrian economy! (prestige +50)',
        effectsText: ['Will make the Syrian businessmen and merchants mad at you, but you will gain some prestige'],
        aftermathTitle: 'THE SYRIAN ECONOMY',
        aftermathText: `A wave of nationalizations promulgated by Nasser has swept both Egypt and Syria. <br>
The government has taken over the entire cotton trade, land ownership by individuals was limited to 100 feddans, and interest rates for farmers were drastically reduced: in some cases, they were even eliminated. <br>
A 90% tax has been instituted on all income above £10,000 while workers and employees have been allowed representation on management boards, where they have been given the right to take a 25% share in the profit of their firm. The average workday was cut from 8 to 7 hours without a reduction in pay. <br>
All without consulting the Syrian economic officials... <br>
The Syrian businessmen are already struggling to get permits to operate (they have to travel to Cairo and deal with its byzantine bureaucracy) and they are not accepting the new reforms as readily as their Egyptian counterparts. <br>
It will definitely be difficult to integrate our two countries into a united and coherent republic.`,
        effects: {
          prestigeDelta: 50,
          popularityDelta: 4,
          setFlags: ['syrian_economy_done', 'syrian_economy_nationalized', 'uar_strike_3'],
          countryUpdates: [{ countryId: 'syria', stabilityDelta: -1, neglectDelta: -5 }],
        },
      },
      {
        id: 'syria_econ_two_systems',
        label: 'We shall have one country, with two economic systems (prestige -25)',
        effectsText: [
          'Light erosion of prestige but this should avoid troubles with the Syrians. Will increase their economic development by 10 points!',
        ],
        aftermathTitle: 'THE SYRIAN ECONOMY',
        aftermathText: `While the Egyptian economy is organized along socialist principles of state ownership and a strong public sector, the Syrian economy is instead based around the free market. <br>
It seems that our policy of separate economic systems in one country is working, as both Egypt and Syria are recording high economic growth. <br>
This flexibility in our policies will improve our image in the eyes of the Arab business class: they have nothing to fear from becoming part of the UAR.`,
        effects: {
          prestigeDelta: -25,
          popularityDelta: 2,
          setFlags: ['syrian_economy_done'],
          countryUpdates: [{ countryId: 'syria', neglectDelta: 5 }],
        },
      },
    ],
  },

  // EVT AAPSO Conakry Conference, April 1960
  {
    id: 'evt_conakry_conference',
    title: 'THE CONAKRY CONFERENCE',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    triggerYear: 1960,
    triggerMonth: 4,
    forbidsFlags: ['conakry_done'],
    description: `The second meeting of the Solidarity Council of the Afro-Asian Countries has convened in Conakry, Guinea. <br>
Delegations from over 43 countries are attending, including the Congo, China, the Soviet Union, and - of course - us. <br>
On the agenda for secretary Yusuf al-Sibai and representative Anwar Sadat is the promotion of neutralism at the Conakry conference in conjunction with the Indians. <br>
However, it seems that the Chinese are taking a more aggressive tack: rejecting the Soviet-sponsored principles of peaceful coexistence and explicitly saying anti-imperialism cannot be neutral! <br>
This is a direct challenge to us, but these positions are very popular among the delegations and we risk being isolated within the Afro-Asian movement if we dissent.`,
    choices: [
      {
        id: 'conakry_neutralism',
        label: 'Forget the Chinese and continue promoting neutralism! (prestige +50)',
        effectsText: [
          "Third world score -2 and relations +1 with India; unfortunately, relations deteriorate with China and a few random African countries. Your foreign policy switches to 'Positive Neutralism'!",
        ],
        aftermathTitle: 'THE CONAKRY CONFERENCE',
        aftermathText: `We had to push on; without a coherent and convicted stance, no one at the conference would respect or pay attention to us. <br>
Our representatives made a full-throated defense of neutralism - and, implicitly, the peaceful Soviet stance - as the best way to avoid a world war that would set us back centuries. <br>
The Chinese have descended on us in the worst way, loudly decrying an Indo-Soviet-Egyptian hijacking of the third world solidarity movement in favor of a 'cowardly' neutrality, where we 'struggle little and concede a lot'. Most other representatives concurred and we are left isolated at the conference! <br>
However, they seem to save their most vicious barbs for the Soviets: it seems that things are not so harmonious within the communist bloc itself. <br>
Whatever the case, our aura of third world leadership seems to have emerged tarnished from the conference, as the radical Chinese stance is gaining more and more followers. <br> <br>

---> Prestige +50, and third world score -2 <br>
---> Your foreign policy switches to 'Positive Neutralism' <br>
---> Relations +1 with India (the sole other promoter of neutralism at the conference) <br>
---> Relations -1 with China, as well as five random African countries`,
        effects: {
          prestigeDelta: 50,
          thirdWorldDelta: -2,
          foreignPolicy: 'positive_neutralism',
          setFlags: ['conakry_done'],
          conditionalOutcomeKey: 'conakry_african_relations_down',
          countryUpdates: [
            { countryId: 'india', relationDelta: 10 },
            { countryId: 'china', relationDelta: -10 },
          ],
        },
      },
      {
        id: 'conakry_silent',
        label: 'Let us stay silent (prestige -10)',
        effectsText: ['Nothing happens and China dominates the conference'],
        aftermathTitle: 'THE CONAKRY CONFERENCE',
        aftermathText: `After the initial speeches by the Indian and Egyptian representatives in support of neutralism, we quickly realized where things were heading and how unpopular such a stance actually was among the radical African countries. <br>
In the end, we had to stay silent while China got most of its resolutions passed; the Afro-Asian conference roundly rejected peace and disarmament. <br>
This development comes much to the dismay of the Soviets who even had to ask the Chinese for help after recognizing their own position's unpopularity amongst the African delegates. <br> <br>

---> Prestige -10, and if China is a player country, China gains 25 prestige`,
        effects: {
          prestigeDelta: -10,
          setFlags: ['conakry_done'],
        },
      },
      {
        id: 'conakry_china_line',
        label: 'Let us switch to supporting the Chinese line! (prestige -50)',
        effectsText: [
          "Third world score +3, relations with China +1, and your foreign policy switches to 'Aggressive Anti-Imperialism'. By aligning with China at this critical moment, you encourage their activities in Africa",
        ],
        aftermathTitle: 'THE CONAKRY CONFERENCE',
        aftermathText: `In the end, the Chinese are right: did the imperialists not try to strangle us at the Suez? Did they not withhold their funding for the Aswan Dam in a vain attempt to get us to bow to them? <br>
With colonialism and imperialism in full retreat from Africa, it is high time that Egypt, at the helm of the Arab movement, strive tirelessly towards the same outcome in the Middle East! <br>
All this is music to the ears of the Chinese, who no longer complain of our laxity, as well as the Africans who welcome our change of heart with open arms! <br>
That comes to the greatest dismay of the Soviets and Indians whose peaceful plans are in tatters. <br>
Unfortunately, the Chinese let everyone know that it was us who were forced to follow their 'correct path', and the radical delegates are now looking to Beijing for leadership. <br> <br>

---> Prestige -50, and third world score +3 <br>
---> Your foreign policy switches to 'Aggressive Anti-Imperialism' <br>
---> Relations +1 with China, as well as five random African countries <br>
---> If China is a player country, it gains 50 prestige, as well as oppositions in five random African countries. China will also be more active in Africa`,
        effects: {
          prestigeDelta: -50,
          thirdWorldDelta: 3,
          foreignPolicy: 'aggressive_anti_imperialism',
          setFlags: ['conakry_done', 'china_active_africa'],
          conditionalOutcomeKey: 'conakry_african_relations_up',
          countryUpdates: [{ countryId: 'china', relationDelta: 10 }],
        },
      },
    ],
  },

  // EVT AI - Iraq wants to invade Kuwait!, July 1961
  {
    id: 'evt_iraq_kuwait',
    title: 'IRAQ WANTS KUWAIT!',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    triggerYear: 1961,
    triggerMonth: 7,
    requiresFlags: ['qasim_in_iraq'],
    requiresCountryIds: ['iraq', 'kuwait'],
    forbidsProtectorates: ['iraq', 'kuwait'],
    forbidsFlags: ['iraq_kuwait_done'],
    description: `The celebrations of Kuwaiti independence were cut short when Iraqi leader Qasim not only withheld Iraq's recognition of the new state, but made clear his intentions to return Kuwait to its former status under Ottoman rule - an integral part of Iraq! <br>
Dismayed, the Kuwaiti Emir called on British protection and now the British troops are pouring into the country. <br>
This puts us in an awkward situation: should we defend Kuwaiti independence from Iraq? <br>
Qasim is our enemy but he is still an Arab revolutionary and progressive leader who does not wish to be impeded by the Western-drawn boundaries of his nation. <br>
Kuwait is the antithesis of the Arab nationalist movement: wealthy, backward, and ruled by a despotic and feudalist order that has now let imperialist troops land on their shores. <br>
The settlement of the Kuwaiti question will have significant ramifications for Arab unity.`,
    choices: [
      {
        id: 'kuwait_defend',
        label: "We will defend Kuwait's independence! (prestige +10/-$5)",
        cost: 5,
        effectsText: [
          'Relations with Iraq deteriorate while relations with Kuwait, Jordan, and Saudi Arabia improve, your prestige increases a little but your popularity is diminished',
        ],
        aftermathTitle: "QASIM'S PLAN FOILED",
        aftermathText: `Egypt led the charge to have Kuwait join the Arab League to legitimize their sovereignty. <br>
The Arab League is also dispatching a pan-Arab force of Egyptians, Jordanians, and Saudis to replace the British presence. <br>
Any threat of an Iraqi military operation has dissipated and the crisis has fizzled out. <br>
We have foiled Qasim's plans, but many across the Arab world have drawn other conclusions: any moves toward Arab unity would need either the participation or the acceptance of Nasser.`,
        effects: {
          budgetDelta: -5,
          prestigeDelta: 10,
          popularityDelta: -3,
          thirdWorldDelta: -3,
          setFlags: ['iraq_kuwait_done'],
          countryUpdates: [
            { countryId: 'iraq', relationDelta: -30 },
            { countryId: 'kuwait', relationDelta: 20, addTraits: ['Arab League Force'] },
            { countryId: 'jordan', relationDelta: 10 },
            { countryId: 'saudi', relationDelta: 10 },
          ],
        },
      },
      {
        id: 'kuwait_blind_eye',
        label: 'We can turn a blind eye on the matter of Kuwait (prestige -50)',
        effectsText: [
          'Relations with Iraq improve while relations with Kuwait deteriorate, your prestige decreases a little but your popularity is increased. There is a possibility that Qasim may make a reckless decision',
        ],
        effects: {
          setFlags: ['iraq_kuwait_done'],
          conditionalOutcomeKey: 'qasim_kuwait_gamble',
        },
      },
    ],
  },

  // EVT AJ - Desert Storm (in 1961)
  {
    id: 'evt_iraq_takes_kuwait',
    title: 'QASIM TAKES KUWAIT!',
    imageVariant: 'warroom',
    requiresFlags: ['iraq_took_kuwait_pending'],
    forbidsFlags: ['iraq_took_kuwait_done'],
    description: `The dust has settled over Kuwait City where the Iraqi flag now triumphantly hangs. <br>
Iraq's forces managed to throw the coalition soldiers into the sea: only a timely intervention by British naval units prevented a complete disaster for the coalition. <br>
In a massive rally in Baghdad, Qasim praised the strength of the Iraqi army, reaffirmed his commitment to Iraqi nationalism, and announced that Kuwait will now be annexed as a province of Iraq! <br>
However, just beyond Iraq's borders, the coalition gathers forces for a counterattack...`,
    choices: [
      {
        id: 'operation_vantage_react',
        label: 'Will the coalition retake Kuwait?',
        effectsText: ['This all seems very familiar for some reason'],
        aftermathTitle: 'OPERATION VANTAGE',
        aftermathText: `After two weeks of preparations, the coalition forces are now prepared to strike back. <br>
A massive air and naval strike from carriers in the Gulf and bases in Saudi Arabia was the first sign that the tides are turning for Qasim. <br>
The British-Saudi coalition has regained the strategic initiative and managed to wipe out the Iraqi defenses. <br>
After the Iraqi positions had been softened enough, an overland offensive began from Saudi Arabia straight to Kuwait City: will Qasim's weakened army be able to defeat the determined coalition forces?`,
        effects: {
          defconDelta: -1,
          setFlags: ['iraq_took_kuwait_done', 'iraq_kuwait_war_active'],
          countryUpdates: [{ countryId: 'kuwait', addTraits: ['Coalition Counterattack'] }],
        },
      },
    ],
  },

  // EVT AK - Iraq Coalition War
  {
    id: 'evt_iraq_coalition_war',
    title: 'EGYPT IN THE IRAQ WAR?',
    imageVariant: 'warroom',
    requiresFlags: ['iraq_coalition_war_ready'],
    forbidsFlags: ['iraq_coalition_war_done'],
    description: `With a joint Saudi-British force now embroiled in bitter battles with Iraqi forces in Kuwait, we have to decide our position in this new war. <br>
Should we support the Iraqis, or stay neutral? <br>
Supporting the British and Saudis is out of the question, but should we throw our support behind the revolutionary Iraqi nationalist? A normalization of relations between our two countries could finally be achieved. <br>
If we do get involved on Iraq's side, we must remember that the superpowers are taking a keen interest in events in Kuwait: the Soviets are backing Qasim and any reckless moves we make could trigger a giant proxy war in our backyard.`,
    choices: [
      {
        id: 'iraq_war_support',
        label: "Let's support the Iraqis in their fight against imperialism (prestige +50 and -$25)",
        cost: 25,
        effectsText: [
          'Supporting a fellow Arab revolutionary (even an enemy) will give you prestige and popularity, tension increases and the superpowers might even join in',
        ],
        aftermathTitle: 'THE IRAQI CRISIS',
        aftermathText: `Iraq should definitely appreciate the hardware and advisors we gave them! <br>
Our aid might not win the war but it will cause quite a headache for the imperialists. <br>
However, the Soviets have one-upped us: scared of losing their friend in the Middle East, they are sending large amounts of military aid to Qasim. <br>
The Americans had to respond and so are sending support of their own to the coalition: some senators are even suggesting sending an American force to aid Kuwait. <br>
It seems that Iraq and Kuwait are destined to become the latest victims of the Cold War as a proxy conflict starts in our backyard...`,
        effects: {
          budgetDelta: -25,
          prestigeDelta: 50,
          thirdWorldDelta: 2,
          defconDelta: -1,
          setFlags: ['iraq_coalition_war_done', 'iraq_proxy_war_escalated'],
          countryUpdates: [
            { countryId: 'iraq', relationDelta: 20 },
            { countryId: 'kuwait', relationDelta: -40 },
            { countryId: 'saudi', relationDelta: -10 },
            { countryId: 'uk', relationDelta: -10 },
          ],
        },
      },
      {
        id: 'iraq_war_neutral',
        label: 'We keep a policy of neutrality in this war (prestige -25)',
        effectsText: ['May the best one win! This avoids a dangerous escalation of tensions in the region'],
        aftermathTitle: 'EGYPT IN THE IRAQ WAR?',
        aftermathText: `We will stay neutral in this matter as we did before. <br>
Qasim's stupidity is going to end up costing his life - we have no reason to get involved in an already disruptive war (oil prices are soaring due to the events).`,
        effects: {
          prestigeDelta: -25,
          setFlags: ['iraq_coalition_war_done'],
        },
      },
    ],
  },

  // EVT LITTLE OIL SHOCK
  {
    id: 'evt_iraq_oil_shock',
    title: 'THE OIL SHOCK',
    imageVariant: 'oil',
    requiresFlags: ['iraq_oil_shock_ready'],
    forbidsFlags: ['iraq_oil_shock_done'],
    description: `The ongoing war in Kuwait has led to soaring prices of oil: production at the rich Kuwaiti and Iraqi fields has practically halted due to bombings. <br>
The newly-formed OPEC is in shambles as most of its founding members are in open war against each other and the organization has zero power to influence events. <br>
Although the Strait of Hormuz remains open due to British naval dominance, it does not stop the Iraqis from scrounging up what little of their air force they have in order to conduct nuisance bombing raids on the Saudi fields, mostly to prove a point more than anything. <br>
Already, shortages in several European countries are being reported, and the crisis shows no signs of slowing down.`,
    choices: [
      {
        id: 'oil_shock_ok',
        label: "There's always more oil to be found...",
        effectsText: ['A war in the Gulf causing oil prices to rise? What silly fantasy!'],
        aftermathTitle: 'THE OIL SHOCK',
        aftermathText: `Economic disruption, though significant, is still more limited than expected due to a corresponding increase in American and Venezuelan production. <br>
It would probably also be wise to start searching for the black gold in our own territories in the Sinai and Red Sea: perhaps we may yet make a profit from all this! <br>
The world has learned that as long as Venezuela and America are major oil producers, and the Western Alliance is strong enough to keep the Hormuz Strait open, the oil will keep flowing. <br> <br>

---> Stability of 8 random oil-dependent countries, including West Germany and Japan, decreases -1 <br>
---> Stability of Iraq, Saudi Arabia, and Kuwait -1 <br>
---> Stability of Venezuela +2, and stability of oil-producing countries that are not Saudi Arabia or Kuwait +1 <br>
---> These oil-producing countries see their economic development increase by 25`,
        effects: {
          setFlags: ['iraq_oil_shock_done'],
          conditionalOutcomeKey: 'iraq_oil_shock_effects',
        },
      },
    ],
  },

  // EVT AL - Syria Leaves the UAR, untimed
  {
    id: 'evt_byebye_syria',
    title: 'THE SYRIAN COUP',
    imageVariant: 'warroom',
    requiresFlags: ['byebye_syria_pending'],
    requiresProtectorates: ['syria'],
    forbidsFlags: ['syria_left_uar', 'syria_coup_blocked'],
    description: `Our heavy-handed policies have alienated the Syrian elites: from the officers to the businessmen to the politicians, most of them want to see Nasser's influence expunged from the country. <br>
A group of officers took things into their own hands and took control of multiple strategic locations in Damascus: the Egyptian officers and loyalists were escorted to the airport and on a plane back to Cairo. <br>
At first, we tried to negotiate with the Syrian rebels by granting them increased autonomy and a repeal of the socialist policies, and it seemed like the crisis was coming to an end. <br>
However, negotiations broke down and most of the army came out to support the rebels, leaving us in a precarious position. <br>
Nasser has called on loyal units in Syria to resist and is ordering the Egyptian army to retake the northern province.`,
    choices: [
      {
        id: 'syria_coup_call_off',
        label: 'Call off the operation (prestige -250)',
        effectsText: ['The dream is fading...'],
        aftermathTitle: 'GOODBYE, SYRIA',
        aftermathText: `Nasser could not stomach the prospect of Arabs fighting other Arabs: the operation was called off. <br>
The parachutists that did manage to land in Syria were quickly surrounded by rebels and made to return to Cairo. <br>
Radio broadcasts from Damascus call Nasser a tyrant and the Syrians have declared total independence from the UAR. <br>
Large-scale demonstrations occurred in Aleppo and other cities against the secession: many protestors were killed by rebel army units and peace only returned when Nasser stated that he would not intervene. <br>
We are saddened and dismayed but we have to accept that Syria is lost: Egypt will not block their attempts to join the UN and Arab League. <br>
Pan-Arabism has been dealt a stunning blow: will it be able to survive the coming years?`,
        effects: {
          prestigeDelta: -250,
          popularityDelta: -15,
          setFlags: ['syria_left_uar', 'syria_seceded_peacefully'],
          countryUpdates: [
            {
              countryId: 'syria',
              bloc: 'NON_ALIGNED',
              isProtectorate: false,
              hasDefenseTreaty: false,
              hasEconomicTreaty: false,
              relationDelta: -60,
              stabilityDelta: -3,
            },
          ],
        },
      },
      {
        id: 'syria_coup_retake',
        label: 'Gather the military and reassert our authority! (-$15 and prestige -500)',
        cost: 15,
        effectsText: ['Are you resorting to brute force to achieve Arab unity?'],
        aftermathTitle: 'THE RETAKING OF SYRIA',
        aftermathText: `Nasser did not like the prospect of Arabs fighting other Arabs, but what could we do? <br>
The UAR will have to be kept together, by force if necessary. <br>

[IF_NO_UAR_LEVANT_BORDER]Since Egypt does not share a land border with Syria, it is neccessary to use marines and airborne units to reach Latakia and Aleppo, the strongholds of Nasserist power. <br>
However, our valiant men are already running into trouble as the fortresses of the north are quickly falling to rebel forces. <br>
Large-scale demonstrations in Syrian cities are quickly turning violent as the people want Nasser back and are even forming armed groups to help our army take back the northern province. <br>
We will make sure that the flame of pan-Arabism does not die! [/IF_NO_UAR_LEVANT_BORDER]

[IF_UAR_LEVANT_BORDER]The fact that we share a land border with Syria through the other provinces which thankfully stayed loyal makes it easy: already our gallant armed forces are crossing the border, determined to retake the northern province. <br>
We are being helped by the Syrian populace: large demonstrations in Syrian cities turned violent and they are forming armed groups to cooperate with and assist us. <br>
We will make sure that the flame of pan-Arabism does not die! [/IF_UAR_LEVANT_BORDER]`,
        effects: {
          budgetDelta: -15,
          prestigeDelta: -500,
          popularityDelta: -25,
          setFlags: ['syria_left_uar', 'syria_invasion_1961'],
          countryUpdates: [
            {
              countryId: 'syria',
              bloc: 'NON_ALIGNED',
              isProtectorate: false,
              hasDefenseTreaty: false,
              hasEconomicTreaty: false,
              relationDelta: -90,
              addTraits: ['15 Egyptian Troops'],
              guerrilla: {
                id: 'syria_free_arab_army',
                name: 'Free Arab Army',
                flag: '🇸🇾',
                strength: 3,
                maxStrength: 6,
                alignment: 'Nasserist',
                relationWithEgypt: 90,
                traits: ['Nasserist'],
              },
            },
          ],
        },
      },
    ],
  },

  // EVT AM - Doubts, October 1961
  {
    id: 'evt_doubts',
    title: 'DOUBTS',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    requiresFlags: ['syria_seceded_peacefully'],
    forbidsFlags: ['doubts_done'],
    description: `With the secession of Syria from the UAR, Nasser has been beset with doubts over whether pan-Arabism can really work. <br>
We have made too many enemies among Arab leadership to be able to push forward with our dream: competing with the Sauds, the Ba'athists, Qasim, the communists, the Muslim Brothers, and the superpowers will simply bleed us dry in the end. <br>
Nasser's main friend, the Arab people, have proven that they alone cannot coalesce into a force strong enough to go toe to toe with these foes. <br>
It might just be better to let the Iraqis, Syrians, Saudis, Jordanians and Zionists fight it out amongst themselves in the sandbox without expenditure of Egyptian resources, because those ingrates, traitors and imperialists all deserve each other. <br>
Instead, we will focus our efforts onto Africa, where our money and influence could go much further than in the Middle East...`,
    choices: [
      {
        id: 'doubts_pan_african',
        label: 'We need a radical change (prestige -100)',
        effectsText: ['Africa awaits! Your prestige and popularity are reduced and we will embark on a new direction'],
        aftermathTitle: "NASSER'S NEW GROOVE",
        aftermathText: `The announcement of Egypt's new foreign policy has definitely shaken up Arab politics!  <br>
Nasser is outraged by the Syrian ingratitude and rejection of the UAR, and the perceived betrayal by other Arab nationalists such as the Ba'athists, and so has decided to lay out his new, Africa-focused vision to the Free Officers and the public. <br>
While we will still attempt to unite the Arab countries, our resources will now be focused on Africa, and especially the Arab states of the continent's northern shore. <br>
The Nasser loyalists in the Middle East feel abandoned while the Middle Eastern leaders breathe a sigh of relief: after all, this means less meddling in their affairs by Egypt. <br>
The plan is clear: we shall unite the Arab states of North Africa, help the sub-Saharan African states get back on their feet after decades of colonial exploitation, and become the champion of the Africans against imperialism and colonialism! <br> <br>

---> Your foreign policy shifts to 'Pan-Africanism' <br>`,
        effects: {
          prestigeDelta: -100,
          popularityDelta: -10,
          foreignPolicy: 'pan_africanism',
          expandSphere: 'PAN_AFRICAN',
          addTraits: ['unpredictable'],
          setFlags: ['doubts_done', 'pan_african_pivot'],
          conditionalOutcomeKey: 'doubts_pan_african_shift',
        },
      },
      {
        id: 'doubts_stay_pan_arab',
        label: 'We will continue on the path of pan-Arabism! (prestige +10)',
        effectsText: ['We will never abandon the Arab people'],
        aftermathTitle: 'NO MORE DOUBTING',
        aftermathText: `We mustn't run away - not from our destiny, and especially not from our people. <br>
What happened with Syria was regrettable, but we need to move forward or we will never be able to make the dream work. <br>
This is just a temporary setback on the road to unity: the close relationship between Nasser and the Syrian people will one day express itself and punish all the conspirators!`,
        effects: {
          prestigeDelta: 10,
          setFlags: ['doubts_done'],
        },
      },
    ],
  },

  // EVT AO - Charter of National Action, May 1962
  {
    id: 'evt_charter_national_action',
    title: 'THE CHARTER FOR NATIONAL ACTION',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    triggerYear: 1962,
    triggerMonth: 5,
    forbidsForeignPolicy: 'pan_africanism',
    forbidsFlags: ['charter_1962_done'],
    description: `Rising from the disastrous secession of Syria from the UAR, Nasser has put forward a new Charter of National Action. <br>
This revolutionary document is to bring about great changes to Egyptian society, advocating a new form of governance which is socialistic in nature but national in scope. <br>
A new mass organization, the Arab Socialist Union (ASU), will replace the National Union which has been infiltrated by hooligans and enemies of the people.
The Egyptian revolution continues and an agenda of nationalization, agrarian reform, and constitutional reform will be pursued. <br>
We are surrounded by enemies and evil forces on all fronts who want to crush our revolution and we must urgently build a progressive Arab socialist revolution so that the inevitable tide of history will sweep away imperialism and its lackeys! <br>
The disaster was due to Syrian reactionaries: thus, we must push Egypt further to the left in response.`,
    choices: [
      {
        id: 'charter_revitalize',
        label: "It's time to revitalize Egypt! (prestige +10)",
        effectsText: ['Slight increase in prestige and popularity'],
        aftermathTitle: 'A SOCIALIST GARDEN',
        aftermathText: `Not only does the Charter of National Action enshrine the principles of scientific socialism into Nasser's government, it also ominously declares to his adversaries: <br> <br>

"The UAR, firmly convinced that she is an integral part of the Arab nation, must propogate her call for unity and the principles it embodies, so that it would be at the disposal of every Arab citizen. <br>
There will be no hesitation for a single moment before the outworn argument that this would be considered a interference in the affairs of others." <br> <br>

Of course, this has caused quite a stir in the Arab world, and indeed the Saudis, custodians of the Two Holy Mosques, are putting forward their own Islamic Charter, where they criticize "fake nationalism based on atheistic doctrine" and call on all Arabs and Muslims to join a new path, one of pan-Islamism. <br>
The Saudis are making it easy to convince the doubters by bankrolling their followers with huge amounts of petrodollars from their overflowing wallets. <br>
If they think that Arab nationalism is dead, they will be proven wrong! <br> <br>

---> Relations with all monarchies in the Arab homeland -1 <br>
---> The Saudis are now supporting anti-Nasser movements <br>
---> You get a free switch to the 'Garden of Socialism' society policy`,
        effects: {
          prestigeDelta: 10,
          popularityDelta: 1,
          setFlags: ['charter_1962_done', 'saudi_supports_rebels', 'free_garden_of_socialism'],
          conditionalOutcomeKey: 'charter_arab_monarchies_angry',
        },
      },
    ],
  },

  // EVT AP - Coup in Yemen, Sep 1962
  {
    id: 'evt_yemen_coup_1962',
    title: 'THE 26 SEPTEMBER REVOLUTION',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    triggerYear: 1962,
    triggerMonth: 9,
    requiresCountryIds: ['north_yemen'],
    forbidsProtectorates: ['north_yemen'],
    forbidsFlags: ['yemen_1962_coup_done'],
    description: `The flame of Arab nationalism is far from dead! <br>
Pro-Nasser army officers under Brigadier Abdullah as-Sallal have just deposed the archaic, despotic regime of North Yemen and proclaimed an Arab Republic. <br>
Sallal immediately cabled Nasser to bring him the good news and to say that the coup was a social movement against reaction and tyranny. <br>
A nationalist revolution in one of the Arab world's most backward countries, even bordering Saudi Arabia, represents a sorely needed victory for Nasser: we shall recognize the new republic immediately!`,
    choices: [
      {
        id: 'yemen_coup_congratulate',
        label: 'Send our congratulations! (prestige +150)',
        effectsText: [
          'Prestige +150 and popularity +4 (this is halved if you went with pan-africanism). North Yemen becomes a friendly republic',
        ],
        aftermathTitle: 'THE 26 SEPTEMBER REVOLUTION',
        aftermathText: `The Yemeni revolution represents a great danger to Saudi Arabia's stability: the kingdom is monitoring the situation on the southern border with much worry. <br>
While it was presumed that Imam Muhammad al-Badr had died beneath the rubble of the royal palace, the Yemeni monarch had actually escaped to the mountains to gather support from the northern tribes. <br>
Unease is the word of the day in the infant republic that could soon slide into civil war.`,
        effects: {
          prestigeDelta: 150,
          popularityDelta: 4,
          setFlags: ['yemen_1962_coup_done'],
          conditionalOutcomeKey: 'yemen_coup_pop_adjust',
          countryUpdates: [
            {
              countryId: 'north_yemen',
              government: 'Republic',
              stabilityDelta: -1,
              relationDelta: 55,
            },
          ],
        },
      },
    ],
  },

  // EVT AR - Yemeni Spiral, Oct 1962
  {
    id: 'evt_yemen_spiral',
    title: 'THE YEMENI SPIRAL',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    triggerYear: 1962,
    triggerMonth: 10,
    requiresFlags: ['yemen_1962_coup_done'],
    forbidsForeignPolicy: 'pan_africanism',
    forbidsProtectorates: ['saudi', 'north_yemen'],
    forbidsFlags: ['yemen_spiral_done'],
    description: `Yemen might have become a republic, but it will now have to defend its new government from the despots of the past! <br>
The deposed Yemeni monarch Imam Badr is quickly gaining strength amongst the northern mountains: Saudi Arabia is promising money and arms to the imam and is deploying troops on its border with Yemen. <br<
[IF_UK_IN_SOUTH_YEMEN]Our eternal enemy, the perfidious imperialists in Britain have identified us as a threat to the Arabian peninsula and from Aden are already planning to help the imam start a military campaign against us. <br> [/IF_UK_IN_SOUTH_YEMEN]
All signs point to a truly massive insurrection which is about to begin: if we want to keep the spirit of pan-Arabism alive, we must get involved ourselves. <br>
We will dispatch trainers, advisors, military equipment, and perhaps even Egyptian soldiers to Sana'a and swiftly crush the resistance of the reactionary king: by injecting ourselves into the war, we could even threaten the internal stability of Crown Prince Faisal and put the Saudi regime in a difficult situation.`,
    choices: [
      {
        id: 'yemen_spiral_troops',
        label: "Let's send advisors, soldiers, and military equipment! (-$5/turn and prestige +75)",
        effectsText: [
          'Military advisors and troops are deployed to Yemen as your popularity and prestige increases: Yemeni army stregth and max force increases',
        ],
        aftermathTitle: 'THE YEMENI SPIRAL',
        aftermathText: `The first men, advisors, and arms are already on their way to Yemen. <br>
We were right to do so: the situation is rapidly deteriorating into civil war as the Shia tribes start raids and ambushes on government forces. <br>
A group of Saudi pilots sent with arms and equipment to aid the Imam did not reach their destination: instead, they defected to us, showing that despite Nasser's shortcomings, him and his pan-Arab ideologies are still popular among the people. <br>
The numbers of Egyptian troops committed to Yemen quickly grow and by the end of the month, they have skyrocketed from one hundred to two thousand. <br>
It quickly dawns on us that we are walking into a war that we are woefully unprepared for...`,
        effects: {
          armsSpendingsDelta: 5,
          prestigeDelta: 75,
          popularityDelta: 10,
          setFlags: ['yemen_spiral_done', 'yemen_troops_sent', 'yemen_troops_or_advisors_sent', 'yemen_civil_war_active'],
          countryUpdates: [
            {
              countryId: 'north_yemen',
              relationDelta: 30,
              armedForcesDelta: 5,
              maxArmedForcesDelta: 5,
              stabilityDelta: 1,
              prestigeValueDelta: 10,
              addTraits: ['5 Egyptian Troops', 'Egyptian Advisors'],
              guerrilla: {
                id: 'yemen_royalists',
                name: 'Mutawakkilite Kingdom of Yemen',
                flag: '🇾🇪',
                strength: 2,
                maxStrength: 6,
                alignment: 'Royalist',
                traits: ['Royalist', 'Extraterritorial Base', 'Popular Support', 'Anti-Communist'],
              },
            },
          ],
        },
      },
      {
        id: 'yemen_spiral_advisors',
        label: "Let's send advisors and arms only (-$5 and prestige +25)",
        cost: 5,
        effectsText: [
          'Military advisors are deployed to Yemen (they are free) as your popularity and prestige increases: Yemeni army stregth and max force increases',
        ],
        aftermathTitle: 'THE YEMENI SPIRAL',
        aftermathText: `The first advisors and arms are already on their way to Yemen. <br>
We were right to do so: the situation is rapidly deteriorating into civil war as the Shia tribes start raids and ambushes on government forces. <br>
However, the republicans are woefully unprepared for the struggle that is beginning and government forces have already lost several key battles. <br
The government is facing a real great trial as Sallal continues begging us to send troops, but we will not overcommit to Yemen.`,
        effects: {
          budgetDelta: -5,
          prestigeDelta: 25,
          popularityDelta: 5,
          setFlags: ['yemen_spiral_done', 'yemen_troops_or_advisors_sent', 'yemen_civil_war_active'],
          countryUpdates: [
            {
              countryId: 'north_yemen',
              relationDelta: 10,
              armedForcesDelta: 3,
              maxArmedForcesDelta: 3,
              prestigeValueDelta: 5,
              addTraits: ['Egyptian Advisors'],
              guerrilla: {
                id: 'yemen_royalists',
                name: 'Mutawakkilite Kingdom of Yemen',
                flag: '🇾🇪',
                strength: 2,
                maxStrength: 6,
                alignment: 'Royalist',
                traits: ['Royalist', 'Extraterritorial Base', 'Popular Support', 'Anti-Communist'],
              },
            },
          ],
        },
      },
      {
        id: 'yemen_spiral_stay_away',
        label: 'We will stay well away from any war in Yemen! (prestige -100)',
        effectsText: ['History will tell if you were wise or simply a coward, your popularity and prestige take a blow'],
        aftermathTitle: 'THE YEMENI SPIRAL',
        aftermathText: `We told Sallal outright that we have no resources to spare for an intervention in Yemen. <br>
The situation is rapidly deteriorating into civil war as the Shia tribes start raids and ambushes on government forces. <br>
However, the republicans are woefully unprepared for the struggle that is beginning and government forces have already lost several key battles. <br
Spurred on by the lack of action on our part, the Saudis are stepping up their aid and are drawing closer to a full-scale military intervention: it seems that the new republic may fall as quickly as it began.`,
        effects: {
          prestigeDelta: -100,
          popularityDelta: -5,
          setFlags: ['yemen_spiral_done', 'yemen_civil_war_active'],
          countryUpdates: [
            {
              countryId: 'north_yemen',
              relationDelta: -30,
              stabilityDelta: -1,
              addTraits: ['Finlandized'],
              guerrilla: {
                id: 'yemen_royalists',
                name: 'Mutawakkilite Kingdom of Yemen',
                flag: '🇾🇪',
                strength: 2,
                maxStrength: 6,
                alignment: 'Royalist',
                traits: ['Royalist', 'Extraterritorial Base', 'Popular Support', 'Anti-Communist'],
              },
            },
          ],
        },
      },
    ],
  },

  // EVT AS - UN Disengagement, May 1963
  {
    id: 'evt_yemen_un_ceasefire',
    title: 'A CEASEFIRE IN YEMEN?',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963'],
    triggerYear: 1963,
    triggerMonth: 5,
    requiresFlags: ['yemen_troops_sent'],
    forbidsFlags: ['yemen_royalists_defeated', 'yemen_withdrawn', 'yemen_un_ceasefire_done'],
    description: `The conflict in Yemen is escalating quickly, and actions by the Egyptian air force like bombing targets within Saudi Arabia and airdropping arms packages to friendly groups in the Saudi desert threatens to push Saudi Arabia to intervene militarily in Yemen. <br>
The UN is trying to defuse the situation by negotiating a ceasefire between Egypt and Saudi Arabia, but negotiations are stalling... <br>
It is in this situation that the Americans launched Operation Hard Surface, where the US would commit to protecting Saudi Arabia from external and internal threats, in exchange for Crown Prince Faisal stopping his aid to the royalist movements. <br>
However, Faisal will only stop his aid to the royalists if we withdraw from Yemen. <br>
This puts us in a difficult situation: the war is costing over a million dollars a day and 5,000 casualties so far, but can we really capitulate to foreign interests and leave a friendly government to the wolves?`,
    choices: [
      {
        id: 'yemen_un_agree',
        label: "Let's agree to the UN's terms and start disengagement (prestige -150)",
        effectsText: [
          "You didn't win, but at least the Saudis will stop their aid to the royalists... North Yemen is finlandized",
        ],
        aftermathTitle: 'A CEASEFIRE IN YEMEN?',
        aftermathText: `In a surprise to all of the Arab world, Nasser has agreed to disengage from Yemen! <br>
The terms of the agreement are such: <br>
- A 20-kilometer demilitarized zone is established on the Yemen-Saudi border, <br>
- UN observers will be present within this zone to prevent further Saudi aid to the royalists, <br>
- UN observers will also supervise the phased withdrawal of Egyptian forces. <br>
The costly war may be over but our troubles are not: we will have to explain ourself to our very disheartened supporters why we abandoned North Yemen and bent down to American pressure.`,
        effects: {
          prestigeDelta: -150,
          popularityDelta: -12,
          thirdWorldDelta: -3,
          armsSpendingsDelta: -5,
          setFlags: ['yemen_un_ceasefire_done', 'yemen_withdrawn', 'saudi_stopped_yemen_aid'],
          countryUpdates: [
            {
              countryId: 'north_yemen',
              addTraits: ['Finlandized', 'UN Force'],
              removeTraits: ['5 Egyptian Troops'],
            },
            { countryId: 'saudi', stabilityDelta: 1 },
          ],
        },
      },
      {
        id: 'yemen_un_refuse',
        label: 'We will not withdraw until we have won! (prestige +10)',
        effectsText: ['And so the war drags on'],
        aftermathTitle: 'A CEASEFIRE IN YEMEN?',
        aftermathText: `Carl von Horn of the UN Yemen Observation Mission was told by Field Marshal Abdel Hakim Amer that Egypt had no intention of withdrawing all of its troops from Yemen. <br>
The Saudis did not accept even a small Egyptian presence in the form of security forces and negotiations soon broke down. <br>
It seems that the war in Yemen will be fought by us to the bitter end.`,
        effects: {
          prestigeDelta: 10,
          setFlags: ['yemen_un_ceasefire_done'],
        },
      },
    ],
  },

  // EVT AT - Ramadan offensive, Feb 1963
  {
    id: 'evt_ramadan_offensive',
    title: 'THE RAMADAN OFFENSIVE',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963'],
    triggerYear: 1963,
    triggerMonth: 2,
    requiresFlags: ['yemen_troops_sent'],
    forbidsFlags: ['yemen_royalists_defeated', 'yemen_withdrawn', 'ramadan_offensive_done'],
    description: `It is time for the Egyptian forces in Yemen, which by now have ballooned to over 20,000 strong, to launch their first serious offensive of the war. <br>
The Ramadan Offensive will proceed along two main axes of direction: north and east. The main objective of the offensive would be to interdict royalist movements of supplies in the mountains near Sana'a. <br>
However, Field Marshal Amer and General Sadat have requested to double the amount of men in Yemen: an outrageous cost but one that could win us the war.`,
    choices: [
      {
        id: 'ramadan_attack',
        label: 'Give Amer all he needs! (-$5)',
        cost: 5,
        effectsText: ['The offensive is launched, what will be its effects?'],
        aftermathTitle: 'THE RAMADAN OFFENSIVE',
        aftermathText: `The first of the reinforcements have arrived, and several armored and motorized units moved to occupy the city of Ma'rib. <br>
They were successful and an enemy force from Najran could not prevent us from reaching the town of Harib, whose royalist commander fled to the British protectorate in the south. <br>
Royalist offensives against our armored formations failed and we are now in a position to interdict their supplies. <br>
It seems that the Ramadan offensive has achieved success! <br>
<i> --> Prestige +10 </i>`,
        effects: {
          budgetDelta: -5,
          prestigeDelta: 10,
          setFlags: ['ramadan_offensive_done', 'ramadan_offensive_launched'],
          conditionalOutcomeKey: 'yemen_ramadan_offensive_effects',
          countryUpdates: [{ countryId: 'north_yemen', stabilityDelta: 1 }],
        },
      },
      {
        id: 'ramadan_skip',
        label: 'No offensives for now (prestige -25)',
        effectsText: ['Force and max force of the royalist guerrilla increases by 2'],
        aftermathTitle: 'THE RAMADAN OFFENSIVE',
        aftermathText: `The flow of supplies from Saudi Arabia enables the royalists to build up quite a force. <br>
Control of the mountains to the north and east of Sana'a lies with the enemy: who knows when the Yemeni capital itself will be threatened?`,
        effects: {
          prestigeDelta: -25,
          setFlags: ['ramadan_offensive_done'],
          conditionalOutcomeKey: 'yemen_royalist_boost_2',
        },
      },
    ],
  },

  // EVT AU - Haradh offensive, Aug 1964
  {
    id: 'evt_haradh_offensive',
    title: 'THE HARADH OFFENSIVE',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1964,
    triggerMonth: 8,
    requiresFlags: ['yemen_troops_sent'],
    forbidsFlags: ['yemen_royalists_defeated', 'yemen_withdrawn', 'haradh_offensive_done'],
    description: `Our troops in North Yemen now number over 50,000, perfect for launching a new offensive. <br>
We will launch assaults from Haradh in the northwest, Sana'a in the center and Sa'dah in the north to systematically destroy the royalists' mountain bases in the largest offensive of the war thus far. <br>
The major prize of this offensive would be to capture the headquarters of the Yemeni Imam in the Qara mountains: if we manage to capture the imam, we may finally be able to end the war. <br>
Previous small offensives to capture the towns of Beit Adaqah and Sudah have been successful; it's now up to us to deliver the coup de grace!`,
    choices: [
      {
        id: 'haradh_attack',
        label: 'Attack! (-$5)',
        cost: 5,
        effectsText: ['The offensive is launched, what will be its effects?'],
        effects: {
          budgetDelta: -5,
          setFlags: ['haradh_offensive_done'],
          conditionalOutcomeKey: 'haradh_offensive_roll',
        },
      },
      {
        id: 'haradh_skip',
        label: 'No offensives for now (prestige -25)',
        effectsText: ['Force and max force of the royalist guerrilla increases by 2'],
        aftermathTitle: 'THE HARADH OFFENSIVE',
        aftermathText: `Unfettered by Egyptian troops, the royalists build up quite a force. <br>
Control of the mountains to the north and west of Sana'a lies with the enemy: who knows when the Yemeni capital itself will be threatened?`,
        effects: {
          prestigeDelta: -25,
          setFlags: ['haradh_offensive_done'],
          conditionalOutcomeKey: 'yemen_haradh_skip_effects',
        },
      },
    ],
  },

  // EVT AV - Nasser meets Faisal, Sep 1965
  {
    id: 'evt_nasser_faisal',
    title: 'SETTLING THEIR DIFFERENCES?',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1965,
    triggerMonth: 9,
    requiresFlags: ['arab_summit_1964_held'],
    forbidsProtectorates: ['saudi'],
    forbidsFlags: ['nasser_faisal_1965_done'],
    description: `Relations between President Nasser and the Saudi crown prince Faisal have always been quite frosty, but things as of recently seem to be improving betwem the two with the conclusion of the recent Arab Summit at Alexandria.
In an official communiqué, the two leaders have promised to cooperate fully and work together to find a peaceful solution to solve the differences between the factions in Yemen. <br>
This announcement was widely praised in the Arab world and Faisal even said he was leaving Egypt "with my heart brimming with love for President Nasser."
Is the long war almost over?`,
    choices: [
      {
        id: 'nasser_faisal_words',
        label: 'Through words and not guns, we solve our problems (prestige +25)',
        effectsText: ['Relations improve with Saudi Arabia'],
        effects: {
          prestigeDelta: 25,
          popularityDelta: 2,
          setFlags: ['nasser_faisal_1965_done'],
          countryUpdates: [{ countryId: 'saudi', relationDelta: 20 }],
        },
      },
    ],
  },

  // EVT AW - Peace in Yemen?, Nov 1965
  {
    id: 'evt_yemen_ceasefire_1965',
    title: 'IS PEACE COMING TO YEMEN?',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1965,
    triggerMonth: 11,
    requiresFlags: ['yemen_troops_sent'],
    forbidsFlags: ['yemen_royalists_defeated', 'yemen_withdrawn', 'yemen_ceasefire_1965_done'],
    description: `At a secret meeting in Sudan, the royalists and republicans have finally come to a ceasefire! <br>
The decisions is widely cheered in Yemen and applauded by both sides: perhaps the war could finally be ending? <br>
Nine royalists and republicans, along with Saudi and Egyptian observers, managed to work out peace terms: at Haradh, a conference of over 168 tribal leaders would gather on the 23rd of the month to name a provisional government of two royalists, two republians, and one neutral member. <br>
Both President Sallal and Imam al-Badr would step aside until a plebiscite to determine whether Yemen would be a monarchy or a republic. <br>
Should we let the war end or resume attacks to wipe out the royalists?`,
    choices: [
      {
        id: 'yemen_resume_bombing',
        label: "Let's resume bombardment of royalist positions (prestige -25)",
        effectsText: ['You wreck any chance for peace in Yemen, will you be able to militarily defeat the royalists?'],
        aftermathTitle: 'PEACE WILL NOT COME TO YEMEN',
        aftermathText: `It was with great surprise to the royalists when we resumed bombing their positions! <br>
We have totally broken any of the goodwill we built up in the past months... Never mind! Field Marshal Amer is confident in our capabilities to drive them out of Yemen. <br>
The planned conference was postponed to the 30th, and then cancelled entirely: the republicans blame the royalists for failing to show up, while the royalists blame our bombings as the cause. <br>
Some speculate that political and military embarrassments caused us to lost interest and break off negotiations.`,
        effects: {
          prestigeDelta: -25,
          setFlags: ['yemen_ceasefire_1965_done'],
          conditionalOutcomeKey: 'yemen_royalist_hit_1',
        },
      },
      {
        id: 'yemen_respect_ceasefire',
        label: "We'll continue to respect the ceasefire (prestige +10)",
        effectsText: ['The war will soon be over'],
        effects: {
          setFlags: ['yemen_ceasefire_1965_done'],
          conditionalOutcomeKey: 'yemen_1965_talks_roll',
        },
      },
    ],
  },

  // EVT AX - May 1966, Yemen Referendum
  {
    id: 'evt_yemen_referendum',
    title: 'THE PEOPLE OF YEMEN DECIDE',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1966,
    triggerMonth: 5,
    requiresFlags: ['yemen_referendum_pending'],
    forbidsFlags: ['yemen_referendum_done'],
    description: `With the ending of the war and the duties of the new provisional government fulfilled, it is finally time for a referendum on the future of Yemen. <br>
The people come out to vote: will the government be a monarchy, or a republic? <br>
In the south and the cities, support for the republic is high, but the north, the west, and the rural areas are firmly entrenched in their support of the monarchy: this referendum could be closer than expected. <br>
Of course, the people are also voting with Cairo in mind: a vote for the republic is seen as a vote for Nasser, and so the popularity of the Egyptian president no doubt influences the proceedings of the vote...`,
    choices: [
      {
        id: 'yemen_referendum_results',
        label: "Let's see the results!",
        effectsText: [
          "This is a pivotal moment for Yemen: Nasser's popularity, the stability of North Yemen, and the strength of the royalist guerrilla will influence the results of the referendum",
        ],
        effects: {
          setFlags: ['yemen_referendum_done'],
          conditionalOutcomeKey: 'yemen_referendum_outcome',
        },
      },
    ],
  },

  // EVT AY - USSR aid, Aug 1965
  {
    id: 'evt_ussr_aid_yemen',
    title: 'THE SOVIETS CAN HELP!',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1965,
    triggerMonth: 8,
    requiresFlags: ['yemen_troops_sent'],
    forbidsFlags: ['yemen_royalists_defeated', 'yemen_withdrawn', 'yemen_ussr_aid_done'],
    description: `The situation of the Yemen war is worrying: a stalemate has developed and neither side has the appetite for any more large-scale offensives. <br>
We have racked up a phenomenal debt; our commitment in Yemen is costing $500,000 a day so the longer the war, the larger the toll this will have on our economy. <br>
Over 40,000 to 60,000 are in the regular royalist army, as well as around 200,000 more armed tribesmen. The fact of the matter is that we are simply outnumbered! <br>
The royalist siren songs are attempting to break the republican ranks: the king is even promising a constitutional monarchy and will be granting amnesty to all non-royalists once we have withdrawn!
In such a situation, it might be time to call on the Soviets to help us.`,
    choices: [
      {
        id: 'yemen_call_soviets',
        label: "Let's get the Soviets on the phone (prestige -25 and -$5)",
        cost: 5,
        effectsText: [
          'Third world score decreases, the Soviets will randomly aid and equip the republicans, and the max force of Yemen increases',
        ],
        aftermathTitle: 'THE SOVIETS CAN HELP!',
        aftermathText: `After some negotiations, the Soviets agreed to waive off a $500 million debt, and to also aid the Yemeni government militarily! <br>
Russian aid to Yemen is going into overdrive: a $72 million loan, a road from Al Hudaydah to Tai'zz, several industrial plants, an active military training program in Tai'zz... <br>
Many Yemenis are learning Russian, and across the nation's streets and shops one can see Eastern European goods and people galore as new buildings go up everywhere. <br>
With the Soviet aid, we can now move forward in resisting the royalist advances and eventually winning the war.`,
        effects: {
          budgetDelta: -5,
          prestigeDelta: -25,
          thirdWorldDelta: -3,
          setFlags: ['yemen_ussr_aid_done', 'ussr_aids_yemen'],
          countryUpdates: [
            {
              countryId: 'north_yemen',
              relationWithUSSRDelta: 20,
              maxArmedForcesDelta: 4,
              addTraits: ['Soviet Advisors'],
            },
          ],
        },
      },
      {
        id: 'yemen_finish_ourselves',
        label: 'We can finish the war ourselves',
        effectsText: ['Nothing happens'],
        aftermathTitle: 'THE SOVIETS CAN HELP!',
        aftermathText: `We are better than that! <br>
The situation in Yemen is still in a stalemate and every day, more and more doubt that we will be able to win the war...`,
        effects: {
          setFlags: ['yemen_ussr_aid_done'],
        },
      },
    ],
  },

  // EVT AZ - Long Breath, May 1966
  {
    id: 'evt_long_breath_yemen',
    title: 'A LONG BREATH IN YEMEN',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1966,
    triggerMonth: 5,
    requiresFlags: ['yemen_troops_sent'],
    forbidsFlags: ['yemen_royalists_defeated', 'yemen_withdrawn', 'yemen_ceasefire_1965_accepted', 'long_breath_done'],
    description: `It seems that day by day, the situation of the war deteriorates a little bit more. <br>
We launched a huge offensive two months ago, but even that came to a stalemate. <br>
Our debt is sitting at $3 billion, and taxes and prices had to be raised, further damaging the people's faith in Nasser. <br>
In a speech, Nasser announces that he has a new strategy to win the war...`,
    choices: [
      {
        id: 'long_breath_react',
        label: 'When will we win?',
        effectsText: ['Do you still believe you can succeed in Yemen?'],
        aftermathTitle: 'A LONG BREATH IN YEMEN',
        aftermathText: `Nasser has launched what he calls his 'long breath strategy': <br>
The amount of men in Yemen would be cut down to 40,000, we would withdraw from exposed positions, and tighten our hold on other parts of Yemen: the coastline, the southern border, and the northern fortresses of Sana'a and Hajja. <br>
Of course, attacks on bases of aggression in Saudi Arabia like Najran must continue: they were originally parts of Yemen anyway, until the Saudis took them. <br>
The USSR is becoming increasingly reluctant to help us while the USA threatened to stop food and industrial aid to Egypt if we did not pull out our men. <br>
We will stay in Yemen for 20 years if necessary; on this front, the royalists also parry us by stating that they are prepared to fight us for 50 years... <br> <br>

--> Prestige -50 <br>
--> Popularity -5 <br>
--> If the Soviets are aiding Yemen, then their aid will become less frequent`,
        effects: {
          prestigeDelta: -50,
          popularityDelta: -5,
          setFlags: ['long_breath_done'],
        },
      },
    ],
  },

  // EVT BA - Withdrawal (historical), Aug 1967
  {
    id: 'evt_yemen_withdrawal',
    title: 'IT IS TIME TO LEAVE YEMEN',
    imageVariant: 'warroom',
    triggerYear: 1967,
    triggerMonth: 8,
    requiresFlags: ['yemen_troops_sent', 'naksa_occurred'],
    forbidsFlags: ['yemen_withdrawn', 'yemen_royalists_defeated'],
    description: `The disastrous war with Israel has shown us that we must get out of Yemen as soon as possible. <br>
For many, it is high time that we do so: the war has proceeded for five long years with us making no significant breakthroughs. Our continued pursuance of the war is poisoning our international and domestic standing. <br>
Now, with the Suez Canal shut down, and the Israelis occupying the Sinai wells from which half of our oil supply comes from, a withdrawal can help cut costs for the state. <br>
As part of the Khartoum Resolution, Egypt announced that it was ready to end the war in Yemen: the Saudis and royalists enthusiastically accepted and promised to send forces to fight against Israel. <br>
It's a real detente that's going on between Nasser and Faisal as Egyptian troops are finally pulling out of the quagmire: the republicans are now on their own.`,
    choices: [
      {
        id: 'yemen_withdrawal_ok',
        label: 'Farewell, Yemen! (prestige -150)',
        effectsText: ['At this point, one could call the American adventure in Vietnam their very own Yemen...'],
        aftermathTitle: 'IT IS TIME TO LEAVE YEMEN',
        aftermathText: `Billions of dollars and 10,000 men lost... <br>
All that effort and nothing to show for it... <br> <br>

---> Withdrawal of all your forces from North Yemen <br>
---> Prestige -150 <br>
---> Improvement of relations with Saudi Arabia <br>
---> Stability of North Yemen -1 <br>
---> Popularity -5 <br>
---> Saudi Arabia will stop aiding the royalists`,
        effects: {
          prestigeDelta: -150,
          popularityDelta: -5,
          armsSpendingsDelta: -5,
          setFlags: ['yemen_withdrawn', 'saudi_stopped_yemen_aid'],
          countryUpdates: [
            { countryId: 'saudi', relationDelta: 20 },
            { countryId: 'north_yemen', stabilityDelta: -1, removeTraits: ['5 Egyptian Troops'] },
          ],
        },
      },
    ],
  },

  // EVT Remove Sallal, Nov 1967
  {
    id: 'evt_remove_sallal',
    title: 'CORRECTION IS NEEDED!',
    imageVariant: 'briefing',
    triggerYear: 1967,
    triggerMonth: 11,
    requiresFlags: ['naksa_occurred', 'yemen_troops_sent'],
    forbidsFlags: ['yemen_royalists_defeated', 'sallal_decided'],
    description: `Our withdrawal from Yemen is almost complete; there are only a few more token forces that we need to extricate so that we can say we have fully washed our hands of this dreadful ordeal. <br>
As the spirit of change is sweeping the nation, it may also be time for a changing of the guard: Nasser has gotten quite fed up of Yemeni president Abdullah al-Sallal's inflexible and incompetent leadership, which multiplies errors and divides the citizenry. <br>
Bazooka attacks on Sallal's presidential palace are becoming a regular event, and many of his ministers have already deserted him. <br>
With us out of the picture, it is very unlikely that this bloated, bloviating, and bumbling brigadier will be able to avoid collapse in the face of a resurgent royalist army: some sort of corrective move is urgently needed. <br>
In preparation for this moment, we have already released several Yemeni political prisoners, including Qadi Abdul Rahman al-Eryani, who are in favor of negotiations with the royalists. <br>
All we need now is to give this rapidly-forming coup our official blessing by telling our remaining troops not to stop it; this way, we can leave Yemen with a shred of our dignity intact.`,
    choices: [
      {
        id: 'sallal_stand_back',
        label: 'Our men must stand back and stand by',
        effectsText: [
          "North Yemen becomes a republic, its prestige value is reduced by 5 points, and its relations with you are reset to 'Average' However, it gains 3 levels of stability",
        ],
        aftermathTitle: 'CORRECTIVE MOVEMENT IN YEMEN',
        aftermathText: `Upon what would be al-Sallal's final visit to Cairo, President Nasser urged him to resign - foolishly, he rejected it and instead went to Baghdad to try and garner more support for his flagging rule. <br>
That was the cue for a military coup to start: on the fifth of November, Yemeni dissidents and tribal militias rolled tanks into Sana'a and declared the end of the Sallal regime. <br>
In its place will be a Republican Council led by righteous and just officials, including Qadi Abdul Rahman al-Eryani. <br>
The 'corrective movement' met no resistance from either Yemeni or our troops, who had been given orders to let it proceed. <br>
Sallal's state visit to Iraq has been prolonged indefinitely and the deposed despot can do little but apply for political asylum there - Yemen is finally in good hands, and what a relief, as the royalists rejected the negotiation offers and are moving to surround the capital. <br> <br>

---> North Yemen loses 5 in prestige value but gains 3 levels of stability: it also becomes a republic again <br>
---> North Yemen's relations with you are reset to average`,
        effects: {
          setFlags: ['sallal_decided', 'sallal_removed'],
          conditionalOutcomeKey: 'reset_north_yemen_relations_average',
          countryUpdates: [
            { countryId: 'north_yemen', government: 'Republic', prestigeValueDelta: -5, stabilityDelta: 3 },
          ],
        },
      },
      {
        id: 'sallal_keep',
        label: 'Sallal has our backing: quash this coup! (prestige -50)',
        effectsText: [
          'North Yemen gains one level of stability, 2 levels of relations with you, and becomes Paranoid. The royalists will be strengthened!',
        ],
        aftermathTitle: "THE BLOODY SULTAN OF SANA'A",
        aftermathText: `Sallal is still our man in Yemen, and even if we are about to withdraw, he must still be supported in any way we can! <br>
When Yemeni dissidents and tribal militias attempted to roll tanks into Sana'a, it was the Egyptain military mission that swiftly intervened and crushed this coup attempt. <br>
A wave of paranoia takes over Sallal, who has purged his government with such ferocity that even we are taken aback... <br>
Public executions of suspected royalist infiltrators are the order of the day in Sana'a - they are strung up on poles to show everyone the costs of dissent. <br>
These seem to be nothing more than the government's final death spasms, as the royalists, armed with a newfound fervor and determination, immediately move to surround the capital. <br> <br>

---> North Yemen gains one level of stability and the paranoia trait; you also gain 2 levels of relations <br>
---> Royalist strength and max strength +1, and they gain the fanaticism trait`,
        effects: {
          prestigeDelta: -50,
          setFlags: ['sallal_decided'],
          conditionalOutcomeKey: 'sallal_royalists_fanaticism',
          countryUpdates: [
            { countryId: 'north_yemen', stabilityDelta: 1, relationDelta: 20, addTraits: ['Paranoid'] },
          ],
        },
      },
    ],
  },

  // EVT BB - Siege of Sana'a, Feb 1968
  {
    id: 'evt_siege_of_sanaa',
    title: "THE SIEGE OF SANA'A FAILS!",
    imageVariant: 'warroom',
    triggerYear: 1968,
    triggerMonth: 2,
    requiresFlags: ['yemen_withdrawn', 'sallal_removed'],
    forbidsFlags: ['yemen_royalists_defeated', 'siege_sanaa_done'],
    description: `Despite our withdrawal, the republicans still managed to pull off a decisive victory at Sana'a! <br>
A royalist attempt to siege down the city faltered, and eventually the blockade was lifted due to a lack of ammunition; the Saudis having ended aid to the royalists as a result of the Khartoum Resolution. <br>
Soviet pilots flying missions for the republican government as well as logistical problems for the royalists also helped defeat the siege attempt. <br>
The republicans have now essentially won the war, and the two sides are now entering negotiations. Yemen's foreign minister even said "Better years of talk than a day of fighting." <br>
It seems that the war is finally winding to a close. <br> <br>

---> Prestige +10`,
    choices: [
      {
        id: 'siege_sanaa_ok',
        label: 'Proceed',
        effectsText: ['Prestige +10 · North Yemen Stability +1'],
        effects: {
          prestigeDelta: 10,
          setFlags: ['siege_sanaa_done'],
          conditionalOutcomeKey: 'yemen_siege_negotiations',
          countryUpdates: [{ countryId: 'north_yemen', stabilityDelta: 1 }],
        },
      },
    ],
  },

  // EVT BC - Saudis recognize Yemen and end of war, November 1970
  {
    id: 'evt_yemen_war_ends',
    title: 'THE END OF THE YEMEN WAR',
    imageVariant: 'briefing',
    triggerYear: 1970,
    triggerMonth: 11,
    requiresFlags: ['yemen_spiral_done'],
    forbidsFlags: ['yemen_royalists_defeated', 'yemen_war_ended'],
    description: `The civil war in North Yemen, already winding down, has finally been brought to an abrupt end when Saudi Arabia recognized the republican government. <br>
It is a stunned and outraged Imam al-Badr, who cannot understand why the Saudis recognized the republic without any consultation with him whatsoever, that departed Saudi Arabia for exile in the UK. <br>
Any remaining royalist resistance fell apart and a permanent ceasefire has been signed between the two opposing sides. <br>
It's too bad we weren't there to bask in the glory of the republican victory...`,
    choices: [
      {
        id: 'yemen_war_ends_ok',
        label: 'Nasser predicted it! (prestige +25)',
        effectsText: ["If you had won militarily, the rewards would've been greater..."],
        effects: {
          prestigeDelta: 25,
          popularityDelta: 1,
          setFlags: ['yemen_war_ended'],
          clearFlags: ['yemen_civil_war_active'],
          countryUpdates: [{ countryId: 'north_yemen', stabilityDelta: 2, guerrillas: [] }],
        },
      },
    ],
  },

  // EVT BD - Aden Emergency, January 1964
  {
    id: 'evt_aden_emergency',
    title: 'THE ADEN EMERGENCY',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963', 'lost_illusions_1964'],
    triggerYear: 1964,
    triggerMonth: 1,
    requiresFlags: ['yemen_troops_or_advisors_sent'],
    requiresCountryIds: ['south_yemen'],
    forbidsProtectorates: ['south_yemen'],
    forbidsFlags: ['aden_emergency_done'],
    description: `A real insurgency is brewing in South Yemen! <br>
Following a grenade attack on British officials at the Aden airport, the British authorities declared a state of emergency within the crown colony and moved in several army units. <br>
Inspired by Nasser's pan-Arab doctrines, a 'National Liberation Front' (NLF) announces the start of a revolution in South Yemen! <br>
This opportunity could help us rid ourselves of the British aid to the royalists in North Yemen, as well as bring another free country into the Arab nationalist fold - perhaps soon we could unify the two halves of Yemen.`,
    choices: [
      {
        id: 'aden_aid_heavy',
        label: "Let's massively aid the NLF! (-$25 and prestige +25)",
        cost: 25,
        effectsText: ['Antagonizes the UK (but you are used to that already), the guerrilla in South Yemen gets a big boost'],
        aftermathTitle: 'THE ADEN EMERGENCY',
        aftermathText: `It's time to kick the British out of Aden! <br>
Truly massive amounts of arms and financial aid are being sent to the NLF and rumors circulate that Egyptian troops are even crossing into South Yemen to help the rebels! <br>
Our goal is to make the cost of staying in South Yemen too high for the British to bear: repeated guerrilla attacks on military and administrative installations should help hasten the process.`,
        effects: {
          budgetDelta: -25,
          prestigeDelta: 25,
          setFlags: ['aden_emergency_done', 'aden_heavy_aid'],
          countryUpdates: [
            {
              countryId: 'south_yemen',
              stabilityDelta: -1,
              opposition: 'EGYPT',
              guerrilla: {
                id: 'south_yemen_nlf',
                name: 'National Liberation Front',
                flag: '🇾🇪',
                strength: 6,
                maxStrength: 8,
                alignment: 'Nasserist',
                relationWithEgypt: 80,
                traits: ['Rural Guerrilla', 'Nasserist'],
              },
            },
            { countryId: 'uk', relationDelta: -20 },
          ],
        },
      },
      {
        id: 'aden_aid_light',
        label: "Let's limit our aid (-$5 and prestige +5)",
        cost: 5,
        effectsText: ['The UK should hardly notice our aid... and so will the NLF'],
        aftermathTitle: 'THE ADEN EMERGENCY',
        aftermathText: `We should avoid an escalation of conflicts in Yemen. <br>
Dissatisfied with our lack of support, radical factions of the NLF chose to split with us and even dabble in Marxism...`,
        effects: {
          budgetDelta: -5,
          prestigeDelta: 5,
          setFlags: ['aden_emergency_done', 'aden_light_aid'],
          countryUpdates: [
            {
              countryId: 'south_yemen',
              guerrilla: {
                id: 'south_yemen_nlf',
                name: 'National Liberation Front',
                flag: '🇾🇪',
                strength: 4,
                maxStrength: 5,
                alignment: 'Marxist',
                relationWithEgypt: -20,
                traits: ['Rural Guerrilla', 'Marxist'],
              },
            },
          ],
        },
      },
    ],
  },

  // EVT BE - Gas in Yemen, June 1963
  {
    id: 'evt_yemen_gas',
    title: 'GAS!',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963'],
    triggerYear: 1963,
    triggerMonth: 6,
    requiresFlags: ['yemen_troops_sent'],
    forbidsFlags: ['yemen_royalists_defeated', 'yemen_withdrawn', 'yemen_gas_done'],
    description: `We have just launched a chemical weapons attack against the royalist village of Kawma. <br>
Several have died and many more were injured as a result: this is only an experimental attack and the gas bombs were widely ineffective. <br>
While reprehensible, it is part of a broader strategy to sap the royalists' morale and will to fight. <br>
Egyptian authorities described it as a napalm attack and that no gas was used: no one is fooled...`,
    choices: [
      {
        id: 'yemen_gas_deny',
        label: 'Nothing to see here... (prestige -50)',
        effectsText: ['Lowers your prestige: the Egyptians are getting very desperate to resort to chemical attacks...'],
        aftermathTitle: 'GAS!',
        aftermathText: `The gas attacks did not have the intended effect of lowering morale or breaking resistance. <br>
Instead, the royalists are spurred forward to free all of Yemen and the local populace resists us even more strongly. <br>
In future, all chemical weapons attacks will have a strategic purpose to break royalist lines and to eliminate enemy positions. <br>
The liberal use of chemical weapons is a foreign relations disaster and Israeli foreign minister Golda Meir suggested that we would not hesitate to use gas against Israel as well.`,
        effects: {
          prestigeDelta: -50,
          setFlags: ['yemen_gas_done', 'yemen_gas_used'],
        },
      },
    ],
  },

  // EVT BF - Military Victory in North Yemen
  {
    id: 'evt_yemen_military_victory',
    title: 'YEMEN IS PACIFIED!',
    imageVariant: 'briefing',
    requiresFlags: ['yemen_royalists_defeated'],
    forbidsFlags: ['yemen_military_victory_done'],
    description: `The last royalist strongholds in North Yemen have been cleared out and the Imam and his friends are fleeing into exile: peace is finally settling over the country. <br>
President Sallal thanks us for our aid and states that the bonds between Egypt and Yemen are unbreakable! <br>
It's a reinvigorating triumph for the pan-Arab movement and in South Yemen, demonstrations shake the government demanding a unification! <br>
The experiences gained by our troops in Yemen will help us achieve victory in any future wars. <br>
Let the despots and colonialists of the Middle East note this: The future of the Arabs lies in Nasser!`,
    choices: [
      {
        id: 'yemen_pacified_ok',
        label: 'Yemen has fought for and gained its freedom! (prestige +500)',
        effectsText: ['Praise Allah: a miracle has been achieved!'],
        aftermathTitle: 'YEMEN IS PACIFIED!',
        aftermathText: `Very quickly, the free republic is becoming an outpost of Arab nationalism on the Arabian peninsula, sending support to any and all pro-Nasser groups in Saudi Arabia and South Yemen. <br>
This nightmare scenario of the Saudis is becoming a reality... <br> <br>

---> Prestige +500 <br>
---> Popularity of Nasser +15 <br>
---> Troops are pulled out of North Yemen <br>
---> Stability of North Yemen +2 <br>
---> Stability of Saudi Arabia and South Yemen -1 - if they are opposed to you <br>
---> Your army becomes more effective`,
        effects: {
          prestigeDelta: 500,
          popularityDelta: 15,
          militaryDelta: 1,
          armsSpendingsDelta: -5,
          setFlags: ['yemen_military_victory_done', 'yemen_war_ended'],
          clearFlags: ['yemen_civil_war_active'],
          conditionalOutcomeKey: 'yemen_military_victory_effects',
          countryUpdates: [
            { countryId: 'north_yemen', stabilityDelta: 2, removeTraits: ['5 Egyptian Troops'] },
          ],
        },
      },
    ],
  },

  // EVT BG - Withdrawing from Yemen (non historical), untimed
  {
    id: 'evt_yemen_pullout',
    title: 'SHOULD WE WITHDRAW FROM YEMEN?',
    imageVariant: 'warroom',
    requiresFlags: ['yemen_troops_sent'],
    maxPopularity: 39,
    forbidsFlags: ['yemen_withdrawn', 'yemen_royalists_defeated', 'naksa_occurred', 'barakah_occurred', 'yemen_pullout_decided'],
    description: `The war in Yemen is quickly escalating into a domestic disaster. <br>
A new announcement of raised taxes and increased prices was the straw that broke the camel's back: riots and protests clog the streets of Cairo to protest against what many see as a pointless war. <br>
Billions of dollars and thousands of men wasted, and for what? The royalists are still active! <br>
Many in the government debate an Egyptian troop withdrawal, but Field Marshal Amer wants us to take a hard stance...`,
    choices: [
      {
        id: 'yemen_pullout_yes',
        label: 'We have to withdraw from Yemen (prestige -250)',
        effectsText: [
          'Your troops pull out of Yemen, a hard blow to your prestige but this actually increases your popularity, tension decreases',
        ],
        aftermathTitle: 'THE FINAL WITHDRAWAL FROM YEMEN',
        aftermathText: `It is without much celebration or ceremony that our boys are brought home from Yemen over the protests of Field Marshal Amer. <br>
We can say one thing: the intervention was a costly failure that did nothing to dissuade the royalists. <br>
It may also be the beginning of the end for pan-Arabism: any illusions that Egypt would be the nation spearheading the charge have fallen apart in the face of this military defeat. <br>
President Sallal curses our withdrawal and in Yemen's highlands, one thing is clear: the royalists are preparing a massive offensive aimed obviously at Sana'a.`,
        effects: {
          prestigeDelta: -250,
          popularityDelta: 5,
          defconDelta: 1,
          armsSpendingsDelta: -5,
          setFlags: ['yemen_pullout_decided', 'yemen_withdrawn'],
          countryUpdates: [
            {
              countryId: 'north_yemen',
              relationDelta: -20,
              addTraits: ['Finlandized'],
              removeTraits: ['5 Egyptian Troops'],
            },
          ],
        },
      },
      {
        id: 'yemen_pullout_suppress',
        label: 'We can still win! Suppress the protests (prestige -150)',
        effectsText: ['Prestige falls and your popularity implodes - at least you are still in Yemen?'],
        aftermathTitle: 'RIOTS IN CAIRO!',
        aftermathText: `Where did we go wrong? <br>
A spooked police unit fired into a protesting crowd... <br>
Days of rage and riots followed in Cairo, angry at the state of the war and at our crackdown. <br>
So what if we attain victories in Yemen if we cannot win over our own people? <br> <br>

As the coffins continue to come home, the empty slogans about stopping feudalism and imperialism in Yemen ring hollow with the Egyptian populace. <br>
---> Your society policy shifts to 'Dying Dream' <br>`,
        effects: {
          prestigeDelta: -150,
          popularityDelta: -20,
          societyPolicy: 'dying_dream',
          setFlags: ['yemen_pullout_decided'],
        },
      },
    ],
  },

  // EVT BH - You got evicted from Yemen, untimed
  {
    id: 'evt_yemen_eviction',
    title: 'KICKED OUT OF YEMEN!',
    imageVariant: 'warroom',
    requiresFlags: ['yemen_eviction_pending'],
    forbidsFlags: ['yemen_eviction_done', 'yemen_withdrawn', 'yemen_royalists_defeated'],
    description: `It's a disaster: our troops practically clamber over themselves in a great retreat to the port of Al Hudaydah, where ships are waiting that will bring the boys back home. <br>
Field Marshal Amer, at the head of this catastrophe, explains to Nasser that it was because of both the US and USSR collaborating to help take down Egypt: no one believes this tall tale and stories circulate about the incompetence of the politically-promoted marshal. <br>
Privately however, there are whispers that Amer actually blames the war on Nasser: rumors about disloyalty in the military grow... <br>
The mood in the streets is one of anger: they had expected something to show for all the men, money, and materials spent in Yemen. <br>
It may be already too late for the republican government in Yemen as the royalists plan an offensive that will take the capital and end the war for good...`,
    choices: [
      {
        id: 'yemen_eviction_ok',
        label: 'The war was unwinnable... (prestige -250)',
        effectsText: ['And we are going home!'],
        aftermathTitle: 'KICKED OUT OF YEMEN!',
        aftermathText: `---> Prestige -250 <br>
---> Popularity -10 <br>
---> Small chance that your military draws lessons from the war and becomes more effective <br>
---> Stability of North Yemen -1 and it is finlandized <br> <br>

Disaster! All the blood shed in the name of Arabism has come to nothing: the people have had enough of foreign adventures!  <br>
---> Your society policy shifts to 'Dying Dream' <br> <br>

The Saudis are no doubt very happy to see the end of Egyptian influence on their southern border...`,
        effects: {
          prestigeDelta: -250,
          popularityDelta: -10,
          armsSpendingsDelta: -5,
          societyPolicy: 'dying_dream',
          setFlags: ['yemen_eviction_done', 'yemen_withdrawn'],
          conditionalOutcomeKey: 'yemen_eviction_lessons',
          countryUpdates: [
            {
              countryId: 'north_yemen',
              stabilityDelta: -1,
              addTraits: ['Finlandized'],
              removeTraits: ['5 Egyptian Troops'],
            },
          ],
        },
      },
    ],
  },

  // EVT BI - Reunification of Yemen (Egypt)
  {
    id: 'evt_yemen_reunification',
    title: 'THE REUNIFICATION OF YEMEN',
    imageVariant: 'briefing',
    requiresDefenseTreaties: ['north_yemen', 'south_yemen'],
    forbidsFlags: ['yemen_reunified'],
    description: `Today is a day of jubilation and great popular celebrations in Yemen as North and South unite. <br>
Nothing could permanently separate the Yemeni people, roused by Nasser's pan-Arabism: they have overcome the despotic rule of the imams and the British oppressors to join us as a free, united, republic. <br>
It is a great victory for the pan-Arab movement: Yemen has united, and may soon join the United Arab Republic itself as cheering crowds in Sana'a and Aden shout Arab nationalist slogans and parade pictures of Nasser in the streets. <br>
[IF_SAUDI_OPPOSED]The Saudis are becoming increasingly concerned at the developments on its southern border as Yemen becomes a hub for Nasserist groups aiming to overthrow the monarchy. <br> [/IF_SAUDI_OPPOSED]
A fragile peace has thus settled between the tribes and clans, and we hope that it will remain.`,
    choices: [
      {
        id: 'yemen_reunification_ok',
        label: 'Country, Revolution, Unity! (prestige +150)',
        effectsText: ['May Yemen stay united forever!'],
        aftermathTitle: 'THE REUNIFICATION OF YEMEN',
        aftermathText: `---> Yemen is unified <br>
---> Egypt's prestige points +150  <br>
---> Popularity of Nasser +5  <br>
---> Stability of Saudi Arabia and Oman -1 and any Nasserist guerrillas there gain extra forces and the 'extraterritorial base' traits (if the countries are opposed to you) <br>
---> Any guerrillas in Yemen gain the negotiations and wait-and-see traits <br>
---> If the neglect system is active, Yemen loses 20 neglect`,
        effects: {
          prestigeDelta: 150,
          popularityDelta: 5,
          setFlags: ['yemen_reunified'],
          conditionalOutcomeKey: 'yemen_reunification_effects',
          countryUpdates: [
            { countryId: 'north_yemen', neglectDelta: -20 },
            { countryId: 'south_yemen', neglectDelta: -20 },
          ],
        },
      },
    ],
  },

  // EVT Nasser Kennedy - fires around 1962
  {
    id: 'evt_kennedy_nasser',
    title: 'THE KENNEDY CORRESPONDENCE',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    triggerYear: 1962,
    triggerMonth: 7,
    forbidsFlags: ['kennedy_nasser_done'],
    description: `America's new president is quite the breath of fresh air! <br>
His speedy recognition of the new republican government in Yemen is admirable: perhaps our relations with the US can settle down now. <br>
Kennedy and Nasser share a personal correspondence and through long letters discuss the issues of the Middle East. <br>
Pro-Western Arab leaders are dismayed by this new development... <br>
Despite our differences with the Americans, we can still cooperate together! <br> <br>

---> Third world score -3`,
    choices: [
      {
        id: 'kennedy_nasser_ok',
        label: 'Proceed',
        effectsText: ['Third world score -3 · USA relations +15'],
        effects: {
          thirdWorldDelta: -3,
          setFlags: ['kennedy_nasser_done'],
          countryUpdates: [{ countryId: 'usa', relationDelta: 15 }],
        },
      },
    ],
  },

  // EVT BJ - Double Coup, Mar 1963
  {
    id: 'evt_twin_coups',
    title: 'THE TWIN COUPS!',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959'],
    triggerYear: 1963,
    triggerMonth: 3,
    forbidsProtectorates: ['syria', 'iraq'],
    forbidsFlags: ['twin_coups_done'],
    description: `In Iraq and Syria, two coups in rapid succession have put an end to Nasser's foes in the Levant. <br>
A bloody coup by the Ba'athists and Nasserists in Iraq against Abd al-Karim Qasim, Nasser's sworn enemy, has succeeded: the bullet-ridden body of the Za'im was broadcasted on Iraqi national television to convice all to cease resistance, and Qasim's communist supporters were massacred in the streets. <br>
Rumors swirl that this coup was not an Arab nationalist one, but a CIA operation to eliminate a Soviet ally: only time will tell if that is true as the Nasserist Abdel Salam Arif takes the presidency in Baghdad. <br>
Exactly one month after the coup in Iraq, another coalition of Nasserists and Ba'athists lead their own coup in Syria, seizing control of things in Damascus from the secessionist regime. <br>
This is a great opportunity for Nasser: the new governments in the region are friendly with him, and many want to restore the United Arab Republic!`,
    choices: [
      {
        id: 'twin_coups_ok',
        label: 'Nasser is back! (prestige +100)',
        effectsText: ['The dream may just be possible... will you be able to reform the UAR?'],
        aftermathTitle: 'THE TWIN COUPS!',
        aftermathText: `The new Syrian government has initiated talks to restore the UAR, with Iraq joining almost immediately after! <br> <br>

---> Syria and Iraq become dictatorships (if they weren't before), both countries are set to good relations with Egypt and gain stability <br>
---> Iraq's relations with the USSR become bad and Soviet oppositions in Iraq are removed <br>
---> Prestige +100, Nasser's popularity +3`,
        effects: {
          prestigeDelta: 100,
          popularityDelta: 3,
          clearFlags: ['qasim_in_iraq'],
          setFlags: ['twin_coups_done'],
          triggerNextEventId: 'evt_tripartite_negotiations',
          countryUpdates: [
            {
              countryId: 'syria',
              government: 'Dictatorship',
              relationDelta: 45,
              stabilityDelta: 1,
            },
            {
              countryId: 'iraq',
              government: 'Dictatorship',
              relationDelta: 45,
              relationWithUSSRDelta: -45,
              stabilityDelta: 1,
              opposition: null,
            },
          ],
        },
      },
    ],
  },

  // Evt BK - Unification Negotiations (again), Mar 1963
  {
    id: 'evt_tripartite_negotiations',
    title: 'UNIFICATION NEGOTIATIONS (again)',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963'],
    triggerYear: 1963,
    triggerMonth: 3,
    requiresFlags: ['twin_coups_done'],
    forbidsFlags: ['tripartite_negotiations_done'],
    description: `Representatives from Egypt, Iraq, and Syria have gathered in Cairo to discuss a possible reformation of the UAR. <br>
However, they are now more wary of us following the failure of the 1958 unification: despising Nasser's full political control, they are instead bursting with alternative ideas! <br>
Iraq, with its ethnic and religious divisions, is pushing for a federal union called the United Arab State, and Syria, with its experience in the UAR, shares this vision. <br>
Nasser is suspicious of these arrangements: are the Ba'athists trying to take Egypt for themselves? Iraq and Syria try to placate Nasser through a tripartite arrangement, with one representative from each country, while Nasser would remain chairman. <br>
However, deep distrust of the Ba'athists remains: Nasser lambasts them for facilitating the secession of Syria. How should these negotiations proceed?`,
    choices: [
      {
        id: 'tripartite_inflexible',
        label: 'We must be inflexible! (prestige +100)',
        effectsText: ['You gain some prestige but negotiations will be harder'],
        aftermathTitle: 'UNIFICATION NEGOTIATIONS (again)',
        aftermathText: `We went on the offensive, completely dominating the talks by relentlessly berating the Iraqi and especially Syrian representatives, accusing them of being phony nationalists, holding them responsible for the fall of the UAR - and they could only stay silent at this relentless assault. <br>
Nasser spoke out in favor of a federal system, with a president serving for a 4-year term. Of course, this could not happen all at once: we made that mistake last time, so its implementation could take years. <br>
Slowly and methodically, the union will be built: we will not have anything that will not succeed, or will result in a future humiliation. <br>
The most cynical think that Nasser has given up on his dream of Arab unity, that the failures of the Mosul Uprising and the secession of Syria have turned him into a bitter man; it is simply Nasser learning from his mistakes to forge a better Arab union. <br>
The Syrians, knowing full well the extent of their mistakes, apologized at first but later hardened their stance and only further poking and prodding from Nasser could wring out their full cooperation. Nevertheless, negotiations moving forward promise to be difficult...`,
        effects: {
          prestigeDelta: 100,
          setFlags: ['tripartite_negotiations_done', 'tripartite_hard', 'tripartite_talks_active'],
          countryUpdates: [
            { countryId: 'iraq', relationDelta: -10 },
            { countryId: 'syria', relationDelta: -10 },
          ],
        },
      },
      {
        id: 'tripartite_equals',
        label: "We're all equals here",
        effectsText: ['No prestige and negotiations poceed in a normal way'],
        aftermathTitle: 'UNIFICATION NEGOTIATIONS (again)',
        aftermathText: `We admitted that mistakes were made in the last iteration of Arab union, and we would work together with the Syrians and Iraqis to cooperate on solving these problems. <br>
However, we could not concede Egypt's leading role in such a project: are we not the center of the Arab homeland? We will not let the Ba'athists sideline us. <br>
Iraq and Syria for their part have accepted this state of affairs, and negotiations should proceed smoothly.`,
        effects: {
          setFlags: ['tripartite_negotiations_done', 'tripartite_medium', 'tripartite_talks_active'],
        },
      },
      {
        id: 'tripartite_concede',
        label: 'Let us concede on some fronts (prestige -100)',
        effectsText: ['You lost some prestige - but negotiations will be easier'],
        aftermathTitle: 'UNIFICATION NEGOTIATIONS (again)',
        aftermathText: `Nasser admitted to making several mistakes in the last iteration of Arab union that caused it to fall apart, and announced that he would work together with Syria and Iraq to solve these problems. <br>
In fact, he even asked the representatives for forgiveness! This awkward affair should at least improve the Ba'athists' opinion of us... <br>
For their part, Syria and Iraq have become much more enthusiastic, and negotiations should proceed quickly from now on.`,
        effects: {
          prestigeDelta: -100,
          setFlags: ['tripartite_negotiations_done', 'tripartite_easy', 'tripartite_talks_active'],
          countryUpdates: [
            { countryId: 'iraq', relationDelta: 10 },
            { countryId: 'syria', relationDelta: 10 },
          ],
        },
      },
    ],
  },

  // EVT Unity Accord with Iraq and Syria, Apr 1963
  {
    id: 'evt_nasser_is_back',
    title: 'A DECLARATION OF UNIFICATION',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963'],
    triggerYear: 1963,
    triggerMonth: 4,
    requiresFlags: ['tripartite_negotiations_done'],
    forbidsFlags: ['nasser_is_back_done'],
    description: `After some negotiations (and almost no concrete agreements), a declaration by our three countries announced a [IF_FLAG:tripartite_hard]2-year[/IF_FLAG][IF_FLAG:tripartite_medium]1-year[/IF_FLAG][IF_FLAG:tripartite_easy]6-month[/IF_FLAG] period of transition and close cooperation, before a federal constitution would be promulgated. <br>
Of course, Nasser would remain as president and Commander-in-Chief of the armed forces. <br>
It's a skeletal arrangement that falls short of nationalist expectations, but it has already lead to much acclaim around the Arab world! <br>
This is a clear message to the despots of the Middle East as well as foreign imperialists: Nasser is back! <br>
--> Prestige +150 <br> <br>

<i> All we have to do is to maintain positive relations with Iraq and Syria for the length of the transition period. <br>
This should be easy provided that no unexpected developments happen. </i>`,
    choices: [
      {
        id: 'nasser_is_back_ok',
        label: 'Proceed',
        effectsText: ['Prestige +150 · Popularity +5 · Relations with Syria & Iraq +1'],
        effects: {
          prestigeDelta: 150,
          popularityDelta: 5,
          setFlags: ['nasser_is_back_done'],
          countryUpdates: [
            { countryId: 'syria', relationDelta: 10 },
            { countryId: 'iraq', relationDelta: 10 },
          ],
        },
      },
    ],
  },

  // EVT BL - Syrian Crackdown, May 1963
  {
    id: 'evt_syrian_crackdown',
    title: 'THE SYRIAN CRACKDOWN!',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963'],
    triggerYear: 1963,
    triggerMonth: 5,
    minPopularity: 76,
    requiresFlags: ['tripartite_talks_active'],
    forbidsFlags: ['syrian_crackdown_done'],
    description: `The announcement of unity was met with much elation in the cities of the Arab homeland, where crowds swarmed the streets shouting Nasser's name. <br>
As usual, the Jordanian king once again resorted to harsh treatments to quell the popular motion in the capital, but most surprising was the response of the very government that wanted union most - the Syrians. <br>
It seems that the sight of the massive crowds united in their support of Nasser caused the Ba'athists to reevaluate the prospects of union... <br>
After a propaganda campaign in Syria where the Nasserists were denounced as ignorant fools, Nasser's allies were purged from the government! <br>
Major riots in Damascus and Aleppo by Nasser's supporters were put down by Ba'athist security forces: we can no longer ignore these loose cannons in Syria that threaten the tripartite treaty!`,
    choices: [
      {
        id: 'syrian_crackdown_break',
        label: 'Break off negotiations! (prestige +100)',
        effectsText: ['The negotiations collapse but you get some prestige out of it'],
        aftermathTitle: 'THE SYRIAN CRACKDOWN!',
        aftermathText: `Coexistence, let alone cooperation with the Ba'athist thugs is practically impossible. <br>
Nasser bitterly denounced the Syrian leaders and called out the treacherous and inhuman Damascus clique for the fascist fools that they were! <br>
The break now is total: with a hostile government in Syria, and Iraq's president more interested in keeping power than going through with union, Arab unity once again slips out of our grasp.`,
        effects: {
          prestigeDelta: 100,
          setFlags: ['syrian_crackdown_done', 'tripartite_broke_off'],
          clearFlags: ['tripartite_talks_active'],
          countryUpdates: [{ countryId: 'syria', relationDelta: -30 }],
        },
      },
      {
        id: 'syrian_crackdown_proceed',
        label: 'The negotiations must proceed (prestige -100)',
        effectsText: ['You lose prestige for an uncertain outcome'],
        effects: {
          setFlags: ['syrian_crackdown_done'],
          conditionalOutcomeKey: 'syrian_crackdown_plead',
        },
      },
    ],
  },

  // EVT BM - Unification with Iraq and Syria
  {
    id: 'evt_united_arab_state',
    title: 'THE UNITED ARAB STATE',
    imageVariant: 'briefing',
    requiresFlags: ['united_arab_state_ready'],
    forbidsFlags: ['united_arab_state_done'],
    description: `The lengthy preparations are now done: it is time to unify Egypt with Syria and Iraq into a federal state! <br>
In a joint announcement, Nasser and the Iraqi and Syrian leaders declared that our three countries would henceforth be joined into a United Arab State. <br>
Of course, Nasser remains the leader of this new country, but significant power has been ceded to the Ba'athists and other groups outside of Egypt: we have learned from the mistakes of the UAR and this arrangement is best for us. <br>
All across the Arab homeland, the people react with their usual jubilation and the wild frenzy of celebrations cannot be contained. <br>
It's easy to see why: Nasser has fulfilled his promise that he would reforge the UAR to the Arabs! This tangible victory for pan-Arabism propels us to a position of eminence in the Middle East.`,
    choices: [
      {
        id: 'uas_fed_proclaim',
        label: 'A better union has been built for the Arabs! (prestige +500 and +$5/turn)',
        effectsText: ['Let us dream once more'],
        aftermathTitle: 'THE UNITED ARAB STATE',
        aftermathText: `The reaction from the other states across the Middle East was predictable: <br>
In Saudi Arabia pro-Nasser demonstrations were violently suppressed while Jordan in particular bore the brunt of it and armed clashes broke out in Amman! <br>
These tragedies will only give us the detemination to make sure that the eagle of Saladin spreads its wings across the entire Arab homeland. <br> <br>

---> Syria and Iraq become Egyptian protectorates and the superpower oppositions are dismantled <br>
---> Prestige +500 <br>
---> Popularity of Nasser +10 <br>
---> +$5/turn

<i> (NB: subsuquent events will most likely still mention the 'UAR' instead of the UAS, apologies for that!) </i>`,
        effects: {
          prestigeDelta: 500,
          popularityDelta: 10,
          foreignPolicy: 'pan_arabism',
          expandSphere: 'UAR',
          setFlags: ['united_arab_state_done', 'uar_formed', 'syria_in_uar', 'iraq_in_uar', 'iraq_uar_event_done'],
          clearFlags: ['tripartite_talks_active'],
          conditionalOutcomeKey: 'uas_fed_jordan_reaction',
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
            {
              countryId: 'iraq',
              bloc: 'PLAYER',
              isProtectorate: true,
              isOilProducer: true,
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

  // EVT BO - Negotiations failed
  {
    id: 'evt_unification_failure',
    title: 'A FAILURE OF NEGOTIATIONS!',
    imageVariant: 'briefing',
    requiresFlags: ['unification_failure_pending'],
    forbidsFlags: ['unification_failure_done'],
    description: `Unfortunately, differences between us, the Ba'athists, and Arif in Iraq have all contributed to a total breakdown in negotiations! <br>
Perhaps it is simply impossible to unite our three countries on such divergent paths. <br>
Frustrated by the failure of negotiations, Nasser pulled out of the accords and all parties are blaming each other for it. <br>
Quite comically, the Iraqis and Syrians have already adopted a flag with three stars on it to represent the 'unity' of Egypt, Iraq, and Syria - flags which they do not seem to be changing any time soon. <br> <br>

<i> This event occurred because relations with Syria and Iraq became negative. </i> <br>
Egypt loses 50 prestige points.`,
    choices: [
      {
        id: 'unification_failure_ok',
        label: 'Proceed',
        effectsText: ['Prestige -50'],
        effects: {
          prestigeDelta: -50,
          setFlags: ['unification_failure_done'],
          clearFlags: ['tripartite_talks_active'],
        },
      },
    ],
  },

  // EVT BP - Algerian independence, untimed
  {
    id: 'evt_algeria_independence',
    title: 'ALGERIA IS INDEPENDENT!',
    imageVariant: 'briefing',
    requiresFlags: ['algeria_fln_victory'],
    forbidsFlags: ['algeria_independence_done'],
    description: `Celebrations line the streets from the towering Atlas mountains to the deepest Sahara, as Algeria has finally received the independence that it shed so much blood for. <br>
The freedom of its most important colony signals the end of the French empire - French rule over Africa should erode quickly over the coming years. <br>
It is a major personal and political victory for Nasser: we have supported the FLN through thick and thin and most of the new Algerian political leadership are staunch supporters of his ideals. <br> <br>

Egypt gains 100 prestige points.`,
    choices: [
      {
        id: 'algeria_indep_ok',
        label: 'Proceed',
        effectsText: ['Prestige +100 · Popularity +3 (tripled under Pan-Africanism)'],
        effects: {
          setFlags: ['algeria_independence_done', 'algeria_is_independent'],
          conditionalOutcomeKey: 'algeria_independence_bonus',
        },
      },
    ],
  },

  // EVT Algerian Governance, June 1965
  {
    id: 'evt_algerian_governance',
    title: 'THE GOVERNANCE OF ALGERIA',
    imageVariant: 'briefing',
    triggerYear: 1965,
    triggerMonth: 6,
    requiresProtectorates: ['algeria'],
    forbidsFlags: ['algeria_governance_done'],
    description: `Algeria, the jewel of the anti-colonial and anti-imperial revolution, has joined the Arab Union in triumph - but doubts are already being cast on its leadership. <br>
The current Algerian governor and leader of the FLN, Ahmad Ben Bella, is a staunch Nasser ally and actively cultivates ties with the non-aligned nations. <br>
Nevertheless, the conservative factions of the ASU and the wider Arab Union are uneasy at the radical economic policies Ben Bella is pushing through - namely, the Yugoslav-inspired concept of "autogestion" (workers' self-management) as an alternative to capitalist and bureaucratic models. <br>
In Ben Bella's Algeria, workers' assemblies hold the power over the economy, with the government taking a very lax, almost advisory role. <br>
All this is too much to swallow for Ben Bella's opposition, who have begun clamoring for his removal and are petitioning President Nasser to do something!`,
    choices: [
      {
        id: 'algeria_keep_ben_bella',
        label: 'Let the Algerians experiment (prestige +25)',
        effectsText: ['Third world score and Algerian economic development increases, but so does neglect'],
        aftermathTitle: 'THE GOVERNANCE OF ALGERIA',
        aftermathText: `Is the government in Algiers not revolutionary in origin? It is only expected that they would undertake truly revolutionary policies! <br>
Besides, the workers' councils that now dominante the formerly European-owned enterprises in Algeria are in no danger of spreading to the rest of the nation. <br>
Although Ben Bella holds dictatorial power, he seems content to let the economy manage itself - save for certain nationalizations here and there. <br>
He even petitions President Nasser and the rest of the Arab leaders to release communists from prison and send them to work in Algeria! <br>
On the foreign front, he has enough autonomy to conduct meetings with leaders from the unaligned bloc, essentially becoming Nasser's viceroy. <br>
Only time will tell how this interesting Algerian experiment will end. <br> <br>

---> Third World score +3 <br>
---> Economic development of Algeria +20 <br>
---> The stability of some of your protectorates decreases (they aren't happy with this!) <br>
---> Algerian neglect +5 <br>
---> A Soviet opposition appears in Algeria <br>
---> The Algerians will occasionally improve your relations with non-aligned countries`,
        effects: {
          prestigeDelta: 25,
          thirdWorldDelta: 3,
          setFlags: ['algeria_governance_done', 'ben_bella_in_algeria'],
          conditionalOutcomeKey: 'algeria_ben_bella_spillover',
          countryUpdates: [
            { countryId: 'algeria', neglectDelta: 5, opposition: 'USSR' },
          ],
        },
      },
      {
        id: 'algeria_replace_boumediene',
        label: 'We need a change in management (prestige -25)',
        effectsText: [
          'Popularity decreases, the stability of Algeria increases, and some other events may happen. Algerian neglect decreases',
        ],
        aftermathTitle: 'THE GOVERNANCE OF ALGERIA',
        aftermathText: `Ben Bella's errors are multiplying and his disorganized management of the region's economy will only lead to disaster. <br>
We have found a suitable candidate for his replacement: Houari Boumediene, a fellow FLN fighter who fell out with Ben Bella over his centralization of power. <br>
Algeria's governor was informed that he was to be relieved of his duties: he went quietly, heartbroken that Nasser and the rest of the ASU had ordered his ouster <br>
Ahmed Ben Bella will retire to a socialized residence in the suburbs of Heliopolis, where he will be kept under watch and publicly praised as the hero of the Algerian Revolution. <br>
In the meantime, Houari Boumediene settles into his role as the new governor of Algeria. A disciple of state-driven industrialization and a proponent of Arabization, he joins the prevailing trend across the nation. <br>
He will undoubtedly serve us much better than his predecessor. <br> <br>

---> Stability of Algeria +1 <br>
---> Popularity -2 <br>
---> Algerian neglect -10 <br>
---> Unlocks several more events related to Boumediene's policies`,
        effects: {
          prestigeDelta: -25,
          popularityDelta: -2,
          setFlags: ['algeria_governance_done', 'boumediene_in_algeria'],
          countryUpdates: [
            { countryId: 'algeria', stabilityDelta: 1, neglectDelta: -10 },
          ],
        },
      },
    ],
  },

  // EVT Arabization, 1966/1967
  {
    id: 'evt_arabization_algeria',
    title: 'ARABIZING ALGERIA',
    imageVariant: 'briefing',
    triggerYear: 1966,
    triggerMonth: 10,
    requiresProtectorates: ['algeria'],
    requiresFlags: ['boumediene_in_algeria'],
    forbidsFlags: ['arabization_algeria_done'],
    description: `The French colonization has left deep linguistic scars on the Algerian lands, such that many of its inhabitants still use the French tongue for administrative and academic work. <br>
Such reminders of past shame have no place in our Arab union! <br>
The previous Ban Bella administration already made strides in this area, but they were haphazard and poorly-enforced. Now, Governor Boumediene is pushing an ambitious plan for total Arabization: <br>
Civil servants would be mandated to speak Arabic, and the language itself would be introduced in schools as the language of instruction in certain subjects. Studying Arabic would also be made mandatory. <br>
Of course, Algeria itself has its own linguistic minorities that may not be so receptive to these new programs...`,
    choices: [
      {
        id: 'arabize_algeria_yes',
        label: 'Arabize! (prestige +50)',
        effectsText: ["We're in the United Arab Republic: speak Arabic!"],
        aftermathTitle: 'ARABIZING ALGERIA',
        aftermathText: `It's time to get rid of the colonialist language and anchor Algeria with the Arab homeland for good! <br>
Such an initiative will take many years and several generations: we aim for total Arabization by the year 2000. <br>
As there are few Arabic-speaking educators in the province itself, teachers from Egypt will need to be brought in to facilitate Algeria's transition. <br>
This has its own pitfalls: oftentimes, the Algerians speaking local dialects and the Egyptians speaking standard Arabic are unable to effectively communicate. <br>
More pressingly, this has caused a furor among the Berber populations, especially in Kabylia! They believe that this is no different from the French colonial policy. <br>
We have already received reports of overzealous officials collecting fines from Berbers simply for speaking their language publicly... <br> <br>

---> Stabiliy of Algeria -1 <br>
---> If the Kabylian guerrilla is active, it gains +3 strength and maximum strength <br>
---> Popularity +5 (this is still popular amongst the Arab masses) <br>
---> Algerian neglect -5`,
        effects: {
          prestigeDelta: 50,
          popularityDelta: 5,
          setFlags: ['arabization_algeria_done'],
          conditionalOutcomeKey: 'algeria_kabyle_boost',
          countryUpdates: [
            { countryId: 'algeria', stabilityDelta: -1, neglectDelta: -5 },
          ],
        },
      },
      {
        id: 'arabize_algeria_no',
        label: 'That would not be a wise move',
        effectsText: ['Algerian neglect increases'],
        aftermathTitle: 'ARABIZING ALGERIA',
        aftermathText: `We must recognize that Algeria itself is hardly a singularly Arab country. <br>
There remains a large Berber population that would not take an aggressive assimilation campaign well. <br>
Instead, we will simply let time solve the issue: over many generations, as Algeria integrates itself into the Arab homeland, its people too will naturally end up speaking the language of their neighbors, their media, and their capital. <br>
That is the way of the world - no need to have the Algerians hasten it! <br> <br>

---> Algerian neglect +5`,
        effects: {
          setFlags: ['arabization_algeria_done'],
          countryUpdates: [{ countryId: 'algeria', neglectDelta: 5 }],
        },
      },
    ],
  },

  // EVT Alliance with Assad post-Nasser death, December 1970
  {
    id: 'evt_assad_alliance',
    title: "ASSAD'S GAME",
    imageVariant: 'briefing',
    triggerYear: 1970,
    triggerMonth: 12,
    requiresProtectorates: ['algeria', 'syria'],
    requiresFlags: ['nasser_passed', 'vp_assad'],
    forbidsFlags: ['assad_alliance_done'],
    description: `As the Arab nation slowly begins to recover from the devastating loss of its founding father, observers are noticing the formation of an impromptu alliance between the new president Hafez al-Assad and Algerian governor Houari Boumediene. <br>
In fact, Boumediene has already been offered a vice presidency, a post that the master of Algiers has gratefully taken. <br>
Aside from having much in common, both leaders' power bases - Algeria and Syria - have no quarrel and everything to gain by challenging the still mostly Egyptian-dominated state apparatus. <br>
The old guard of the ASU, led by Ali Sabri, is naturally chafing at this new development - but it was Nasser himself who appointed Assad, who now holds the popular mandate for power. <br>
It remains to be seen whether the Assad-Boumediene bloc will result in a radical redistribution of power away from Cairo and towards the periphery, as the new President is already reportedly planning to elevate more non-Egyptian leaders to high positions. <br>
Whatever the speculation, Assad is certain about one thing: Egyptian power must be broken if a truly pan-Arab union is to be forged. <br> <br>

---> Stability of Algeria and Syria +1 <br>
---> Neglect of Algeria and Syria -50 <br>
---> Assad will gain an advantage in the coming power struggle`,
    choices: [
      {
        id: 'assad_alliance_ok',
        label: 'Proceed',
        effectsText: ['Algeria & Syria Stability +1, Neglect -50'],
        effects: {
          setFlags: ['assad_alliance_done'],
          countryUpdates: [
            { countryId: 'algeria', stabilityDelta: 1, neglectDelta: -50 },
            { countryId: 'syria', stabilityDelta: 1, neglectDelta: -50 },
          ],
        },
      },
    ],
  },

  // PANAF festival July 1969 (non Pan-African Boumediene version)
  {
    id: 'evt_panaf_festival_non_panafrican',
    title: 'A PAN-AFRICAN CARNIVAL',
    imageVariant: 'briefing',
    triggerYear: 1969,
    triggerMonth: 7,
    forbidsForeignPolicy: 'pan_africanism',
    requiresProtectorates: ['algeria'],
    requiresFlags: ['boumediene_in_algeria'],
    forbidsFlags: ['panaf_1969_done'],
    description: `Algiers has just played host to a spectacular ten-day festival celebrating African culture. <br>
The scale of the spectacle is enourmous: dignitaries from Palestine to the USA were all in attendance as the representatives of a continent's culture descended on Algiers. <br>
Algeria's governor Boumediene said in a speech that this festival was an "inseparable piece of the battles waged by the African people, be it for development or national liberation." <br>
The Pan-African Cultural Festival is a rousing success: it is a great victory for pan-Africanism and anti-colonialism as a whole! <br> <br>

---> Third world score +1 and prestige +5`,
    choices: [
      {
        id: 'panaf_non_pa_ok',
        label: 'Proceed',
        effectsText: ['Third world score +1 · Prestige +5'],
        effects: {
          thirdWorldDelta: 1,
          prestigeDelta: 5,
          setFlags: ['panaf_1969_done'],
        },
      },
    ],
  },

  // Revolutionary Mecca June 1966 (non Pan-African Ben Bella version)
  {
    id: 'evt_revolutionary_mecca_non_panafrican',
    title: 'A REVOLUTIONARY MECCA',
    imageVariant: 'briefing',
    triggerYear: 1966,
    triggerMonth: 6,
    forbidsForeignPolicy: 'pan_africanism',
    requiresProtectorates: ['algeria'],
    requiresFlags: ['ben_bella_in_algeria'],
    forbidsFlags: ['rev_mecca_1966_done'],
    description: `In the aftermath of their successful armed struggle for independence against the French colonialists and the entrance into the Arab Union, Algeria is rapidly becoming a center for those who wish to make revolution. <br>
Across the streets of Algiers, one can run into many legendary figures: the likes of Nelson Mandela, Mário Pinto de Andrade, Amilcar Cabral, Mário Soares, even the Black Panthers... <br>
National liberation movements seem to be making Algeria their home, from the Quebecois to Fatah to the Angolans. <br>
That status as a revolutionary capital was only underscored by Che Guevara's visit a few years ago. <br>
Governor Ben Bella's administration, with its radical streak, pursues Pan-Arab, Pan-African, and revolutionary ideals with an unmatched fervor. <br> <br>

---> Third World Score +3 <br>
---> The strength and maximum strength of all Nasserist guerrillas increases by 1 <br>
---> The strength and maximum strength of separatist guerrillas in Guinea-Bissau, Angola, Mozambique, and Namibia increases by 2 <br>
---> Any Nasserist guerrilla in a country bordering Algeria receives the 'extrateritorial base' trait <br>
---> Civil rights contestation in the US +1 <br>
---> Algeria prestige points value +5 <br>
---> Stability of Algeria +1`,
    choices: [
      {
        id: 'rev_mecca_non_pa_ok',
        label: 'Proceed',
        effectsText: ['Third World Score +3 · Revolutionary guerrillas bolstered'],
        effects: {
          thirdWorldDelta: 3,
          setFlags: ['rev_mecca_1966_done'],
          conditionalOutcomeKey: 'algeria_revolutionary_mecca_boost',
          countryUpdates: [{ countryId: 'algeria', prestigeValueDelta: 5, stabilityDelta: 1 }],
        },
      },
    ],
  },

  // EVT BQ - Israel diverting the river Jordan, December 1963
  {
    id: 'evt_israel_diversion',
    title: 'TIME FOR AN ARAB SUMMIT?',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963'],
    triggerYear: 1963,
    triggerMonth: 12,
    forbidsProtectorates: ['jordan'],
    forbidsFlags: ['israel_diversion_done'],
    description: `The issue of Israel has once again resurfaced at a time where we least need it. <br>
A scheme to divert the Jordan river for irrigation projects inside Israel itself is approaching completion - much to the detriment of the Jordanians. <br>
Many in the Arab world consider this an act of war but most Arab leaders do not follow their bold words with military action. <br>
[IF_COUNTRY_EXISTS:syria]After the Syrians were defeated in a clash with Israel, they take out their anger against us and accuse us of cowardice and weakness in the face of this illegitimate state. <br> [/IF_COUNTRY_EXISTS]
We are in no mood for war like Syria seems to want but perhaps a meeting of Arab leaders could help unite our countries against a common foe.`,
    choices: [
      {
        id: 'call_arab_summit',
        label: "Let's call an Arab summit! (prestige +10)",
        effectsText: ['Your prestige and popularity increases'],
        aftermathTitle: 'IT IS TIME FOR AN ARAB SUMMIT',
        aftermathText: `In a major speech, Nasser announced his decision: <br> <br>

"In order to confront Israel, which challenged us last week when its chief-of-staff stood up and said "we shall divert the water against the will of the Arabs and the Arabs can do what they want", a meeting between Arab Kings and Heads of State must take place as soon as possible, regardless of the conflicts and differences between them. <br>
Those with whom we are in conflict, we are prepared to meet; those with whom we have a quarrel, we are ready, for the sake of Palestine, to sit with." <br>
- Gamal Abdel Nasser <br>  <br>

We must put aside our revolutionary push for now, and emphasize cooperation between the Arab states against Israel.`,
        effects: {
          prestigeDelta: 10,
          popularityDelta: 1,
          setFlags: ['israel_diversion_done', 'arab_summit_1964_held'],
        },
      },
      {
        id: 'ignore_arab_summit',
        label: 'We do not want to get involved in such matters (prestige -100)',
        effectsText: ['Abandonment of fellow Arab states is not to be taken lightly'],
        aftermathTitle: 'ABANDONING THE ARABS?',
        aftermathText: `Are we simply going to leave our fellow Arabs to the wrath of Israel? <br>
Nasser's excuses that these governments are also enemies of us convinces few - they are Arabs all the same and our abandonment of them is very strange behavior. <br>
The Syrians in particular trumpet this as a 'great national crime' that even 'rotten reactionaries' never even dared to commit! <br>
For the first time in Nasser's rule, large protests shake Cairo's streets and it is clear that we are losing our touch among the people.`,
        effects: {
          prestigeDelta: -100,
          popularityDelta: -10,
          setFlags: ['israel_diversion_done'],
        },
      },
    ],
  },

  // EVT BR - Arab Summit, Jan 1964
  {
    id: 'evt_arab_summit_1964',
    title: 'THE ARAB SUMMIT',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'double_front_1959', 'vietnamese_spiral_1963'],
    triggerYear: 1964,
    triggerMonth: 1,
    requiresFlags: ['arab_summit_1964_held'],
    forbidsFlags: ['arab_summit_1964_done'],
    description: `It is a parade of Arab leaders that arrive now in Cairo in order to discuss the problem of Israel. <br>
What were once bitter enemies are now united in opposing the acts of the illegitimate state - from the secular pan-Arab presidents to the Islamist and nationalist kings, every one of us can agree that we need to take action. <br>
Ties with several formerly hostile states like Saudi Arabia and Jordan are slowly but surely being restored and ideological differences are toned down. <br>
Fruitful results have been achieved by the summit: all Arab states have pledged to oppose Israel's water diversion, a unified military command of the Arab Leauge states was created, and we are moving towards the creation of an organization to represent the oppressed Palestinian people. <br>
If Israel wants to provoke the entire Arab world into action, we will give them just that!`,
    choices: [
      {
        id: 'arab_summit_solidarity',
        label: 'Arabs in solidarity against a common enemy! (prestige +25)',
        effectsText: ['The Arabs are finally unified - against Israel'],
        aftermathTitle: 'THE ARAB SUMMIT',
        aftermathText: `---> Prestige +25 <br>
---> Popularity of Nasser +2 <br>
---> Relations improve with other Arab states <br>
---> A Palestinian organization will be created within the year`,
        effects: {
          prestigeDelta: 25,
          popularityDelta: 2,
          setFlags: ['arab_summit_1964_done', 'plo_creation_ready'],
          countryUpdates: [
            { countryId: 'north_yemen', relationDelta: 10 },
            { countryId: 'libya', relationDelta: 10 },
            { countryId: 'lebanon', relationDelta: 10 },
            { countryId: 'kuwait', relationDelta: 10 },
            { countryId: 'iraq', relationDelta: 10 },
            { countryId: 'sudan', relationDelta: 10 },
            { countryId: 'algeria', relationDelta: 10 },
            { countryId: 'tunisia', relationDelta: 10 },
            { countryId: 'saudi', relationDelta: 10 },
            { countryId: 'morocco', relationDelta: 10 },
            { countryId: 'jordan', relationDelta: 20 },
            { countryId: 'syria', relationDelta: 20 },
          ],
        },
      },
    ],
  },

  // EVT DA - Arab Federation Dissolves, untimed
  {
    id: 'evt_arab_federation_ends',
    title: 'THE END OF THE ARAB FEDERATION',
    imageVariant: 'warroom',
    requiresFlags: ['arab_federation_formed', 'iraq_nasserist_coup_fed'],
    forbidsFlags: ['arab_federation_ended'],
    description: `The Hashemites are on the run as the popular revolution, inflamed by Nasser's pan-Arab surge, enters Baghdad in triumph! <br>
With Iraq falling before the Arab nationalist tide, the Arab Federation between the Hashemite monarchs is in shambles: with little choice, King Hussein of Jordan and ex-King Faisal of Iraq declare it dissolved. <br>
The passing of the Arab Federation and Nasser's greatest opponent in the region is met with little mourning from the people: instead, many are electrified at the prospect of Iraq, whose new government publicly declared its commitment to unity, joining the UAR. <br>
Now, with opposition swept away, it is time to deal with the last relics of the past in Jordan, whose government should collapse quickly over the coming months.`,
    choices: [
      {
        id: 'arab_fed_dissolves_ok',
        label: "The tyrants' Arab union was no match for the peoples' one! (prestige +100)",
        effectsText: ['The Arab federation dissolves and Nasserists take control in Iraq'],
        aftermathTitle: 'THE END OF THE ARAB FEDERATION',
        aftermathText: `---> Prestige +100 <br>
---> Popularity +5 <br>
---> The Arab Federation is dissolved: Iraq gains a Nasserist government while Jordan retains its monarchy`,
        effects: {
          prestigeDelta: 100,
          popularityDelta: 5,
          setFlags: ['arab_federation_ended'],
          countryUpdates: [
            {
              countryId: 'iraq',
              government: 'Republic',
              hasDefenseTreaty: false,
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

  // Neglect system introduction event
  {
    id: 'evt_uar_neglect',
    title: 'EVERY ARAB BROTHER IS MY BROTHER',
    imageVariant: 'briefing',
    requiresFlags: ['uar_3_protectorates'],
    forbidsFlags: ['uar_neglect_explained'],
    description: `"The United Arab Republic is a democratic, socialist State based on the alliance of the working powers of the people. <br>
National unity, formed by the alliance of the people's powers, representing the working people, being the farmers, workers, soldiers, intellectuals and national capital, make up the Arab Socialist Union, as the power representative of the people, driver of the Revolution's potentialities, and protector of sound democratic values." <br> <br>

<i>- Constitution of the United Arab Republic, 1964</i>`,
    choices: [
      {
        id: 'uar_neglect_ok',
        label: 'We are all one family',
        effectsText: ['Managing the Arab Union is becoming unwieldy'],
        aftermathTitle: 'EVERY ARAB BROTHER IS MY BROTHER',
        aftermathText: `It is time to pay more attention to internal affairs... <br> <br>

<i> A new 'Neglect' score is present in the Arab Union's provinces: it increases over time, and the rate of increase is determined by how wealthy and stable the province in question is, as well as your popularity. <br>
Therefore, chaotic and poor provinces are real dangerous spots! <br>
High neglect will result in negative events and even separatist rebellions when it reaches 100; however, it can be decreased by sending economic aid and through certain large-scale projects. <br>
You will now have to face the task of both growing the Arab Union and managing it - will you be able to thread the needle? </i>`,
        effects: {
          setFlags: ['uar_neglect_explained'],
        },
      },
    ],
  },
];
