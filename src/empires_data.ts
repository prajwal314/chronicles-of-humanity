export interface EmpireTimelineEvent {
  year: number; // Positive for CE, Negative for BCE
  title: string;
  description: string;
  location: string;
  significance: string;
}

export interface FamousLeader {
  name: string;
  role: string;
  period: string;
  achievement: string;
}

export interface DetailedEmpireProfile {
  id: string;
  name: string;
  duration: string;
  region: string;
  capital: string;
  peakArea: string;
  languages: string[];
  government: string;
  symbol: string;
  themeColor: string; // Tailwind accent border/text/background colors
  description: string;
  legacy: string;
  famousLeaders: FamousLeader[];
  timeline: EmpireTimelineEvent[];
  coordinates: { x: number; y: number }; // Relative position on the global map grid
}

export const DEDICATED_EMPIRES_DATA: DetailedEmpireProfile[] = [
  {
    id: "roman_empire",
    name: "Roman Empire",
    duration: "27 BCE – 476 CE (Western) / 1453 CE (Eastern)",
    region: "Mediterranean Basin, Western Europe, Near East",
    capital: "Rome (later Ravenna, Constantinople)",
    peakArea: "5.0 Million km² (117 CE)",
    languages: ["Latin", "Ancient Greek"],
    government: "Autocratic Principate / Dominate",
    symbol: "🏛️",
    themeColor: "amber-600",
    coordinates: { x: 41, y: 31 },
    description: "Forged from a modest Italian Republic, the Roman Empire grew to encompass the entire Mediterranean rim ('Mare Nostrum'). Its highly organized legions, centralized legal codices, and engineering marvels bound together a vast multitude of cultures under a single administrative and economic system, creating the Pax Romana.",
    legacy: "Laid the foundations of Western civilization, comprising classical civil law (Roman Law), architectural arches and concrete engineering, the Latin alphabet and Romance languages, and the global spread of Christianity.",
    famousLeaders: [
      { name: "Augustus Caesar", role: "First Roman Emperor", period: "27 BCE – 14 CE", achievement: "Reorganized the crumbling Republic into a stable imperial system, launching Pax Romana." },
      { name: "Trajan", role: "Optimis Princeps / Soldier-Emperor", period: "98 CE – 117 CE", achievement: "Expanded Rome's boundaries to their maximum historic limits, funded vast public works." },
      { name: "Constantine the Great", role: "Emperor of East and West", period: "306 CE – 337 CE", achievement: "Legalized Christianity with the Edict of Milan, moved the imperial capital to Constantinople." }
    ],
    timeline: [
      {
        year: -27,
        title: "Foundation of the Principate",
        location: "Rome",
        description: "Octavian is granted the title 'Augustus' by the Senate, centralizing military and political command.",
        significance: "Formally ends the Roman civil wars, transitioning the Roman Republic into the Roman Empire."
      },
      {
        year: 79,
        title: "Eruption of Mount Vesuvius",
        location: "Pompeii & Herculaneum",
        description: "Catastrophic volcanic explosion buries prosperous coastal Roman cities in deep ash and pumice.",
        significance: "Provides modern historians with an unprecedented, pristine archaeological snapshot of everyday Roman life."
      },
      {
        year: 117,
        title: "Empire Reaches Peak Territorial Boundary",
        location: "Mesopotamia to Britain",
        description: "Following Trajan's successful military campaigns in Dacia and Parthia, the empire reaches its maximum reach.",
        significance: "Represents the zenith of Roman military power, political security, and international prestige."
      },
      {
        year: 313,
        title: "Edict of Milan and Christian Legalization",
        location: "Milan",
        description: "Emperor Constantine co-signs an imperial decree granting full religious freedom to Christians.",
        significance: "Ends centuries of systemic state prosecutions, paving the path for Christianity to become the dominant global faith."
      },
      {
        year: 476,
        title: "Deposition of Romulus Augustulus",
        location: "Ravenna",
        description: "Germanic tribal commander Odoacer deposes the teenage ruler, choosing not to appoint a successor.",
        significance: "Marks the formal dissolution of the Western Roman Empire and the traditional boundary of the Dark Ages."
      }
    ]
  },
  {
    id: "mongol_empire",
    name: "Mongol Empire",
    duration: "1206 CE – 1368 CE",
    region: "Eurasia, East Asia, Eastern Europe, Central Asia",
    capital: "Karakorum (later Khanbaliq / Beijing)",
    peakArea: "24.0 Million km² (1270 CE)",
    languages: ["Mongolian", "Turkic languages", "Chinese", "Persian"],
    government: "Nomadic Confederation / Imperial Meritocracy",
    symbol: "🐎",
    themeColor: "yellow-600",
    coordinates: { x: 74, y: 27 },
    description: "Rising from the harsh Mongolian steppe, Genghis Khan united warring nomadic clans using peerless mounted horse archers. The empire expanded with unparalleled velocity across Eurasia, establishing a massive trade corridor. Under 'Pax Mongolica', merchants, diplomats, and ideas flowed safely from Venice to Beijing, bridging isolated world hemispheres.",
    legacy: "Unified the trade networks of the Silk Road under secure passports, pioneered global postal systems (Örtöö), reshaped Eurasian demographics, and inadvertently spread the Black Death pandemic.",
    famousLeaders: [
      { name: "Genghis Khan (Temüjin)", role: "Founder and Great Khan", period: "1206 CE – 1227 CE", achievement: "Unified the Mongolian tribes, designed the decimal military structure and Yassa legal code." },
      { name: "Kublai Khan", role: "Founder of Yuan Dynasty", period: "1260 CE – 1294 CE", achievement: "Conquered Song China, welcomed Marco Polo, and patronized complex agricultural and artistic networks." },
      { name: "Subutai", role: "Supreme General/Strategist", period: "Active 1206 CE – 1248 CE", achievement: "Directed over 65 decisive battles, orchestrating synchronized multi-front campaigns across thousands of miles." }
    ],
    timeline: [
      {
        year: 1206,
        title: "Unification of the Steppe Clans",
        location: "Onon River, Mongolia",
        description: "Temüjin is declared 'Genghis Khan' (Universal Ruler) during a kurultai (council) of all nomadic clans.",
        significance: "Ends generations of destructive tribal blood feuds, channeling nomadic kinetic energy into an unstoppable military force."
      },
      {
        year: 1227,
        title: "Death of Genghis Khan & Expansion Devolution",
        location: "Yinchuan, China",
        description: "The Great Khan passes away during his final campaign, leaving the empire shared among his four sons.",
        significance: "Initiates the division into massive operational regions or Khanates, which continue expanding independently."
      },
      {
        year: 1258,
        title: "Siege and Fall of Baghdad",
        location: "Baghdad, Abbasid Caliphate",
        description: "Hulagu Khan's heavy siege artillery breaches Baghdad's walls, executing the Caliph and destroying grand libraries.",
        significance: "Brings a tragic, abrupt end to the Islamic Golden Age and severely shifts the center of Middle Eastern power."
      },
      {
        year: 1271,
        title: "Establishment of the Yuan Dynasty",
        location: "Khanbaliq (Beijing), China",
        description: "Kublai Khan adopts traditional Chinese dynastic styles, declaring the Yuan Dynasty and uniting northern and southern China.",
        significance: "Bridges the horse nomads with settled civilization, initiating a highly international era of Sino-Eurasian politics."
      },
      {
        year: 1368,
        title: "Fall of the Yuan & Fragmentation",
        location: "Dadu (Beijing)",
        description: "The native Ming Dynasty forces the Mongols out of China, scattering the remnants into Northern Yuan steppe clans.",
        significance: "Represents the structural fracture of the empire, as the Western Khanates gradually Persianize and Turkify."
      }
    ]
  },
  {
    id: "ottoman_empire",
    name: "Ottoman Empire",
    duration: "1299 CE – 1922 CE",
    region: "Anatolia, Southeastern Europe, Middle East, North Africa",
    capital: "Söğüt (later Edirne, Istanbul)",
    peakArea: "5.2 Million km² (1683 CE)",
    languages: ["Ottoman Turkish", "Arabic", "Persian", "Greek"],
    government: "Absolute Monarchy / Islamic Caliphate",
    symbol: "🌙",
    themeColor: "emerald-600",
    coordinates: { x: 47, y: 32 },
    description: "Initiated by Osman I in Anatolia, the Ottoman Empire acted as a supreme cultural and physical bridge between the Christian West and Islamic East for over six centuries. Possessing highly centralized administrative structures and an elite standing army of Janissaries, they conquered Byzantium and projected immense power deep into Central Europe and across North Africa.",
    legacy: "Integrated Islamic culture with European statecraft, created majestic dome architectures (Mimar Sinan), controlled Mediterranean spice routes forcing European maritime discoveries, and sustained multi-ethnic and multi-religious stability.",
    famousLeaders: [
      { name: "Mehmed II (The Conqueror)", role: "Sultan", period: "1451 CE – 1481 CE", achievement: "Captured Constantinople, ending the Byzantine Empire, and reorganized the city as Istanbul, a thriving center of trade." },
      { name: "Suleiman the Magnificent", role: "Sultan & Lawgiver", period: "1520 CE – 1566 CE", achievement: "Codified the Kanun legal system, expanded borders deep into Europe, and funded the golden peak of literature." },
      { name: "Selim I", role: "Sultan & First Caliph", period: "1512 CE – 1520 CE", achievement: "Conquered the Mamluk Sultanate, securing control of Mecca, Medina, and Jerusalem, declaring the Caliphate." }
    ],
    timeline: [
      {
        year: 1299,
        title: "Osman I Asserts Sovereignty",
        location: "Söğüt, Anatolia",
        description: "Osman declares his principality fully independent from the Seljuk Sultanate of Rum, initiating territorial raids.",
        significance: "Marks the traditional birth of the Ottoman dynasty, mobilizing ghazi warriors along Byzantine borders."
      },
      {
        year: 1453,
        title: "Capture of Constantinople",
        location: "Constantinople",
        description: "Mehmed the Conqueror deploys massive bronze siege cannons to breach the legendary Byzantine capital walls.",
        significance: "Concludes the Roman/Byzantine state line, immediately turning Istanbul into the central seat of a powerful global empire."
      },
      {
        year: 1529,
        title: "First Siege of Vienna",
        location: "Vienna, Austria",
        description: "Suleiman the Magnificent marches his forces to the gates of Vienna but is thwarted by early winter mud and stubborn defense.",
        significance: "Represents the high-water mark of Ottoman physical military expansion into central Western Europe."
      },
      {
        year: 1683,
        title: "Battle of Kahlenberg (Vienna Peak)",
        location: "Vienna, Austria",
        description: "A combined Christian coalition led by King Jan Sobieski of Poland halts a massive Ottoman siege force with a historic cavalry charge.",
        significance: "Sets off a long-term geopolitical stagnation, initiating the slow retreat of Ottoman forces from European provinces."
      },
      {
        year: 1922,
        title: "Abolition of the Sultanate",
        location: "Ankara / Istanbul",
        description: "Following the collapse of the Central Powers in WWI, Mustafa Kemal Atatürk leads a Turkish nationalist government to dissolve the crown.",
        significance: "Officially ends 623 years of Ottoman rule, establishing the modern secular Republic of Turkey."
      }
    ]
  },
  {
    id: "british_empire",
    name: "British Empire",
    duration: "16th Century – 20th Century",
    region: "Global (All inhabited continents)",
    capital: "London",
    peakArea: "35.5 Million km² (1921 CE)",
    languages: ["English"],
    government: "Constitutional Monarchy / Parliamentary Democracy",
    symbol: "👑",
    themeColor: "red-600",
    coordinates: { x: 38, y: 26 },
    description: "Colloquially known as 'the empire on which the sun never sets', the British Empire was forged through maritime commerce, industrial technology, and colonial annexation. Possessing the world's most powerful Royal Navy, British joint-stock firms and colonial offices established absolute mercantile monopolies, linking global grain, cotton, and tea crops directly into industrial British steam mills.",
    legacy: "Spread the English language, common law legal frameworks, representative parliamentary structures, and the game of cricket globally; engineered massive global railway and steamship networks; established deep geographic borders that continue to define modern post-colonial nations.",
    famousLeaders: [
      { name: "Queen Elizabeth I", role: "Monarch", period: "1558 CE – 1603 CE", achievement: "Chartered the East India Company, sponsored early Atlantic exploration, and defeated the Spanish Armada." },
      { name: "Queen Victoria", role: "Monarch & Empress of India", period: "1837 CE – 1901 CE", achievement: "Presided over the peak of the Industrial Revolution, expanding the empire directly into Africa and India." },
      { name: "Winston Churchill", role: "Prime Minister", period: "1940 CE – 1945 CE (and late)", achievement: "Defended Britain and its empire against Nazi Germany in World War II, preceding subsequent decolonization." }
    ],
    timeline: [
      {
        year: 1600,
        title: "Chartering of the East India Company",
        location: "London",
        description: "Elizabeth I signs a royal charter granting English merchants an absolute trade monopoly in the East Indies.",
        significance: "Pioneers corporate imperialism, transforming a private mercantile company into a dominant administrative power ruling India."
      },
      {
        year: 1757,
        title: "Battle of Plassey",
        location: "Palashi, India",
        description: "Robert Clive uses military bribes and tactical cannon cover during a heavy monsoon to defeat Siraj-ud-Daulah.",
        significance: "Secures British control over Bengal's vast treasury, funding the industrialization of the British homeland."
      },
      {
        year: 1788,
        title: "Establishment of New South Wales Colony",
        location: "Sydney, Australia",
        description: "The 'First Fleet' carrying British convicts and naval guards lands at Port Jackson, founding the first modern settlement.",
        significance: "Expands British imperial presence into the southern hemisphere, commencing colonization of the Australian continent."
      },
      {
        year: 1921,
        title: "The Empire Reaches Its Peak Boundary",
        location: "Global",
        description: "Following the League of Nations mandates dividing defeated German and Ottoman territories after WWI, the empire covers 25% of the globe.",
        significance: "Represents the absolute maximum zenith of British land and maritime administrative dominion."
      },
      {
        year: 1947,
        title: "Indian Independence and Decolonization",
        location: "New Delhi, India / London",
        description: "Faced with persistent Satyagraha resistance and financial strain from WWII, Britain withdraws, creating India and Pakistan.",
        significance: "Serves as the vital catalyst for global British decolonization, dismantling the crown colony system over the next three decades."
      }
    ]
  },
  {
    id: "mughal_empire",
    name: "Mughal Empire",
    duration: "1526 CE – 1857 CE",
    region: "Indian Subcontinent (India, Pakistan, Bangladesh, Afghanistan)",
    capital: "Agra, Delhi, Lahore",
    peakArea: "4.0 Million km² (1707 CE)",
    languages: ["Persian", "Chagatai Turkic", "Urdu"],
    government: "Centralized Absolute Monarchy",
    symbol: "🕌",
    themeColor: "teal-600",
    coordinates: { x: 63, y: 38 },
    description: "Established by Babur, a Central Asian prince descended from Timur and Genghis Khan, the Mughal Empire presided over a spectacular cultural and economic integration of the Indian subcontinent. Utilizing gunpowder military tactics, centralized land-revenue systems, and tolerant religious integrations under Akbar, they oversaw an empire that produced up to 25% of global GDP, leaving behind world-renowned architectures.",
    legacy: "Synthesized Indo-Islamic-Persian arts and architecture (Taj Mahal, Red Fort), standardized the Indian rupee, fostered beautiful miniature paintings and music, and built the Grand Trunk Road infrastructure linking Kabul to Bengal.",
    famousLeaders: [
      { name: "Akbar the Great", role: "Third Mughal Emperor", period: "1556 CE – 1605 CE", achievement: "Abolished discriminatory religious taxes, established a multi-ethnic court, and expanded territory across central India." },
      { name: "Shah Jahan", role: "Fifth Mughal Emperor", period: "1628 CE – 1658 CE", achievement: "Commissioned the breathtaking Taj Mahal, Peacock Throne, and the grand fortress-city of Shahjahanabad (Old Delhi)." },
      { name: "Aurangzeb", role: "Sixth Mughal Emperor", period: "1658 CE – 1707 CE", achievement: "Expanded the empire's boundaries to their absolute territorial limits but drained the treasury fighting the Deccan wars." }
    ],
    timeline: [
      {
        year: 1526,
        title: "First Battle of Panipat",
        location: "Panipat, India",
        description: "Babur deploys early wheeled firearms and trenches to defeat the massive war elephant forces of Delhi Sultan Ibrahim Lodi.",
        significance: "Brings down the Delhi Sultanate, establishing the foundational power of Mughal authority in northern India."
      },
      {
        year: 1571,
        title: "Construction of Fatehpur Sikri",
        location: "Fatehpur Sikri, India",
        description: "Emperor Akbar constructs a majestic red sandstone imperial capital city featuring houses of multi-faith debate.",
        significance: "Acts as a visual anchor representing Akbar's syncretic religious tolerance philosophy (Din-i Ilahi)."
      },
      {
        year: 1631,
        title: "Tomb of the Taj Mahal Commenced",
        location: "Agra, India",
        description: "Shah Jahan orders the building of a grand white marble mausoleum along the Yamuna River for his late queen Mumtaz Mahal.",
        significance: "Represents the absolute artistic and architectural summit of Mughal geometric symmetry and world stonework."
      },
      {
        year: 1707,
        title: "Death of Aurangzeb and Regional Declension",
        location: "Ahmednagar, Deccan region",
        description: "The long-ruling conservative emperor dies, leaving behind depleted royal coffers and highly strained provincial ties.",
        significance: "Initiates the fragmentation of central Mughal power, as Marathas, Sikhs, and regional Nawabs gain autonomy."
      },
      {
        year: 1857,
        title: "Exile of the Last Emperor",
        location: "Delhi / Rangoon",
        description: "Following the first great rebellion of Indian soldiers, British forces capture the elderly nominal emperor Bahadur Shah Zafar.",
        significance: "Formally dissolves the shell of the Mughal Empire, transitioning India under direct British Crown administration."
      }
    ]
  },
  {
    id: "maurya_empire",
    name: "Maurya Empire",
    duration: "322 BCE – 185 BCE",
    region: "Almost the entire Indian Subcontinent",
    capital: "Pataliputra (modern Patna, India)",
    peakArea: "5.0 Million km² (250 BCE)",
    languages: ["Magadhi Prakrit", "Sanskrit"],
    government: "Highly Centralized Bureaucracy / Welfare State",
    symbol: "☸️",
    themeColor: "orange-600",
    coordinates: { x: 64, y: 40 },
    description: "Succeeding Alexander's brief incursions, Chandragupta Maurya and his brilliant strategist Chanakya unified fragmented Indian janapadas (republics and kingdoms) into the subcontinent's first pan-Indian empire. The Mauryas managed vast regional industries, built a million-strong professional standing army, and under Emperor Ashoka, transformed statecraft from expansionist conquest into non-violent welfare and global spiritual diffusion.",
    legacy: "Unified India politically; established the Arthashastra, the world's first complete manual on espionage, economics, and realpolitik; created the Lion Capital of Sarnath (now India's national emblem); and exported Buddhism across Asia.",
    famousLeaders: [
      { name: "Chandragupta Maurya", role: "Founder and Emperor", period: "322 BCE – 298 BCE", achievement: "Liberated northwestern borders from Greek satraps and defeated the mighty Seleucid Empire." },
      { name: "Chanakya (Kautilya)", role: "Prime Minister & Strategist", period: "Active c. 320 BCE", achievement: "Authored the Arthashastra, laying the intellectual blueprint for Mauryan administrative and secret service networks." },
      { name: "Ashoka the Great", role: "Third Mauryan Emperor", period: "268 BCE – 232 BCE", achievement: "Renounced expansionist violence, converted to Buddhism, carved moral edicts on sandstone pillars, and funded global missions." }
    ],
    timeline: [
      {
        year: -322,
        title: "Overthrow of the Nanda Dynasty",
        location: "Pataliputra, Magadha",
        description: "Under the strategic direction of Chanakya, young military commander Chandragupta captures the rich capital of the Nandas.",
        significance: "Registers the birth of the Mauryan Empire, consolidating Magadha's treasury to build a pan-Indian structure."
      },
      {
        year: -305,
        title: "Seleucid-Mauryan Treaty",
        location: "Indus Basin frontier",
        description: "Chandragupta defeats the invading Macedonian general Seleucus I, securing the northwestern border and swapping 500 war elephants for territory.",
        significance: "Establishes secure, friendly relations with Hellenistic kingdoms and pushes borders into modern Afghanistan."
      },
      {
        year: -261,
        title: "The Kalinga Campaign",
        location: "Kalinga (modern Odisha, India)",
        description: "Emperor Ashoka launches a massive invasion of Kalinga, causing over 100,000 deaths and widespread civilian tragedy.",
        significance: "Triggers deep philosophical remorse in Ashoka, prompting him to renounce violence and adopt absolute state pacifism."
      },
      {
        year: -250,
        title: "Ashoka Pillar Edicts Commissioned",
        location: "Sarnath, Girnar, Lumbini",
        description: "Ashoka orders the carving of dynamic laws, welfare codes, and dharma principles on high sandstone pillars across the empire.",
        significance: "Reorganizes the administration into an ethical welfare state, setting up free medical facilities and animal hospitals."
      },
      {
        year: -185,
        title: "Assassination of Brihadratha",
        location: "Pataliputra Palace grounds",
        description: "The last weakened Mauryan ruler is assassinated by his loyal general Pushyamitra Shunga during an army review parade.",
        significance: "Ends the Mauryan dynasty, segmenting the subcontinent into diverse regional kingdoms (Shungas, Satavahanas)."
      }
    ]
  },
  {
    id: "gupta_empire",
    name: "Gupta Empire",
    duration: "319 CE – 543 CE",
    region: "Northern, Western, and Central India",
    capital: "Pataliputra, Ujjain",
    peakArea: "3.5 Million km² (385 CE)",
    languages: ["Sanskrit"],
    government: "Decentralized Imperial Hegemony",
    symbol: "🕉️",
    themeColor: "indigo-600",
    coordinates: { x: 65, y: 41 },
    description: "Revered as the 'Golden Age of India', the Gupta Empire reunited northern India and initiated an unparalleled explosion of classical arts, mathematics, metallurgy, and literature. They structured a balanced, prosperous administration that supported world-renowned scholars like Aryabhata, whose revolutionary calculations became the foundation of modern global arithmetic and astronomy.",
    legacy: "Invented the decimal mathematical structure and placeholder zero, computed pi to immense decimal positions, produced the legendary Kama Sutra and Puranic literatures, and forged the rust-free Iron Pillar of Delhi.",
    famousLeaders: [
      { name: "Samudragupta", role: "Emperor & Military Genius", period: "335 CE – 375 CE", achievement: "Conquered over twenty kingdoms across the subcontinent, celebrated as the 'Indian Napoleon' and an accomplished poet-musician." },
      { name: "Chandra Gupta II (Vikramaditya)", role: "Emperor", period: "375 CE – 415 CE", achievement: "Defeated the Western Kshatrapas, securing coastal Arabian sea ports, and patronized the classical 'Nine Gems' of literature." },
      { name: "Aryabhata", role: "Chief Royal Astronomer", period: "476 CE – 550 CE", achievement: "Asserted the Earth's daily rotation, explained correct solar and lunar eclipse intervals, and calculated pi precisely." }
    ],
    timeline: [
      {
        year: 319,
        title: "Chandra Gupta I Establishes the Era",
        location: "Magadha, India",
        description: "Chandra Gupta I secures powerful regional alliances through his marriage to a Licchavi princess, taking the title Maharajadhiraja.",
        significance: "Commences the Gupta dynasty, establishing a stable regional base in the fertile Ganges Basin."
      },
      {
        year: 380,
        title: "Reign of Chandra Gupta II (Vikramaditya)",
        location: "Ujjain / Pataliputra",
        description: "The empire reaches its cultural peak. Sanskrit dramas, bronze sculptures, and classical literature flourish under royal sponsorship.",
        significance: "Represented the high golden era of Indian arts, science, and wealthy maritime trading connections with Rome."
      },
      {
        year: 415,
        title: "Foundation of Nalanda University",
        location: "Bihar, India",
        description: "Emperor Kumaragupta I sets aside land and funds to build a massive collegiate monastic institution for advanced learning.",
        significance: "Establishes the world's premier residential scholarly center, attracting thousands of international students from East Asia."
      },
      {
        year: 455,
        title: "Skandagupta Repels the Hunnic Invasions",
        location: "Northwestern Indian borders",
        description: "Skandagupta coordinates massive military forces to defeat the heavy invading cavalry armies of the Alchon Huns.",
        significance: "Saves settled Indian civilization from total administrative destruction, maintaining order for another generation."
      },
      {
        year: 543,
        title: "Disintegration of the Empire",
        location: "Northern India",
        description: "Faced with persistent Hunnic incursions, internal rebellions by vassal lords, and succession crises, the state dissolves.",
        significance: "Concludes the classic golden era, split into smaller feudal principalities before the rise of Harshavardhana."
      }
    ]
  },
  {
    id: "persian_empire",
    name: "Persian Empire (Achaemenid)",
    duration: "550 BCE – 330 BCE",
    region: "Western Asia, Egypt, Central Asia, parts of southeastern Europe",
    capital: "Susa, Persepolis, Babylon",
    peakArea: "5.5 Million km² (500 BCE)",
    languages: ["Old Persian", "Elamite", "Aramaic (chancery)"],
    government: "Imperial Satrapy System under 'King of Kings'",
    symbol: "🦅",
    themeColor: "indigo-500",
    coordinates: { x: 54, y: 35 },
    description: "Founded by Cyrus the Great, the Achaemenid Persian Empire was the ancient world's first true massive superpower, binding together three major river basins (Nile, Tigris-Euphrates, Indus). Using a highly pragmatic satrapy system where conquered peoples retained local faiths, a standard currency (daric), and the famous Royal Road, they achieved unprecedented organizational efficiency.",
    legacy: "Pioneered the satrapy model of imperial administrative delegation, designed the Cyrus Cylinder (revered as an early human rights charter), built the Royal Road postal highway, and popularised Zoroastrian ethics.",
    famousLeaders: [
      { name: "Cyrus the Great", role: "Founder and Shah", period: "559 BCE – 530 BCE", achievement: "Conquered Lydia, Media, and Babylon, freed enslaved Jews, and issued a charter of self-determination." },
      { name: "Darius the Great", role: "King of Kings", period: "522 BCE – 486 BCE", achievement: "Stabilized the empire, introduced standard gold coinage, and built the magnificent ceremonial capital Persepolis." },
      { name: "Xerxes I", role: "King of Kings", period: "486 BCE – 465 BCE", achievement: "Assembled a massive multinational army to invade Greece, fighting the historic Battle of Thermopylae." }
    ],
    timeline: [
      {
        year: -550,
        title: "Sovereignty of Cyrus over Medes",
        location: "Pasargadae",
        description: "Cyrus overthrows his grandfather Astyages of Media, uniting the closely related Persian and Median tribal groups.",
        significance: "Launches the Achaemenid Dynasty, shifting Western Asian hegemony from the Medes to the Persians."
      },
      {
        year: -539,
        title: "Conquest of Babylon & Liberation Charter",
        location: "Babylon",
        description: "The Persian army of Cyrus bloodlessly enters Babylon, freeing exiled Jews and writing a legal cylinder in clay.",
        significance: "Produces the 'Cyrus Cylinder', establishing early standards of religious tolerance, cultural respect, and humane rule."
      },
      {
        year: -490,
        title: "Battle of Marathon",
        location: "Attica, Greece",
        description: "Darius I sends an expeditionary force to punish Athens, but the hoplite phalanxes win a surprise victory.",
        significance: "Halts the westward advance of early Persian forces and boosts ancient Greek political confidence."
      },
      {
        year: -480,
        title: "Invasion of Xerxes I",
        location: "Thermopylae / Salamis",
        description: "Xerxes leads a massive naval and land army to invade Greece, burning Athens but losing the decisive naval battle at Salamis.",
        significance: "Preserves classical Athenian democracy and Greek philosophical independence from eastern integration."
      },
      {
        year: -330,
        title: "Conquest by Alexander the Great",
        location: "Persepolis",
        description: "Following decisive battles at Gaugamela, Alexander captures and accidentally burns the capital of Persepolis.",
        significance: "Brings a dramatic, violent close to the Achaemenid state, launching the Hellenistic cultural era."
      }
    ]
  },
  {
    id: "russian_empire",
    name: "Russian Empire",
    duration: "1721 CE – 1917 CE",
    region: "Eastern Europe, Northern Asia (Siberia), Alaska",
    capital: "St. Petersburg (later Moscow)",
    peakArea: "22.8 Million km² (1895 CE)",
    languages: ["Russian"],
    government: "Absolute Autocratic Tsardom",
    symbol: "🦁",
    themeColor: "stone-650",
    coordinates: { x: 48, y: 23 },
    description: "Proclaimed by Peter the Great after securing Baltic access, the Russian Empire expanded across the vast Siberian forests and Central Asian plains to become a continental giant. Bridging Western Europe with the Pacific shores, the Tsars built a highly militarized absolute state, managing immense agricultural resources and producing legendary classical writers and musicians.",
    legacy: "Mapped and colonized the vastness of Northern Asia (Siberia), developed the Trans-Siberian Railway corridor, produced monumental scientific leaps (Mendeleev's periodic table), and sustained the Golden Age of Russian literature (Tolstoy, Dostoevsky) and classical ballet.",
    famousLeaders: [
      { name: "Peter the Great", role: "Tsar & Emperor", period: "1682 CE – 1725 CE", achievement: "Westernized Russian social customs, built a modern navy, and founded the Baltic port of St. Petersburg." },
      { name: "Catherine the Great", role: "Empress", period: "1762 CE – 1796 CE", achievement: "Expanded territory into Poland and Crimea, championed the European Enlightenment, and acquired world art collections." },
      { name: "Alexander II", role: "Tsar & Liberator", period: "1855 CE – 1881 CE", achievement: "Emancipated millions of Russian agricultural serfs in 1861, modernizing judicial and regional military structures." }
    ],
    timeline: [
      {
        year: 1703,
        title: "Foundation of St. Petersburg",
        location: "Baltic Coastline",
        description: "Peter the Great captures swampy Swedish territory on the Neva River, founding a modern European-style stone capital.",
        significance: "Acts as Russia's forward 'window to Europe', shifting national focus away from old Moscow toward westernized standards."
      },
      {
        year: 1721,
        title: "Proclamation of the Russian Empire",
        location: "St. Petersburg",
        description: "Following the defeat of Sweden in the Great Northern War, the Senate declares Peter 'Emperor of all Russia'.",
        significance: "Formally registers the birth of Russia as a massive, acknowledged European and global superpower."
      },
      {
        year: 1762,
        title: "Sovereignty of Catherine the Great",
        location: "St. Petersburg",
        description: "Catherine deposes her husband Peter III in a bloodless palace coup, consolidating backing to launch major reforms.",
        significance: "Initiates Russia's enlightened golden era, sweeping territory westward and southward into Crimea."
      },
      {
        year: 1812,
        title: "Patriotic War against Napoleon's Grande Armée",
        location: "Moscow / Borodino",
        description: "Napoleon invades Russia with 600,000 troops but is decimated by tactical burning of Moscow and a freezing winter retreat.",
        significance: "Catastrophically destroys Napoleon's European hegemony, positioning Russia as the supreme military arbiter of Europe."
      },
      {
        year: 1917,
        title: "The Russian Revolution",
        location: "Petrograd",
        description: "Exhausted by millions of casualties and bread shortages in WWI, workers and soldiers revolt, forced Abdication of Nicholas II.",
        significance: "Brings an abrupt end to 300 years of Romanov autocratic rule, leading to the creation of the world's first socialist state, the USSR."
      }
    ]
  },
  {
    id: "spanish_empire",
    name: "Spanish Empire",
    duration: "1492 CE – 1976 CE",
    region: "The Americas, Western Europe, Philippines, coastal Africa",
    capital: "Madrid (later Valladolid)",
    peakArea: "13.7 Million km² (1810 CE)",
    languages: ["Spanish"],
    government: "Absolute Monarchy under the Habsburgs / Bourbons",
    symbol: "⛵",
    themeColor: "red-500",
    coordinates: { x: 38, y: 32 },
    description: "Sparked by Christopher Columbus's Atlantic landing and financed by the silver mines of Potosí, the Spanish Empire was the first truly global empire. Spanish conquistadors laid claim to vast territories across the Americas, introducing a complex social order, Catholic missions, and the historic Manila Galleon trade paths, bridging European goods directly with Chinese silk markets.",
    legacy: "Spread the Spanish language and Catholic faith across South and Central America; initiated the Columbian Exchange of crops and agricultural models; established global maritime trade networks (Manila Galleons) that initiated modern globalization.",
    famousLeaders: [
      { name: "Queen Isabella I", role: "Queen of Castile", period: "1474 CE – 1504 CE", achievement: "Completed the Spanish Reconquista, sponsored Columbus's Atlantic expedition, and laid the foundations of global empire." },
      { name: "Charles V (Habsburg)", role: "Holy Roman Emperor & King of Spain", period: "1516 CE – 1556 CE", achievement: "Presided over the Spanish conquest of the Americas, establishing an empire that spanned both hemispheres under a single crown." },
      { name: "Philip II", role: "King of Spain", period: "1556 CE – 1598 CE", achievement: "Consolidated imperial trade paths, annexed Portugal, built El Escorial, and fought Ottoman naval forces at Lepanto." }
    ],
    timeline: [
      {
        year: 1492,
        title: "The Columbus Expedition and Reconquista",
        location: "San Salvador, Bahamas / Granada",
        description: "Castilian forces capture the final Muslim Sultanate of Granada, while Columbus lands in the Caribbean claiming territory.",
        significance: "Kicks off a rapid era of transatlantic conquest, colonization, and wealth extraction in the Americas."
      },
      {
        year: 1519,
        title: "Hernán Cortés Lands in Mexico",
        location: "Veracruz / Tenochtitlan",
        description: "Cortés establishes local alliances and marches onto the Aztec capital of Tenochtitlan, deposing Moctezuma II.",
        significance: "Establishes Spanish mainland dominion in Central America, replacing ancient empires with the Viceroyalty of New Spain."
      },
      {
        year: 1532,
        title: "Conquest of the Inca Empire",
        location: "Cajamarca / Cusco, Peru",
        description: "Francisco Pizarro captures the Inca Emperor Atahualpa using tactical firearms ambush, subsequently conquering Cusco.",
        significance: "Claims the vast, silver-rich Andes region for Spain, creating the Viceroyalty of Peru."
      },
      {
        year: 1571,
        title: "The Battle of Lepanto",
        location: "Gulf of Patras, Greece",
        description: "A Spanish-led Christian coalition fleet clashes with and decisively defeats the main Ottoman naval forces.",
        significance: "Prevents Ottoman naval hegemony over the western Mediterranean, consolidating Spanish maritime shipping routes."
      },
      {
        year: 1810,
        title: "Outbreak of Spanish-American Wars of Independence",
        location: "South and Central America",
        description: "Faced with Napoleon's invasion of Spain, local revolutionary leaders like Simón Bolívar organize armies for self-rule.",
        significance: "Leads to the loss of almost all mainland Spanish American territories, ending Spain's status as a top global empire."
      }
    ]
  }
];

