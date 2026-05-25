export interface HistoricalEra {
  id: string;
  name: string;
  shortName: string;
  startYear: number;
  endYear: number;
  label: string;
  description: string;
}

export interface HistoricalEvent {
  id: string;
  title: string;
  eraId: string;
  year: number; // Positive for CE, Negative for BCE
  category: "Political" | "Warfare" | "Scientific" | "Cultural" | "Religious" | "Disasters" | "Exploration";
  location: string;
  coordinates: { x: number; y: number }; // Percentage for the visual map grid
  shortDescription: string;
  detailedAccount: string;
  figures: string[];
  tags: string[];
}

export interface HistoricalFigure {
  name: string;
  era: string;
  role: string;
  achievement: string;
  period: string;
}

export interface EmpireProfile {
  name: string;
  duration: string;
  region: string;
  legacy: string;
}

export interface InventionProfile {
  name: string;
  period: string;
  origin: string;
  impact: string;
}

export interface DisasterProfile {
  name: string;
  date: string;
  description: string;
  impact: string;
}

export const ERAS_DATA: HistoricalEra[] = [
  {
    id: "prehistoric",
    name: "Prehistoric Era (Before Written Records)",
    shortName: "Prehistoric",
    startYear: -2500000,
    endYear: -3500,
    label: "c. 2.5 Million BCE - 3500 BCE",
    description: "Witness the dawn of early humans, cave paintings, cognitive breakthroughs, agricultural revolution, the domestication of herds, and transition from nomadism into the earliest village settlements."
  },
  {
    id: "ancient",
    name: "Ancient Civilizations & Great Empires",
    shortName: "Ancient World",
    startYear: -3500,
    endYear: 500,
    label: "3500 BCE - 500 CE",
    description: "Explore Sumerian Mesopotamia, Egyptian Pharaonic Pyramids, the Harappan Indus Valley system, classical Greek philosophy, Roman Republic to Empire, rise of major global belief structures, Sanskrit Epic Itihasa (Mahabharata, Ramayana), and Ashokan Mauryan rule."
  },
  {
    id: "medieval",
    name: "Middle Ages & Medieval Kingdoms",
    shortName: "Medieval Period",
    startYear: 500,
    endYear: 1500,
    label: "500 CE - 1500 CE",
    description: "Follow the Golden Age of Islam, European feudal lords, Viking voyages, Tang & Song innovation gates, Indian mathematical peaks, Chola maritime networks, Rajput honor defenses, and the catastrophic Black Death."
  },
  {
    id: "renaissance",
    name: "Renaissance & Age of Exploration",
    shortName: "Renaissance & Trade",
    startYear: 1400,
    endYear: 1700,
    label: "1400 CE - 1700 CE",
    description: "Chart the European rebirth of humanism and classical arts, the Scientific Revolution from Copernicus to Newton, maritime pathways bridging global continents, and the rise of the majestic Mughal & Safavid Empires."
  },
  {
    id: "revolutions",
    name: "Age of Revolutions & Industrialization",
    shortName: "Revolutions & Industry",
    startYear: 1700,
    endYear: 1900,
    label: "1700 CE - 1900 CE",
    description: "Analyze the foundational American and French Revolutions, steam engine global transport corridors, rise of the brave Maratha Confederacy, British colonial monopolies (Battle of Plassey), and the uprising rebellion of 1857."
  },
  {
    id: "world_wars",
    name: "World Wars & Early Modern Global Crises",
    shortName: "World Wars Era",
    startYear: 1900,
    endYear: 1945,
    label: "1900 CE - 1945 CE",
    description: "Observe the absolute cataclysms of World War I and II, the rise of modern states, the Great Depression, the sovereign Indian nonviolent freedom campaign led by Mahatma Gandhi, and the dawn of atomic power."
  },
  {
    id: "cold_war",
    name: "Cold War & Post-War Rebuilding",
    shortName: "Cold War Era",
    startYear: 1945,
    endYear: 1991,
    label: "1945 CE - 1991 CE",
    description: "The long-standing US-USSR ideological standoff, rapid decolonization of India/Pakistan and Africa, human spaceflight (Sputnik & Lunar landings), and the critical creation of early mainframe computers and the Internet."
  },
  {
    id: "contemporary",
    name: "Contemporary Digital Era",
    shortName: "Contemporary Era",
    startYear: 1991,
    endYear: 2026,
    label: "1991 CE - Present Day",
    description: "Track the global world wide web distribution, instant smartphones, advanced robotics and AI breakthroughs, globalized economies, space rovers, and India’s digital-telecom technology renaissance."
  }
];

