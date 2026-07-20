const SITE = {
  title: "SYRIAN CIVIL WAR",
  subtitle: "The Conflict That Redrew the Middle East",
  year: "2011 — Present",
  tagline: "From local uprising to international proxy war. Over 500,000 dead. 12 million displaced. A generation lost.",
  heroCaption: "Syrian Civil War — A visual investigation"
};

const TIMELINE = [
  {
    year: "2011",
    date: "March 15",
    title: "The Spark: Daraa Protests",
    description: "Peaceful demonstrations erupt in Daraa after the arrest and torture of teenagers who painted anti-regime graffiti. Security forces open fire, killing several protesters. The slogan 'The people want the fall of the regime' spreads across Syria.",
    significance: "Marked the transition from the Arab Spring's hopeful beginnings to armed conflict.",
    image: "images/montage-syrian-war.jpg",
    phase: "uprising"
  },
  {
    year: "2011",
    date: "July 29",
    title: "Free Syrian Army Forms",
    description: "Defecting military officers announce the Free Syrian Army (FSA) in Turkey, vowing to overthrow Assad by force. Opposition fragments into hundreds of armed groups with competing agendas.",
    significance: "The militarisation of the opposition fractured the revolution and complicated international engagement.",
    image: null,
    phase: "uprising"
  },
  {
    year: "2012",
    date: "February 3",
    title: "Battle of Homs",
    description: "The siege of Homs becomes the defining urban battle of the early war. The Baba Amr district is devastated by months of artillery bombardment. The battle demonstrates the regime's willingness to destroy entire neighbourhoods to retain control.",
    significance: "Established the pattern of siege warfare and urban destruction that would define the conflict.",
    image: "images/aleppo-2017.jpg",
    phase: "escalation"
  },
  {
    year: "2013",
    date: "August 21",
    title: "Ghouta Chemical Attack",
    description: "Sarin nerve agent rockets strike opposition-held suburbs of Damascus during sleep. Over 1,400 civilians are killed, including more than 400 children. President Obama had previously declared chemical weapons use a 'red line'.",
    significance: "The failure to enforce the red line became a paradigmatic case of credibility collapse in international deterrence.",
    image: "images/ghouta-chemical.jpg",
    phase: "escalation"
  },
  {
    year: "2013",
    date: "September 14",
    title: "US-Russia Chemical Deal",
    description: "Under Russian mediation, Syria agrees to join the Chemical Weapons Convention and surrender its chemical arsenal. The deal averts US military strikes but does not end chemical attacks — chlorine barrel bombs continue.",
    significance: "Demonstrated the limits of diplomacy when verification mechanisms lack enforcement power.",
    image: "images/damascus-chemical-map.jpg",
    phase: "escalation"
  },
  {
    year: "2014",
    date: "June 29",
    title: "ISIS Declares Caliphate",
    description: "The Islamic State captures Mosul and declares a caliphate spanning Iraq and Syria. Abu Bakr al-Baghdadi proclaims himself caliph. ISIS's brutal territorial expansion layers a counter-terrorism dimension onto the civil war.",
    significance: "Reoriented international attention from Assad's crimes to the fight against ISIS, paradoxically strengthening the regime's position.",
    image: null,
    phase: "fragmentation"
  },
  {
    year: "2014",
    date: "September",
    title: "US-Led Coalition Forms",
    description: "The US, UK, France, and Arab allies begin airstrikes against ISIS in Syria. The coalition partners with the Kurdish YPG, creating the Syrian Democratic Forces (SDF). Two separate wars — anti-ISIS and anti-Assad — now run in parallel.",
    significance: "Internationalised the conflict further while creating competing zones of foreign military presence.",
    image: "images/kurdish-ypg.jpg",
    phase: "fragmentation"
  },
  {
    year: "2015",
    date: "September 30",
    title: "Russia Intervenes",
    description: "Russian warplanes begin airstrikes in Syria, initially targeting Western-backed opposition groups rather than ISIS. Russia deploys advanced air defence systems, naval assets, and ground advisors. The Assad regime is saved from collapse.",
    significance: "The single most decisive turning point. Russian intervention demonstrated that great-power backing could override popular uprisings.",
    image: "images/russia-su25-latakia.jpg",
    phase: "intervention"
  },
  {
    year: "2016",
    date: "December 22",
    title: "Fall of Aleppo",
    description: "After a devastating siege and Russian-backed offensive, eastern Aleppo falls to regime forces. The evacuation of civilians from rebel-held areas is accompanied by reports of mass executions. The battle marks the beginning of the end for the armed opposition.",
    significance: "Aleppo's fall proved that military victory was possible with Russian and Iranian support, shifting the diplomatic calculus.",
    image: "images/aleppo-2017.jpg",
    phase: "intervention"
  },
  {
    year: "2017",
    date: "October 17",
    title: "Fall of Raqqa",
    description: "The SDF captures Raqqa, ending ISIS's self-declared capital. The city is left in ruins after months of US-led coalition airstrikes and ground fighting. The SDF emerges as a de facto governing authority in northeastern Syria.",
    significance: "Marked the collapse of ISIS territorial control but created a new geopolitical question: what happens to Kurdish-held territory?",
    image: "images/raqqa-flags.jpg",
    phase: "intervention"
  },
  {
    year: "2018",
    date: "April 14",
    title: "US, UK, France Strike Chemical Sites",
    description: "The US, UK, and France launch coordinated airstrikes against Syrian chemical weapons facilities in response to the Douma chemical attack. Russia is warned but not targeted. The strikes are limited and do not alter the conflict's trajectory.",
    significance: "Demonstrated that even direct military strikes could not reverse the regime's strategic advantage.",
    image: null,
    phase: "stalemate"
  },
  {
    year: "2019",
    date: "October 9",
    title: "Turkish Incursion into Northeast Syria",
    description: "Turkey launches Operation Peace Spring against Kurdish YPG forces in northeastern Syria following US troop withdrawal. The incursion displaces hundreds of thousands and is condemned as a betrayal of the SDF, which had borne the ground-war burden against ISIS.",
    significance: "Exposed the fragility of the anti-ISIS coalition and the vulnerability of Kurdish aspirations for autonomy.",
    image: "images/kurdish-ypg.jpg",
    phase: "stalemate"
  },
  {
    year: "2020",
    date: "March 5",
    title: "Idlib Ceasefire (Turkey-Russia)",
    description: "A ceasefire agreement is reached between Turkey and Russia in Idlib, halting a regime offensive that had displaced nearly a million people. The agreement creates a demilitarised zone but leaves the fundamental conflict unresolved.",
    significance: "Illustrated how external powers could manage the conflict without resolving it.",
    image: null,
    phase: "stalemate"
  },
  {
    year: "2024",
    date: "December 8",
    title: "Fall of Damascus",
    description: "A rapid rebel offensive led by Hayat Tahrir al-Sham (HTS) sweeps through southern Syria. Assad flees to Russia. Damascus falls without major resistance. After 54 years of Assad family rule, the regime collapses in a matter of weeks.",
    significance: "The end of the Assad era — but the question of Syria's future remains profoundly uncertain.",
    image: "images/montage-syrian-war.jpg",
    phase: "collapse"
  }
];

