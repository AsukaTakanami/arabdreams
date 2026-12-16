import { HistoricalEvent } from '../types/game';

export const CORE_EVENTS_EARLY: HistoricalEvent[] = [
  // EVT A - Third-World Score - Introduction, Feb 1954
  {
    id: 'evt_third_world_intro',
    title: 'THE THIRD WORLD',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954'],
    triggerTurnOffset: 0,
    forbidsFlags: ['third_world_intro_done'],
    description: `With the advancement of decolonization and the rise of new political movements like Arab nationalism, the Third World is rapidly rising between the first and second ones. <br>
It is now time for Egypt to choose whether to embrace or reject this new movement - this could have great effect on how the two superpowers view us. <br>`,
    choices: [
      {
        id: 'embrace_third_world',
        label: 'What will our place in the world be?',
        effectsText: [
          'Will you lead the charge of the new world or be pragmatic with the superpowers?',
        ],
        aftermathTitle: 'THE THIRD WORLD',
        aftermathText: `The Third World Score is introduced, representing how close Egypt is to the nations of the Third World. <br>
A high third world score will make it easier for you to sign economic agreements and improve relations with other nations, but the two superpowers will be less friendly to you. <br>
A low third world score will have the opposite effects - take note, if the Third-World score is very low or very high (below -5 or above 7), you will gain an extra $5 to your budget!`,
        effects: {
          setFlags: ['third_world_intro_done'],
          triggerNextEventId: 'evt_muslim_brothers_1954',
        },
      },
    ],
  },

  // EVT BU - Muslim Brotherhood, January 1954 (starting event)
  {
    id: 'evt_muslim_brothers_1954',
    title: 'THE MUSLIM BROTHERS',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954'],
    triggerTurnOffset: 0,
    forbidsFlags: ['ikhwan_active'],
    description: `While they welcomed Nasser and Naguib's revolution at first, any lasting support by the Muslim Brotherhood for the new government has quickly evaporated. <br>
After their request to gain positions in the new cabinet (including an important job for their supreme guide) was rejected, they soon voiced their opposition to our 'un-Islamic' land reform program. <br>
They are also seething from our dissolution of political parties - not only did they dislike a one-party system, they are also angry at the fact that they did <i>not</i> get dissolved - as that means the government does not see them as a legitimate party. <br>
Another issue is the pursuance of a peace policy in regards to Israel as well as the failure to eject the British from the Suez Canal. <br>
We must be careful around these reactionaries - they have potentially hundreds of thousands of members at their beck and call.`,
    choices: [
      {
        id: 'evict_brothers',
        label: 'These troublemakers must be evicted! (prestige -50)',
        effectsText: ['Contestation rises...'],
        aftermathTitle: 'THE MUSLIM BROTHERS',
        aftermathText: `The latest rumors about the Brotherhood appear to be that they are collaborating with the Saudis... <br>
They are radicalizing and adopting more conservative policies - these backwards shifts will never be accepted by the Egyptian people. <br> <br>

---> A new meter on the strength of the Muslim Brotherhood appears. <br>
The stronger the Ikhwan gets, the faster your prestige and popularity decays. Try to keep it as low as possible! <br>
If your popularity is above 75, the Muslim Brothers' strength will start shrinking.`,
        effects: {
          prestigeDelta: -50,
          setIkhwan: 5,
          setFlags: ['ikhwan_active'],
        },
      },
    ],
  },

  // EVT B - Power Struggle, Feb 1954
  {
    id: 'evt_power_struggle',
    title: 'THE EGYPTIAN POWER STRUGGLE',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1954,
    triggerMonth: 2,
    forbidsFlags: ['nasser_in_charge', 'naguib_resigned', 'naguib_fled'],
    description: `It may already be too late for the rule of General Mohamed Naguib, figurehead of the Egyptian revolution. <br>
His rival Gamal Abdel Nasser has been removing Naguib's loyalists from the government, and even the ruling Revolutionary Command Council held a meeting without Naguib's presence. <br>
It is clear that Nasser has outmaneuvered him and Naguib is planning to resign from the government.`,
    choices: [
      {
        id: 'naguib_must_go',
        label: 'Naguib must go!',
        effectsText: [
          'Nasser will take the reins of the country',
          '(Historical choice)',
        ],
        aftermathTitle: 'NAGUIB RESIGNS',
        aftermathText: `It was expected: Mohamed Naguib resigned from his post of RCC (Revolutionary Command Council) Chairman. <br>
Nasser has accepted the resignation and pro-Nasser military units placed Naguib under house arrest. <br>
A mutiny by Naguib's supporters in the army soon followed, but pro-Nasser forces managed to defuse it. <br>
Nasser has now taken the top leadership positions in the RCC and has also gained the post of Prime Minister. <br>
Tensions are still high as large amounts of Muslim Brotherhood-affiliated protestors and even factions of the RCC are calling for Naguib's return: this will be the first serious test for Nasser's new mandate.`,
        effects: {
          newLeader: 'Gamal Abdel Nasser',
          setPopularity: 15,
          setFlags: ['nasser_in_charge', 'naguib_resigned'],
          triggerNextEventId: 'evt_nasser_popularity',
        },
      },
      {
        id: 'february_events',
        label: 'Naguib shall stay in power: place Nasser under house arrest! (prestige -50)',
        effectsText: ['Nasser also has supporters in the army...'],
        aftermathTitle: 'THE FEBRUARY EVENTS',
        aftermathText: `Naguib's attempt to take the government back in hand has failed spectacularly. <br>
His supporters within the army placed Nasser under house arrest, declaring the 'stabilization of the Egyptian nation'. <br>
A mutiny of pro-Nasserite factions in the army who managed to free Nasser from his arrest soon put an end to Naguib's plans. <br>
Now, the revolutionary general has fled the country, and Nasser, accompanied by his supporters in the military, proceeded unimpeded to Cairo where he declared a new Egyptian government. <br>
With Naguib's flight and Nasser's taking of power, it is clear that a new era for Egypt is arriving.`,
        effects: {
          prestigeDelta: -50,
          newLeader: 'Gamal Abdel Nasser',
          setPopularity: 25,
          setFlags: ['nasser_in_charge', 'naguib_fled'],
          triggerNextEventId: 'evt_nasser_popularity',
        },
      },
    ],
  },

  // EVT C - Nasser's Popularity, Feb 1954
  {
    id: 'evt_nasser_popularity',
    title: 'THE LEADER OF THE EGYPTIANS',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954'],
    requiresFlags: ['nasser_in_charge'],
    forbidsFlags: ['popularity_explained'],
    description: `While Nasser has begun to solidify power, the opinions of the Egyptian public are sharply divided on this polarizing figure. <br>
Egypt's new leader will soon find that the support of the people is necessary for him to carry out his vision for the country.`,
    choices: [
      {
        id: 'man_of_people',
        label: 'Nasser is a man of the people',
        effectsText: ['Will he live up to these lofty ideals?'],
        aftermathTitle: 'THE LEADER OF THE EGYPTIANS',
        aftermathText: `The Nasser Popularity meter is introduced, representing how popular President Nasser is to the people of Egypt and the entire Arab world. <br>
Keep it high and sporadic events will fire increasing prestige, as well as a bonus to subversive actions in your sphere of influence. High popularity will however entail a malus to diplomatic actions in your sphere of influence (the Arab leaders are beginning to fear you). <br>
If it is low, the exact opposite occurs! <br>
Nasser's popularity decays by 2% every year: to keep yourself from becoming too unpopular, you may have to make some adventurous decisions! <br> <br>

<b> SUDDEN DEATH: Never let Nasser's popularity fall to 0, or you may end up losing the game! </b>`,
        effects: {
          setFlags: ['popularity_explained'],
        },
      },
    ],
  },

  // EVT D - Nasser gets couped by the military, untimed
  {
    id: 'evt_military_coup_gameover',
    title: 'THE MILITARY COUP',
    imageVariant: 'warroom',
    requiresFlags: ['zero_popularity_coup'],
    description: `Nasser's popularity has sunk to abysmal levels and anti-Nasser protests of all stripes dominate the streets of Egypt. <br>
Even more worryingly, radical organizations like the communists and the Muslim Brotherhood are attracting more and more followers. <br>
It is clear that Nasser has failed his country: the military, with the support of the people, marched on Cairo and forced the once-spellbinding president to flee in a bloodless coup d'etat. <br>
Indeed, a new era is dawning for Egypt, but it will be one of military dominance: already, the new Egyptian government is making plans for a war against Israel. <br>`,
    choices: [
      {
        id: 'coup_end_game',
        label: 'How could this happen?!',
        effectsText: ['Keep an eye on your popularity next time!'],
        aftermathTitle: 'GAME OVER',
        aftermathText: `He who lives by the coup, dies by the coup. <br>
As the Egyptian military battles Muslim Brotherhood militias in Cairo, the legacy of Gamal Abdel Nasser, the most unpopular man in Egypt, crumbles to dust.`,
        effects: {
          endGameStatus: 'DEFEAT',
          endGameTitle: 'GAME OVER',
          endGameReason: `He who lives by the coup, dies by the coup. As the Egyptian military battles Muslim Brotherhood militias in Cairo, the legacy of Gamal Abdel Nasser, the most unpopular man in Egypt, crumbles to dust.`,
        },
      },
    ],
  },

  // EVT E - Bringing back Naguib, Mar 1954
  {
    id: 'evt_naguib_return',
    title: 'THE RETURN OF NAGUIB?',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1954,
    triggerMonth: 3,
    requiresFlags: ['naguib_resigned'],
    forbidsFlags: ['naguib_returned', 'march_crackdown_done'],
    description: `The situation in Egypt was so bad that the country almost slid into civil war. <br>
Pro-Nasser and pro-Naguib protestors clogged the streets of Cairo, but Nasser's Liberation Rally could not match Naguib's numbers, and it looked as though Nasser would have to use the army on his people. <br>
However, the popular RCC general Khaled Mohieddin intervened and ordered the release of Naguib from his house arrest, even if it meant fighting with his Nasser-supporting captors. <br>
Many are starting to grow tired of the RCC's role in government; they want the officers to return to their barracks and to leave the politicking to the politicians... <br>
With Mohieddin breaking the ranks and most of the people in support of Naguib, the pressure is now on us to let Naguib resume his duties.`,
    choices: [
      {
        id: 'bring_naguib_back',
        label: 'Naguib must return',
        effectsText: [
          'Naguib returns as the leader of Egypt',
          '(Historical choice)',
        ],
        aftermathTitle: 'THE GENERAL IS BACK!',
        aftermathText: `Facing the pressure, Nasser has agreed to let Naguib resume his duties as President and Prime Minister. <br>
The reappointment of Naguib should help stabilize the nation. <br>
However, this is not a total loss for Nasser: he has managed to appoint the pro-Nasser general Abdel Hakim Amer to command the armed forces. <br>
Amer has taken advantage of this position by purging the military of pro-Naguib officials, in connivance with Nasser. <br>
Meanwhile, many other RCC members 'resigned' from their posts, but quickly retracted their resignations after staged protests.`,
        effects: {
          newLeader: 'Mohamed Naguib',
          setFlags: ['naguib_returned'],
        },
      },
      {
        id: 'march_crackdown',
        label: 'Nasser shall stay in power: order an army crackdown! (prestige -100)',
        effectsText: [
          "Nasser's popularity implodes but at least you will have removed the threat to your power",
        ],
        aftermathTitle: 'THE MARCH CRISIS',
        aftermathText: `Nasser has ordered a savage suppression by the army and shots were fired into a pro-Naguib protest. <br>
The death toll is at several hundred and still climbing; the traitor Mohieddin was placed under arrest, the same as Naguib. <br>
Fighting has been reported between pro-Nasser and pro-Naguib sections of the armed forces... <br>
We cannot rest: it is time to retake Egypt in hand!`,
        effects: {
          prestigeDelta: -100,
          setPopularity: 5,
          setFlags: ['march_crackdown_done'],
        },
      },
    ],
  },

  // Secret Negotiations, March 1954
  {
    id: 'evt_secret_negotiations_israel',
    title: 'SECRET NEGOTIATIONS',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1954,
    triggerMonth: 3,
    forbidsFlags: ['secret_negotiations_done'],
    description: `It is time to accept that Israel is here to stay. <br>
While our armies have been in a tentative truce with each other since the 1948 war, our diplomats are finally gearing up to negotiate a peace treaty. Moshe Sharett, the new Israeli prime minister, seems to be more approachable than his predecessor. <br>
These negotiations are happening in secret, with some support from American backchannels - the rest of the Arabs and the hawks in Israel must not know of this until it is too late for them to do anything about it. <br>
Both sides are digging in their heels: we want the Palestinian refugees to return to their homeland, and the Israelis want a lifting of the blockade of shipping through the Suez Canal and the Aqaba Gulf. <br>
Although there is little progress, at least we are talking. The atmosphere of the negotiations is generally friendly and there is real hope that both sides will be able to find a compromise. <br> <br>

---> Relations with Israel +1 <br>
---> Prestige value of Israel +5`,
    choices: [
      {
        id: 'continue_backchannel',
        label: 'Proceed',
        effectsText: ['Relations with Israel +1 · Prestige value of Israel +5'],
        effects: {
          setFlags: ['secret_negotiations_done'],
          countryUpdates: [
            { countryId: 'israel', relationDelta: 15, prestigeValueDelta: 5 },
          ],
        },
      },
    ],
  },

  // Operation Susannah (Lavon Affair), July 1954
  {
    id: 'evt_lavon_affair',
    title: 'OPERATION SUSANNAH',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1954,
    triggerMonth: 7,
    forbidsFlags: ['lavon_affair_done'],
    description: `Several bombs have juat exploded in Alexandria! <br>
Thankfully, they have done little damage to their intended targets (mostly Western-owned businessses), and we have captured one of the perpetrators: an Israeli agent! <br>
After some coercive measures, the Israeli spy revealed the existence of a plot to destabilize our nation and stop British withdrawal from the Canal. <br>
How disgusting... after some hopeful years of attempting to pursue peace with Israel, they have double-crossed us and tried to stomp on our dignity. <br>
For their part, Tel-Aviv has denied everything - the days of detente between our two countries are definitively over. <br> <br>

---> Relations with Israel -3 <br>
---> Israel gains the paranoia trait <br>`,
    choices: [
      {
        id: 'detente_over',
        label: 'Proceed',
        effectsText: ['Relations with Israel -3 · Israel gains the paranoia trait'],
        effects: {
          setFlags: ['lavon_affair_done'],
          countryUpdates: [
            {
              countryId: 'israel',
              relationDelta: -45,
              addTraits: ['Paranoia'],
              hasAlert: true,
            },
          ],
        },
      },
    ],
  },

  // EVT F - Anglo-Egyptian Agreement, Jul 1954
  {
    id: 'evt_anglo_egyptian_1954',
    title: 'THE ANGLO-EGYPTIAN AGREEMENT OF 1954',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1954,
    triggerMonth: 7,
    forbidsFlags: ['anglo_egyptian_done'],
    description: `It is official: Great Britain is now withdrawing its forces from the Suez Canal! <br>
While British civilian contractors are still allowed to maintain their installations, this ends more than seventy years of British occupation of the Canal Area. <br>
However, British forces will still have the right to reoccupy the Canal until 1961, and the Suez Canal Company will not revert to Egyptian control until 1968. <br>
The status of Sudan has also been agreed upon: Egypt will have to relinquish its claims to sovreignity over Sudan (Naguib's protests that Sudan belonged to Egypt were ignored). <br>
This is a great victory for all of Egypt! <br>`,
    choices: [
      {
        id: 'british_go_home',
        label: 'Go on home, British soldiers! (prestige +50)',
        effectsText: [
          "No more British soldiers in Egypt; your prestige increases and the prestige points value of Sudan decreases by 5",
        ],
        effects: {
          prestigeDelta: 50,
          setFlags: ['anglo_egyptian_done'],
          countryUpdates: [
            { countryId: 'uk', relationDelta: 15 },
            {
              countryId: 'sudan',
              prestigeValueDelta: -5,
              bloc: 'NON_ALIGNED',
              government: 'Republic',
              hasAlert: false,
            },
          ],
        },
      },
    ],
  },

  // EVT G - Assassination attempt on Nasser and Nasser takes full control, October 1954
  {
    id: 'evt_nasser_assassination_1954',
    title: "AN ATTEMPT ON NASSER'S LIFE",
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954'],
    triggerYear: 1954,
    triggerMonth: 10,
    requiresFlags: ['naguib_returned'],
    forbidsFlags: ['manshiya_survived'],
    description: `A Muslim Brotherhood member just tried to assassinate Nasser while he was giving a speech in Alexandria! <br>
Every single shot missed him and while panic broke out in the audience, Nasser appealed for calm and spoke: <br> <br>

"My countrymen, my blood spills for you and for Egypt. I will live for your sake and die for the sake of your freedom and honor. <br>
 Let them kill me; it does not concern me so long as I have instilled pride, honor, and freedom in you. <br>
 If Gamal Abdel Nasser should die, each of you shall be Gamal Abdel Nasser ... Gamal Abdel Nasser is of you and from you and he is willing to sacrifice his life for the nation." <br> <br>

The speech attracted thunderous applause: Nasser's popularity has skyrocketed!`,
    choices: [
      {
        id: 'nasser_takes_charge',
        label: 'A great speech from a great man',
        effectsText: ['The assassination attempt is going to backfire spectacularly'],
        aftermathTitle: 'NASSER TAKES CHARGE',
        aftermathText: `Upon Nasser's return to Cairo, a savage crackdown took place. <br>
Thousands of dissenters, most of them from the Muslim Brotherhood, were arrested: its chief ideologue Sayyid Qutb received 15 years in prison.<br>
Yet another purge of the army from Naguib loyalists was done: when Naguib himself was removed from the presidency and placed under house arrest yet again, no one rose to defend him this time.<br>
With all his rivals neutralized, Nasser is now the undisputed leader of Egypt. <br>`,
        effects: {
          newLeader: 'Gamal Abdel Nasser',
          setPopularity: 50,
          ikhwanDelta: -5,
          setFlags: ['nasser_in_charge', 'manshiya_survived', 'islamist_concessions_locked_2y'],
          clearFlags: ['naguib_returned'],
        },
      },
    ],
  },

  // EVT H - Israeli attack on Gaza Strip, February 1955
  {
    id: 'evt_gaza_black_arrow',
    title: 'OPERATION BLACK ARROW',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1955,
    triggerMonth: 2,
    forbidsFlags: ['gaza_black_arrow_done'],
    description: `Israeli forces just attacked one of our army posts inside the Gaza Strip! <br>
They have left us humiliated: fifty-six martyred and dozens more wounded are the casualties they have inflicted on us. <br>
In the wake of this new betrayal, it seems that peace with Israel is impossible to achieve: it may be time for a counterattack. <br>
However, our pleas to the Americans for weapons fell on deaf ears and our army is not in good shape: should we still retaliate?`,
    choices: [
      {
        id: 'retaliate_army_gaza',
        label: 'It is time to confront them on the field of battle! (-$10)',
        cost: 10,
        effectsText: [
          'The Egyptian Army did not perform well at all in 1948, but perhaps things have changed',
        ],
        effects: {
          budgetDelta: -10,
          setFlags: ['gaza_black_arrow_done'],
          conditionalOutcomeKey: 'black_arrow_attack',
        },
      },
      {
        id: 'unleash_fedayeen',
        label: 'Our army is not prepared, let us just unleash the fedayeen (-$5)',
        cost: 5,
        effectsText: [
          "Probably a wiser choice, but Nasser's popularity will be slightly hurt",
          '(Historical choice)',
        ],
        aftermathTitle: 'THE FEDAYEEN RELEASED',
        aftermathText: `For their attack on our dignity, we will pay them back ten times over! <br>
We have little in the way of arms and military training: instead, as retaliation, we will back Palestinian fedayeen raids into Israel itself. <br>
The blockade on the Tiran Strait is also being tightened in order to strangle their shipping. <br>
Any chance of peace with Israel is dead as our actions have guaranteed Israeli hostility. <br>
At home, the lack of a military response has slightly hurt Nasser's popularity.`,
        effects: {
          budgetDelta: -5,
          popularityDelta: -2,
          setFlags: ['gaza_black_arrow_done', 'gaza_fedayeen_chosen', 'gaza_failed'],
          countryUpdates: [{ countryId: 'israel', relationDelta: -15 }],
        },
      },
    ],
  },

  {
    id: 'evt_gaza_defeat',
    title: 'DEFEAT AT GAZA',
    imageVariant: 'warroom',
    requiresFlags: ['gaza_defeat_pending'],
    forbidsFlags: ['gaza_defeat_done'],
    description: `Disaster! <br>
When an Egyptian army unit crossed the Israeli border to teach them a lesson, they were quickly routed and forced to retreat, costing us even more casualties. <br>
A lack of quality equipment (equipment that the Americans did not give us), the incompetence of the Egyptian army, and the elite (compared to our own) Israeli army are the main factors in this decisive defeat. <br>
Israel's hardliners seize on the failure of our attack, blaming us for scuttling any attempts at peace in the region and boasting that they could seize Cairo in less than a week. <br>
For the Egyptian people, this is a new humiliation and Nasser's decision to retaliate without sufficient preparation has come under criticism.`,
    choices: [
      {
        id: 'gaza_defeat_ok',
        label: 'The conduct of the army must be inspected more thoroughly! (prestige -50)',
        effectsText: [
          'Prestige -50, relations with Israel deteriorate, your popularity takes a hit and the third world score increases slightly (we could not trust the Americans)',
        ],
        effects: {
          prestigeDelta: -50,
          popularityDelta: -5,
          thirdWorldDelta: 1,
          setFlags: ['gaza_defeat_done', 'gaza_failed'],
          clearFlags: ['gaza_defeat_pending'],
          countryUpdates: [{ countryId: 'israel', relationDelta: -30 }],
        },
      },
    ],
  },

  {
    id: 'evt_gaza_victory',
    title: 'VICTORY AT GAZA',
    imageVariant: 'warroom',
    requiresFlags: ['gaza_victory_pending'],
    forbidsFlags: ['gaza_victory_done'],
    description: `Victory! <br>
When an Egyptian army unit crossed the Israeli border to teach them a lesson, victory was achieved after a costly battle, and the Israeli units retreated with heavy casualties. <br>
Despite a lack of quality equipment (equipment that the Americans did not give us), the incompetence of the Egyptian army, and the elite (compared to our own) Israeli army, we have still managed to pull off a victory at Gaza. <br>
We have gained revenge for our martyrs and the Israelis will not touch us again: Nasser enjoys a new wave of support from the people.`,
    choices: [
      {
        id: 'gaza_victory_ok',
        label: "We've defeated the invader! (prestige +50)",
        effectsText: [
          'Prestige +50, relations with Israel deteriorate, your popularity gets a boost and the third world score increases slightly (we could not trust the Americans)',
        ],
        effects: {
          prestigeDelta: 50,
          popularityDelta: 5,
          thirdWorldDelta: 1,
          setFlags: ['gaza_victory_done'],
          clearFlags: ['gaza_victory_pending'],
          countryUpdates: [{ countryId: 'israel', relationDelta: -30 }],
        },
      },
    ],
  },

  // EVT I - Baghdad Pact, Mar 1955
  {
    id: 'evt_baghdad_pact_1955',
    title: 'THE BAGHDAD PACT',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1955,
    triggerMonth: 3,
    forbidsFlags: ['baghdad_pact_decided'],
    description: `In the throes of 'pactomania', the Americans and British have founded a new alliance in the Middle East, termed the Middle East Treaty Organization (METO) or just the Baghdad Pact to help contain communism in the region. <br>
With our anti-communist stance, they see us as the natural leader of such an alliance. <br>
Unfortunately, they want us to drop our anti-Israel policy in exchange for a 270-million dollar loan that could potentially be used to construct a dam on the Nile River. <br>
Do they not know that we take a neutral outlook and that the threat of Israel is more important to the Arab peoples than the threat of communism? <br>
However, we could bite the sour apple and swallow our pride by joining the Baghdad Pact in exchange for the promised aid.`,
    choices: [
      {
        id: 'join_baghdad_pact',
        label: 'Let us join the Baghdad Pact! (+$25)',
        effectsText: ['A lot of things will change for us'],
        aftermathTitle: 'EGYPT JOINS THE BAGHDAD PACT',
        aftermathText: `With great ceremony, Egypt has now been included as one of the members of the Baghdad Pact! <br>
The Westerners have agreed to give us the funding we need and indeed they are seeing us as the leader of the Arabs. <br>
But what of our claims of anti-imperialism? By getting closer to the West, we may have alienated our own fellow Arabs across the Middle East. <br> <br>

--> Improvement of relations with the UK, Iraq, Turkey, Iran, and Pakistan <br>
--> Relations with Saudi Arabia -2 (they disapprove of the Pact) <br>
--> Your Third World score is set to -10 (you are now fully committed to one of the superpowers!) <br>
--> The USA will no longer stick its nose into your affairs, no matter how high the Third World score gets <br>
--> You can now use napalm! <br>
--> Popularity -25 <br>
--> Your Foreign Policy switches to 'Pro-American Alignment' <br>
(However, the status of Egypt's membership in the Baghdad Pact may change if its leaders make reckless decisions...)`,
        effects: {
          budgetDelta: 25,
          arabAidDelta: 5,
          setThirdWorld: -10,
          popularityDelta: -25,
          militaryDelta: 1,
          foreignPolicy: 'pro_american',
          addTraits: ['baghdad_pact'],
          setFlags: ['baghdad_pact_decided', 'baghdad_pact_member'],
          countryUpdates: [
            { countryId: 'uk', relationDelta: 15 },
            { countryId: 'iraq', relationDelta: 15 },
            { countryId: 'turkey', relationDelta: 15 },
            { countryId: 'iran', relationDelta: 15 },
            { countryId: 'pakistan', relationDelta: 15 },
            { countryId: 'saudi', relationDelta: -30 },
          ],
        },
      },
      {
        id: 'reject_baghdad_pact',
        label: 'We shall stay independent, no matter what! (prestige +100/+$5)',
        effectsText: [
          'The imperialists have already left through the front door - we cannot allow them to sneak back in through the window!',
          '(Historical choice)',
        ],
        aftermathTitle: 'EGYPT STAYS NEUTRAL!',
        aftermathText: `The CIA offered us a $3 million bribe to join the Baghdad Pact: we simply took the money and refused to join! <br>
Egypt will not enslave itself to the superpowers' bipolar division of the world. <br>
By cooperating with both the USA and the USSR, the Egyptian and Arab peoples shall surely benefit from the best of both worlds. <br>
This alliance of Arab states is well and good, but outside powers must stay out: the unity of the Arab peoples will not be through mandates from outside the Middle East, but through the popular will of its people. <br>
The 'Baghdad Pact' is just another tool used by imperialists in London and Washington to weaken the Arabs and to prop up the Zionists. The Westerners are aiming to propel the Hashemites in Iraq to the center of the Arab world: we shall not let that happen!`,
        effects: {
          prestigeDelta: 100,
          thirdWorldDelta: 3,
          popularityDelta: 2,
          budgetDelta: 5,
          setFlags: ['baghdad_pact_decided'],
          countryUpdates: [
            { countryId: 'iraq', relationDelta: -15 },
            { countryId: 'uk', relationDelta: -15 },
            { countryId: 'turkey', relationDelta: -15 },
          ],
        },
      },
    ],
  },

  // EVT J - Bandung Conference (Egypt), Apr 1955
  {
    id: 'evt_bandung',
    title: 'THE BANDUNG CONFERENCE',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1955,
    triggerMonth: 4,
    minThirdWorld: -5,
    forbidsFlags: ['bandung_attended'],
    description: `A great conference between the nations of the Third World has taken place in Bandung in Indonesia. <br>
Its main participants: China's Zhou Enlai, India's Nehru, Indonesia's Sukarno, Yugoslavia's Tito, and Nasser: altogether, around half of the world's peoples were represented at this momentous event. <br>
Tito advised us not to trust anyone, Nehru advised us to take our time and not to rush things, and Zhou criticized us for putting too much faith in America: these pieces of advice may well be important in the future. <br>
When it was Nasser's turn to speak, he advocated for an alternative to the two blocs - one of nonalignment. His support on several critical issues (decolonization, rejection of international military alliances) has gained him admiration from the likes of China and India. <br>
The conference that had been predicted by most as doomed to fail has ended as a rousing success - and Nasser has become one of the most popular leaders among the Third World!`,
    choices: [
      {
        id: 'adopt_positive_neutralism',
        label: 'We reject the two blocs and follow our own path! (prestige +100)',
        effectsText: ['Skyrocketing of the Third World score and a moderate increase in prestige'],
        aftermathTitle: 'A NEW WORLD RISES',
        aftermathText: `Following the conference's success, we are officially adopting the 'positive neutralism' of India and Yugoslavia as our foreign policy. <br>
The return of Nasser to Cairo has drawn large crowds lining the streets to welcome the Egyptian leader: we have returned from Bandung with our prestige and image boosted. <br> <br>

<i> The world is changing to the detriment of the two superpowers - all countries in Asia and Africa that are not part of the US or USSR bloc gain the 'non-aligned' trait </i> <br>
Your foreign policy switches to 'Positive Neutrality'!`,
        effects: {
          prestigeDelta: 100,
          thirdWorldDelta: 5,
          popularityDelta: 3,
          foreignPolicy: 'positive_neutralism',
          setFlags: ['bandung_attended'],
          countryUpdates: [
            { countryId: 'india', relationDelta: 15, addTraits: ['Non-Aligned'] },
            { countryId: 'yugoslavia', relationDelta: 15 },
            { countryId: 'china', relationDelta: 15 },
            { countryId: 'indonesia', relationDelta: 15, addTraits: ['Non-Aligned'] },
          ],
        },
      },
    ],
  },

  // EVT K - Soviet Arms Deal, Sep 1955
  {
    id: 'evt_czech_arms',
    title: 'AN ARMS DEAL WITH MOSCOW?',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1955,
    triggerMonth: 9,
    forbidsFlags: ['baghdad_pact_member', 'czech_arms_decided'],
    description: `Perhaps Zhou Enlai was right at Bandung that we have put too much faith in the Americans: after all, their refusal to sell us arms has resulted in several military defeats at the hands of Israel. <br>
However, their main rival, the USSR, has promised us the equipment we desperately need in exchange for grain and cotton: should we accept this deal? <br>
We may draw unwanted attention from the USA...`,
    choices: [
      {
        id: 'accept_czech_arms',
        label: 'We shall get the arms from Moscow! (-$5)',
        cost: 5,
        effectsText: [
          'improvement of your relations with Czechoslovakia, your Third World score drops slightly, and your popularity increases',
          '(Historical choice)',
        ],
        aftermathTitle: 'AN ARMS DEAL WITH MOSCOW',
        aftermathText: `The deal has been accepted, and the arms will be brought through Czechoslovakia, acting as a middleman between us and the USSR. <br>
Large amounts of Soviet tanks, planes, artillery, guns, and other assorted equipment are now being brought to Egypt. <br>
The news of the deal has been met by shock and rage in Israel and London: for them, this is an unacceptable Soviet influence in the Middle East. <br>
However, despair does not prevail in the USA: instead, their diplomats are already pledging money for the construction of a dam at Aswan! <br>
By making deals with the USA and the USSR, the Egyptian people shall surely benefit from both. <br>
In the cities of the Arab homeland, there is much rejoicing and people have taken to the streets to celebrate Nasser's defiance against the West.`,
        effects: {
          budgetDelta: -5,
          militaryDelta: 1,
          popularityDelta: 4,
          thirdWorldDelta: -2,
          setFlags: ['czech_arms_decided', 'czech_arms_deal'],
          conditionalOutcomeKey: 'czech_arms_shift_from_usa',
          countryUpdates: [
            { countryId: 'ussr', relationDelta: 15 },
            { countryId: 'poland', relationDelta: 15 },
            { countryId: 'israel', relationDelta: -15 },
          ],
        },
      },
      {
        id: 'refuse_soviet_arms',
        label: 'We do not need the Soviets (prestige +10)',
        effectsText: ['Slight boost to prestige - but modern weaponry does not grow on trees'],
        aftermathTitle: "AT ARM'S LENGTH FROM MOSCOW",
        aftermathText: `We could not accept such a deal which would lead to worrying amounts of Soviet influence over us. <br>
Our army may be lacking the weapons they need for a confrontation, but such is our policy of neutrality. <br>
Israeli boasts about Cairo being just four days away from the border worry the generals...`,
        effects: {
          prestigeDelta: 10,
          setFlags: ['czech_arms_decided'],
        },
      },
    ],
  },

  // A Baghdad Pact Against Israel, March 1956 (requires baghdad_pact_member)
  {
    id: 'evt_baghdad_pact_against_israel',
    title: 'A BAGHDAD PACT AGAINST ISRAEL',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1956,
    triggerMonth: 3,
    requiresFlags: ['baghdad_pact_member'],
    forbidsFlags: ['bp_jordan_decided'],
    description: `Although, to an outside observer, it may look as if Nasser has given away his dignity to throw his lot in with the imperialists, such assumptions cannot be further from the truth. <br>
We have been given special attention by the West as the leader of the Arabs in the hopes of drawing like-minded nations into the Pact. <br>
In the meantime, Jordan is looking to join the Baghdad Pact - if it does, Israel will be forced to back down from its threats and raids against the small Hashemite kingdom. <br>
Perhaps it may be time to turn the seeming Egyptian humiliation into its greatest asset.`,
    choices: [
      {
        id: 'jordan_joins_baghdad',
        label: 'Let Jordan join the Pact!',
        effectsText: [
          'Jordan, Syria and Lebanon enter the American sphere and relations improve with the nation, Israel will not be amused with America',
        ],
        aftermathTitle: 'JORDAN JOINS THE BAGHDAD PACT!',
        aftermathText: `With our support, King Hussein has just announced Jordan's accession to the Baghdad Pact! <br>
Not wanting to face the prospect of battling Western-backed troops, Tel-Aviv decided to tone down its behavior towards its neighbors. <br>
The Syrians and Lebanese are also tempted to join for security against Zionism and communism - meanwhile, an outmaneuvered Israel desperately attempts to align with the USSR... <br> <br>

---> Jordan signs defense treaties with the USA and relations improve with both the US and Egypt <br>
---> Syrian and Lebanese relations with USA +1 and the Levantine nations enter the American sphere of influence <br>
---> Israeli relations with the USA decrease sharply, though relations with the Soviets improve`,
        effects: {
          setFlags: ['bp_jordan_decided', 'jordan_baghdad_pact'],
          countryUpdates: [
            { countryId: 'jordan', bloc: 'USA_SPHERE', relationDelta: 30, relationWithUSADelta: 30 },
            { countryId: 'syria', bloc: 'USA_SPHERE', relationWithUSADelta: 15 },
            { countryId: 'lebanon', bloc: 'USA_SPHERE', relationWithUSADelta: 15 },
            { countryId: 'israel', relationWithUSADelta: -45, relationWithUSSRDelta: 15 },
          ],
        },
      },
      {
        id: 'undermine_baghdad_inside',
        label: 'We will undermine this alliance from the inside instead (prestige +10)',
        effectsText: [
          'Gain oppositions in Iraq and Jordan, shifts your foreign policy away from pro-Americanism and third world score increases slightly',
        ],
        aftermathTitle: 'BREAKING BAGHDAD',
        aftermathText: `Did the colonialists really think that we would become their puppets, compliant in following their every order? <br>
The Baghdad Pact will only ever be a temporary means to an end, the end goal being to increase our influence over the Arab governments. <br>
Jordan was inundated by anti-British protests and the monarchy was forced to declare that they would not be joining the Baghdad Pact. <br>
The alliance is close to breaking point with tensions between the members but it is not yet the time to bring it down: for now, we will do all we can to undermine Western influence over the Arabs. <br>
Unfortuantely, this is easier said than done... it will take a long time to build back the goodwill of the people.`,
        effects: {
          prestigeDelta: 10,
          thirdWorldDelta: 2,
          popularityDelta: 1,
          foreignPolicy: 'positive_neutralism',
          setFlags: ['bp_jordan_decided', 'breaking_baghdad'],
          countryUpdates: [
            { countryId: 'iraq', opposition: 'EGYPT' },
            { countryId: 'jordan', opposition: 'EGYPT', stabilityDelta: -1 },
          ],
        },
      },
    ],
  },

  // EVT N - Nationalization of the Suez Canal, July 1956 (non-Baghdad Pact)
  {
    id: 'evt_suez_nationalize',
    title: 'NATIONALIZING THE CANAL?',
    imageVariant: 'oil',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1956,
    triggerMonth: 7,
    forbidsFlags: ['baghdad_pact_member', 'suez_nationalized', 'suez_backed_down'],
    description: `The Americans just withdrew their funding for the Aswan Dam! <br>
No matter: we have planned the dam as the crowning achievement of the Egyptian Revolution; the dam will be built, hell or high water! <br>
We don't want to turn to the Soviets and become more dependent on them but the Americans have just declared an economic war on us! <br>
It is time to nationalize the Suez Canal and seize the British and French-owned Canal Company's assets: these funds will be allocated to be used on the Aswan Dam. <br>
They will only have themselves to blame: after all, they were the ones who started it!`,
    choices: [
      {
        id: 'nationalize_canal_now',
        label: 'Nationalize the Canal! (prestige +250, +$25 and +$5/turn)',
        effectsText: [
          'The West shall choke on its own fury',
          '(Historical choice)',
        ],
        aftermathTitle: 'THE SUEZ CANAL IS NATIONALIZED!',
        aftermathText: `On the anniversary of the Revolution, Nasser gave a long speech in Alexandria (the same site where he was almost assassinated), listing the crimes of the imperialist West against Egypt. <br>
The invocation of the name of Ferdinand de Lesseps, the French builder of the Suez Canal in the speech was a coded message to soldiers stationed along the waterway to start occupying the Canal Company's offices. <br>
Nasser concluded the speech by loudly exclaiming that the Canal was being reclaimed in the name of the Egyptian people. <br>
All across Egypt millions of people could be found cheering for the victory of Nasser! <br>
Even those Islamists and communists who had opposed him cannot help but pour into the streets in jubilation. <br>
Indeed, from the Maghreb to Iran, from the souks of Morocco to the villas of Syria, Nasser's image can be found everywhere. <br>
This is after all the first ever pan-Arab triumph: Nasser is battling the West and winning. The Arab peoples are reclaiming their dignity which has been denied from them for so long!`,
        aftermathButtonLabel: 'A triumph of the Arabs against imperialism!',
        effects: {
          budgetDelta: 25,
          suezIncomeDelta: 5,
          developmentDelta: 10,
          prestigeDelta: 250,
          popularityDelta: 15,
          thirdWorldDelta: 5,
          addTraits: ['unpredictable'],
          setFlags: ['suez_nationalized'],
          countryUpdates: [
            { countryId: 'uk', relationDelta: -55, hasAlert: true },
            { countryId: 'france', relationDelta: -55, hasAlert: true },
            { countryId: 'israel', relationDelta: -30, hasAlert: true },
          ],
        },
      },
      {
        id: 'back_down_suez',
        label: "Let's back down from these escalations (prestige -250 and +$5/turn)",
        effectsText: ['Return of the American aid, but at what cost?'],
        aftermathTitle: 'THE SUEZ STAYS THE SAME',
        aftermathText: `It is time to swallow our pride and recognize that without the American loans, we could not possibly fund the dam. <br>
The Suez Canal Company is already set to revert to our control by November 1968; it may be better to wait things out. <br>
A reckless action at this point would only endanger us further. <br>
While it may be understandable for us to back down, to the common Egyptian and Arab, it seems that Nasser has bowed down to the Western pressure!`,
        aftermathButtonLabel: 'We have to make sacrifices for the betterment of Egypt',
        effects: {
          prestigeDelta: -250,
          popularityDelta: -15,
          setThirdWorld: 1,
          arabAidDelta: 5,
          defconDelta: 1,
          setFlags: ['suez_backed_down'],
        },
      },
    ],
  },

  // EVT Na - Nationalization of the Suez Canal, July 1956 (Baghdad Pact member)
  {
    id: 'evt_suez_nationalize_bp',
    title: 'NATIONALIZING THE CANAL?',
    imageVariant: 'oil',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1956,
    triggerMonth: 7,
    requiresFlags: ['baghdad_pact_member'],
    forbidsFlags: ['suez_nationalized', 'suez_backed_down'],
    description: `The Americans just withdrew their funding for the Aswan Dam! <br>
Their stated reason was an 'unacceptable escalation' of tensions in the Middle East and Algeria; they lay the blame on us. <br>
Are we not part of the pro-Western Baghdad Pact? It is very clear that international alliances do not matter to the Americans! <br>
No matter: we have planned the dam as the crowning achievement of the Egyptian Revolution; the dam will be built, hell or high water! <br>
We don't want to turn to the Soviets and become more dependent on them but the Americans have just declared an economic war on us! <br>
It is time to nationalize the Suez Canal and seize the British and French-owned Canal Company's assets: these funds will be allocated to be used on the Aswan Dam. <br>
They will only have themselves to blame: after all, they were the ones who started it!`,
    choices: [
      {
        id: 'nationalize_canal_bp',
        label: 'Nationalize the Canal! (prestige +250, +$25 and +$5/turn)',
        effectsText: ['The West shall choke on its own fury'],
        aftermathTitle: 'THE SUEZ CANAL IS NATIONALIZED!',
        aftermathText: `On the anniversary of the Revolution, Nasser gave a long speech in Alexandria (the same site where he was almost assassinated), listing the crimes of the imperialist West against Egypt. <br>
The mention of the name of Ferdinand de Lesseps, the French builder of the Suez Canal in the speech was a coded message to soldiers stationed along the waterway to start occupying the Canal Company's offices. <br>
Nasser concluded the speech by loudly exclaiming that the Canal was being reclaimed in the name of the Egyptian people. <br>
All across Egypt millions of people could be found cheering for the victory of Nasser! <br>
Indeed, from the Maghreb to Iraq, from the souks of Morocco to the villas of Syria, Nasser's image can be found everywhere. <br>
This is after all the first ever pan-Arab triumph: Nasser is battling the West and winning. The Arab peoples are reclaiming their dignity which has been denied from them for so long! <br> <br>

We have just been expelled from the Baghdad Pact, but it is a small price to pay in the regaining of the Canal.`,
        aftermathButtonLabel: 'A triumph of the Arabs against imperialism!',
        effects: {
          budgetDelta: 25,
          suezIncomeDelta: 5,
          developmentDelta: 10,
          prestigeDelta: 250,
          popularityDelta: 15,
          thirdWorldDelta: 5,
          foreignPolicy: 'positive_neutralism',
          addTraits: ['unpredictable'],
          removeTraits: ['baghdad_pact'],
          clearFlags: ['baghdad_pact_member'],
          setFlags: ['suez_nationalized'],
          countryUpdates: [
            { countryId: 'uk', relationDelta: -55, hasAlert: true },
            { countryId: 'france', relationDelta: -55, hasAlert: true },
            { countryId: 'israel', relationDelta: -30, hasAlert: true },
          ],
        },
      },
      {
        id: 'back_down_suez_bp',
        label: "Let's back down from these escalations (prestige -250 and +$5/turn)",
        effectsText: ['Return of the American aid, but at what cost?'],
        aftermathTitle: 'THE SUEZ STAYS THE SAME',
        aftermathText: `It is time to swallow our pride and recognize that without the American loans, we could not possibly fund the dam. <br>
The Suez Canal Company is already set to revert to our control by November 1968; it may be better to wait things out. <br>
A reckless action at this point would only endanger us further. <br>
While it may be understandable for us to back down, to the common Egyptian and Arab, it seems that Nasser has bowed down to the Western pressure!  <br>
Arab nationalists are abandoning us in droves: first, the joining of the Baghdad Pact, and now, backing down from the Suez?`,
        aftermathButtonLabel: 'We have to make sacrifices for the betterment of Egypt',
        effects: {
          prestigeDelta: -250,
          popularityDelta: -15,
          setThirdWorld: 1,
          arabAidDelta: 5,
          defconDelta: 1,
          setFlags: ['suez_backed_down'],
        },
      },
    ],
  },

  // EVT - Operation Tarnegol, Oct 1956
  {
    id: 'evt_operation_tarnegol',
    title: 'A DISAPPEARING MARSHAL',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1956,
    triggerMonth: 10,
    requiresFlags: ['suez_nationalized'],
    forbidsFlags: ['amer_eliminated', 'tarnegol_checked'],
    probability: 0.25,
    description: `Field Marshal Amer's plane, returning from Damascus, has just vanished over the Mediterranean Sea! <br>
Joining him on his visit to the Levantine countries were more than a dozen high-ranked officers and journalists, who have also disappeared. <br>
A mechanical malfunction is suspected and a ship has been sent out to search for the missing plane - it is doubtful that there are any survivors...
In the meantime, Free Officer Hussein el-Shafei has been reinstated as Defense Minister and is aiming to reorganize the armed forces in the wake of this sudden event. <br>
Nasser is quite distraught at the loss of his good friend - we can only hope that Egypt's army will be in good hands. <br> <br>

(n.b. if subsequent events still mention 'field marshal Amer', that is an error and also a bit of laziness on my part)`,
    choices: [
      {
        id: 'farewell_amer',
        label: 'Farewell, Marshal Amer!',
        effectsText: [
          'The armed forces are disorganized - your army will perform worse for a period of one year',
        ],
        effects: {
          militaryDelta: -1,
          setFlags: ['amer_eliminated', 'tarnegol_checked', 'tarnegol_reorg_1y'],
        },
      },
    ],
  },

  // EVT O - THE BIG EVENT, SUEZ CRISIS, Oct 1956
  {
    id: 'evt_tripartite_aggression',
    title: 'THE TRIPARTITE AGGRESSION',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1956,
    triggerMonth: 10,
    requiresFlags: ['suez_nationalized'],
    forbidsFlags: ['suez_resisted', 'suez_lost'],
    description: `The tensions that have been rising steadily over the past months have finally culminated in an explosive conclusion: an Israeli force has invaded the Sinai! <br>
In addition to this: the British and French air forces have started bombings over Egypt, obviously aimed to shatter our morale. <br>
Unfortunately, our armed forces were unable to stand up to the tripartite aggression and have been destroyed on all fronts... <br>
The remnants of the army retreated to the now-blocked Suez Canal while the air force was told to withdraw to Sudan and Saudi Arabia to avoid destruction. <br>
Now, the British Royal Marines are heading towards Port Said, a very strategic location on the canal, with the intent of capturing it: it may be time to surrender and acknowledge the military superiority the imperialists have over us. <br>
The future of the nation hangs in the balance: Abdel Hakim Amer is advocating for a surrender, while Salah Salim even urges Nasser to turn himself over to the British in an act of martyrdom!`,
    choices: [
      {
        id: 'never_give_in',
        label: 'We will never give in! (prestige +150)',
        effectsText: [
          'History will tell if you were brave or foolish, prestige +150',
          '(Historical choice)',
        ],
        aftermathTitle: 'EGYPT SHALL FIGHT!',
        aftermathText: `While the Egyptian army may have been broken, the spirit of the Egyptian people shall never die! <br>
After a British bombing raid on Cairo, Nasser himself drove out to the streets to gauge popular opinion on the war. <br>
At first he thought that the British bombs would break the people's morale, but he was reassured by the defiant crowds who chanted "We shall fight, we shall fight!" <br>
The three aggressors do not know just what they are walking into: if they want a fight, we shall give it to them! <br> <br>

---> Your society policy shifts to 'Popular Mobilization' <br>`,
        effects: {
          prestigeDelta: 150,
          popularityDelta: 5,
          societyPolicy: 'popular_mobilization',
          addTraits: ['nerves_of_steel'],
          setFlags: ['suez_resisted'],
        },
      },
      {
        id: 'retreat_from_canal',
        label: 'It is time to retreat from the Canal (prestige -500)',
        effectsText: ['Too bad: you challenged the West and lost!'],
        aftermathTitle: 'THE END OF THE CRISIS',
        aftermathText: `What was left of the Egyptian army withdrew from the Suez Canal, leaving the Royal Marines to claim it. <br>
In a humiliating peace treaty, Britain and France would gain joint ownership over the Canal, and the Israelis took over the Sinai. <br>
This is a death blow to Nasser's popularity which is now in freefall. <br>
We made a gamble, and it didn't pay off: it seems that the old Western empires still have some fight left in them!`,
        effects: {
          prestigeDelta: -500,
          setPopularity: 10,
          setThirdWorld: 10,
          suezIncomeDelta: -5,
          addTraits: ['swaggering', 'discredited', 'suez_occupied', 'sinai_occupied'],
          setFlags: ['suez_lost', 'sinai_occupied_flag', 'suez_occupied_flag'],
        },
      },
    ],
  },

  // EVT P - World Reaction to Suez Crisis, Nov 1956
  {
    id: 'evt_suez_world_reaction',
    title: 'THE WORLD IS ON OUR SIDE',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1956,
    triggerMonth: 11,
    requiresFlags: ['suez_resisted'],
    forbidsFlags: ['suez_world_reaction_done'],
    description: `The British marines are now making landings in Port Said, but our valiant people have managed to stall their advance! <br>
On the international stage, the Suez crisis has been a disaster for the colonial empires: <br>
- In a rare turn of events, the USA actually threatened the colonialists to withdraw by financially pressuring the UK, <br>
- The Soviets also took our side and even threatened to launch rocket attacks on the three invaders, <br>
- The Syrian government blew up an oil pipeline to Europe, massive protests in Pakistan occurred against the British invasion, even the Saudis imposed a total oil embargo on the aggressors, <br>
- Finally, in the UK itself, large anti-war protests are taking place and violent debates in the British parliament have almost degenerated into brawls. <br>
Indeed, we have the support of the first, second, and third worlds against colonialist and imperialist invasion! <br>
The British are in fact debating a ceasefire at this very moment: who knows if they will go through with it?`,
    choices: [
      {
        id: 'world_reaction_check',
        label: 'The end of the imperialists?',
        effectsText: ["Your prestige and Nasser's popularity may influence the British decision"],
        effects: {
          setFlags: ['suez_world_reaction_done'],
          conditionalOutcomeKey: 'suez_world_reaction',
        },
      },
    ],
  },

  {
    id: 'evt_suez_peaceful_end',
    title: 'THE END OF THE SUEZ CRISIS',
    imageVariant: 'briefing',
    requiresFlags: ['suez_peaceful_pending'],
    forbidsFlags: ['suez_won', 'suez_war_started'],
    description: `Facing political and economic pressure from most of the world, the British have declared a ceasefire without consulting France and Israel. <br>
Even though Port Said was close to being overrun, the enemy forces halted their maneuvers and began withdrawals, though the Israelis are trying to stall theirs. <br>
Euphoria sweeps the Arab world and wild celebrations line the streets of Egypt: We have overcome the combined forces of the three invaders! <br>
While the army's performance has been less than satisfactory, the help of Khrushchev and especially Eisenhower was instrumental in getting the aggressors to back down. <br>
It is clear for all to see - this is the beginning of the end for the colonial empires! <br>
---> Prestige +500 <br>
---> Nasser's popularity +20 <br>
---> USA and USSR prestige +100 <br>
---> Stability of Britain and France -1 <br>
---> Israel will occupy the Sinai for a few months <br>
---> DEFCON +1 <br>
Nasser's popularity is skyrocketing across the Arab world! <i> Several countries gain the 'Nasserism' ideological contestation </i>`,
    choices: [
      {
        id: 'suez_peace_ok',
        label: 'Proceed',
        effectsText: ['Prestige +500 · Popularity +20 · USA & USSR Prestige +100 · DEFCON +1'],
        effects: {
          prestigeDelta: 500,
          popularityDelta: 20,
          defconDelta: 1,
          usaPrestigeDelta: 100,
          ussrPrestigeDelta: 100,
          addTraits: ['sinai_occupied'],
          setFlags: ['suez_won', 'suez_peaceful_win'],
          clearFlags: ['suez_peaceful_pending'],
          countryUpdates: [
            { countryId: 'uk', stabilityDelta: -1, hasAlert: false },
            { countryId: 'france', stabilityDelta: -1, hasAlert: false },
            { countryId: 'syria', contestation: 'Nasserism', relationDelta: 15 },
            { countryId: 'iraq', contestation: 'Nasserism', relationDelta: 10 },
            { countryId: 'jordan', contestation: 'Nasserism', relationDelta: 15 },
            { countryId: 'lebanon', contestation: 'Nasserism', relationDelta: 15 },
            { countryId: 'libya', contestation: 'Nasserism', relationDelta: 15 },
          ],
        },
      },
    ],
  },

  {
    id: 'evt_suez_aggression_continues',
    title: 'THE AGGRESSION CONTINUES',
    imageVariant: 'warroom',
    requiresFlags: ['suez_war_pending'],
    forbidsFlags: ['suez_won', 'suez_war_started'],
    description: `The British, French, and Israeli governments have declared their desire to fight on! <br>
Not even the two superpowers' threats can stop their march! <br>
It is time to marshal all available forces for a just war: a war that will end in the invaders being thrown out of Egypt! <br>
---> The Suez Crisis is now a fully-fledged war <br>
---> USA and USSR prestige -100 <br>
---> Stability of Britain and France -1 <br>
---> DEFCON -1 <br>
---> Your foreign policy shifts to 'Aggressive Anti-Imperialism'! <br> <br>

<i> The war will end if either all enemy forces within Egypt are defeated or the UK and France fall into chaos <br>
- The anti-war groups in Britain and France mobilize! ---> Egyptian oppositions appear in the UK and France until the war's end, you may want to utilize them </i>`,
    choices: [
      {
        id: 'suez_war_ok',
        label: 'Proceed',
        effectsText: ['Suez War begins (25 Enemy Coalition Forces inside Egypt)'],
        effects: {
          usaPrestigeDelta: -100,
          ussrPrestigeDelta: -100,
          defconDelta: -1,
          foreignPolicy: 'aggressive_anti_imperialism',
          setFlags: ['suez_war_started'],
          clearFlags: ['suez_war_pending'],
          countryUpdates: [
            { countryId: 'uk', stabilityDelta: -1, opposition: 'EGYPT' },
            { countryId: 'france', stabilityDelta: -1, opposition: 'EGYPT' },
          ],
        },
      },
    ],
  },

  // EVT Q - Port Said Stalingrad, Dec 1956
  {
    id: 'evt_portsaid_stalingrad',
    title: 'STALINGRAD ON THE SUEZ',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1956,
    triggerMonth: 12,
    requiresFlags: ['suez_war_started'],
    forbidsFlags: ['suez_won', 'suez_lost', 'portsaid_peoples_war'],
    description: `The Royal Marines are continuing their assault on Port Said. <br>
Nasser has ordered a 'people's war' to be fought: Egyptian soldiers are to don civilian clothing while guns and grenades are freely handed out to the Egyptian population. <br>
The tactic has been successful thus far: relentless sniping and armed civilians, concealed inside the buildings of the city have significantly slowed down the enemy advance, but the three stooges are sending yet more soldiers to the battlefield. <br>
Port Said shall be our very own Stalingrad: it is here that the invaders will be defeated, for we shall fight to the last Egyptian!`,
    choices: [
      {
        id: 'peoples_war_portsaid',
        label: 'The Suez shall be their downfall! (prestige +50)',
        effectsText: ['The people are rallying behind Nasser!'],
        aftermathTitle: "A PEOPLE'S WAR",
        aftermathText: `This people's war brings the invaders into a conundrum: Who is their enemy? Who is a soldier, and who is a civilian? By blurring the lines between civilians and soldiers, we shall stall their forces and defeat them in a war of attrition. <br>
If the enemy forces aggressively counter us and cause high civilian casualties, they will only spark outrage against the invaders from within and abroad, and persuade more Egyptians to resist occupation. <br>
If the enemy forces cautiously counter us, our partisans can attack with impunity by hiding among non-combatants, and cause high casualties among the invading forces, pressuring them to withdraw. <br>
These tactics are working especially well against the British who do not want to be seen as cold-blooded murderers. <br>
No matter how many more soldiers they send, the invaders have simply walked into a massive trap of their own doing. <br> <br>

---> Enemy soldiers +5 <br>
---> Nasser's popularity +3 <br<
---> Prestige +50`,
        effects: {
          prestigeDelta: 50,
          popularityDelta: 3,
          setFlags: ['portsaid_peoples_war'],
        },
      },
    ],
  },

  // EVT R - Bring in Jordan and Syria, Jan 1957
  {
    id: 'evt_jordan_syria_war',
    title: 'EXPANDING THE WAR?',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1957,
    triggerMonth: 1,
    requiresFlags: ['suez_war_started'],
    forbidsFlags: ['suez_won', 'suez_lost', 'jordan_syria_war_decided'],
    description: `In the early days of the war, Jordan and Syria almost entered the war against Israel; however, a telephone call by Nasser managed to convince the leaders of the two countries not to join. <br>
Now, the situation is very different, and we once again have a chance to get the two countries to declare war against Israel to take pressure off of our front. <br>
Of cours, it is almost certain that once Israel mobilizes, Jordan and Syria will lose and we will have to face an even larger Israeli force when that time comes. <br>
Should we go ahead with this dangerous gamble?`,
    choices: [
      {
        id: 'bring_jordan_syria_in',
        label: "Let's get them into the war",
        effectsText: [
          'Decrease enemy forces by 5 as Jordan and Syria invade Israel, will you be able to beat the coalition in time?',
        ],
        aftermathTitle: 'JORDAN AND SYRIA DECLARE WAR ON ISRAEL!',
        aftermathText: `After the two leaders agreed with Nasser that the Israeli threat must be destroyed, both Jordan and Syria are now invading Israel. <br>
The opening up of a second front in the war has forced Israel to withdraw some of its troops from our front to battle with our two allies. <br>
Jordan and Syria are counting on a quick Israeli defeat and that we can throw out the British and French: the final goal is to kick out the Zionists and divide Palestine between our three countries, though the prospects of this happening are very small. <br>
The two colonial powers, unwilling to escalate the war further, did not join Israel in their fight.`,
        effects: {
          defconDelta: -1,
          thirdWorldDelta: 3,
          setFlags: ['jordan_syria_war_decided', 'jordan_syria_joined_war'],
          countryUpdates: [
            { countryId: 'syria', relationDelta: 45 },
            { countryId: 'jordan', relationDelta: 45 },
          ],
        },
      },
      {
        id: 'no_escalations_suez',
        label: 'A further escalation would not be good for anyone (prestige +50)',
        effectsText: ['We can win this war alone!'],
        aftermathTitle: 'NO ESCALATIONS!',
        aftermathText: `We do not want to escalate this war even further. <br>
Our strategy of people's war is working well: why bring in more allies that may end up being our downfall? <br>
There is no need to worry: we are perfectly capable of defeating the intruders on our own.`,
        effects: {
          prestigeDelta: 50,
          setFlags: ['jordan_syria_war_decided'],
        },
      },
    ],
  },

  // EVT Volunteers for Egypt, Mar 1957
  {
    id: 'evt_suez_volunteers',
    title: 'A VOLUNTEER ARMY FOR EGYPT?',
    imageVariant: 'warroom',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1957,
    triggerMonth: 3,
    requiresFlags: ['suez_war_started'],
    forbidsFlags: ['suez_won', 'suez_lost', 'suez_volunteers_decided'],
    description: `The devastating war along the Suez Canal does not end: the relentless tripartite offensive has ground to a halt against our determined resistance in the ruins of Port Said. <br>
International opinion is outraged at the continued conflict and the communist bloc in particular wants to see the imperialists given a bloody nose. <br>
It is in this situation that the Soviets are planning to send a volunteer army to Egypt (similar to the Chinese one in Korea) to assist our struggle against the enemy. <br>
Not to be outdone, China has announced that it will do the same - 250,000 volunteers have already (reportedly) signed up. <br>
Although we want as many men on the front as possible, we cannot possibly find the means to supply and equip both of these eager armies - we will have to make a decision...`,
    choices: [
      {
        id: 'ussr_volunteers',
        label: 'The Soviet volunteers will lead us to victory! (USSR prestige +50)',
        effectsText: [
          'Third world score decreases extremely sharply, the army will perform better during the Suez war, tension skyrockets - this might lead to the immediate end of the war!',
        ],
        effects: {
          ussrPrestigeDelta: 50,
          setFlags: ['suez_volunteers_decided'],
          conditionalOutcomeKey: 'ussr_suez_volunteers',
        },
      },
      {
        id: 'prc_volunteers',
        label: 'The Chinese volunteers will defeat imperialism as they did before!',
        effectsText: [
          'Third world score increases greatly - the army will perform slightly better during the Suez war, tension increases and relations with China reach the maximum level',
        ],
        aftermathTitle: 'RESIST IMPERIALIST AGGRESSION AND AID EGYPT!',
        aftermathText: `If the Korean experience shows anything, it is that the Chinese have a proven track record in battling imperialism. <br>
It is a new People's Volunteer Army (their transportation facilitated by the Soviets) that disembarks on the banks of Port Said to begin their struggle: the Suez will become the next Yalu. <br>
Although the PVA is less well-equipped than our enemies, their numbers and revolutionary fervor more than make up for any deficiencies. <br>
Once enough forces have arrived, we will soon be able to launch the great counteroffensive of the third world across the Sinai to completly and utterly end the era of imperialism for good!  <br> <br>

---> Third world score +5 <br>
---> The army will perform better during the Suez war <br>
---> Relations with China +6
---> DEFCON -2`,
        effects: {
          thirdWorldDelta: 5,
          militaryDelta: 1,
          defconDelta: -2,
          setFlags: ['suez_volunteers_decided', 'prc_volunteers_active'],
          countryUpdates: [{ countryId: 'china', relationDelta: 90 }],
        },
      },
      {
        id: 'stand_alone_suez',
        label: 'Egypt can stand on its own! (prestige +100)',
        effectsText: ['These are big words - can you back them up?'],
        aftermathTitle: 'A VOLUNTEER ARMY FOR EGYPT?',
        aftermathText: `The help is very appreciated, but the front is doing fine without a massive injection of foreign volunteers that would only spike world tensions even further...`,
        effects: {
          prestigeDelta: 100,
          setFlags: ['suez_volunteers_decided'],
        },
      },
    ],
  },

  {
    id: 'evt_ussr_volunteers_group',
    title: 'THE SOVIET VOLUNTEER GROUP',
    imageVariant: 'warroom',
    requiresFlags: ['ussr_volunteers_fight_pending'],
    forbidsFlags: ['suez_won'],
    description: `The first Soviet volunteer units have arrived and were immediately sent to the front. <br>
With state-of-the-art weaponry, their presence will be a great boost in the defense of Port Said and our eventual counterattacks. <br>
Soviet pilots, operating under our command, have already claimed numerous kills! <br>
The UN is completely paralyzed as the West enters the throes of hysteria - many feel that this is one more step towards the beginning of a nuclear war. <br>
However, despite all odds, the invaders have decided to press onward in their suicidal colonial campaign for the Suez... <br> <br>

---> Third world score -12 <br>
---> The army will perform much better during the Suez war <br>
---> Your foreign policy shifts to 'Pro-Soviet Alignment' <br>
---> Tension is at the highest level and Soviet relations with the Western bloc are crashing`,
    choices: [
      {
        id: 'ussr_group_ok',
        label: 'Proceed',
        effectsText: ["Foreign policy shifts to 'Pro-Soviet Alignment' · Army competence +2"],
        effects: {
          thirdWorldDelta: -12,
          militaryDelta: 2,
          defconDelta: -2,
          foreignPolicy: 'pro_soviet',
          setFlags: ['ussr_volunteers_active'],
          clearFlags: ['ussr_volunteers_fight_pending'],
        },
      },
    ],
  },

  {
    id: 'evt_ussr_volunteers_triad_gives_up',
    title: 'THE TRIAD GAVE UP!',
    imageVariant: 'warroom',
    requiresFlags: ['ussr_volunteers_win_pending'],
    forbidsFlags: ['suez_won'],
    description: `Faced with the Soviet threats about to become reality, the three stooges hurriedly declared a ceasefire just before the first volunteers arrived. <br>
It seems that a measure of sanity still prevails in the halls of power of Tel-Aviv, Paris, and London. <br>
The Suez Crisis has been brought to a conclusion, but have we really won? The Soviet position in the Middle East has never been greater and many in the Arab world hail Khrushchev, not Nasser, as Egypt's defender... <br> <br>

---> End of the Suez crisis <br.
---> Prestige +100, popularity +10 <br>
---> DEFCON 2 <br>
---> Third world score -15 <br>
---> Your foreign policy shifts to 'Pro-Soviet Alignment' <br>
---> Soviet prestige +500, Soviet relations increase with several Middle Eastern countries`,
    choices: [
      {
        id: 'ussr_triad_ok',
        label: 'Proceed',
        effectsText: ['End of Suez crisis · Prestige +100 · Popularity +10 · USSR Prestige +500'],
        effects: {
          prestigeDelta: 100,
          popularityDelta: 10,
          setThirdWorld: -10,
          ussrPrestigeDelta: 500,
          foreignPolicy: 'pro_soviet',
          setFlags: ['suez_won', 'suez_ussr_saved'],
          clearFlags: ['suez_war_started', 'ussr_volunteers_win_pending'],
          countryUpdates: [
            { countryId: 'syria', relationWithUSSRDelta: 15 },
            { countryId: 'jordan', relationWithUSSRDelta: 15 },
            { countryId: 'saudi', relationWithUSSRDelta: 15 },
            { countryId: 'north_yemen', relationWithUSSRDelta: 15 },
            { countryId: 'libya', relationWithUSSRDelta: 15 },
            { countryId: 'tunisia', relationWithUSSRDelta: 15 },
            { countryId: 'uk', opposition: null },
            { countryId: 'france', opposition: null },
          ],
        },
      },
    ],
  },

  // EVT S - Egyptian Victory, Untimed
  {
    id: 'evt_suez_victory',
    title: 'A VICTORY AT THE SUEZ!',
    imageVariant: 'warroom',
    requiresFlags: ['suez_military_victory_ready'],
    forbidsFlags: ['suez_won'],
    description: `We have achieved the impossible! <br>
The proud and dedicated Egyptian people have, through determination and bravery, driven not only Israel but two colonial empires out of the Suez and Sinai and into the sea! <br>
In a twist of destiny, the IDF is now facing the fate of the Biblical Pharaoh's army, and this time the waters are not parting for them. <br>
Euphoria sweeps throught the Arab and Third Worlds; thanking Allah for this miracle and praising the strength of the Egyptian people. Even in Saudi Arabia people are celebrating in the streets, and in their great joy the Islamist clerics have taken a much more gentle tone on us, if only for this moment in the light at this sign of Allah's favor. <br>
Inspired by our example of defiance, all across the decrepit empires of France and Britain, their oppressed inhabitants are rising up, keen to give the death blow to the colonialists. <br>
Any invader shall now think twice before touching Egypt.`,
    choices: [
      {
        id: 'nothing_stops_arabs',
        label: 'Nothing can stop the Arab people! (prestige +1500)',
        effectsText: ['You have just won a major war against the UK, France, and Israel combined!'],
        aftermathTitle: 'A VICTORY AT THE SUEZ!',
        aftermathText: `Where is colonialism and tyranny now? <br>
The story of Port Said shall repeat itself across the nations of the world! <br> <br>

---> Prestige +1500 <br>
---> Nasser's popularity +30 <br>
---> Third World Score +10 <br>
---> Stability of Britain and France -2 and colonial rebels, inspired by Nasser's example, rise up all across the colonies of the two countries <br>
---> Stability of Israel -3 <br>
---> Relations improve will all Arab countries <br>
---> Your army will be much more effective <br>
Nasser's popularity is skyrocketing across the Arab world! <i> Several countries gain the 'Nasserism' ideological contestation </i>`,
        effects: {
          prestigeDelta: 1500,
          popularityDelta: 30,
          thirdWorldDelta: 10,
          militaryDelta: 2,
          addTraits: ['anti_imperialist_beacon'],
          setFlags: ['suez_won', 'suez_military_won'],
          clearFlags: ['suez_war_started', 'suez_military_victory_ready'],
          countryUpdates: [
            { countryId: 'uk', stabilityDelta: -2, opposition: null, hasAlert: false },
            { countryId: 'france', stabilityDelta: -2, opposition: null, hasAlert: false },
            { countryId: 'israel', stabilityDelta: -3 },
            { countryId: 'syria', contestation: 'Nasserism', relationDelta: 20 },
            { countryId: 'iraq', contestation: 'Nasserism', relationDelta: 15 },
            { countryId: 'jordan', contestation: 'Nasserism', relationDelta: 20 },
            { countryId: 'lebanon', contestation: 'Nasserism', relationDelta: 20 },
            { countryId: 'libya', contestation: 'Nasserism', relationDelta: 20 },
          ],
          triggerNextEventId: 'evt_invade_israel',
        },
      },
    ],
  },

  // POST-SUEZ WAR EVENTS
  {
    id: 'evt_invade_israel',
    title: 'AN INVASION OF ISRAEL?',
    imageVariant: 'warroom',
    requiresFlags: ['suez_military_won'],
    forbidsFlags: ['post_suez_israel_decided'],
    description: `The Israeli army has been totally defeated: kicked out of the Sinai; the organization and morale of their armed forces are in a sorry state. <br>
It may be time to seize the advantage and start a counterinvasion of Israel to wipe out the threat at our eastern border. <br>
We have already given them a beating when we foiled their invasion: if we do choose to invade, we will likely be facing no significant resistance. <br>
However, this bold action could shatter the already tenuous relations between us and the superpowers.`,
    choices: [
      {
        id: 'continue_into_israel',
        label: "Let's continue our victory into Israel! (-$25 and prestige +150)",
        cost: 25,
        effectsText: [
          'A bold move that will pay off among the Arabs but will do you no favor with the superpowers',
        ],
        aftermathTitle: 'AN INVASION OF ISRAEL',
        aftermathText: `This morning, a large amount of Egyptian divisions crossed the border into Israel to destroy the Zionist threat. <br>
Given the almost total destruction of Israeli forces in their incursion into the Sinai, we expected them to rapidly fall apart in the face of our invasion. <br>
However, they have instead rallied around the flag: they are determined to reject annihilation and we are facing increasingly steadfast resistance the farther our armies advance. <br>
It is becoming clear that this will be a long and hard struggle. <br>
Overseas, relations with the two superpowers, especially the USA, have declined precipitously: how will they react?`,
        effects: {
          budgetDelta: -25,
          prestigeDelta: 150,
          thirdWorldDelta: 2,
          defconDelta: -1,
          setFlags: ['post_suez_israel_decided', 'invaded_israel_1957'],
          countryUpdates: [
            {
              countryId: 'israel',
              armedForcesDelta: 5,
              prestigeValueDelta: 10,
              relationDelta: -45,
            },
            { countryId: 'usa', relationDelta: -35 },
          ],
          triggerNextEventId: 'evt_america_economic_war',
        },
      },
      {
        id: 'quit_while_ahead',
        label: 'We can quit while we are ahead',
        effectsText: ['You may have missed out on a great opportunity to wipe our enemies off the map'],
        aftermathTitle: 'AN INVASION OF ISRAEL?',
        aftermathText: `We will not let ourselves be entertained by foolish dreams. <br>
Attacking Israel would provoke the two superpowers in a way that is not beneficial for us. <br>
It is best to rest on our laurels and let the Arabs celebrate: after all, we have already expelled the three invaders from our lands, did we not?`,
        effects: {
          setFlags: ['post_suez_israel_decided'],
        },
      },
    ],
  },

  {
    id: 'evt_america_economic_war',
    title: 'ECONOMIC WAR!',
    imageVariant: 'oil',
    requiresFlags: ['invaded_israel_1957'],
    forbidsFlags: ['us_economic_war_done'],
    description: `Disaster! <br>
In what President Eisenhower has called a 'unprecedented aggression on the Jewish state on the part of Egypt', the Americans have now enacted economic sanctions on us! <br>
This is a full-scale economic war against us by the imperialists and it seems to be working: the value of the Egyptian pound is falling sharply, which left unchecked could lead to currency collapse and a serious economic crisis.  <br>
The USA is also funneling large amounts of arms to the Israelis, obviously with the aim to disrupt our retaking of rightful Arab lands. <br>
We may have gotten more than we bargained for in this war...`,
    choices: [
      {
        id: 'us_economic_war_ok',
        label: 'The imperialists strike back! (-$5/turn)',
        effectsText: ['Do you still think you made the right choice?'],
        aftermathTitle: 'ECONOMIC WAR!',
        aftermathText: `--> Budget -$5 <br>
--> Economic development -20 <br>
--> Third world score +2 <br>
--> Israeli prestige points value +5 <br>
--> The USA will start funding Israel`,
        effects: {
          baseIncomeDelta: -5,
          developmentDelta: -20,
          thirdWorldDelta: 2,
          setFlags: ['us_economic_war_done', 'us_economic_war_active'],
          countryUpdates: [{ countryId: 'israel', prestigeValueDelta: 5 }],
          triggerNextEventId: 'evt_egypt_israel_win',
        },
      },
    ],
  },

  {
    id: 'evt_egypt_israel_win',
    title: 'THE DEFEAT OF ISRAEL',
    imageVariant: 'warroom',
    requiresFlags: ['us_economic_war_done'],
    forbidsFlags: ['israel_defeated_1957', 'israel_expelled_us_1957'],
    description: `<b>Victory! </b> <br>
The Egyptian flag hangs over Jerusalem and Tel Aviv: we have expelled the Zionist menace! <br>
The great celebrations across the Arab homeland at the expulsion of the invaders have now turned into uncontrolled euphoria: Nasser has managed to defeat the greatest threat to the Arabs! <br>
From the retaking of the Suez, to the banishment of the imperialists, to the defeat of Israel, it seems that the Nasser's victories only continue! <br>
Unfortunately, a slight damper hangs over the celebrations: the American sanctions are still on Egypt, and the currency is still losing value. With the war over, we must find a way to stabilize the situation, even if it means making deals with devils...`,
    choices: [
      {
        id: 'three_cheers_nasser_israel',
        label: 'Three cheers for Nasser! (prestige +500)',
        effectsText: ['Congratulations!'],
        aftermathTitle: 'THE DEFEAT OF ISRAEL',
        aftermathText: `---> Prestige +500 <br>
---> Nasser's popularity +25 <br>
---> Palestine becomes an Egyptian military administration <br>
---> Your army will be more effective <br>
---> DEFCON +1`,
        effects: {
          prestigeDelta: 500,
          popularityDelta: 25,
          militaryDelta: 1,
          defconDelta: 1,
          setFlags: ['israel_defeated_1957', 'palestine_military_admin'],
          countryUpdates: [
            {
              countryId: 'israel',
              name: 'Palestine',
              flag: '🇵🇸',
              bloc: 'PLAYER',
              government: 'Dictatorship',
              inEgyptSphere: true,
              isProtectorate: true,
              relationDelta: 100,
            },
          ],
          triggerNextEventId: 'evt_second_shoah',
        },
      },
    ],
  },

  {
    id: 'evt_second_shoah',
    title: 'THE SECOND SHOAH',
    imageVariant: 'warroom',
    requiresFlags: ['israel_defeated_1957'],
    forbidsFlags: ['second_shoah_done'],
    description: `Bloodshed is rampant once more in the Holy Land. <br>
The Egyptian retaking of Palestine has resulted in significant ethnic violence in the region between Jews and Arabs. Massacres and lynchings of Jews are common and not even the army can restore order: some of them are even joining the mobs. <br>
An angry mob just descended on Tel Aviv and violently forced Jews out of their homes; lootings and burnings are now a frequent sight as anarchy prevails in the major cities. <br>
Nasser has tried to calm down the violence and is urging for order, but his people, carried away in their hate of Israel and their nationalism, are not listening. <br>
It seems the chaos will only end when every single Jew is out of Palestine.`,
    choices: [
      {
        id: 'everybody_calm_down',
        label: 'Everybody CALM DOWN! (-$5/prestige -600)',
        cost: 5,
        effectsText: ['You have just created a monster'],
        aftermathTitle: 'THE SECOND SHOAH',
        aftermathText: `Elite army units are now attempting to restrain the Arab mobs and stabilize the situation in the area. <br>
The scale of the mass killings is vast: around 100 to 600 thousand deaths, a significant part of Israel's population, in only a few months. <br>
Mass exodus and emigration has taken place among the surviving Jews: a large amount going to Europe and the USA, though some are moving as far as South America or the USSR. <br>
Those that remain are determined not to be slaughtered and take up arms in the northern highlands against the 'Arab Captivity': we will have a tough time rooting out those rebels. <br>
Shock has gripped the world: comparisons are made to the Holocaust and Nasser is once again being painted as the new Hitler. <br>
To the Israelis, the Holy Land has truly fallen once more. <br> <br>

<i>Note: I do NOT want a 'genocide simulator' or a gamification of ethnic cleansing, but there must be a reminder that the fall of Israel will not be a happy event</i>`,
        effects: {
          budgetDelta: -5,
          prestigeDelta: -600,
          setFlags: ['second_shoah_done', 'you_know_what_you_did'],
          countryUpdates: [
            {
              countryId: 'israel',
              armedForcesDelta: 5,
              guerrillas: [
                {
                  id: 'irgun_reborn',
                  name: "Hā-ʾIrgun Ha-Tzvaʾī Ha-Leūmī b-Ērētz Yiśrāʾel",
                  flag: '🇮🇱',
                  strength: 3,
                  maxStrength: 6,
                  alignment: 'Separatist',
                  relationWithEgypt: -100,
                  relationWithUSA: 40,
                  relationWithUSSR: 0,
                  traits: ['Ethnic', 'Popular Support', 'Charismatic Leader', 'Sanctuary', 'Fanaticism'],
                },
              ],
            },
            { countryId: 'west_germany', relationDelta: -90 },
            { countryId: 'usa', relationDelta: -40 },
            { countryId: 'uk', relationDelta: -40 },
            { countryId: 'france', relationDelta: -40 },
          ],
          triggerNextEventId: 'evt_soviet_offer',
        },
      },
    ],
  },

  {
    id: 'evt_soviet_offer',
    title: "AN OFFER WE CAN'T REFUSE?",
    imageVariant: 'briefing',
    requiresFlags: ['us_economic_war_active'],
    forbidsFlags: ['soviet_offer_decided'],
    description: `The Soviets have offered to keep our currency stable and to help our economy get back on its feet... for a price: <br>
A Soviet naval base on the Suez, as well as a guarantee of free circulation of Soviet ships through the Canal! <br>
Though Nasser is hostile to communism, what the Soviets are offering is beneficial to Egypt and its people, but this means trading one occupier for another. <br>
We will have to think long and hard about it before we make a decision.`,
    choices: [
      {
        id: 'accept_soviet_offer',
        label: "Let's take the offer, we have nothing to lose anyway (prestige -150 and +$5/turn)",
        effectsText: ['A lot of things will change for us'],
        aftermathTitle: 'SOVIETS ON THE SUEZ',
        aftermathText: `With a heavy heart, Nasser has accepted the Soviet offers. <br>
The Red Navy is now setting up shop on their new naval base at Port Said and soldiers from the Red Army are brought in to start construction of the military base. <br>
As the Soviets arrive, they are booed and jeered by the Egyptian population, though anti-riot police have made sure that no further escalations are made. <br>
Opinion of Nasser, in Egypt and indeed the Arabic and Third Worlds is falling rapidly as the Soviet economic aid arrives, and as the USSR and the Eastern Bloc airs propaganda portraying Nasser as a 'great socialist hero'. <br>
Only a short time after the British were forced out, another imperialist nation now calls the Suez Canal their home. <br> <br>

--> Improvement of relations with several Eastern Bloc countries <br>
--> Your Third World score is set to -10 (you are now fully committed to one of the superpowers!) <br>
--> The USSR will no longer stick its nose into your affairs, no matter how high the Third World score gets <br>
--> Your foreign policy shifts to 'Pro-Soviet Alignment' <br>
--> Nasser's popularity -25, prestige -150, you gain +$5/turn as a result of the Soviet aid`,
        effects: {
          prestigeDelta: -150,
          popularityDelta: -25,
          arabAidDelta: 5,
          setThirdWorld: -10,
          foreignPolicy: 'pro_soviet',
          addTraits: ['soviet_base'],
          setFlags: ['soviet_offer_decided', 'soviet_bases_egypt'],
          clearFlags: ['us_economic_war_active'],
          countryUpdates: [
            { countryId: 'ussr', relationDelta: 30 },
            { countryId: 'poland', relationDelta: 20 },
            { countryId: 'romania', relationDelta: 20 },
          ],
        },
      },
      {
        id: 'reject_soviet_offer',
        label: 'We reject imperialism in all forms! (prestige +50)',
        effectsText: ['We prefer a hell ran by Egyptians over a heaven ran by the imperialists'],
        aftermathTitle: 'EGYPT WILL STAY INDEPENDENT',
        aftermathText: `Despite their claims to be anti-imperialist, the Soviets have really shown their true face here. <br>
The Egyptians will not let another imperialist nation play politics with them. <br>`,
        effects: {
          thirdWorldDelta: 2,
          prestigeDelta: 50,
          setFlags: ['soviet_offer_decided', 'soviet_offer_rejected'],
          triggerNextEventId: 'evt_american_offer',
        },
      },
    ],
  },

  {
    id: 'evt_american_offer',
    title: "AN OFFER WE CAN'T REFUSE?",
    imageVariant: 'briefing',
    requiresFlags: ['soviet_offer_rejected', 'israel_defeated_1957'],
    forbidsFlags: ['american_offer_decided'],
    description: `Noting our refusal to humor the Soviet intentions of a naval base on the Suez, the USA is re-evaluating their relationship with us, including their prolonged sanctions. <br>
Their offer is simple: an end to the economic warfare, in exchange for pulling out of Israel. <br>
Even more difficult to swallow is the provision that the Israelis are to gain nuclear weaponry as a means of protection against further invasion. <br>
There is no doubt that the Egyptian and Arab public will not accept the return of a nuclearized Israel, and above all bending over to the Americans. <br>
However, the prospect of economic recovery is very tempting: should we accept it?`,
    choices: [
      {
        id: 'accept_american_offer',
        label: "Let's agree to bring back Israel in exchange for the end of sanctions (prestige -200 and +$5/turn)",
        effectsText: ['Israel and the money both come back, but your prestige and popularity may not'],
        aftermathTitle: 'THE RETURN OF ISRAEL',
        aftermathText: `With a heavy heart, Nasser accepted the American offers. <br>
The Jews are now returning to their Holy Land and this time, they are protected by American nuclear arms! <br>
To the Egyptian people, Nasser has betrayed his countrymen and fellow Arabs by bowing to American demands, just for the end of sanctions. <br>
Many brave sons were martyred in the war for Palestine: this is a total slap in the face to the military. <br>
Maybe the Egyptian currency is no longer falling, but Nasser has traded away something much larger: the hopes and trust of his people. <br> <br>

--> Israel returns - it now has nuclear weapons! <br>
--> You will never be able to improve relations with Israel again <br>
--> DEFCON +1 <br>
--> Return of the American money: +$5/turn! <br>
--> Third world score -10, prestige -150, and Nasser's popularity -50`,
        effects: {
          prestigeDelta: -150,
          popularityDelta: -50,
          setThirdWorld: -10,
          arabAidDelta: 5,
          defconDelta: 1,
          setFlags: ['american_offer_decided', 'israel_nukes_revealed'],
          clearFlags: ['israel_defeated_1957', 'us_economic_war_active'],
          countryUpdates: [
            {
              countryId: 'israel',
              name: 'Israel',
              flag: '🇮🇱',
              bloc: 'USA_SPHERE',
              government: 'Democracy',
              inEgyptSphere: false,
              isProtectorate: false,
              guerrillas: [],
              addTraits: ['Nuclear Power'],
            },
          ],
        },
      },
      {
        id: 'reject_american_offer',
        label: 'These terms will have to be rejected (prestige +50)',
        effectsText: ['This may just be your last chance for the economy to recover'],
        aftermathTitle: 'AN OFFER WE CAN REFUSE',
        aftermathText: `We fought hard and paid a price in blood for the Holy Land: we will not let the Americans take that away. <br>
The Egyptians will not let another imperialist nation play politics with them. <br>
Instead of the ridiculous terms offered by the USA, we shall pursue a series of mutually beneficial trade agreements with the Third World nations that have also refused to bow to the superpowers. <br> <br>

---> Your foreign policy shifts to 'Aggressive Anti-Imperialism' <br>`,
        effects: {
          thirdWorldDelta: 2,
          prestigeDelta: 50,
          foreignPolicy: 'aggressive_anti_imperialism',
          setFlags: ['american_offer_decided', 'american_offer_rejected'],
          triggerNextEventId: 'evt_china_deal',
        },
      },
    ],
  },

  {
    id: 'evt_china_deal',
    title: 'CHINESE AID TO EGYPT',
    imageVariant: 'briefing',
    requiresFlags: ['american_offer_rejected'],
    minThirdWorld: 6,
    forbidsFlags: ['china_aid_active'],
    description: `Good news has finally come for our long-suffering economy: the Chinese have agreed to provide economic aid! <br>
Our efforts to pursue agreements with the nations of the Third World has paid off and in a productive meeting with Zhou Enlai, China has agreed to give us $250 million annually in economic aid to help rebuild our economy after the American schemes. <br>
We can finally secure the funding we need for the construction of the Aswan Dam, as well as stabilize the economic situation. <br>
However, there is an unstated agreement between all parties involved that if ever Egypt starts shifting towards the superpowers, we will find ourselves cut off... <br> <br>

--> Third World score +2 <br>
--> Relations with China +2 <br>
--> You gain +$5/turn <br>
--> If ever Third World score drops below 0, <b> all economic aid will cease! </b>`,
    choices: [
      {
        id: 'accept_china_deal',
        label: 'Proceed',
        effectsText: ['Third World Score +2 · China Relations +2 · +$5/turn'],
        effects: {
          thirdWorldDelta: 2,
          arabAidDelta: 5,
          setFlags: ['china_aid_active'],
          clearFlags: ['us_economic_war_active'],
          countryUpdates: [{ countryId: 'china', relationDelta: 30 }],
        },
      },
    ],
  },

  // EVT T - Eisenhower Doctrine, Jan 1957
  {
    id: 'evt_eisenhower_doctrine',
    title: 'THE EISENHOWER DOCTRINE',
    imageVariant: 'briefing',
    scenarioIds: ['arab_dreams_1954', 'mirages_1955'],
    triggerYear: 1957,
    triggerMonth: 1,
    forbidsFlags: ['eisenhower_doctrine_done'],
    description: `American president Dwight Eisenhower just outlined his plans for the Middle East. <br>
The Eisenhower doctrine is a pledge to protect any and all countries in the region from communism and its agents: if a country asks for aid from America, then they shall receive it. <br>
However, it is clear to most Arabs that this is a transparent ploy to combat us and our brand of pan-Arab nationalism. <br>
While their people remain supportive of us, the governments of Lebanon, Iraq, Saudi Arabia, and Jordan have joined the Americans in the West's new attempt to assert themselves over the Middle East. <br>
To the Americans and their stooges, we are simply one of communism's agents and must be combatted at all costs.`,
    choices: [
      {
        id: 'more_imperialists',
        label: 'More imperialists to deal with',
        effectsText: ['Several Middle Eastern countries join the American sphere of influence'],
        aftermathTitle: 'THE EISENHOWER DOCTRINE',
        aftermathText: `"The genius of the Americans is that they never make clear-cut stupid moves, only complicated stupid moves which make the rest of us wonder at the possibility that we might be missing something." <br> <br>

- Gamal Abdel Nasser <br> <br>

Open US support to Islamic groups is already beginning, and it seems that the once-warm relations between our two states are now coming to an end. <br> <br>

---> Saudi Arabia, Lebanon, Iraq, and Jordan join the US sphere of influence <br>
---> Deterioration of Egyptian relations with those nations <br>
---> Third world score +2`,
        effects: {
          thirdWorldDelta: 2,
          setFlags: ['eisenhower_doctrine_done'],
          countryUpdates: [
            { countryId: 'saudi', bloc: 'USA_SPHERE', relationDelta: -25 },
            { countryId: 'lebanon', bloc: 'USA_SPHERE', relationDelta: -25 },
            { countryId: 'iraq', bloc: 'USA_SPHERE', relationDelta: -25 },
            { countryId: 'jordan', bloc: 'USA_SPHERE', relationDelta: -25 },
          ],
        },
      },
    ],
  },
];