export const EVENTS_DATA: HistoricalEvent[] = [
  // --- 1. PREHISTORIC ERA ---
  {
    id: "pre_stone_tools",
    title: "Ancients Construct First Proven Stone Tools",
    eraId: "prehistoric",
    year: -2500000,
    category: "Scientific",
    location: "Olduvai Gorge, East Africa",
    coordinates: { x: 50, y: 55 },
    shortDescription: "Plio-Pleistocene hominins fashion crude stone scrapers and axes, commencing the Paleolithic Age.",
    detailedAccount: "Early ancestors utilize basic stone materials to split bones, scrape pelts, and modify wood, establishing the earliest foundation of systematic tool usage in our evolutionary history.",
    figures: ["Homo habilis", "Australopithecus"],
    tags: ["Hominid Evolution", "Stone Age", "Earliest Tools"]
  },
  {
    id: "pre_sapiens",
    title: "Appearance of Anatomically Homo sapiens",
    eraId: "prehistoric",
    year: -300000,
    category: "Cultural",
    location: "Africa (Jebel Irhoud)",
    coordinates: { x: 48, y: 50 },
    shortDescription: "Anatomically modern humans emerge with complex brain structures and language capacities.",
    detailedAccount: "Anatomically modern humans with cranial capacities matching our own emerge in diverse regions of Africa, beginning a gradual cognitive and linguistic pathway that leads to globalization.",
    figures: ["Homo sapiens"],
    tags: ["Anatomy", "Human Origins", "Evolution"]
  },
  {
    id: "cognitive_revolution",
    title: "The Great Cognitive Revolution & Global Migration",
    eraId: "prehistoric",
    year: -70000,
    category: "Cultural",
    location: "Global Migrations out of Africa",
    coordinates: { x: 56, y: 44 },
    shortDescription: "Humans develop complex symbolic vocabulary, mythologies, and spread into Australia, Eurasia, and the Americas.",
    detailedAccount: "Genetic research and fossil records track how humans cross the Red Sea and colonize vast territories. Accompanying this is the rise of imaginary stories, religion, and deep planning.",
    figures: ["Early Sapiens Clans"],
    tags: ["Migration", "Language", "Social Complexity"]
  },
  {
    id: "cave_paintings",
    title: "Lascaux & Bhimbetka Symbolic Cave Art",
    eraId: "prehistoric",
    year: -40000,
    category: "Cultural",
    location: "Bhimbetka, India & Lascaux, France",
    coordinates: { x: 62, y: 42 },
    shortDescription: "Sapiens create intricate carbon-and-ochre cave murals capturing mammoths, wild herds, and hand stencils.",
    detailedAccount: "Representational art breaks through globally. In India's rock shelters at Bhimbetka, hunters paint herds with mineral pigmints to record complex communal dances, spiritual systems, and animal tracking.",
    figures: ["Paleolithic Hunters"],
    tags: ["Cave Art", "Ochre pigments", "Symbolism"]
  },
  {
    id: "agrarian_revolution",
    title: "Agricultural Revolution: Domestication Breakthroughs",
    eraId: "prehistoric",
    year: -12000,
    category: "Scientific",
    location: "Fertile Crescent, Western Asia",
    coordinates: { x: 54, y: 38 },
    shortDescription: "Humans domesticate wheat, barley, and cattle, initiating the transition from foraging to crop cultivation.",
    detailedAccount: "Instead of following herds, communities settle alongside rich silt river basins. They select crop traits, build storage pits, and start managing fields, which allows population density to spike.",
    figures: ["Neolithic Tribes"],
    tags: ["Farming", "Domestication", "Wheat"]
  },
  {
    id: "neolithic_villages",
    title: "First Permanent Settlements: Mehrgarh & Jericho",
    eraId: "prehistoric",
    year: -10000,
    category: "Cultural",
    location: "Mehrgarh (Pakistan) & Jericho (West Bank)",
    coordinates: { x: 51, y: 36 },
    shortDescription: "Mud-brick homes and organized stone defense towers are built, creating the first settled villages.",
    detailedAccount: "Mehrgarh serves as a crucial Indus-basin precursor. Villagers grow dates, herd goats, bake clay vessels, and trade shells, laying the agricultural groundwork for the Bronze Age urban grid.",
    figures: ["Early Villagers"],
    tags: ["Mud-brick", "Jericho", "Mehrgarh", "Pre-Indus"]
  },

  // --- 2. ANCIENT CIVILIZATIONS ---
  {
    id: "sumerian_civilization",
    title: "Sumerian Cities Emerge & Cuneiform Invented",
    eraId: "ancient",
    year: -3500,
    category: "Cultural",
    location: "Sumer, Mesopotamia (Ur and Uruk)",
    coordinates: { x: 53, y: 36 },
    shortDescription: "Sumerians invent the first formal writing system on clay tablets, opening documented history.",
    detailedAccount: "As trading demands surge, accountants devise wedge-like pictographs (cuneiform) in wet clay to catalog tax yields, animal counts, and dynastic logs. Cities like Uruk form majestic brick gate plans.",
    figures: ["Uruk Scribes"],
    tags: ["Cuneiform", "Mesopotamia", "Writing", "Bronze Age"]
  },
  {
    id: "indus_valley_start",
    title: "Indus Valley Civilization & Harappan Urban Grids",
    eraId: "ancient",
    year: -3300,
    category: "Scientific",
    location: "Harappa, Mohenjo-Daro & Lothal",
    coordinates: { x: 62, y: 38 },
    shortDescription: "Fired brick architecture, standardized balance weights, and grand hydraulic drainage channels develop.",
    detailedAccount: "The Indus Valley Civilization coordinates standard baked brick fractions and sanitation grids. Mohenjo-Daro builds the Great Bath structure lined with natural asphalt, while Lothal introduces a massive brick-walled tidal dockyard.",
    figures: ["Harappan City Plan Masters"],
    tags: ["Indus Valley", "Mohenjo-Daro", "Lothal", "Sanitation Grid"]
  },
  {
    id: "egyptian_unification",
    title: "Unification of Upper and Lower Egypt under Narmer",
    eraId: "ancient",
    year: -3100,
    category: "Political",
    location: "Nile River Valley, Egypt",
    coordinates: { x: 48, y: 39 },
    shortDescription: "King Narmer unites Nile principalities, creating the First Dynasty of the Egyptian Old Kingdom.",
    detailedAccount: "Narmer consolidates military forces to control Nile irrigation. This forms a central state administration that builds massive royal tombs, creates hieroglyphics, and manages standard granary projects.",
    figures: ["King Narmer / Menes"],
    tags: ["Nile Valley", "Pharaoh", "Narmer Palette", "Dynasties"]
  },
  {
    id: "giza_pyramids",
    title: "Pharaoh Khufu Orders the Great Pyramids at Giza",
    eraId: "ancient",
    year: -2600,
    category: "Scientific",
    location: "Giza Plateau, Egypt",
    coordinates: { x: 48, y: 38 },
    shortDescription: "The Old Kingdom builds colossal stone monuments with precise mathematical and astronomical alignment.",
    detailedAccount: "Using 2.3 million dressed limestone blocks, architects build the giant tomb of Khufu. The base aligns near-perfectly with north-south indicators, showing high geometric competency and centralized labor power.",
    figures: ["King Khufu", "Architect Hemiunu"],
    tags: ["Pyramids", "Giza", "Old Kingdom", "Astronomy"]
  },
  {
    id: "ramayana_period",
    title: "Treta Era Epoch: Kingdom of Kosala & Ayodhya Chronicles",
    eraId: "ancient",
    year: -2500, // Anchored on traditional / archaeological estimates in Vedic chronology
    category: "Cultural",
    location: "Ayodhya, Mithila, & Sri Lanka",
    coordinates: { x: 65, y: 40 },
    shortDescription: "The sovereign golden rule of Shri Ram and construction of the Ram Setu bridge to reach Lanka.",
    detailedAccount: "Revered as the 'Spiritual Soul of Bharat', Valmiki's Ramayana documents the solar dynasty capital Ayodhya, the building of Ram Setu (floating dynamic Shoal Bridge), and the vanquishing of Ravana to uphold cosmic moral codes.",
    figures: ["Shri Ram", "Sage Valmiki", "Hanuman", "Lakshmana"],
    tags: ["Ayodhya", "Ramayana", "Epic Itihasa", "Ram Setu"]
  },
  {
    id: "akkadian_empire",
    title: "Sargon of Akkad Forges the First Multi-National Empire",
    eraId: "ancient",
    year: -2334,
    category: "Political",
    location: "Mesopotamia (Akkad)",
    coordinates: { x: 53, y: 35 },
    shortDescription: "Sargon the Great unites Akkadian and Sumerian kingdoms under a single centralized tax and military administration.",
    detailedAccount: "Sargon establishes garrison networks, appoints governors to keep local control, and enforces standard weights. This creates the world's earliest proven imperial administrative network.",
    figures: ["Sargon of Akkad"],
    tags: ["Mesopotamia", "First Empire", "Militaries"]
  },
  {
    id: "babylon_hammurabi",
    title: "Hammurabi of Babylon Pens the Codified Law Pillar",
    eraId: "ancient",
    year: -1792,
    category: "Political",
    location: "Babylonian Empire",
    coordinates: { x: 54, y: 36 },
    shortDescription: "A basalt pillar is carved with 282 legal provisions, pioneering standardized public laws.",
    detailedAccount: "Hammurabi writes down 'an eye for an eye' rules to settle disputes over commercial transactions, water allocations, and household crimes, publicizing laws on dynamic stone slabs.",
    figures: ["King Hammurabi"],
    tags: ["Babylon", "Hammurabi Code", "Constitutions", "Law"]
  },
  {
    id: "tut_tutankhamun",
    title: "Enthronement of Boy Pharaoh Tutankhamun",
    eraId: "ancient",
    year: -1332,
    category: "Political",
    location: "Thebes, Egypt",
    coordinates: { x: 49, y: 41 },
    shortDescription: "The young Pharaoh restores traditional polytheistic temples, leaving a pristine gold-stocked burial chamber.",
    detailedAccount: "Tutankhamun reverses the monotheism of Akhenaten. His intact tomb discovery in 1922 showcases exquisite solid gold coffins and lapis-lazuli crowns from the Egyptian New Kingdom.",
    figures: ["Tutankhamun", "Howard Carter"],
    tags: ["Valley of the Kings", "Tutankhamun", "Gold Treasures"]
  },
  {
    id: "ramses_reign",
    title: "Reign of Ramses II & Peace Accord with Hittites",
    eraId: "ancient",
    year: -1279,
    category: "Political",
    location: "Kadesh & Pi-Ramesses, Egypt",
    coordinates: { x: 49, y: 38 },
    shortDescription: "Egypt fights the massive charioted Battle of Kadesh and drafts the world's oldest surviving written peace treaty.",
    detailedAccount: "Ramses II fights Kadesh, builds massive temples at Abu Simbel, and signs a clay peace treaty with Hattusili III, pioneering international diplomacy channels.",
    figures: ["Ramses II", "Muvatalli II"],
    tags: ["Battle of Kadesh", "Abu Simbel", "Peace Treaty"]
  },
  {
    id: "mahabharata_kurukshetra",
    title: "Epic Mahabharata War & Gita Exposition at Kurukshetra",
    eraId: "ancient",
    year: -3139, // Traditional astrological alignment date
    category: "Religious",
    location: "Kurukshetra Plains, India",
    coordinates: { x: 63, y: 39 },
    shortDescription: "The 18-day civil conflict between Pandavas and Kauravas, featuring Bhagavad Gita exposition from Shri Krishna.",
    detailedAccount: "On the plains of Kurukshetra, Shri Krishna delivers philosophical discourse to the warrior Arjuna. Archaeological excavations of PGW ware and underwater Dwarka marine walls (triangular ship anchors) coincide with Kuru structures.",
    figures: ["Shri Krishna", "Arjuna", "Bhishma", "Yudhishthira"],
    tags: ["Mahabharata", "Bhagavad Gita", "Kurukshetra", "Dwarka Submergence"]
  },
  {
    id: "greek_citystates",
    title: "Rise of Greek City-States & Original Olympic Games",
    eraId: "ancient",
    year: -776,
    category: "Cultural",
    location: "Olympia & Athens, Greece",
    coordinates: { x: 46, y: 36 },
    shortDescription: "Independent city-states (poleis) emerge and establish a periodic pan-hellenic sports model.",
    detailedAccount: "Greek cities develop self-governing frameworks. They gather at Olympia to hold pan-Hellenic athletic competitions in honor of Zeus, setting aside armed conflicts during games.",
    figures: ["Early Greek Hoplites"],
    tags: ["Greek Polis", "Olympia", "Athletics", "Zeus"]
  },
  {
    id: "boulder_ashoka",
    title: "Emperor Ashoka Carves Dharma Edicts Globally",
    eraId: "ancient",
    year: -250,
    category: "Religious",
    location: "Sarnath & Girnar, India",
    coordinates: { x: 64, y: 40 },
    shortDescription: "Mauryan ruler adopts Buddhism after Kalinga, carving pacifist and welfare codes on high sandstone pillars.",
    detailedAccount: "Renouncing expansionist warfare, Ashoka establishes sandstone columns with lion capitals. He sends delegates to Greece and Ceylon, and funds free animal hospitals, pioneering ethical state governance.",
    figures: ["Emperor Ashoka", "Devanampiya Piyadasi"],
    tags: ["Mauryan Empire", "Ashoka Pillars", "Dharma Edicts", "Buddhism"]
  },
  {
    id: "gaza_alexander",
    title: "Alexander the Great Invades Northwest India Border",
    eraId: "ancient",
    year: -327,
    category: "Warfare",
    location: "Jhelum River, Punjab region",
    coordinates: { x: 61, y: 37 },
    shortDescription: "Alexander campaigns down the Hindu Kush, clashing at Hydaspes against Porus.",
    detailedAccount: "Alexander's veteran Macedonian phalanx faces King Porus' armored war elephants. Porus loses but gains regional governorship, though weary Greek forces mutiny at the Beas river and turn back.",
    figures: ["Alexander the Great", "King Porus"],
    tags: ["Battle of Hydaspes", "Punjab Conquest", "Greek Phalanx"]
  },
  {
    id: "roman_empire_augustus",
    title: "Julius Caesar's Fall & Reign of Augustus Caesar",
    eraId: "ancient",
    year: -27,
    category: "Political",
    location: "Rome, Italy",
    coordinates: { x: 43, y: 34 },
    shortDescription: "The collapsing Roman Republic transitions into Pax Romana under first emperor Augustus.",
    detailedAccount: "Following Caesar's assassination, his heir Octavian defeats Antony and Cleopatra. He takes the title Augustus, centralizing provinces to launch a golden age of arts and infrastructure.",
    figures: ["Augustus Caesar", "Julius Caesar", "Mark Antony"],
    tags: ["Roman Empire", "Pax Romana", "Senate", "Principate"]
  },
  {
    id: "pompeii_vesuvius",
    title: "Eruption of Mount Vesuvius Preserves Pompeii",
    eraId: "ancient",
    year: 79,
    category: "Disasters",
    location: "Pompeii, Bay of Naples, Italy",
    coordinates: { x: 44, y: 35 },
    shortDescription: "A sudden volcanic eruption buries Roman towns in thick pumice ash, preserving them for centuries.",
    detailedAccount: "Vesuvius erupts violently, suffocating Pompeii and Herculaneum under superheated gas clouds. Standard volcanic ash preserves structures, frescoes, and body hollows, leaving a pristine archaeological artifact.",
    figures: ["Pliny the Younger"],
    tags: ["Vesuvius", "Pompeii Burial", "Volcano", "Roman Empire"]
  },
  {
    id: "christianity_legalization",
    title: "Constantine Legalizes Christianity via Edict of Milan",
    eraId: "ancient",
    year: 313,
    category: "Religious",
    location: "Milan & Rome, Italy",
    coordinates: { x: 43, y: 33 },
    shortDescription: "Emperor Constantine ends system-wide persecution of Christians, moving Roman faith toward the Church.",
    detailedAccount: "Constantine experiences a battlefield vision in 312. In 313, he issues the Edict of Milan, returning seized church property and allowing freedom of worship across Roman realms.",
    figures: ["Emperor Constantine"],
    tags: ["Edict of Milan", "Church Integration", "Christianity"]
  },
  {
    id: "rome_fall",
    title: "The Deposition of Romulus Augustulus & Fall of Rome",
    eraId: "ancient",
    year: 476,
    category: "Political",
    location: "Ravenna, Italy",
    coordinates: { x: 43, y: 32 },
    shortDescription: "Germanic chieftain Odoacer deposes the last Western Roman Emperor, closing antiquity.",
    detailedAccount: "Economic regression, inflation, and Germanic migrations weaken administration. In 476, Romulus Augustulus is surrendered, dissolving the classic western empire.",
    figures: ["Romulus Augustulus", "Odoacer"],
    tags: ["Western Roman Collapse", "Dark Ages", "Germanic Invasions"]
  },

  // --- 3. MIDDLE AGES / MEDIEVAL PERIOD ---
  {
    id: "hijra_medina",
    title: "The Prophet Muhammad Leads the Hijra to Medina",
    eraId: "medieval",
    year: 622,
    category: "Religious",
    location: "Mecca to Medina, Arabia",
    coordinates: { x: 52, y: 43 },
    shortDescription: "The early Muslim community migrates to Medina, establishing the Islamic calendar year 1.",
    detailedAccount: "Facing intense merchant prosecution, Muhammad escapes Mecca. The migration unites Arab factions, forming an organization that builds early Caliphate empires.",
    figures: ["Prophet Muhammad", "Abu Bakr"],
    tags: ["Hijra Migration", "Islamic Empire", "Ummah Creation"]
  },
  {
    id: "gupta_golden_age",
    title: "Gupta Empire Pioneers Decimal System & Metallurgy",
    eraId: "medieval",
    year: 500,
    category: "Scientific",
    location: "Nalanda & Ujjain, India",
    coordinates: { x: 65, y: 41 },
    shortDescription: "Aryabhata calculates Pi and the concept of Zero, while artisans forge the Rust-free Iron Pillar of Delhi.",
    detailedAccount: "Classical Gupta reigns represent a huge scholarly peak. Sanskrit research institutions standardize mathematical placeholders, compute solar year fractions, and cast pure rust-resistant iron structures.",
    figures: ["Aryabhata", "Chandragupta II"],
    tags: ["Gupta Empire", "Rust-free Pillar", "Decimal Invention", "Sanskrit"]
  },
  {
    id: "charlemagne_crowned",
    title: "Pope Crowns Charlemagne Holy Roman Emperor",
    eraId: "medieval",
    year: 800,
    category: "Political",
    location: "St. Peter's Basilica, Rome",
    coordinates: { x: 42, y: 31 },
    shortDescription: "The King of the Franks is crowned, uniting Western Europe and starting the Carolingian Renaissance.",
    detailedAccount: "Pope Leo III crowns Charlemagne, creating a unified European realm. This triggers reforms in court calligraphy, monetary trade, and public church schools, setting up feudal patterns.",
    figures: ["Charlemagne", "Pope Leo III"],
    tags: ["Holy Roman Empire", "Franks", "Feudalism", "Carolingian"]
  },
  {
    id: "chola_expansions",
    title: "Chola Naval Armadas Navigate the Bengal Maritime Loop",
    eraId: "medieval",
    year: 1010,
    category: "Exploration",
    location: "Thanjavur & Strait of Malacca",
    coordinates: { x: 66, y: 52 },
    shortDescription: "Rajaraja Chola constructs Brihadisvara and projects massive naval power to Java and Srivijaya.",
    detailedAccount: "Chola kings construct monolithic granite temples. They launch fleets across the Bay of Bengal to secure spice routes, establishing merchant colonies in Sumatra and Bali.",
    figures: ["Rajaraja Chola I", "Rajendra Chola I"],
    tags: ["Chola Dynasty", "Dravidian Navy", "Thanjavur", "Bay of Bengal"]
  },
  {
    id: "norman_conquest",
    title: "William of Normandy Wins the Battle of Hastings",
    eraId: "medieval",
    year: 1066,
    category: "Political",
    location: "Hastings, England",
    coordinates: { x: 38, y: 26 },
    shortDescription: "Duke William deposes King Harold, altering English linguistics, architecture, and feudal law.",
    detailedAccount: "William lands Normans at Sussex, executes Harold, and builds modern stone castle keeps. He orders the famous Domesday Book land census, bringing French nobility influences to Anglo-Saxon England.",
    figures: ["William the Conqueror", "Harold Godwinson"],
    tags: ["Battle of Hastings", "Normans", "Domesday Survey", "Feudal castles"]
  },
  {
    id: "magna_carta",
    title: "King John Seals Magna Carta at Runnymede",
    eraId: "medieval",
    year: 1215,
    category: "Political",
    location: "Runnymede, England",
    coordinates: { x: 37, y: 27 },
    shortDescription: "A group of baronial rebels forces the King to accept limitations on royal taxation power.",
    detailedAccount: "To fund ongoing battles, King John overtaxes land. Baron groups force him to sign the Great Charter, protecting citizen liberties and laying early foundations for representative Parliaments.",
    figures: ["King John", "Stephen Langton"],
    tags: ["Magna Carta", "Barons", "Civil Rights", "Rule of Law"]
  },
  {
    id: "genghis_khan",
    title: "Genghis Khan Unites Steppe Clans, Founding Mongol Empire",
    eraId: "medieval",
    year: 1206,
    category: "Political",
    location: "Karakorum, Mongolia",
    coordinates: { x: 74, y: 27 },
    shortDescription: "Temujin establishes a massive horse-archery coalition, forging the largest contiguous empire.",
    detailedAccount: "Through skilled horse tactics, code systems, and psychological siege operations, Genghis Khan creates an empire stretching from China to Hungary, establishing secure trading pathways (Pax Mongolica).",
    figures: ["Genghis Khan / Temujin"],
    tags: ["Mongol Empire", "Bow Tactics", "Steppe Nomads", "Silk Route"]
  },
  {
    id: "marco_polo_china",
    title: "Marco Polo Embarks on Journey to Kublai Khan's Court",
    eraId: "medieval",
    year: 1271,
    category: "Exploration",
    location: "Venice to Beijing, China",
    coordinates: { x: 45, y: 29 },
    shortDescription: "A Venetian merchant stays in Mongol China, writing a book that sparks European global interest.",
    detailedAccount: "Polo travels along central trade routes to serve Kublai Khan. His descriptions of paper money, porcelain, coal, and postal systems fascinate European merchants, inspiring future explorers like Columbus.",
    figures: ["Marco Polo", "Kublai Khan"],
    tags: ["Venezia", "Yuan Dynasty", "Exploration Logs", "Silk Road Journey"]
  },
  {
    id: "black_death_plague",
    title: "The Black Death Pandemic Sweeps Afro-Eurasia",
    eraId: "medieval",
    year: 1347,
    category: "Disasters",
    location: "Afro-Eurasian trade corridors",
    coordinates: { x: 48, y: 30 },
    shortDescription: "Yersinia pestis bacteria carried by fleas kills tens of millions, reorganizing feudal labor.",
    detailedAccount: "Entering ports on Genoese ships, the plague ravages cities. The massive loss of life collapses traditional feudal structures, giving serfs leverage to demand fair wages and reshaping Europe.",
    figures: ["Plague Scholars"],
    tags: ["Black Plague", "Yersinia pestis", "Deurbanization", "Labor Scarcity"]
  },
  {
    id: "constantinople_fall",
    title: "Mehmed II Captures the Christian Citadel of Constantinople",
    eraId: "medieval",
    year: 1453,
    category: "Warfare",
    location: "Bosphorus Strait, Byzantine Empire",
    coordinates: { x: 47, y: 32 },
    shortDescription: "Ottoman armies breach classical stone fortifications, closing the Eastern Roman Empire.",
    detailedAccount: "Using massive bronze siege cannons, Sultan Mehmed II breaches Byzantium walls, turning the city into the Ottoman capital Istanbul. This blocks East-West overland trade routes, forcing Europeans to seek sea lanes.",
    figures: ["Mehmed the Conqueror", "Constantine XI"],
    tags: ["Ottoman Empire", "Siege Cannon", "Byzantium", "Istanbul Capital"]
  },

  // --- 4. RENAISSANCE AND AGE OF EXPLORATION ---
  {
    id: "columbus_first_voyage",
    title: "Christopher Columbus Lands in the Caribbean Outposts",
    eraId: "renaissance",
    year: 1492,
    category: "Exploration",
    location: "San Salvador, Bahamas",
    coordinates: { x: 26, y: 44 },
    shortDescription: "The Spanish expedition crosses the Atlantic, beginning a massive exchange of crops, diseases, and colonies.",
    detailedAccount: "Sailing in small caravels, Columbus makes landfall in the Caribbean. This triggers the massive Columbian Exchange of tomatoes, potatoes, and maize, alongside tragic native population collapse from smallpox.",
    figures: ["Christopher Columbus", "Queen Isabella I"],
    tags: ["Atlantic Passage", "Bahamas Landfall", "Sovereignty Clash", "Columbian-Exchange"]
  },
  {
    id: "vasco_gama_india",
    title: "Vasco da Gama Rounds Africa, Reaching Kerala Ports",
    eraId: "renaissance",
    year: 1498,
    category: "Exploration",
    location: "Calicut (Kozhikode), India",
    coordinates: { x: 63, y: 49 },
    shortDescription: "Portuguese captain opens the direct maritime spice highway, bypassing Ottoman caravans.",
    detailedAccount: "Sailing around Africa's stormy Cape of Good Hope, da Gama drops anchor in Kozhikode, entering directly into global spice pipelines and initiating European coastal colonialism in the east.",
    figures: ["Vasco da Gama", "Zamorin of Calicut"],
    tags: ["Maritime Spice Line", "Kerala Port", "Caravels", "Trading Forts"]
  },
  {
    id: "da_vinci_monalisa",
    title: "Leonardo de Vinci Paints the Mona Lisa Portrait",
    eraId: "renaissance",
    year: 1503,
    category: "Cultural",
    location: "Florence, Italy",
    coordinates: { x: 42, y: 31 },
    shortDescription: "De Vinci uses soft smoky shading (sfumato) to create a famous representation of Humanist art.",
    detailedAccount: "Commissioned by Francesco del Giocondo, de Vinci uses advanced anatomical mechanics, atmospheric blue backgrounds, and layered oil washes, representing High Renaissance design principles.",
    figures: ["Leonardo da Vinci", "Lisa Gherardini"],
    tags: ["Florence Renaissance", "Oil Sfumato", "Humanist Portrait"]
  },
  {
    id: "martin_luther_protest",
    title: "Martin Luther Pins the Ninety-Five Theses",
    eraId: "renaissance",
    year: 1517,
    category: "Religious",
    location: "Wittenberg, Germany",
    coordinates: { x: 40, y: 28 },
    shortDescription: "Luther challenges Catholic indulgences, starting the Protestant Reformation and printing press distributions.",
    detailedAccount: "Luther challenges financial payments for salvation. Scribes translate his Latin thesis sheets into German and print them quickly, breaking the Catholic monopoly on theology.",
    figures: ["Martin Luther"],
    tags: ["Wittenberg church", "Protestant Revolt", "Indulgence Debate", "Gutenberg press"]
  },
  {
    id: "magellan_circumnav",
    title: "Magellan Armada Initiates Global Sea Navigation",
    eraId: "renaissance",
    year: 1519,
    category: "Exploration",
    location: "Strait of Magellan to the Philippines",
    coordinates: { x: 19, y: 70 },
    shortDescription: "A Spanish fleet coordinates the first verified globe circumnavigation, mapping the vast Pacific Ocean.",
    detailedAccount: "Commanding five ships, Magellan navigates the storm-lashed southern tip of Argentina. Although Magellan dies in the Philippines, Sebastian Elcano returns with one final ship, proving the true scale of ocean waters.",
    figures: ["Ferdinand Magellan", "Juan Sebastian Elcano"],
    tags: ["Oceanic Passage", "Globe Tour", "Scurvy hardships"]
  },
  {
    id: "mughal_empire_start",
    title: "Babur Defeats Delhi Sultanate, Founding Mughal Empire",
    eraId: "renaissance",
    year: 1526,
    category: "Political",
    location: "Panipat, Haryana, India",
    coordinates: { x: 63, y: 38 },
    shortDescription: "Using mobile cannons and barricades, Babur defeats Ibrahim Lodi to establish Mughal authority.",
    detailedAccount: "Executing strategic trench barricades and matchlock firearms at Panipat, Babur defeats a massive elephant force. This establishes a highly cultured dynasty that builds Agra, Delhi, and Chittor architectures.",
    figures: ["Babur", "Ibrahim Lodi"],
    tags: ["First Panipat Battle", "Wheeled Cannons", "Agra Fortress", "Mughals"]
  },
  {
    id: "copernicus_heliocentric",
    title: "Copernicus Publishes the Earth Heliocentric Theory",
    eraId: "renaissance",
    year: 1543,
    category: "Scientific",
    location: "Warmian Frombork, Poland",
    coordinates: { x: 42, y: 26 },
    shortDescription: "Copernicus models the planets orbiting around the central Sun, challenging church geocentrism.",
    detailedAccount: "His book 'De revolutionibus orbium coelestium' models the Sun as the center of the solar system, replacing the Ptolemaic Earth-centric model and starting the Scientific Revolution.",
    figures: ["Nicolaus Copernicus"],
    tags: ["Heliocentric Model", "Astronomy", "Scientific Revolt"]
  },
  {
    id: "galileo_telescope",
    title: "Galileo Focuses High-Magnification Eyepiece on Jupiter",
    eraId: "renaissance",
    year: 1610,
    category: "Scientific",
    location: "Padua, Venice, Italy",
    coordinates: { x: 43, y: 31 },
    shortDescription: "Galileo observes Jupiter moons and sunspots, confirming heliocentric orbits with physical evidence.",
    detailedAccount: "Galileo builds custom glass optics to look at the night sky. He discovers four moons orbiting Jupiter, showing that not all celestial bodies revolve around the Earth, which draws intense Church inquisition trials.",
    figures: ["Galileo Galilei"],
    tags: ["Glass Refractor", "Jupiter Moons", "Vatican Inquisition", "Modern Physics"]
  },
  {
    id: "newton_principia",
    title: "Newton Formulates Mathematical Laws of Gravity & Force",
    eraId: "renaissance",
    year: 1687,
    category: "Scientific",
    location: "London, England",
    coordinates: { x: 38, y: 26 },
    shortDescription: "Sir Isaac Newton publishes 'Principia', unifying earthly and heavenly mechanics under gravity equations.",
    detailedAccount: "Newton writes foundational mathematical principles. He combines gravity and three universal laws of motion into clear calculus equations, demonstrating that identical physical forces control orbital planets and falling apples.",
    figures: ["Sir Isaac Newton"],
    tags: ["Principia Mathematica", "Gravity calculus", "Optics", "Unifying Physics"]
  },

  // --- 5. AGE OF REVOLUTIONS AND INDUSTRIALIZATION ---
  {
    id: "plassey_battle",
    title: "The Battle of Plassey Instigates Colonial Taxation",
    eraId: "revolutions",
    year: 1757,
    category: "Warfare",
    location: "Palashi, Bengal, India",
    coordinates: { x: 67, y: 41 },
    shortDescription: "Robert Clive defeats Nawab Siraj-ud-Daulah, initiating direct East India Company rule.",
    detailedAccount: "Using financial bribes to buy off army general Mir Jafar during rain-soaked cannon fights, Clive secures control over the rich Bengal treasury, turning a private joint-stock merchant company into a taxation power.",
    figures: ["Robert Clive", "Nawab Siraj-ud-Daulah", "Mir Jafar"],
    tags: ["Bengal Diwani", "East India Merchant", "Treason plot", "Plassey Bengal"]
  },
  {
    id: "american_independence",
    title: "Declaration of Independence Signed in Philadelphia",
    eraId: "revolutions",
    year: 1776,
    category: "Political",
    location: "Philadelphia, Pennsylvania, USA",
    coordinates: { x: 23, y: 41 },
    shortDescription: "Thirteen British colonies draft a document asserting self-determination and Republican representation.",
    detailedAccount: "Refusing to pay British taxes without direct Parliament representation, colonial assemblies organize a continental army and draft a document declaring all human beings equal with basic natural rights.",
    figures: ["Thomas Jefferson", "George Washington", "Benjamin Franklin"],
    tags: ["Independence Draft", "Philadelphia Hall", "Anti-colonial", "Sovereign Republic"]
  },
  {
    id: "french_revolution",
    title: "Angry Citizens Raid Bastille, Launching French Revolution",
    eraId: "revolutions",
    year: 1789,
    category: "Political",
    location: "Paris, France",
    coordinates: { x: 40, y: 31 },
    shortDescription: "Popular uprisings overthrow King Louis XVI, championing liberty, equality, and human rights.",
    detailedAccount: "Faced with sky-high bread costs and national bankruptcy, Parisian assemblies storm the Bastille prison. They draft the Declaration of the Rights of Man, dissolving feudal privileges and introducing the guillotine.",
    figures: ["Maximilien Robespierre", "King Louis XVI", "Marquis de Lafayette"],
    tags: ["Bastille Raid", "Declaration of Rights", "Reign of Terror", "Democracy shift"]
  },
  {
    id: "steam_engine_watt",
    title: "James Watt Patented High-Pressure Condenser",
    eraId: "revolutions",
    year: 1769,
    category: "Scientific",
    location: "Glasgow, Scotland",
    coordinates: { x: 37, y: 24 },
    shortDescription: "Watt improves early steam boilers, powering factories, water pumps, and railways globally.",
    detailedAccount: "Watt builds a separate steam condenser chamber to limit fuel waste. This turns steam power from a basic mine pump into a highly efficient rotational engine block that powers looms, ship propellors, and locomotives.",
    figures: ["James Watt", "Matthew Boulton"],
    tags: ["Steam Condenser", "Rotational Crank", "Coal Mines", "Industrial Fabric"]
  },
  {
    id: "uprising_1857",
    title: "The Battle of Jhansi & First Great Indian Rebellion",
    eraId: "revolutions",
    year: 1857,
    category: "Warfare",
    location: "Jhansi, Meerut, Delhi",
    coordinates: { x: 64, y: 40 },
    shortDescription: "Indian soldiers rebel against greased cartridge rules, launching a fierce armed liberation war.",
    detailedAccount: "Outraged sepoy soldiers at Meerut mutiny and march on Delhi. Rani Lakshmibai of Jhansi leads cavalry forces onto battle lines to resist annexation forces before losing her life, prompting the British Crown to directly take over from the East India Company.",
    figures: ["Rani Lakshmibai", "Mangal Pandey", "Tatya Tope", "Bahadur Shah Zafar"],
    tags: ["Jhansi Citadel", "First Independence War", "Crown Takeover", "Cavalry Rebellion"]
  },
  {
    id: "bell_telephone",
    title: "Alexander Bell Transmits Decipherable Footprint Speech",
    eraId: "revolutions",
    year: 1876,
    category: "Scientific",
    location: "Boston, Massachusetts, USA",
    coordinates: { x: 24, y: 40 },
    shortDescription: "Bell designs a magnetic voice transmitter, replacing telegraph clicks with direct speech lines.",
    detailedAccount: "Using acid liquid transmitters, Bell converts vocal vibrations into electric currents on copper wire, calling 'Mr. Watson, come here, I want to see you', launching the global telecom era.",
    figures: ["Alexander Graham Bell", "Thomas Watson"],
    tags: ["Acoustic Speech", "Telecom Wire", "Bell Patent", "Electric Voice"]
  },
  {
    id: "darwin_evolution",
    title: "Charles Darwin Drafts the Theory of Natural Selection",
    eraId: "revolutions",
    year: 1859,
    category: "Scientific",
    location: "Down House, Kent, England",
    coordinates: { x: 38, y: 26 },
    shortDescription: "Darwin publishes the Origin of Species, arguing that life adaptively evolves through environmental selection.",
    detailedAccount: "Drawing on finch beak variations mapped across South America and the Galápagos, Darwin models how beneficial biological traits accumulate over generations, transforming biology and challenging theological creation narratives.",
    figures: ["Charles Darwin", "Alfred Russel Wallace"],
    tags: ["Natural Selection", "Galapagos Origin", "Darwinian Evolution"]
  },

  // --- 6. WORLD WARS ERA ---
  {
    id: "archduke_assassination",
    title: "Assassination of Franz Ferdinand Sparks World War I",
    eraId: "world_wars",
    year: 1914,
    category: "Warfare",
    location: "Sarajevo, Bosnia",
    coordinates: { x: 44, y: 32 },
    shortDescription: "A Serbian nationalist assassinates the Austro-Hungarian heir, activating complex military alliances.",
    detailedAccount: "Gavrilo Princip shoots Archduke Franz Ferdinand in Sarajevo. This activates mutual defense alliances, drawing Europe into a four-year conflict of muddy trench battles, chemical gas, and heavy field artillery.",
    figures: ["Archduke Franz Ferdinand", "Gavrilo Princip"],
    tags: ["Sarajevo Shot", "Alliance Grid", "World War 1", "Trench Mortar"]
  },
  {
    id: "bolshevik_revolution",
    title: "Bolsheviks Invade Winter Palace, Creating Soviet State",
    eraId: "world_wars",
    year: 1917,
    category: "Political",
    location: "Petrograd, Russia",
    coordinates: { x: 47, y: 24 },
    shortDescription: "Vladimir Lenin leads a Russian communist revolution, founding the early USSR.",
    detailedAccount: "Outraged by massive war casualties and bread shortages, Russian unions overthrow the Tsar's cabinet. Lenin coordinates armed Bolshevik guards, nationalizing heavy factories and land holdings to establish the Soviet Union.",
    figures: ["Vladimir Lenin", "Leon Trotsky", "Tsar Nicholas II"],
    tags: ["Red October", "Communist State", "Soviet Union", "Petrograd Soviet"]
  },
  {
    id: "great_depression_wallst",
    title: "Wall Street Crash Sparks Global Great Depression",
    eraId: "world_wars",
    year: 1929,
    category: "Disasters",
    location: "New York City, USA",
    coordinates: { x: 23, y: 41 },
    shortDescription: "Panic selling on the Stock Exchange wipes out millions, closing banks and triggering global unemployment.",
    detailedAccount: "Over-leveraged stock margins burst on Black Tuesday. American bank networks collapse, halting agricultural loans globally, which creates severe dustbowl crises and helps fuel political extremism in Europe.",
    figures: ["Herbert Hoover"],
    tags: ["Black Tuesday", "Depression Era", "Dust Bowl", "Bank Insolvency"]
  },
  {
    id: "gandhi_salt_march",
    title: "Gandhian Salt March: Nonviolent Protest Breakthrough",
    eraId: "world_wars",
    year: 1930,
    category: "Religious",
    location: "Sabarmati to Dandi, Gujarat, India",
    coordinates: { x: 62, y: 41 },
    shortDescription: "Gandhi walks 240 miles to construct free sea salt, challenging British monopoly taxes.",
    detailedAccount: "Mahatma Gandhi leads a peaceful march to Dandi Beach to gather natural sea salt. This challenges British extractive taxes and inspires thousands, starting nationwide civil disobedience.",
    figures: ["Mahatma Gandhi", "Sarojini Naidu"],
    tags: ["Salt Satyagraha", "Dandi Shore", "Civil Disobedience", "Ahmsa Doctrine"]
  },
  {
    id: "worldwar2_poland",
    title: "Germany Invades Poland, Commencing World War II",
    eraId: "world_wars",
    year: 1939,
    category: "Warfare",
    location: "Westerplatte, Danzig, Poland",
    coordinates: { x: 41, y: 28 },
    shortDescription: "Hitler's blitzkrieg tanks roll across borders, triggering British and French war entries.",
    detailedAccount: "Using massive tank divisions and tactical dive bombers, Nazi Germany invades Poland, initiating World War II. The conflict leads to extreme human devastation and the targeted murder of six million Jews in the Holocaust.",
    figures: ["Adolf Hitler", "Winston Churchill", "Franklin D. Roosevelt"],
    tags: ["Blitzkrieg", "Poland Border", "Holocaust Tragedy", "World War 2"]
  },
  {
    id: "atomic_bomb_hiroshima",
    title: "Atomic Weapon Deployed on Hiroshima and Nagasaki",
    eraId: "world_wars",
    year: 1945,
    category: "Scientific",
    location: "Hiroshima and Nagasaki, Japan",
    coordinates: { x: 80, y: 37 },
    shortDescription: "U.S. bombers drop atomic fission weapons, forcing Japan's surrender and launching the nuclear age.",
    detailedAccount: "The U.S. deploys atomic weapons over Hiroshima and Nagasaki. The sudden blast and long-term radiation kill over 150,000 citizens in seconds, forcing Emperor Hirohito's surrender and ushering in nuclear geopolitics.",
    figures: ["Harry S. Truman", "J. Robert Oppenheimer"],
    tags: ["B-29 Superfortress", "Atomic Fission", "Radiation Fall", "Japan Surrender"]
  },

  // --- 7. COLD WAR ERA ---
  {
    id: "tryst_destiny_freedom",
    title: "Declarations of Sovereignty in Independent India",
    eraId: "cold_war",
    year: 1947,
    category: "Political",
    location: "New Delhi, India",
    coordinates: { x: 63, y: 39 },
    shortDescription: "India secures sovereign freedom from Britain at midnight, led by Jawaharlal Nehru.",
    detailedAccount: "Following long decades of nonviolent and armed freedom struggles, India secures independence. Prime Minister Nehru delivers his 'Tryst with Destiny' address as colonial forces withdraw, though the nation faces a painful partition of borders.",
    figures: ["Jawaharlal Nehru", "Sardar Vallabhbhai Patel", "Muhammad Ali Jinnah"],
    tags: ["Indian Independence", "Tryst with Destiny", "New Delhi", "Lal Bahadur"]
  },
  {
    id: "sputnik_space_launch",
    title: "USSR Deploys Sputnik 1, Starting the Space Race",
    eraId: "cold_war",
    year: 1957,
    category: "Scientific",
    location: "Baikonur Cosmodrome, Kazakhstan",
    coordinates: { x: 57, y: 28 },
    shortDescription: "Soviet engineers launch the first artificial satellite, initiating deep space exploration.",
    detailedAccount: "Using a customized rocket booster, Soviet engineers launch Sputnik, transmitting radio beeps down to Earth. This starts the Cold War Space Race between the US and USSR.",
    figures: ["Sergei Korolev"],
    tags: ["Sputnik Radio", "Rocket Booster", "Satellite orbit", "Space Race"]
  },
  {
    id: "cuban_missile",
    title: "Thirteen-Day Cuban Missile Standby Crisis",
    eraId: "cold_war",
    year: 1962,
    category: "Political",
    location: "Havana, Cuba & Washington DC, USA",
    coordinates: { x: 26, y: 44 },
    shortDescription: "The USA and USSR reach the brink of nuclear war over Soviet missiles placed in Cuba.",
    detailedAccount: "American spy planes locate Soviet nuclear silos in Cuba. President Kennedy orders a naval quarantine around the island, leading to tense negotiations before Khrushchev agrees to dismantle the weapon structures.",
    figures: ["John F. Kennedy", "Nikita Khrushchev", "Fidel Castro"],
    tags: ["Cuban Silos", "Air Quarantine", "White House Crisis", "Red Telephone"]
  },
  {
    id: "apollo_lunar_landing",
    title: "Apollo 11 Astronauts Walk on the Moon",
    eraId: "cold_war",
    year: 1969,
    category: "Exploration",
    location: "Sea of Tranquility, Moon",
    coordinates: { x: 23, y: 41 }, // Control Center USA
    shortDescription: "Astronaut Neil Armstrong takes 'one giant leap for mankind' on the Moon.",
    detailedAccount: "The Apollo 11 vehicle travels to the Moon. Over 600 million viewers watch Neil Armstrong set foot on the lunar soil, fulfilling President Kennedy's lunar challenge and demonstrating high engineering power.",
    figures: ["Neil Armstrong", "Buzz Aldrin", "Michael Collins"],
    tags: ["Lunar Module", "Apollo Command", "Moon Soil", "NASA Flight"]
  },
  {
    id: "vietnam_war_peak",
    title: "Clash of Ideologies Peak in the Vietnam War",
    eraId: "cold_war",
    year: 1968,
    category: "Warfare",
    location: "Saigon, Vietnam",
    coordinates: { x: 74, y: 45 },
    shortDescription: "U.S. forces clash with Viet Cong guerrilla divisions across tropical jungle basins.",
    detailedAccount: "The USA commits half a million troops to defend South Vietnam, while Viet Cong forces use effective tunnel systems and ambushes, representing intense global proxy fights during the Cold War.",
    figures: ["Ho Chi Minh", "Lyndon B. Johnson"],
    tags: ["Viet Cong Tunnels", "Saigon Siege", "Proxy Warfare"]
  },
  {
    id: "apartheid_mandela_struggle",
    title: "Nelson Mandela Leads Fight Against Apartheid Segregation",
    eraId: "cold_war",
    year: 1964,
    category: "Political",
    location: "Rivonia & Robben Island, South Africa",
    coordinates: { x: 49, y: 65 },
    shortDescription: "Anti-apartheid leader is sentenced to life, becoming an international icon for equal rights.",
    detailedAccount: "Leading the African National Congress, Mandela challenges institutional racial segregation in South Africa. He is imprisoned on Robben Island, transforming the anti-apartheid movement into a powerful global human rights campaign.",
    figures: ["Nelson Mandela", "F.W. de Klerk"],
    tags: ["ANC Protest", "Robben Island", "Human Rights", "Freedom struggle"]
  },
  {
    id: "berlin_wall_fall",
    title: "Happy Crowds Dismantle the Defiant Berlin Wall",
    eraId: "cold_war",
    year: 1989,
    category: "Political",
    location: "Berlin, Germany",
    coordinates: { x: 40, y: 28 },
    shortDescription: "East and West Germans pull down concrete divide layers, starting Soviet bloc easing.",
    detailedAccount: "Amidst popular democratic protests across Central Europe, GDR spokesmen mistakenly announce immediate border crossings. Eager crowds storm checkpoints and begin dismantling the concrete wall.",
    figures: ["Egon Krenz", "Mikhail Gorbachev"],
    tags: ["Checkpoint Charlie", "Wall demolition", "Cold War Ending"]
  },
  {
    id: "soviet_union_collapse",
    title: "The USSR Dissolves, Ending the Cold War",
    eraId: "cold_war",
    year: 1991,
    category: "Political",
    location: "Moscow, Russia",
    coordinates: { x: 48, y: 23 },
    shortDescription: "Gorbachev resigns and the Soviet flag is lowered, creating fifteen independent republics.",
    detailedAccount: "Economic limits and political openings (Glasnost and Perestroika) split regional republics. On December 25, 1991, the Soviet flag is lowered over the Kremlin, establishing independent republics.",
    figures: ["Mikhail Gorbachev", "Boris Yeltsin"],
    tags: ["Soviet Dissolution", "Kremlin Shift", "Fifteen Republics", "End of Cold War"]
  },

  // --- 8. CONTEMPORARY ERA ---
  {
    id: "economic_liberalisation_91",
    title: "India Coordinates Major Economic Liberalisation",
    eraId: "contemporary",
    year: 1991,
    category: "Political",
    location: "New Delhi, India",
    coordinates: { x: 63, y: 39 },
    shortDescription: "India reduces commercial licensing, opening pathways to modern IT and corporate centers.",
    detailedAccount: "Faced with a payment balance crisis, Finance Minister Manmohan Singh devalues the Rupee and slashes state licensing rules. This opens Indian trade globally, sparking an urban high-tech and software explosion.",
    figures: ["Manmohan Singh", "P.V. Narasimha Rao"],
    tags: ["Economic Reforms", "IT Outsourcing", "Global Trade"]
  },
  {
    id: "internet_mainstream",
    title: "World Wide Web Browser Mosaic Launches Globally",
    eraId: "contemporary",
    year: 1993,
    category: "Scientific",
    location: "CERN, Switzerland & Netscape, USA",
    coordinates: { x: 21, y: 41 },
    shortDescription: "The public World Wide Web code turns personal computers into a global grid network.",
    detailedAccount: "Building on Tim Berners-Lee's hyper-text transport protocols, Mosaic launches a visual internet browser. This turns data cables into a mainstream platform, sparking a massive digital transformation.",
    figures: ["Tim Berners-Lee", "Marc Andreessen"],
    tags: ["WWW Protocols", "Mosaic Browser", "Fiber Optics", "Digital Revolution"]
  },
  {
    id: "september_eleven",
    title: "Terrorist September Eleventh Assaults in New York",
    eraId: "contemporary",
    year: 2001,
    category: "Warfare",
    location: "New York City, USA",
    coordinates: { x: 23, y: 41 },
    shortDescription: "Al-Qaeda hijackers crash commercial airliners into the World Trade Center towers.",
    detailedAccount: "Four hijacked planes target key landmarks, destroying the Twin Towers and causing thousands of casualties, reshaping global travel rules and fueling military interventions in Afghanistan and Iraq.",
    figures: ["George W. Bush"],
    tags: ["Twin Towers", "Pentagon Target", "War on Terror", "Aviation Security"]
  },
  {
    id: "smartphone_revolution_iphone",
    title: "The Multi-Touch Capacitive Human Smartphone Debuts",
    eraId: "contemporary",
    year: 2007,
    category: "Scientific",
    location: "San Francisco, California, USA",
    coordinates: { x: 18, y: 41 },
    shortDescription: "Steve Jobs showcases the iPhone, introducing mobile-first software landscapes.",
    detailedAccount: "Using capacitive multi-touch displays and app store models, the smartphone puts high-speed internet directly into pockets, quickly replacing mechanical keyboards and expanding social networks.",
    figures: ["Steve Jobs"],
    tags: ["Capacitive Glass", "App Store Grid", "iPhone Launch", "Mobile Economy"]
  },
  {
    id: "arab_spring_uprisings",
    title: "Social Media Coordinate the Sudden Arab Spring Uprisings",
    eraId: "contemporary",
    year: 2011,
    category: "Political",
    location: "Cairo, Tunis & Tripoli",
    coordinates: { x: 50, y: 42 },
    shortDescription: "Popular uprisings challenge long-standing authoritarian regimes, utilizing digital coordination.",
    detailedAccount: "Sparked by Mohamed Bouazizi's protest in Tunisia, millions block the streets of Cairo and Tunis. Demonstrators coordinate protests through digital channels, challenging regional administrations.",
    figures: ["Mohamed Bouazizi", "Hosni Mubarak"],
    tags: ["Tunis Protest", "Tahrir Square", "Social Media Coordination"]
  },
  {
    id: "spacex_reusable_rocket",
    title: "Vertical Landings Validate Reusable Falcon Rocketry",
    eraId: "contemporary",
    year: 2015,
    category: "Scientific",
    location: "Cape Canaveral, Florida, USA",
    coordinates: { x: 24, y: 43 },
    shortDescription: "Guidance thrusters land orbital booster rockets vertically, slashing space-launch budgets.",
    detailedAccount: "Using landing legs and cold gas grid fins, space tech teams land rocket boosters vertically at Cape Canaveral, reducing space launch costs and paving the way for deep space travel.",
    figures: ["SpaceX Engineering Team"],
    tags: ["Grid Fin Controls", "Vertical Return", "Orbital Boosters", "Mars Logistics"]
  },
  {
    id: "covid19_lockdowns",
    title: "COVID-19 Sapiens Pandemics & Global Quarantine",
    eraId: "contemporary",
    year: 2020,
    category: "Disasters",
    location: "Global quarantine zones",
    coordinates: { x: 47, y: 39 },
    shortDescription: "SARS-CoV-2 spread triggers strict border closures and remote workflow patterns.",
    detailedAccount: "A highly contagious virus spreads rapidly, forcing countries to close borders. This prompts emergency vaccine research and a quick transition to visual remote work tools.",
    figures: ["Global Bio-Researchers"],
    tags: ["SARS Vaccines", "Remote Work", "Quarantine Shore", "Pandemic Core"]
  },
  {
    id: "ai_deep_learning_rise",
    title: "Transformer Deep Neural Models & ChatGPT Emerge",
    eraId: "contemporary",
    year: 2022,
    category: "Scientific",
    location: "Silicon Valley, California, USA",
    coordinates: { x: 18, y: 40 },
    shortDescription: "Generative AI systems process massive natural text, revolutionizing human labor.",
    detailedAccount: "Neural architectures trained on gigantic arrays of human text books demonstrate the ability to translate files, write developer code, and carry on conversational work, transforming professional and creative fields.",
    figures: ["Generative Sponsoring Teams"],
    tags: ["Transformer Models", "Generative Nodes", "Large Language Chips"]
  },
  {
    id: "chandrayaan3_landing",
    title: "Chandrayaan-3 Lands Near the Lunar South Pole",
    eraId: "contemporary",
    year: 2023,
    category: "Scientific",
    location: "Lunar South Pole (Control: Bengaluru, India)",
    coordinates: { x: 67, y: 46 },
    shortDescription: "India successfully lands a robotic probe on the Moon's South Pole, locating water ice resources.",
    detailedAccount: "Indian space scientists land the Vikram probe near the Moon's South Pole. The Pragyan rover discovers sulfur, stone fragments, and oxygen, showing that South Pole water ice can support future human space bases.",
    figures: ["ISRO Space Scientists"],
    tags: ["Lunar South Pole", "Vikram Lander", "Pragyan Rover", "Water Ice", "ISRO"]
  }
];