const ACTORS = [
  {
    id: "assad",
    name: "Bashar al-Assad",
    role: "President of Syria",
    affiliation: "Syrian Government",
    description: "Inherited power from his father Hafez in 2000. Responded to peaceful protests with lethal force, escalating a domestic uprising into a multi-sided civil war. Survived through Russian and Iranian military support.",
    theory: "Realism — exemplifies how sovereignty acts as a shield against international intervention",
    image: "images/aleppo-2017.jpg",
    side: "regime"
  },
  {
    id: "putin",
    name: "Vladimir Putin",
    role: "President of Russia",
    affiliation: "Russian Federation",
    description: "Ordered direct military intervention in September 2015, saving the Assad regime from collapse. Russia used Syria as a geopolitical arena to demonstrate its capacity for power projection and to challenge US influence in the Middle East.",
    theory: "Realism — prioritised strategic interests over humanitarian concerns",
    image: "images/russia-su25-latakia.jpg",
    side: "regime"
  },
  {
    id: "kobane",
    name: "Kurdish YPG/SDF",
    role: "Kurdish Militia / Syrian Democratic Forces",
    affiliation: "Autonomous Administration of North and East Syria",
    description: "The Kurdish People's Protection Units (YPG) and their Arab-led coalition, the SDF, became the West's primary ground partner against ISIS. They established a de facto autonomous region in northeastern Syria.",
    theory: "Constructivism — Kurdish identity and self-determination drove state-building in a stateless context",
    image: "images/kurdish-ypg.jpg",
    side: "opposition"
  },
  {
    id: "isis",
    name: "Islamic State (ISIS)",
    role: "Jihadist Insurgent Group",
    affiliation: "Self-declared Caliphate",
    description: "Exploited the chaos of the Syrian civil war to seize territory across Iraq and Syria. Its declaration of a caliphate in 2014 fundamentally altered the conflict's dynamics, drawing international military intervention and complicating opposition dynamics.",
    theory: "Constructivism — the power of ideological narrative to mobilise transnational violence",
    image: "images/montage-syrian-war.jpg",
    side: "jihadist"
  },
  {
    id: "obama",
    name: "Barack Obama",
    role: "President of the United States",
    affiliation: "United States",
    description: "Declared chemical weapons use a 'red line' in 2012. When the Ghouta attack occurred in 2013, Obama opted for a diplomatic solution rather than military strikes. The decision is widely seen as a credibility failure.",
    theory: "Liberalism — the tension between norms-based foreign policy and realpolitik restraint",
    image: "images/damascus-chemical-map.jpg",
    side: "international"
  },
  {
    id: "erdogan",
    name: "Recep Tayyip Erdoğan",
    role: "President of Turkey",
    affiliation: "Republic of Turkey",
    description: "Initially supported the Syrian opposition, then launched multiple military incursions against Kurdish YPG forces. Turkey's strategic reorientation — from opposing Assad to opposing Kurdish autonomy — demonstrated the conflict's capacity to reshape regional alliances.",
    theory: "Realism — national interest overriding ideological commitments",
    image: "images/raqqa-flags.jpg",
    side: "international"
  }
];