export const DEDICATED_CIVILIZATIONS_DATA: DetailedEmpireProfile[] = [
  {
    id: "mesopotamian_civilization",
    name: "Mesopotamian Civilization",
    duration: "c. 3500 BCE – 539 BCE",
    region: "Tigris-Euphrates River Valley (Modern Iraq, Syria, Kuwait)",
    capital: "Uruk, Ur, Babylon, Nineveh",
    peakArea: "Diverse Flourishing City-States & Hegemons",
    languages: ["Sumerian", "Akkadian", "Assyrian", "Babylonian"],
    government: "Theocratic Kingships / Standardized Legal Codes",
    symbol: "🏺",
    themeColor: "amber-700",
    coordinates: { x: 50, y: 34 },
    description: "Widely renowned as the 'Cradle of Civilization', Mesopotamia flourished in the highly fertile basin between the Tigris and Euphrates rivers. Sumerian networks pioneered the world's earliest writing (Cuneiform), built monumental brick ziggurats, organized complex irrigation, and formulated early legal and mathematical systems that shaped ancient Near Eastern politics.",
    legacy: "Invented the oldest systematic script (Cuneiform), introduced the sexagesimal system of math (the 60-minute hour and 360-degree circle), designed the wheel, and established the oldest known written epic poetry (Epic of Gilgamesh).",
    famousLeaders: [
      { name: "Hammurabi", role: "King of Babylon", period: "c. 1792 BCE – 1750 BCE", achievement: "Codified the famous Code of Hammurabi, setting standard legal penalties and unified institutional regulations." },
      { name: "Sargon of Akkad", role: "First Emperor of Akkadian Empire", period: "c. 2334 BCE – 2279 BCE", achievement: "Conquered and unified independent Sumerian city-states into the world's earliest recorded territorial empire." },
      { name: "Gilgamesh", role: "Semi-Mythic King of Uruk", period: "c. 2700 BCE", achievement: "Venerated ruler whose epic exploits in poetry explored mortality, human values, and civilization." }
    ],
    timeline: [
      {
        year: -3500,
        title: "Emergence of Cuneiform Script",
        location: "Uruk, Sumer",
        description: "Sumerian scribes design pictographic impressions on wet clay tablets, primarily for agricultural tax records.",
        significance: "Begins recorded human history, marking the transition from prehistory into the historical era."
      },
      {
        year: -2334,
        title: "Sargon of Akkad Unifies Sumer",
        location: "Akkad / Southern Mesopotamia",
        description: "Using unified professional archers and tactical movement, Sargon defeats Lugal-zage-si, uniting the valley.",
        significance: "Successfully consolidates independent city-states into a centralized multi-ethnic regional administration."
      },
      {
        year: -1754,
        title: "Codification of Hammurabi's Laws",
        location: "Babylon",
        description: "Engraved on a massive black diorite stele, 282 legal rules are publicized under the patronage of the sun god Shamash.",
        significance: "Pioneers the standard of codified public law, establishing 'an eye for an eye' retribution frameworks."
      },
      {
        year: -612,
        title: "Sack of Nineveh & Neo-Assyrian Fall",
        location: "Nineveh",
        description: "A coalition of Babylonians and Medes besieges and burns the colossal imperial palace libraries of Assyria.",
        significance: "Concludes the iron-clad military supremacy of the Assyrians, launching the brief Neo-Babylonian renaissance."
      },
      {
        year: -539,
        title: "Fall of Babylon to the Persians",
        location: "Babylon",
        description: "Cyrus the Great routes the Euphrates riverbed, entering the city without active resistance and adding it to his realm.",
        significance: "Formally ends independent indigenous Mesopotamian political kingdoms, integrating the valley into the Persian Empire."
      }
    ]
  },
  {
    id: "egyptian_civilization",
    name: "Egyptian Civilization",
    duration: "c. 3100 BCE – 30 BCE",
    region: "Nile River Valley, Northeast Africa",
    capital: "Memphis, Thebes, Alexandria",
    peakArea: "Upper and Lower Egypt, extending into the Levant",
    languages: ["Ancient Egyptian (Hieroglyphic / Hieratic)", "Coptic"],
    government: "Theocratic Absolute Monarchy (Pharaohs)",
    symbol: "🔺",
    themeColor: "yellow-500",
    coordinates: { x: 45, y: 36 },
    description: "Nurtured by the annual predictable flooding of the Nile, Egyptian Civilization sustained one of history's most cohesive and enduring cultures. Centered around highly sacred Pharaohs considered living mediators of divine cosmic order ('Ma'at'), they constructed monumental stone structures, pioneered paper production, and curated intricate arts focused on spiritual preservation.",
    legacy: "Perfected grand scale limestone masonry (Pyramids of Giza), advanced solar-luni calendar design, pioneered writing on Papyrus sheets, created classic medical treaties, and influenced Roman/Macedonian architectures.",
    famousLeaders: [
      { name: "Ramesses II (The Great)", role: "Pharaoh of the 19th Dynasty", period: "1279 BCE – 1213 BCE", achievement: "Led extensive military expansions, built Abu Simbel, and co-signed the oldest surviving peaceful international treaty." },
      { name: "Hatshepsut", role: "Female Pharaoh of the 18th Dynasty", period: "1478 BCE – 1458 BCE", achievement: "Inaugurated rich maritime trade expeditions to Punt and commissioned the sublime terraced temple of Djeser-Djeseru." },
      { name: "Cleopatra VII", role: "Last Queen of Ptolemaic Egypt", period: "51 BCE – 30 BCE", achievement: "A brilliant, multilingual ruler who aligned with Julius Caesar and Mark Antony to secure Egyptian independence before Rome's annexation." }
    ],
    timeline: [
      {
        year: -3100,
        title: "Unification of Upper and Lower Egypt",
        location: "Memphis, Nile Delta",
        description: "King Narmer (or Menes) blends the Red and White crowns of Upper and Lower Egypt, establishing the First Dynasty.",
        significance: "Establishes the world's first centralized territorial state, beginning the unified dynastic periods."
      },
      {
        year: -2560,
        title: "Completion of the Great Pyramid of Giza",
        location: "Giza Plateau",
        description: "Under the direction of vizier Hemiunu, thousands of skilled conscript workers stack 2.3 million stone blocks for Pharaoh Khufu.",
        significance: "Creates the tallest human-made structure for over 3,800 years, portraying absolute engineering coordination."
      },
      {
        year: -1473,
        title: "Hatshepsut Ascends the Throne",
        location: "Thebes",
        description: "Hatshepsut claims the full title of Pharaoh, wearing the royal beard to legitimize her peaceful and prosperous reign.",
        significance: "Heads an era of immense architectural works and rich oceanic trade networks, bypassing typical martial dynasties."
      },
      {
        year: -1274,
        title: "The Battle of Kadesh",
        location: "Orontes River, Syria",
        description: "Ramesses II clashes with Hittite King Muwatalli II in history's largest recorded chariot engagement.",
        significance: "Results in a strategic stalemate, prompting the drafting of the historic Egyptian-Hittite Silver Treaty."
      },
      {
        year: -30,
        title: "Annexation by the Roman Empire",
        location: "Alexandria",
        description: "Following Octavian's naval victory at Actium, Cleopatra VII commits suicide, terminating the Ptolemaic dynasty.",
        significance: "Brings a definitive end to three millennia of independent dynastic Egyptian sovereign rulers."
      }
    ]
  },
  {
    id: "indus_valley_civilization",
    name: "Indus Valley Civilization",
    duration: "c. 3300 BCE – 1300 BCE",
    region: "Indus River Basin (Modern Pakistan, Northwest India)",
    capital: "Harappa, Mohenjo-daro",
    peakArea: "1.25 Million km²",
    languages: ["Harappan Language (Undeciphered Indus Script)"],
    government: "Decentralized Municipal Councils / Merchant Guild Alliances",
    symbol: "🐃",
    themeColor: "emerald-750",
    coordinates: { x: 61, y: 36 },
    description: "Noted for its lack of militaristic fortifications, grand palace monuments, or royal tombs, the Indus Valley (or Harappan) Civilization was a masterpiece of social egalitarianism and urban engineering. They designed perfectly gridded cities with standardized kiln-fired bricks, highly sophisticated municipal sewage lines, and extensive public baths that focused on civic hygiene.",
    legacy: "Introduced advanced standardized weight systems for international trade, pioneered urban grid designs, engineered covered brick drains, and mastered complex metallurgy and water preservation reservoirs.",
    famousLeaders: [
      { name: "The Priest-King / Council", role: "Civic Administrators", period: "c. 2605 BCE", achievement: "Though individual names remain unread, they curated highly standardized regional weights, seals, and town planning." }
    ],
    timeline: [
      {
        year: -3300,
        title: "Early Harappan Village Groupings",
        location: "Mehrgarh / Ravi River Valley",
        description: "Agriculturalists establish permanent stone dwellings, domesticate cattle, and develop early clay pottery.",
        significance: "Launches the transition into Bronze Age manufacturing, setting up regional trade networks."
      },
      {
        year: -2600,
        title: "The Golden Era of Mohenjo-daro",
        location: "Sindh, Pakistan",
        description: "A meticulously managed, dual-level city (Citadel and Lower Town) is built with underground drains and a Great Bath.",
        significance: "Represents the summit of pre-modern civic hygiene and egalitarian town planning across Eurasia."
      },
      {
        year: -1900,
        title: "Late Harappan De-urbanization Stream",
        location: "Across the Indus Basin",
        description: "Severe shifts in monsoon patterns and the drying of the Sarasvati River trigger mass migrations eastward.",
        significance: "Starts the collapse of standardized urban centers, shifting population structures toward agrarian villages."
      },
      {
        year: -1300,
        title: "Final Site Abandonment",
        location: "Harappa",
        description: "Standardized Indus script seals, painted pottery, and weights vanish permanently from the archaeological context.",
        significance: "Marks the final dissolution of Harappan cultural uniformity, giving way to incoming Vedic ages."
      }
    ]
  },
  {
    id: "chinese_civilization",
    name: "Chinese Civilization",
    duration: "c. 2070 BCE – 1912 CE",
    region: "Yellow and Yangtze River Basins, East Asia",
    capital: "Anyang, Chang'an, Luoyang, Beijing",
    peakArea: "East Asian Heartland",
    languages: ["Archaic Chinese", "Classical Chinese"],
    government: "Bureaucratic Dynasties under the Mandate of Heaven",
    symbol: "🐉",
    themeColor: "red-750",
    coordinates: { x: 74, y: 31 },
    description: "Sustained by continuous linguistic and cultural structures, Chinese Civilization emerged along the fertile loess valleys of the Yellow River. Governed through dynastic transitions balanced by the ethical weights of Confucianism and the strict rules of Legalism, Chinese societies built advanced bureaucratic civil systems, massive agricultural dikes, and global trading routes.",
    legacy: "Gifted humanity the Four Great Inventions: paper, the magnetic compass, gunpowder, and woodblock printing; designed the ethical governance model of Confucianism and the highly integrated Silk Road corridor.",
    famousLeaders: [
      { name: "Qin Shi Huang", role: "First Emperor of Unified China", period: "221 BCE – 210 BCE", achievement: "Defeated the Warring States, standardized Chinese script, currency, road widths, and connected the early Great Wall." },
      { name: "Emperor Wu of Han", role: "Seventh Emperor of Han Dynasty", period: "141 BCE – 87 BCE", achievement: "Pushed border defenses against nomadic groups, launched the Silk Road, and instituted Confucianism as absolute state policy." },
      { name: "Emperor Taizong of Tang", role: "Second Emperor of Tang Dynasty", period: "626 CE – 649 CE", achievement: "Presided over a cosmopolitan golden peak, welcomed diverse global faiths, and perfected the civil merit examinations." }
    ],
    timeline: [
      {
        year: -2070,
        title: "Founding of the Legendary Xia Dynasty",
        location: "Yellow River Valley",
        description: "Yu the Great masterfully dredges flooding river tributaries, earning popular backing to inherit the tribal throne.",
        significance: "Marks the traditional transition from legendary prehistoric systems into the earliest organized Chinese dynasty."
      },
      {
        year: -1046,
        title: "Zhou Dynasty Establishes the Mandate of Heaven",
        location: "Muye / Shaanxi",
        description: "King Wu of Zhou overthrows the tyrannical Shang ruler, claiming divine approval for political authority.",
        significance: "Introduces the central political philosophy of Chinese dynasties: rulers govern with heaven's moral permission."
      },
      {
        year: -221,
        title: "Qin Unification of China",
        location: "Xianyang / Central Plains",
        description: "King Ying Zheng conquers the final independent Warring State of Qi, declaring himself 'Qin Shi Huang' (First Emperor).",
        significance: "Ends centuries of bloody fragmented warfare, creating the unified imperial administration that lasted into the 20th century."
      },
      {
        year: 105,
        title: "Standardization of Modern Paper",
        location: "Luoyang, Han Dynasty",
        description: "Eunuch court official Cai Lun blends mulberry bark, hemp, rags, and fishnets into a clean, smooth writing sheet.",
        significance: "Revolutionizes the administration of state documents, driving a massive expansion in reading and history records."
      },
      {
        year: 1405,
        title: "Treasure Voyages of Zheng He",
        location: "Nanjing to the Indian Ocean",
        description: "Ming Admiral Zheng He commands a massive fleet of giant multi-decked treasure ships sailing to Arabia and East Africa.",
        significance: "Showcases the pinnacle of pre-industrial maritime woodcraft and navigation, establishing immense diplomatic tribute lines."
      }
    ]
  },
  {
    id: "greek_civilization",
    name: "Greek Civilization",
    duration: "c. 1200 BCE – 146 BCE",
    region: "Aegean Sea, Southern Balkans, West Anatolia, Southern Italy",
    capital: "Athens, Sparta, Thebes",
    peakArea: "Aegean Coastlines & subsequent Hellenistic Empires",
    languages: ["Ancient Greek"],
    government: "Direct Democracy (Athens) / Diarchy Council (Sparta)",
    symbol: "🎭",
    themeColor: "sky-600",
    coordinates: { x: 44, y: 31 },
    description: "Composed of fiercely competitive, independent city-states ('poleis') rather than a single unified land empire, Ancient Greek Civilization established the intellectual, scientific, and aesthetic bedrock of the Western world. From the birth of direct democracy in Athens to the philosophical logic of Aristotle, Greece revolutionized rational inquiry and human physical culture.",
    legacy: "Invented the concepts of direct citizen assemblies, tragedy and comedy theater, the Olympic Games, structured geometric math (Euclid), classical architecture, and systematic logical philosophy.",
    famousLeaders: [
      { name: "Pericles", role: "Athenian General & Statesman", period: "c. 495 BCE – 429 BCE", achievement: "Presided over the Golden Age of Athens, promoted voting franchise, and rebuilt the Parthenon/Acropolis monuments." },
      { name: "Leonidas I", role: "Agiad King of Sparta", period: "489 BCE – 480 BCE", achievement: "Held a suicidal, heroic delaying action with 300 elite hoplites at Thermopylae to save Greece's main armies." },
      { name: "Alexander the Great", role: "Hellenistic Conqueror", period: "336 BCE – 323 BCE", achievement: "Spread Greek language, philosophy, science, and town layout models deep into Persia, Egypt, and India." }
    ],
    timeline: [
      {
        year: -1200,
        title: "Mycenaean Civilization Collapse",
        location: "Peloponnese",
        description: "Widespread burning, systemic disruption, and potential invasions destroy the rich bronze-age Mycenaean citadels.",
        significance: "Launches the Greek Dark Ages, deleting early syllabic writing and initiating the slow transition to the iron age."
      },
      {
        year: -776,
        title: "First Historical Olympic Games",
        location: "Olympia, Greece",
        description: "Athletes from diverse warring Greek states arrive at the sacred sanctuary of Elis to compete in foot races.",
        significance: "Establishes a pan-hellenic cultural registry and calendar framework, declaring a sacred truce during war seasons."
      },
      {
        year: -508,
        title: "Birth of Athenian Democracy",
        location: "Athens",
        description: "Statesman Cleisthenes reformulates the tribal system into geographic demes, organizing the sovereign citizen assembly.",
        significance: "Pioneers the world's first direct democracy, allowing citizens to vote directly on laws and exile dangerous figures."
      },
      {
        year: -480,
        title: "Battle of Thermopylae & Salamis",
        location: "Thermopylae / Salamis Strait",
        description: "Spartan hoplites delay the massive Persian army, while Athenian Admiral Themistocles destroys the imperial navy at sea.",
        significance: "Secures the political and intellectual autonomy of Greece, allowing the classical Golden Age to flourish intact."
      },
      {
        year: -146,
        title: "Battle of Corinth & Roman Sacking",
        location: "Corinth",
        description: "Roman consul Mummius sacks the ancient wealthy city of Corinth, executing and enslaving the populace.",
        significance: "Formally ends independent Greek political leagues, integrating Greece as a province of the growing Roman republic."
      }
    ]
  },
  {
    id: "roman_civilization",
    name: "Roman Civilization (Early / Republican)",
    duration: "753 BCE – 27 BCE",
    region: "Italian Peninsula, expanding across the Mediterranean",
    capital: "Rome",
    peakArea: "Western Mediterranean Basin & Levant",
    languages: ["Latin"],
    government: "Mixed Constitutional Republic (Senate, Consuls)",
    symbol: "🦅",
    themeColor: "rose-800",
    coordinates: { x: 41, y: 31 },
    description: "Before graduating into an autocratic empire, Roman Civilization developed from an agrarian Etruscan vassal into a highly organized, republican powerhouse. Bound by civil law and a complex mixed constitution of consuls (executives), a wealthy Senate, and commoner Assemblies (plebeians), Rome engineered peerless military formations and civic infrastructures.",
    legacy: "Introduced the Republican model of government, the tribunician veto for commoners, concrete engineering, the Julian calendar baseline, and formal corporate civil codices.",
    famousLeaders: [
      { name: "Cincinnatus", role: "Roman Dictator & Citizen Farmer", period: "c. 519 BCE – 430 BCE", achievement: "Held absolute absolute power to resolve an army emergency, and voluntarily resigned after 15 days to return to his farm." },
      { name: "Scipio Africanus", role: "Military Commander / Consul", period: "236 BCE – 183 BCE", achievement: "Invaded Carthage's homeland, defeating the legendary general Hannibal at Zama to secure Roman Mediterranean supremacy." },
      { name: "Julius Caesar", role: "Dictator perpetuo / General", period: "100 BCE – 44 BCE", achievement: "Conquered Gaul, passed massive land redistribution reforms, and crossed the Rubicon River, initiating the imperial epoch." }
    ],
    timeline: [
      {
        year: -753,
        title: "Mythological Founding of Rome",
        location: "Palatine Hill, Italy",
        description: "According to oral tradition, twins Romulus and Remus found the city over the Tiber, culminating in Romulus's early reign.",
        significance: "Establishes the early monarchy, initiating the development of Rome's fundamental urban religious sites."
      },
      {
        year: -509,
        title: "Expulsion of Tarquin the Proud & Republican Birth",
        location: "Rome",
        description: "Brutus leads a popular uprising to expel the tyrannical Etruscan king, taking a sacred oath to never suffer a monarch again.",
        significance: "Establishes the Libertas of the Roman Republic, centralizing power within the Consuls and Roman Senate."
      },
      {
        year: -450,
        title: "Drafting of the Twelve Tables of Law",
        location: "Roman Forum",
        description: "A commission writes down fundamental civil and procedural regulations, casting them onto bronze tablets for public viewing.",
        significance: "Forms the baseline of Roman written law, guaranteeing plebeians equal procedural protection against wealthy judges."
      },
      {
        year: -202,
        title: "The Battle of Zama",
        location: "Zama, Tunisia",
        description: "Scipio Africanus uses tactical horn signals to disperse Hannibal's war elephants, crushing the Carthaginian forces.",
        significance: "Terminates the Second Punic War, establishing Rome as the absolute dominant naval and land hegemon of the West."
      },
      {
        year: -44,
        title: "Assassination of Julius Caesar",
        location: "Theatre of Pompey, Rome",
        description: "A conspiracy of senators led by Brutus and Cassius stabs Caesar on the Ides of March to restore the Republic.",
        significance: "Triggers catastrophic civil wars, permanently dismantling the crumbling Republican senate."
      }
    ]
  },
  {
    id: "mayan_civilization",
    name: "Mayan Civilization",
    duration: "c. 2000 BCE – 1697 CE",
    region: "Mesoamerica (Southern Mexico, Guatemala, Belize, Honduras)",
    capital: "Tikal, Calakmul, Chichen Itza, Mayapan",
    peakArea: "324,000 km²",
    languages: ["Mayan Languages (Ch'olti', Yucatec)"],
    government: "Divine City-State Kinships (Ajaw dynasties)",
    symbol: "🐆",
    themeColor: "green-700",
    coordinates: { x: 19, y: 39 },
    description: "Developing deep within the moist Mesoamerican rainforests, the Maya built a remarkably sophisticated civilization without domestic draft animals or metal weaponry. They constructed towering limestone pyramids aligned to precise astronomical solstices, invented highly complex math utilizing positional zeroes, and drafted the only fully phonetic pre-Columbian script.",
    legacy: "Formulated highly precise mathematical calendars, invented the abstract concept of zero independently, preserved detailed celestial orbits, and engineered intensive agricultural swamp canals.",
    famousLeaders: [
      { name: "Jasaw Chan K'awiil I", role: "Ajaw of Tikal", period: "682 CE – 734 CE", achievement: "Defeated rival superpower Calakmul, sparking a glorious cultural and monumental construction renaissance in Tikal." },
      { name: "K'inich Janaab' Pakal", role: "Ajaw of Palenque", period: "615 CE – 683 CE", achievement: "Commissioned the breathtaking Temple of the Inscriptions and oversaw the golden zenith of classic stucco art reliefs." }
    ],
    timeline: [
      {
        year: -2000,
        title: "Pre-Classic Agricultural Origins",
        location: "Petén Basin, Guatemala",
        description: "Tribes clear jungle spaces, farming maize, squash, and beans, and establishing early permanent villages.",
        significance: "Establishes the agrarian and cultural foundations of subsequent monumental Mayan urban centers."
      },
      {
        year: 250,
        title: "Dawn of the Classic Era Golden Age",
        location: "Guatemalan Highlands",
        description: "A major influx of hieroglyphic carvings, monuments, and massive pyramids appears in Tikal and Copán.",
        significance: "Shows the organizational height of divine-king kinship dynasties and active regional trade networks."
      },
      {
        year: 750,
        title: "High Classical War Peak",
        location: "Central Lowlands",
        description: "Severe territorial battles erupt between Tikal and Calakmul, draining urban supplies and agricultural fields.",
        significance: "Triggers deep ecological stress and sociopolitical instability, leading to systemic state strains."
      },
      {
        year: 900,
        title: "Classic Mayan De-urbanization Collapse",
        location: "Southern Lowlands",
        description: "Severe structural droughts, soil exhaustion, and warfare prompt populations to abandon southern jungle cities.",
        significance: "Shifts the Mayan center of power northward into the Yucatan Peninsula, sparking the Post-Classic Toltec-Maya era."
      },
      {
        year: 1697,
        title: "Fall of Nojpetén",
        location: "Lake Petén Itzá, Guatemala",
        description: "Spanish forces row cannons across the lake, storming the island fortress of the Itza Maya.",
        significance: "Extinguishes the last independent, un-conquered indigenous Mesoamerican kingdom."
      }
    ]
  },
  {
    id: "aztec_civilization",
    name: "Aztec Civilization",
    duration: "1345 CE – 1521 CE",
    region: "Valley of Mexico, Central Mesoamerica",
    capital: "Tenochtitlan",
    peakArea: "220,000 km²",
    languages: ["Nahuatl"],
    government: "Imperial Tribute Confederation (Triple Alliance)",
    symbol: "🦅",
    themeColor: "indigo-700",
    coordinates: { x: 17, y: 38 },
    description: "Arriving as the nomadic Mexica tribe, the Aztecs engineered Tenochtitlan, an incredible artificial island-city centered in Lake Texcoco. Empowered by highly intensive marshland agriculture ('chinampas') and a fierce warrior code, they organized the Aztec Triple Alliance, ruling central Mexico through systematic tribute networks and majestic double-pyramids.",
    legacy: "Pioneered chinampa floating gardens, popularized hot cacao drinks, built extensive botanical reserves, and preserved Nahuatl historical and poetic codices.",
    famousLeaders: [
      { name: "Itzcoatl", role: "Founder of the Empire / Tlatoani", period: "1427 CE – 1440 CE", achievement: "Formed the historic Triple Alliance with Texcoco and Tlacopan, liberating the Mexica from foreign rule." },
      { name: "Motecuhzoma I", role: "Fifth Aztec Tlatoani", period: "1440 CE – 1469 CE", achievement: "Oversaw massive territorial expansions, built aqueducts to Tenochtitlan, and secured structural grain reserves." },
      { name: "Motecuhzoma II", role: "Ninth Aztec Tlatoani", period: "1502 CE – 1520 CE", achievement: "Governed the empire at its territorial and religious peak, subsequently meeting Cortes during the Spanish expedition." }
    ],
    timeline: [
      {
        year: 1325,
        title: "Founding of Tenochtitlan",
        location: "Lake Texcoco, Mexico",
        description: "According to myth, the Mexica see an eagle on a cactus eating a snake, establishing their settlement there.",
        significance: "Launches the construction of the colossal island metropolis, utilizing advanced lake engineering."
      },
      {
        year: 1428,
        title: "Formation of the Triple Alliance",
        location: "Valley of Mexico",
        description: "Tenochtitlan allies with Texcoco and Tlacopan to overthrow the dominant Azcapotzalco kingdom.",
        significance: "Launches the political expansion of the Aztec Empire, centralizing military command across the valley."
      },
      {
        year: 1487,
        title: "Consecration of the Great Templo Mayor",
        location: "Tenochtitlan Sacred Precinct",
        description: "Emperor Ahuitzotl dedicates a massive double-temple pyramid dedicated to the rain and sun gods.",
        significance: "Becomes the sacred cosmic navel of Aztec spiritual culture and ritual power."
      },
      {
        year: 1519,
        title: "Landing of Hernán Cortés",
        location: "Gulf Coast / Veracruz",
        description: "Spanish conquistadors make landfall, forge local alliances with Aztec rivals, and march into Tenochtitlan.",
        significance: "Kicks off a rapid diplomatic and biological clash, breaking the traditional isolation of Mesoamerica."
      },
      {
        year: 1521,
        title: "Fall of Tenochtitlan after Heavy Siege",
        location: "Lake Texcoco Basin",
        description: "A combined force of Spaniards and Tlaxcalans besieges the island city, decimated by smallpox.",
        significance: "Destroys the Aztec political core, giving rise to Spanish colonial New Spain."
      }
    ]
  },
  {
    id: "inca_civilization",
    name: "Inca Civilization",
    duration: "1438 CE – 1572 CE",
    region: "Andes Mountain Range, Western South America",
    capital: "Cusco",
    peakArea: "2.0 Million km²",
    languages: ["Quechua", "Aymara", "Puquina"],
    government: "Divine Monarchy & Centralized Socialist Imperial Administration",
    symbol: "☀️",
    themeColor: "amber-500",
    coordinates: { x: 23, y: 47 },
    description: "Spanning the massive heights of the Andes, the Inca Empire ('Tawantinsuyu') was the largest political structure in the pre-Columbian Americas. Lacking draft animals, currency, or a written script, they maintained tight administrative control using Quipus (decimal cord records), engineered a 40,000 km mountain road network, and built colossal earthquake-resistant stone cities.",
    legacy: "Designed steep agricultural mountain terrace systems, engineered the Quipu data-storing system, mastered split-hair seismic stone masonry without mortar, and pioneered freeze-dried potato storage.",
    famousLeaders: [
      { name: "Pachacuti", role: "First Sapa Inca / Unifier", period: "1438 CE – 1471 CE", achievement: "Repelled a Chanka invasion, designed the imperial capital Cusco, and founded the royal retreat of Machu Picchu." },
      { name: "Huayna Capac", role: "Eleventh Sapa Inca", period: "1493 CE – 1527 CE", achievement: "Expanded the empire's boundaries to their absolute historic northern limits and managed immense troop mobilizations." },
      { name: "Atahualpa", role: "Last Reigning Sovereign", period: "1532 CE – 1533 CE", achievement: "Defeated his brother Huascar in a bloody civil war, subsequently captured by Francisco Pizarro's ambush." }
    ],
    timeline: [
      {
        year: 1200,
        title: "Mythic Settlement of Cusco",
        location: "Cusco Valley, Peru",
        description: "Manco Cápac spearheads migration of small Quechua-speaking tribes, establishing a small agricultural city.",
        significance: "Forms the early Cusco Kingdom, securing local valley alliances."
      },
      {
        year: 1438,
        title: "Pachacuti Claims the Imperial Throne",
        location: "Cusco Hills",
        description: "Pachacuti rallies remaining defenders to repel a Chanka siege, initiating massive military campaigns.",
        significance: "Launches the formal Inca Empire, transforming a regional chiefdom into Tawantinsuyu (Kingdom of Four Quarters)."
      },
      {
        year: 1450,
        title: "Construction of Machu Picchu",
        location: "Andean Ridges, Urubamba",
        description: "Inca stonecutters draft a breathtaking geometric royal estate high on a ridge, building earthquake-proof structures.",
        significance: "Showcases the absolute height of Andean architectural precision and mountain water engineering."
      },
      {
        year: 1527,
        title: "Death of Huayna Capac & Civil Breakout",
        location: "Quito / Cusco",
        description: "The Sapa Inca dies of a mysterious European epidemic, setting off a war of succession between Huascar and Atahualpa.",
        significance: "Fractures the imperial armies and political trust, severely weakening resistance just before European contact."
      },
      {
        year: 1572,
        title: "Conquest of Vilcabamba & Fall of Neo-Inca State",
        location: "Vilcabamba Jungle Wilderness",
        description: "Spanish forces capture Túpac Amaru, the last independent Sapa Inca, executing him in Cusco's public plaza.",
        significance: "Brings a definitive, tragic close to Meso-Andean imperial sovereign administrations."
      }
    ]
  }
];