// SUPPLEMENTARY DATABASES
export const HISTORICAL_FIGURES: HistoricalFigure[] = [
  { name: "Julius Caesar", era: "Ancient", role: "Roman Dictator", achievement: "Transformed Roman Republic to Empire, crossed Rubicon", period: "100 BCE - 44 BCE" },
  { name: "Alexander the Great", era: "Ancient", role: "Macedonian Conqueror", achievement: "Conquered Persian Empire, spread Hellenistic culture", period: "356 BCE - 323 BCE" },
  { name: "Confucius", era: "Ancient", role: "Chinese Philosopher", achievement: "Authored teachings on ethics, rites, filial piety in Analects", period: "551 BCE - 479 BCE" },
  { name: "Ashoka the Great", era: "Ancient", role: "Mauryan Emperor", achievement: "Embraced Buddhism, built pacifying rock pillars across India", period: "304 BCE - 232 BCE" },
  { name: "Socrates", era: "Ancient", role: "Greek Philosopher", achievement: "Pioneered structured philosophical questioning & ethics", period: "470 BCE - 399 BCE" },
  { name: "Genghis Khan", era: "Medieval", role: "Mongolian Khan", achievement: "Unified nomads, established the largest contiguous empire", period: "1162 CE - 1227 CE" },
  { name: "Saladin", era: "Medieval", role: "Sultan of Egypt/Syria", achievement: "Recaptured Jerusalem during Crusades with military chivalry", period: "1137 CE - 1193 CE" },
  { name: "Charlemagne", era: "Medieval", role: "Franks High King", achievement: "Unified Western Europe, crowned Holy Roman Emperor", period: "747 CE - 814 CE" },
  { name: "Chhatrapati Shivaji Maharaj", era: "Renaissance", role: "Maratha Founder", achievement: "Pioneered coastal naval defense & guerrilla fortress combat", period: "1630 CE - 1680 CE" },
  { name: "Maharana Pratap", era: "Renaissance", role: "Mewar Sovereign", achievement: "Resisted vassalage at Haldighati, kept Rajput freedom", period: "1540 CE - 1597 CE" },
  { name: "Sir Isaac Newton", era: "Renaissance", role: "English Physicist", achievement: "Formulated gravity mathematical equations & classical laws of motion", period: "1643 CE - 1727 CE" },
  { name: "Albert Einstein", era: "Modern", role: "Theoretical Physicist", achievement: "Formulated relativity theories, changing understanding of space-time", period: "1879 CE - 1955 CE" },
  { name: "Mahatma Gandhi", era: "Modern", role: "Indian Freedom Leader", achievement: "Pioneered Satyagraha nonviolent resistance to end British rule", period: "1869 CE - 1948 CE" },
  { name: "Nelson Mandela", era: "Modern", role: "South African President", achievement: "Dismantled Apartheid, spent 27 years in prison, won Nobel Peace Prize", period: "1918 CE - 2013 CE" }
];