const THEORIES = [
  {
    name: "Realism",
    icon: "◆",
    color: "#c41e3a",
    description: "The Syrian conflict validates realist assumptions about the primacy of power and the irrelevance of international norms when great-power interests are engaged.",
    keyArguments: [
      "State sovereignty trumps humanitarian norms when great powers back the sovereign",
      "The UN Security Council veto renders R2P unenforceable against great-power opposition",
      "Russia's intervention demonstrated that strategic interests override human rights commitments",
      "Power politics, not international law, determined the conflict's trajectory"
    ],
    quote: "Syria proved that the international order is still governed by power, not principle.",
    scholar: "Stephen Walt"
  },
  {
    name: "Liberalism",
    icon: "◇",
    color: "#3b82f6",
    description: "The conflict exposed the structural limitations of international institutions and the gap between liberal norms and state behaviour.",
    keyArguments: [
      "International institutions failed to prevent or resolve the conflict",
      "Economic sanctions proved ineffective against a regime willing to destroy its own country",
      "Democratisation efforts in Syria produced fragmentation, not stability",
      "The failure of diplomatic processes (Geneva, Astana) undermined liberal internationalism"
    ],
    quote: "Syria demonstrated that institutions without enforcement mechanisms are suggestions, not solutions.",
    scholar: "Anne-Marie Slaughter"
  },
  {
    name: "Constructivism",
    icon: "○",
    color: "#10b981",
    description: "The conflict illustrates how identity, narrative, and ideology shape conflict dynamics in ways that material analysis cannot capture.",
    keyArguments: [
      "Sectarian identities were hardened by the conflict, not pre-existing causes of it",
      "ISIS's ideological narrative enabled transnational mobilisation on an unprecedented scale",
      "Kurdish identity formation was accelerated by the vacuum of state authority",
      "The framing of the conflict (civil war vs revolution vs terrorism) shaped international responses"
    ],
    quote: "The war didn't create sectarian identities — it weaponised them.",
    scholar: "Ted Hopf"
  },
  {
    name: "Humanitarian Intervention",
    icon: "▲",
    color: "#f59e0b",
    description: "Syria represents the most significant failure of humanitarian intervention since Rwanda. The international community's inability to prevent mass atrocity undermined the normative framework that emerged from the 1990s.",
    keyArguments: [
      "The chemical weapons 'red line' was never enforced, destroying the credibility of declaratory deterrence",
      "Western powers prioritised counter-terrorism (ISIS) over regime change, revealing the hierarchy of interests behind humanitarian rhetoric",
      "Russia's veto at the Security Council rendered UN-mandated humanitarian intervention impossible",
      "The contrast between Libya (intervention) and Syria (non-intervention) exposed the selectivity of humanitarian norms"
    ],
    quote: "Syria proved that humanitarian intervention is a norm that applies only when great powers find it convenient.",
    scholar: "Alex Bellamy"
  },
  {
    name: "Responsibility to Protect",
    icon: "▽",
    color: "#8b5cf6",
    description: "The Syrian case exposed the structural weakness of R2P: the doctrine is enforceable only when the P5 agree, and the veto rendered it unenforceable against a regime backed by a permanent member.",
    keyArguments: [
      "R2P's three pillars — state responsibility, international assistance, timely response — all failed in Syria",
      "Russia's veto blocked every UNSC attempt at enforcement, proving R2P depends on great-power consensus",
      "The Libya precedent (2011) made Russia and China hostile to any R2P invocation, fearing regime-change precedent",
      "R2P's selective application — Libya intervened, Syria abandoned — destroyed its claim to universality"
    ],
    quote: "R2P in Syria became 'the responsibility to protect' — except when a permanent member says no.",
    scholar: "Gareth Evans"
  },
  {
    name: "Sovereignty",
    icon: "■",
    color: "#ec4899",
    description: "Assad's invocation of sovereignty against international intervention, combined with Russia's defence of that sovereignty at the Security Council, demonstrated the continued power of sovereignty as a shield even amid mass atrocity.",
    keyArguments: [
      "Sovereignty functioned as a legal shield: Assad invoked it to delegitimise all external opposition",
      "Russia weaponised sovereignty discourse to protect a client state, framing intervention as neo-colonialism",
      "The conflict revealed sovereignty as conditional in practice — the SDF operated as a de facto state without recognition",
      "Refugee flows demonstrated that sovereignty is permeable: 5.5 million Syrians crossed borders, reshaping neighbouring states"
    ],
    quote: "Sovereignty is not a wall — it is a door that opens when powerful states decide it should.",
    scholar: "Stephen Krasner"
  },
  {
    name: "Critical Theory",
    icon: "✦",
    color: "#06b6d4",
    description: "A Gramscian and Frankfurt School lens reveals how hegemonic power structures — not just state interests — shaped the international response to Syria, and how the conflict reproduced global inequalities.",
    keyArguments: [
      "Western intervention rhetoric masked geopolitical interests: counter-terrorism and energy security, not human rights",
      "The framing of Syrians as 'refugees' rather than 'displaced persons' reflected Western hegemonic discourse",
      "Russia's intervention was not just strategic but ideological — a demonstration that liberal hegemony has limits",
      "The global arms trade and petrodollar economy fuelled both sides of the conflict, reproducing structural violence"
    ],
    quote: "Theory is always for someone and for some purpose. Syria revealed who the international order serves.",
    scholar: "Robert Cox"
  }
];