export const EMPIRES_DATA: EmpireProfile[] = [
  { name: "Mauryan Empire", duration: "322 BCE - 185 BCE", region: "Indian Subcontinent", legacy: "Unified India, constructed rock pillars, spread Buddhism under Ashoka" },
  { name: "Gupta Empire", duration: "319 CE - 543 CE", region: "Northern & Central India", legacy: "Indian Golden Era of mathematics (Pi and Zero calculated), metallurgy, classical Sanskrit arts" },
  { name: "Roman Empire", duration: "27 BCE - 476 CE", region: "Europe, Mediterranean Basin", legacy: "Systematized civil law systems, aqueducts, arches, paved military Highways, Pax Romana" },
  { name: "Mongol Empire", duration: "1206 CE - 1368 CE", region: "Europe & Asia (Contiguous)", legacy: "Reopened Silk Road trade routes, developed postal systems, unified nomadic tribes" },
  { name: "Ottoman Empire", duration: "1299 CE - 1922 CE", region: "Eurasia, Middle East", legacy: "Bridged European-Asian trade, designed massive bronze siege artillery, built grand architecture" },
  { name: "Mughal Empire", duration: "1526 CE - 1857 CE", region: "Indian Subcontinent", legacy: "Erected monuments like Taj Mahal, integrated trading guilds, standardized rupees" },
  { name: "British Empire", duration: "16th Century - 20th Century", region: "Global Colonies", legacy: "Spread English logistics, established global colonies, built railway lines, initiated industrial trade networks" }
];