const STATS = {
  casualties: {
    number: "500,000+",
    label: "Estimated Deaths",
    detail: "Syrian Observatory for Human Rights estimates 500,000+ killed since 2011, including combatants and civilians",
    source: "SOHR"
  },
  displaced: {
    number: "12M+",
    label: "Displaced People",
    detail: "Over 12 million Syrians — more than half the pre-war population — have been forced from their homes",
    source: "UNHCR"
  },
  refugees: {
    number: "5.5M",
    label: "Refugees Abroad",
    detail: "The largest refugee crisis since WWII, with major populations in Turkey (3.6M), Lebanon (1M), and Jordan (670K)",
    source: "UNHCR"
  },
  chemical: {
    number: "300+",
    label: "Chemical Attacks",
    detail: "The OPCW and UN have documented over 300 chemical weapons attacks since 2012",
    source: "OPCW/UN"
  },
  children: {
    number: "12,000+",
    label: "Children Killed",
    detail: "UNICEF reports over 12,000 children killed in the conflict, with millions out of school",
    source: "UNICEF"
  },
  economy: {
    number: "$400B+",
    label: "Infrastructure Damage",
    detail: "World Bank estimates over $400 billion in damage to Syrian infrastructure and housing",
    source: "World Bank"
  }
};

const GALLERY = [
  {
    src: "images/montage-syrian-war.jpg",
    caption: "The Syrian Civil War — A conflict that drew in the world's powers and destroyed a nation",
    credit: "CC BY-SA 3.0 / Wikimedia Commons"
  },
  {
    src: "images/aleppo-2017.jpg",
    caption: "Aleppo, 2017 — Once Syria's largest city and commercial capital, reduced to rubble",
    credit: "CC BY-SA 4.0 / Wikimedia Commons"
  },
  {
    src: "images/ghouta-chemical.jpg",
    caption: "The Ghouta chemical attack — Sarin rockets killed over 1,400 civilians, including 400+ children",
    credit: "CC BY-SA 3.0 / Wikimedia Commons"
  },
  {
    src: "images/russia-su25-latakia.jpg",
    caption: "Russian Su-25 ground attack aircraft at Latakia airbase — Russia's decisive military intervention",
    credit: "CC BY-SA 4.0 / Wikimedia Commons"
  },
  {
    src: "images/kurdish-ypg.jpg",
    caption: "Kurdish YPG fighters — The West's unlikely ground partner against ISIS",
    credit: "CC BY 2.0 / Wikimedia Commons"
  },
  {
    src: "images/refugees-lesbos.jpg",
    caption: "Syrian refugees arriving on the Greek island of Lesbos — The human cost of geopolitics",
    credit: "CC BY 2.0 / Wikimedia Commons"
  },
  {
    src: "images/zaatari-camp.jpg",
    caption: "Zaatari refugee camp, Jordan — Home to 80,000+ Syrians, one of the world's largest refugee settlements",
    credit: "CC BY 2.0 / Wikimedia Commons"
  },
  {
    src: "images/damascus-chemical-map.jpg",
    caption: "Damascus area map — Areas affected by the August 2013 chemical attack and zones of influence",
    credit: "Public Domain / US Government"
  }
];