export const INVENTIONS_DATA: InventionProfile[] = [
  { name: "The Wheel", period: "c. 3500 BCE", origin: "Mesopotamia", impact: "Revolutionized land transport, animal hauling, pottery mechanics" },
  { name: "Writing (Cuneiform)", period: "c. 3200 BCE", origin: "Mesopotamia (Sumer)", impact: "Enabled tax records, legal codes, custom catalogs, and historical memory writing" },
  { name: "Papermaking", period: "c. 105 CE", origin: "China (Han Dynasty)", impact: "Slashed costs of record keeping, spreading scholastic learning" },
  { name: "Gutenberg Printing Press", period: "c. 1440 CE", origin: "Germany (Mainz)", impact: "Enabled mass distribution of booklets, starting the Protestant Reformation" },
  { name: "Steam Engine Improvement", period: "1769 CE", origin: "Scotland (James Watt)", impact: "Driven factories, heavy water pumps, cargo ship turbines, and railways" },
  { name: "The Telephone", period: "1876 CE", origin: "USA (Alexander Bell)", impact: "Converted vocal expressions into copper-wire signals, starting modern telecommunication networks" },
  { name: "World Wide Web", period: "1989 CE", origin: "Switzerland (Timothy Berners-Lee)", impact: "Interlinked virtual databases, creating smartphones, remote work, and instant global connectivity" },
  { name: "Artificial Intelligence (LLMs)", period: "2017-Present", origin: "Global Research", impact: "Automates translation, logical calculation, and programmatic design, revolutionizing business" }
];

export const DISASTERS_DATA: DisasterProfile[] = [
  { name: "The Black Death Plague", date: "1347 CE - 1351 CE", description: "Bacterial infestation (Yersinia pestis) flowing along Silk Road routes", impact: "Decimated 30-60% of European populations, ending classic feudal servitude" },
  { name: "Krakatoa Volcano Explosion", date: "1883 CE", description: "Violent geothermal blast of a volcanic island in Indonesia", impact: "Blew ash clouds across global skies, cooling world temperatures for years and causing tsunamis" },
  { name: "Spanish Influenza Pandemic", date: "1918 CE - 1920 CE", description: "An H1N1 influenza virus spreading during soldier returns from WWI", impact: "Infected 500 million citizens, killing over 50 million, leading to public mask enforcement" },
  { name: "Chernobyl Nuclear Meltdown", date: "1986 CE", description: "Flawed reactor cooling core explodes in Ukraine, USSR", impact: "Spewed toxic radioactive isotopes over northern Europe, creating a silent exclusion zone" },
  { name: "COVID-19 Pandemic Standby", date: "2020 CE - 2023 CE", description: "Severe respiratory SARS-CoV-2 spreads globally via air droplets", impact: "Triggered strict national quarantines, border blockades, remote work models" }
];