const CONNECTIONS = [
  {
    case: "Cuban Missile Crisis",
    relation: "Nuclear brinkmanship vs proxy war",
    sharedThemes: ["Great-power confrontation", "Deterrence failure", "Superpower credibility"],
    contrast: "Cuba was resolved in days through direct diplomacy; Syria has endured for over a decade with no settlement in sight."
  },
  {
    case: "Ukraine War",
    relation: "Russian power projection",
    sharedThemes: ["Russian military intervention", "Sovereignty violations", "Refugee crises in Europe"],
    contrast: "Ukraine unified Western response; Syria exposed and deepened Western divisions."
  },
  {
    case: "Lebanese Civil War",
    relation: "Sectarian conflict and regional spillover",
    sharedThemes: ["Sectarian division", "Foreign intervention", "Failed states", "Refugee flows"],
    contrast: "Lebanon's war was primarily domestic; Syria became the arena for competing regional and global agendas."
  },
  {
    case: "Korean War",
    relation: "Frozen conflict with ongoing tensions",
    sharedThemes: ["Divided territory", "UN involvement", "Great-power proxy dynamics"],
    contrast: "Korea produced a stable armistice; Syria has produced no viable political framework."
  }
];

const NAV_ITEMS = [
  { id: "hero", label: "HOME" },
  { id: "timeline", label: "TIMELINE" },
  { id: "actors", label: "ACTORS" },
  { id: "theory", label: "THEORY" },
  { id: "data", label: "DATA" },
  { id: "gallery", label: "GALLERY" },
  { id: "connections", label: "CONNECTIONS" }
];
