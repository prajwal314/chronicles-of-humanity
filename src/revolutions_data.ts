export interface RevolutionPoint {
  id: string;
  title: string;
  yearLabel?: string;
  description: string;
  significance: string;
  context?: string;
}

export interface RevolutionSection {
  id: string;
  title: string;
  icon: string;
  color: { border: string; text: string; bg: string; activeBg: string };
  lightColor: { border: string; text: string; bg: string; activeBg: string };
  description: string;
  points: RevolutionPoint[];
}

export interface RevTimelineEvent {
  year: number;
  yearLabel: string;
  title: string;
  category: "political" | "industrial" | "scientific" | "colonial" | "indian" | "early_modern" | "cold_war";
  location: string;
  description: string;
  significance: string;
  symbol: string;
}

export const REVOLUTION_SECTIONS: RevolutionSection[] = [
  {
    id: "political",
    title: "Political Revolutions",
    icon: "🤝",
    color: {
      border: "border-red-900/60",
      text: "text-red-400",
      bg: "bg-red-500/10",
      activeBg: "bg-red-950/40 border-red-500"
    },
    lightColor: {
      border: "border-red-200",
      text: "text-red-800",
      bg: "bg-red-50/50",
      activeBg: "bg-red-100/85 border-red-650"
    },
    description: "The late 18th and 19th centuries witnessed a seismic shift in global governance, transitioning from the divine rights of absolute kings to theories of popular sovereignty, civic nationalisms, and democracy.",
    points: [
      {
        id: "american_rev",
        title: "American Revolution (1776)",
        yearLabel: "1775 – 1783",
        description: "Sparked by ideological disputes over 'no taxation without representation' and colonial self-determination against King George III. In 1776, the Continental Congress promulgated the Declaration of Independence, drafted primarily by Thomas Jefferson.",
        significance: "Established the world's first modern constitutional republic, inspiring subsequent revolutionary, anti-monarchical uprisings across Europe and Latin America.",
        context: "Battles of Lexington, Concord, Saratoga, and Yorktown culminated in the Treaty of Paris (1783), forcing Great Britain to acknowledge United States sovereignty."
      },
      {
        id: "french_rev",
        title: "French Revolution (1789)",
        yearLabel: "1789 – 1799",
        description: "Driven by systemic bankrupted treasuries, strict class divides (the Three Estates), and Enlightenment ideas. The explosion of the Storming of the Bastille on July 14, 1789, led to the overthrow of Louis XVI, the Reign of Terror, and the abolition of feudalism.",
        significance: "Permanently dismantled absolute monarchy, established the landmark Declaration of the Rights of Man and of the Citizen, and popularized the core values of 'Liberty, Equality, Fraternity'.",
        context: "Though it collapsed into radical purges and eventually imperial autocracy under Napoleon, it forever altered European feudal structures and legal balances."
      },
      {
        id: "democracy_nationalism",
        title: "Rise of Democracy & Nationalism",
        yearLabel: "19th Century",
        description: "The dynamic spread of constitutionalism, voting franchises, and the concept of the nation-state. Following the Congress of Vienna (1815), populations across Germany, Italy, Greece, and South America began viewing themselves as citizens of shared cultural heritages, rather than generic feudal vassals of safe dynasties.",
        significance: "Sovereignty shifted from individual kings to the general populace, reshaping borders and triggering the unified consolidation of modern Germany and Italy.",
        context: "The Spring of Nations (1848 revolutions) witnessed dozens of parallel uprisings demanding popular representations and press freedom across the European continent."
      },
      {
        id: "napoleon_rise_fall",
        title: "Napoleon Bonaparte: Rise and Fall",
        yearLabel: "1799 – 1815",
        description: "A brilliant military commander who seized control of France via a coup in 1799 and crowned himself Emperor in 1804. He conquered much of continental Europe, rewriting laws via the Napoleonic Code before a disastrous, frozen invasion of Russia in 1812 shattered his Grand Army.",
        significance: "Spread secular legal reforms, religious freedoms, and standardized metric scales across Europe, while inadvertently kindling intense local nationalist resistances.",
        context: "His definitive defeat at the Battle of Waterloo (1815) by Allied forces led to his permanent exile to Saint Helena, restoring conservative monarchies."
      }
    ]
  },
  {
    id: "industrial",
    title: "Industrial Revolution",
    icon: "⚙️",
    color: {
      border: "border-amber-900/60",
      text: "text-amber-400",
      bg: "bg-amber-500/10",
      activeBg: "bg-amber-950/40 border-amber-500"
    },
    lightColor: {
      border: "border-amber-200",
      text: "text-amber-800",
      bg: "bg-amber-50/50",
      activeBg: "bg-amber-100/85 border-amber-600"
    },
    description: "The transition from physical manual labor and cottage crafts to coal-fired engines, assembly mills, and heavy metallurgy—marking history's most radical change to daily human material existence.",
    points: [
      {
        id: "factories_machines",
        title: "Factories & Automated Machinery",
        yearLabel: "c. 1760 – 1840",
        description: "Inventions like Richard Arkwright's water frame, James Hargreaves' spinning jenny, and automated power looms consolidated spin-and-weaving under centralized factory roofs. Production shifted from domestic Hearthside networks to mechanized, hourly factory labor.",
        significance: "Multiplied textile and iron outputs exponentially, reducing production costs and establishing the first industrial industrial labor workforce.",
        context: "Great Britain pioneered this shift due to abundant local coal layers, damp streams for textile work, and global raw material trade lines."
      },
      {
        id: "steam_engine",
        title: "The Steam Engine Revolution",
        yearLabel: "1769 / 1775",
        description: "James Watt dramatically refined Thomas Newcomen's primitive condenser design, creating a versatile rotary steam engine. This machine converted burning coal heat into massive physical kinetic power, entirely independent of flowing rivers or wind currents.",
        significance: "Allowed factories to be constructed anywhere, powered deep coal mine shaft pumps, and laid the absolute baseline of modern land and maritime transport.",
        context: "Robert Fulton adopted this technology to generate the first commercially viable paddle-wheel steamboats, unlocking inland river basins for heavy shipping."
      },
      {
        id: "railways_global",
        title: "Global Railway Expansion",
        yearLabel: "1830 onwards",
        description: "Following George Stephenson’s pioneering Liverpool to Manchester railway, steam locomotives began traversing continents. Iron tracks rapidly linked agricultural resource centers directly with deep coastal ports and massive industrial cities.",
        significance: "Shrank national distances from days to hours, enabled predictable swift mass transit, and catalyzed heavy iron, steel, and coal logistics.",
         context: "The Transcontinental Railroad in the US and early networks in Europe and India redefined state building and military dispatch times."
      },
      {
        id: "rapid_urbanization",
        title: "Rapid Urbanization Patterns",
        yearLabel: "Mid to Late 19th Century",
        description: "The systemic drift of millions of agrarian farmers to growing factory hubs. Industrial towns like Manchester, Leeds, and Essen experienced explosive, unstructured population spikes, creating dense suburbs, tenement housing, and sanitations demands.",
        significance: "Reshaped global societal demographics from rural-agricultural to dense urban-industrial, driving clean-water legislations and labor unions.",
        context: "Triggered early sanitary acts, sewer system construction, and spurred early public health reforms and workplace safety unions."
      }
    ]
  },
  {
    id: "scientific",
    title: "Scientific & Tech Advances",
    icon: "⚡",
    color: {
      border: "border-emerald-900/60",
      text: "text-emerald-400",
      bg: "bg-emerald-500/10",
      activeBg: "bg-emerald-950/40 border-emerald-500"
    },
    lightColor: {
      border: "border-emerald-250",
      text: "text-emerald-800",
      bg: "bg-emerald-50/50",
      activeBg: "bg-emerald-100/85 border-emerald-600"
    },
    description: "The 19th century witnessed a dramatic professionalization of empirical sciences, resulting in massive strides in communication speed, thermodynamics, electricity, and evolutionary biology.",
    points: [
      {
        id: "electricity_finds",
        title: "Electromagnetic Discoveries",
        yearLabel: "1800 – 1831",
        description: "Alessandro Volta designed the chemical battery pile in 1800, creating steady electric current. Michael Faraday later discovered electromagnetic induction in 1831, demonstrating that rotating magnets inside wire coils created continuous flow.",
        significance: "Laid the theoretical foundation for electric power generators, electric motors, municipal grids, and the eventual electrification of global cities.",
        context: "These theoretical setups bridged the pure science of physics with heavy practical engineering, transforming factory and domestic lighting."
      },
      {
        id: "telegraph_invent",
        title: "Invention of the Telegraph",
        yearLabel: "1837 – 1844",
        description: "William Fothergill Cooke, Charles Wheatstone, and Samuel Morse designed early electromagnetic telegraphs. In 1844, Morse sent the historic message: 'What hath God wrought' across a copper wire between Washington, D.C., and Baltimore.",
        significance: "Bypassed physical travel for messages, allowing information to travel instantly over continents, revolutionizing stock markets and news.",
        context: "The laying of the Transatlantic Telegraph Cable in 1858 connected Europe and North America, reducing messaging latency from weeks to minutes."
      },
      {
        id: "telephone_bell",
        title: "Alexander Graham Bell & the Telephone",
        yearLabel: "1876",
        description: "Working alongside assistant Thomas Watson, Bell engineered a variable-resistance transmitter that successfully carried clear vocal sound waves along electric wires. He filed the legendary patent in 1876.",
        significance: "Allowed immediate, personal, direct vocal conversations over extreme distances, bypassing the coded delays of telegraphy and rewriting corporate communication and safety.",
        context: "Bell's earliest patent (U.S. Patent 174,465) is frequently classified as one of the most commercially and socially valuable patents ever issued."
      },
      {
        id: "darwin_evolution",
        title: "Darwin's Evolution & Natural Selection",
        yearLabel: "1859",
        description: "Following extensive observations aboard the HMS Beagle, British naturalist Charles Darwin published his monumental treatise, 'On the Origin of Species by Means of Natural Selection'. He suggested that all living species evolved from common ancestors through survival traits.",
        significance: "Entirely revolutionized biology, paleontology, and the philosophical status of human origins across global intellectual circles.",
        context: "His work challenged traditional theological creation narratives, sparking intense international scientific and cultural debates."
      }
    ]
  },
  {
    id: "colonial",
    title: "Colonial Expansion",
    icon: "🌍",
    color: {
      border: "border-blue-900/60",
      text: "text-blue-400",
      bg: "bg-blue-500/10",
      activeBg: "bg-blue-950/40 border-blue-500"
    },
    lightColor: {
      border: "border-blue-200",
      text: "text-blue-800",
      bg: "bg-blue-50/50",
      activeBg: "bg-blue-100/85 border-blue-600"
    },
    description: "Industrializing European nations sought secure raw resources (rubber, cotton, oil) and captive merchant consumer markets, prompting a rapid wave of imperialism across Asia and Africa.",
    points: [
      {
        id: "scramble_africa",
        title: "Scramble for Africa & Asian Annexations",
        yearLabel: "1884 – 1914",
        description: "European empires convened the Berlin Conference (1884–1885) to cleanly partition Africa into formal colonial boundaries, avoiding inter-empire conflicts. Concurrently, Britain, France, and Germany secured concessions, treaty ports, and resource monopolies in Southeast Asia and Qing Dynasty China.",
        significance: "Subjected over 90% of Africa to foreign military and economic administration, destroying local autonomy and laying artificial national maps.",
        context: "Industrial gunboats, quinine medicine (for malaria), and Maxim machine guns gave European forces disproportionate military advantages over local armies."
      },
      {
        id: "british_hegemony",
        title: "British Empire: The Global Hegemon",
        yearLabel: "19th Century Peak",
        description: "Known globally as the empire on which the sun never set, Victoria's Britain incorporated vast territories: the Indian subcontinent, Canada, Australia, New Zealand, Egypt, South Africa, and Singapore.",
        significance: "Became the single largest territorial empire in human records, locking the globe in an integrated commercial system known as 'Pax Britannica'.",
        context: "This massive hegemony was secured primarily by the Royal Navy, global coaling stations, and highly integrated telegraphic financial networks."
      }
    ]
  },
  {
    id: "indian",
    title: "Important Indian Events",
    icon: "🛕",
    color: {
      border: "border-orange-900/60",
      text: "text-orange-400",
      bg: "bg-orange-500/10",
      activeBg: "bg-orange-950/40 border-orange-500"
    },
    lightColor: {
      border: "border-orange-200",
      text: "text-orange-850",
      bg: "bg-orange-50/50",
      activeBg: "bg-orange-100/85 border-orange-600"
    },
    description: "As the Mughal center destabilized, native powers like the Marathas rose, before aggressive British East India mercantile forces leveraged internal rivalries to construct an absolute colonial Raj.",
    points: [
      {
        id: "mughal_decline",
        title: "Decline of the Mughal Empire",
        yearLabel: "1707 onwards",
        description: "Following the death of Emperor Aurangzeb in 1707, dynastic succession wars, depleted state vaults, and decentralization crippled Delhi's direct authority. Regional governors (Nawabs) established de facto autonomous realms in Bengal, Awadh, and Hyderabad.",
        significance: "Permanently fractured the central political authority of India, establishing a highly vulnerable security gap that foreign companies actively exploited.",
        context: "The devastating sacking of Delhi by Persian king Nadir Shah in 1739 physically exposed the core weakness of the late Mughal throne."
      },
      {
        id: "maratha_rise",
        title: "The Rise of the Maratha Empire",
        yearLabel: "1674 – 1818",
        description: "Inaugurated by Chhatrapati Shivaji Maharaj using guerrilla tactics ('Ganimi Kawa') and coastal navy fortresses. Under the Peshwas (Prime Ministers) like Baji Rao I, the Maratha confederacy conquered vast territories across Central and Northern India.",
        significance: "Became the dominant native power of 18th-century India, pushing back Mughal boundaries and shaping the political map before clashes with Afghan forces.",
        context: "The historic Third Battle of Panipat (1761) halted direct Maratha expansion towards Delhi, resulting in a decentralized confederacy."
      },
      {
        id: "battle_plassey",
        title: "The Battle of Plassey (1757)",
        yearLabel: "June 23, 1757",
        description: "Robert Clive, leading British East India military units, clashed with Bengal's young Nawab, Siraj-ud-Daulah. Clive secretly conspired with the Nawab's chief general, Mir Jafar, who withheld his entire army brigade during key rainy bombardments.",
        significance: "Gave the East India Company complete control over the enormous treasuries, trade ports, and agricultural lands of Bengal.",
        context: "Bengal's enormous revenue was immediately used to fund larger, private company armies, enabling the piecemeal conquest of other Indian states."
      },
      {
        id: "company_control",
        title: "East India Company Governance Rise",
        yearLabel: "1765 – 1856",
        description: "Following the Battle of Buxar, the Mughal Emperor granted the Company 'Diwani Rights'—the sovereign authority to collect land taxes. Through policies like the 'Subsidiary Alliance' and the annexation of lands under the 'Doctrine of Lapse', merchants became rulers.",
        significance: "Transformed a private merchant trading enterprise into an absolute colonial administrative state, taxing millions of citizens under heavy monopoly systems.",
        context: "They instituted cotton, opium, and salt monoculters, linking local Indian peasants directly to global and Chinese imperial markets."
      },
      {
        id: "1857_rebellion",
        title: "Indian Rebellion of 1857",
        yearLabel: "1857 – 1858",
        description: "Triggered by greased Enfield cartridge rumors, local Indian sepoys mutonied at Meerut, marching to Delhi. This ignited a widespread popular uprising of dispossessed kings, peasants, and soldiers across northern and central states, led by Rani Lakshmibai and Bahadur Shah Zafar.",
        significance: "Dissolved the East India Company completely. Great Britain's Parliament formally took absolute, direct administrative command of India under the British Crown.",
        context: "Also celebrated as India's First War of Independence, it fundamentally transformed British colonial security, military structures, and Indian national consciousness."
      }
    ]
  },
  {
    id: "early_modern",
    title: "Early Modern Global Era (1900 – 1945)",
    icon: "🌏",
    color: {
      border: "border-purple-900/60",
      text: "text-purple-400",
      bg: "bg-purple-500/10",
      activeBg: "bg-purple-950/40 border-purple-500"
    },
    lightColor: {
      border: "border-purple-200",
      text: "text-purple-800",
      bg: "bg-purple-50/50",
      activeBg: "bg-purple-100/85 border-purple-600"
    },
    description: "The first half of the 20th century was marked by profound technological acceleration, two devastating global total wars, intense economic upheavals, and rising decolonial struggles.",
    points: [
      {
        id: "world_war_i",
        title: "World War I (1914–1918)",
        yearLabel: "1914 – 1918",
        description: "Triggered by the assassination of Archduke Franz Ferdinand in 1914, WWI descended into horrific trench warfare across main European campaigns. The cataclysmic total war fractured the Ottoman, Austro-Hungarian, German, and Russian Empires, concluding with the Treaty of Versailles and the establishment of the League of Nations.",
        context: "Assassination of Archduke Franz Ferdinand, Trench warfare across Europe, Fall of Ottoman, Austro-Hungarian, and Russian Empires, League of Nations formed.",
        significance: "Dismantled centuries-old European dynasties, redrew the boundaries of Eastern Europe and the Middle East, and set the precarious grounds for subsequent global friction."
      },
      {
        id: "russian_revolution",
        title: "Russian Revolution (1917)",
        yearLabel: "1917 – 1922",
        description: "Exhausted by World War I, the Russian populace revolted. In 1917, the radical Bolsheviks led by Vladimir Lenin took power, declaring a worker state, signing the Treaty of Brest-Litovsk, and eventually establishing the Union of Soviet Socialist Republics (Soviet Union) in 1922.",
        context: "1917 — Bolsheviks take power, Soviet Union established.",
        significance: "Created the world's first socialist state, presenting a massive geopolitical and ideological alternative to Western industrial capitalism."
      },
      {
        id: "interwar_period",
        title: "The Interwar Period & Global Depressions",
        yearLabel: "1919 – 1939",
        description: "A brief period of fragile stabilization gave way to catastrophic collapse in 1929 with the Great Depression. The widespread economic ruin, staggering unemployment, and hyperinflation fueled the intense rise of totalitarian fascism across Italy and Germany, ultimately carrying Adolf Hitler and the Nazi Party to absolute power in 1933.",
        context: "Great Depression begins in 1929, Rise of fascism in Germany and Italy, Adolf Hitler comes to power.",
        significance: "Exposed the extreme vulnerability of liberal democracies under intense economic distress, dismantling international diplomatic treaties."
      },
      {
        id: "world_war_ii",
        title: "World War II (1939–1945)",
        yearLabel: "1939 – 1945",
        description: "Began with Germany's invasion of Poland in 1939. WWII became history's deadliest war, marked by the systematic genocide of six million Jews and other minorities in the Holocaust, global mobilization after the Pearl Harbor attack, and the dropping of nuclear bombs on Hiroshima and Nagasaki in 1945, which prompted the formation of the United Nations.",
        context: "Germany invades Poland, Holocaust kills millions of Jews and minorities, Pearl Harbor attack, Atomic bombs dropped on Hiroshima and Nagasaki, United Nations formed.",
        significance: "Dethroned fascist axis powers, ushered the globe into the nuclear age of deterrence, and established the United Nations to manage international sovereign security."
      },
      {
        id: "indian_national_movement",
        title: "Indian Independence Movement",
        yearLabel: "1915 – 1947",
        description: "The struggle for Indian freedom intensified after Mahatma Gandhi returned to India and pioneered Satyagraha (principled nonviolent civil disobedience). Despite colonial tragedies like the shocking Jallianwala Bagh massacre of 1919, campaigns like the massive Quit India Movement (1942) made British rule completely unsustainable.",
        context: "Mahatma Gandhi leads nonviolent movement, Jallianwala Bagh massacre, Quit India Movement.",
        significance: "Successfully forced the withdrawal of global history's largest empire from its most valuable colony, igniting a wave of global post-war decolonization."
      }
    ]
  },
  {
    id: "cold_war",
    title: "Cold War and Post-War World (1945 – 1991)",
    icon: "❄️",
    color: {
      border: "border-cyan-900/60",
      text: "text-cyan-400",
      bg: "bg-cyan-500/10",
      activeBg: "bg-cyan-950/40 border-cyan-500"
    },
    lightColor: {
      border: "border-cyan-200",
      text: "text-cyan-850",
      bg: "bg-cyan-50/50",
      activeBg: "bg-cyan-100/85 border-cyan-600"
    },
    description: "The post-WWII era was structured by the intense bipolar ideological rivalry of two nuclear super-hegemons—the USA and the USSR—alongside massive waves of decolonization and technological growth.",
    points: [
      {
        id: "global_decolonization",
        title: "Decolonization of the Global South",
        yearLabel: "1945 onwards",
        description: "War-weakened imperial empires lost the resources and moral justification to govern overseas colonies. In 1947, India and Pakistan gained their hard-won independence, which triggered a swift chain of decolonization, prompting dozens of nations across Africa and Asia to assert national sovereignty.",
        context: "1947 — India and Pakistan gain independence, Many African nations gain independence.",
        significance: "Completely redrew the geopolitical map of the world, creating the 'Third World' Non-Aligned Movement and shifting the balance of the United Nations General Assembly."
      },
      {
        id: "cold_war_rivalry",
        title: "The Bipolar Cold War Rivalry",
        yearLabel: "1947 – 1991",
        description: "A continuous state of tension, proxy warfare, and ideological stand-off between Western Capitalist democracies led by the USA and the Communist Eastern Bloc spearheaded by the USSR. Major milestones included the nuclear arms race, the containment strategy during the Korean and Vietnam Wars, constructing the Berlin Wall, and the Cuban Missile Crisis.",
        context: "Rivalry between USA and USSR, Nuclear arms race, Korean War, Vietnam War, Cuban Missile Crisis, Berlin Wall constructed, Space Race begins.",
        significance: "Bipolarized international relations, creating permanent surveillance structures, defense treaties like NATO, and threatening total nuclear extinction."
      },
      {
        id: "space_exploration_race",
        title: "The Space Race & Extraterrestrial Reach",
        yearLabel: "1957 – 1975",
        description: "A direct high-technology competition between Soviet and American space teams. The Soviet Union achieved early supremacy by launching 'Sputnik 1' in 1957, the first artificial satellite, and placing Yuri Gagarin in orbit. This prompted the US to fund the Apollo program, resulting in the historic Apollo 11 moon landing in 1969.",
        context: "1957 — Sputnik launched, 1969 — Apollo 11 Moon Landing.",
        significance: "Accelerated computing, materials science, and communications electronics, demonstrating amazing national state-budget scientific mobilization."
      },
      {
        id: "civil_rights_movements",
        title: "Civil Rights, Anti-Apartheid & Social Changes",
        yearLabel: "1950s – 1980s",
        description: "Grassroots struggles demanding dignity and equal protection under law. The US Civil Rights Movement challenged structural racism, Nelson Mandela led the heroic multi-decadal struggle to dismantle absolute racial Apartheid in South Africa, and feminist movements challenged traditional socio-economic roles.",
        context: "Civil Rights Movement in USA, Nelson Mandela fights apartheid, Feminist movements grow worldwide.",
        significance: "Expanded the definition of fundamental human rights, constitutional liberties, and social equality for historically marginalized demographics."
      },
      {
        id: "digital_technological_growth",
        title: "Socio-Technological Growth & Digital Foundations",
        yearLabel: "1945 – late 20th Century",
        description: "The transition from mechanical structures to early solid-state transistorized computers. The US Department of Defense laid the absolute foundations of the modern Internet through ARPANET. Meanwhile, televisions became fully widespread, dramatically creating the modern mass media consumer culture.",
        context: "Computers developed, Internet foundations created, Television becomes widespread.",
        significance: "Created the infrastructure for the contemporary global information age, transitioning societies into knowledge-based digital communication loops."
      },
      {
        id: "fall_communist_bloc",
        title: "Fall of the Berlin Wall & Capitalist Integration",
        yearLabel: "1989 – 1991",
        description: "Economic exhaustion and democratic reform protests led to the peaceful collapse of Eastern bloc communist models. The historic dismantling of the Berlin Wall in 1989 culminated in the complete collapse of the Soviet Union (USSR) in December 1991.",
        context: "1989 — Fall of Berlin Wall, 1991 — Soviet Union collapses.",
        significance: "Marked the definitive end of the Cold War and the bipolar world, integrated global economies into a primary capitalist network, and ushered in the contemporary global era."
      }
    ]
  }
];

export const REVOLUTION_TIMELINE_EVENTS: RevTimelineEvent[] = [
  {
    year: 1707,
    yearLabel: "1707 CE",
    title: "Sovereign Shift in India",
    category: "indian",
    location: "Deccan / Delhi",
    description: "The death of Mughal Emperor Aurangzeb prompts succession disputes and administrative fragmentations.",
    significance: "Triggers the steady decline of central Mughal rule and the rise of autonomous regional kingdoms.",
    symbol: "👑"
  },
  {
    year: 1757,
    yearLabel: "1757 CE",
    title: "Battle of Plassey",
    category: "indian",
    location: "Palashi, Bengal",
    description: "British commander Robert Clive defeats Nawab Siraj-ud-Daulah after secret collusions with Mir Jafar.",
    significance: "Transforms the British East India Company from pure ocean merchants into heavy regional political rulers.",
    symbol: "⚔️"
  },
  {
    year: 1769,
    yearLabel: "1769 CE",
    title: "James Watt Patented Steam Design",
    category: "industrial",
    location: "Glasgow, Scotland",
    description: "Watt patents the separate condenser, preserving steam heat and reducing fuel expenditure by 75%.",
    significance: "Launches the widespread commercialization of high-efficiency machine power across manufacturing sites.",
    symbol: "⚙️"
  },
  {
    year: 1776,
    yearLabel: "1776 CE",
    title: "Declaration of Independence",
    category: "political",
    location: "Philadelphia, USA",
    description: "Thirteen colonies declare self-sovereignty from British rule, publishing Thomas Jefferson's core draft.",
    significance: "Launches the American Revolutionary War and establishes early modern constitutional democratic principles.",
    symbol: "📜"
  },
  {
    year: 1789,
    yearLabel: "1789 CE",
    title: "Storming of the Bastille",
    category: "political",
    location: "Paris, France",
    description: "Angry citizens storm the royal fortress prism, securing gunpowder and initiating popular governance.",
    significance: "Ignites the French Revolution, changing absolute monarchies and feudal structures forever.",
    symbol: "🔺"
  },
  {
    year: 1799,
    yearLabel: "1799 CE",
    title: "Napoleon Bonaparte Seizes Power",
    category: "political",
    location: "Paris, France",
    description: "Napoleon overthrows the corrupt Directory in the Coup of 18 Brumaire, declaring himself First Consul.",
    significance: "Begins the Napoleonic era, restructuring Europe's map and standardizing public laws.",
    symbol: "🐎"
  },
  {
    year: 1800,
    yearLabel: "1800 CE",
    title: "Invention of the Chemical Battery Pile",
    category: "scientific",
    location: "Pavia, Italy",
    description: "Alessandro Volta stacks silver and zinc discs inside saltwater, producing continuous electricity flow.",
    significance: "Secures the world's first steady source of electric current, enabling early chemical physics research.",
    symbol: "🔋"
  },
  {
    year: 1815,
    yearLabel: "1815 CE",
    title: "Battle of Waterloo & Defeat",
    category: "political",
    location: "Waterloo, Belgium",
    description: "A coalition under Wellington and Blücher defeats Napoleon's final army forces.",
    significance: "Marks Napoleon's permanent exile to Saint Helena and initiates British global naval hegemony.",
    symbol: "🛡️"
  },
  {
    year: 1830,
    yearLabel: "1830 CE",
    title: "Opening of the Liverpool Railway",
    category: "industrial",
    location: "Lancashire, England",
    description: "George Stephenson's 'Rocket' powers the first scheduled twin-tracked intercity rail line.",
    significance: "Pioneers the dynamic age of rapid steam-rail transit, lowering continental distribution costs.",
    symbol: "🚂"
  },
  {
    year: 1831,
    yearLabel: "1831 CE",
    title: "Electromagnetic Induction Discovered",
    category: "scientific",
    location: "London, England",
    description: "Michael Faraday demonstrates that shifting magnetic fields inside wire coils induces electric current.",
    significance: "Provides the central engine theory for electric generators, transformers, and heavy electric utilities.",
    symbol: "⚡"
  },
  {
    year: 1844,
    yearLabel: "1844 CE",
    title: "First Commercial Telegraphic Message",
    category: "scientific",
    location: "Washington to Baltimore, USA",
    description: "Samuel Morse transmits 'What hath God wrought?' instantly across an electric line via coded pulses.",
    significance: "Launches the telecommunications epoch, linking distant cities and state markets in real-time.",
    symbol: "📟"
  },
  {
    year: 1857,
    yearLabel: "1857 CE",
    title: "Indian Uprising / First War of Independence",
    category: "indian",
    location: "Meerut, Jhansi, Delhi, India",
    description: "Indian sepoys mutiny against greasy cartridge imports, uniting regional rulers in massive rebellions.",
    significance: "Triggers the demise of East India Company rule and initiates direct imperial rule under the British Crown.",
    symbol: "⚔️"
  },
  {
    year: 1859,
    yearLabel: "1859 CE",
    title: "Publication of 'On the Origin of Species'",
    category: "scientific",
    location: "London, England",
    description: "Charles Darwin publishes his systematic theory of evolution and natural selection.",
    significance: "Forms the scientific baseline of modern biology, reshaping discussions of biological history.",
    symbol: "📖"
  },
  {
    year: 1876,
    yearLabel: "1876 CE",
    title: "Patent of the Acoustic Telephone",
    category: "scientific",
    location: "Boston, USA",
    description: "Alexander Graham Bell patents a device converting human vocal sounds into electromagnetic currents.",
    significance: "Allows immediate verbal negotiations over electric wires, accelerating global commerce.",
    symbol: "📞"
  },
  {
    year: 1884,
    yearLabel: "1884 CE",
    title: "The Berlin West Africa Conference",
    category: "colonial",
    location: "Berlin, Germany",
    description: "Fourteen nations convene under Bismarck to coordinate territorial partitions of Africa.",
    significance: "Launches the intense colonial 'Scramble for Africa', carving up historical borders under military rule.",
    symbol: "🌍"
  },
  {
    year: 1914,
    yearLabel: "1914 CE",
    title: "Assassination of Archduke Franz Ferdinand",
    category: "early_modern",
    location: "Sarajevo, Bosnia",
    description: "Serbian nationalist Gavrilo Princip assassinates the Austro-Hungarian heir, igniting the complex alliance systems of Europe.",
    significance: "Acts as the immediate catalyst for World War I, leading to the mobilization of millions of trench soldiers.",
    symbol: "💥"
  },
  {
    year: 1917,
    yearLabel: "1917 CE",
    title: "Russian Bolshevik Revolution",
    category: "early_modern",
    location: "Petrograd, Russia",
    description: "The radical Bolsheviks, guided by Vladimir Lenin, overthrow the Russian Provisional Government during popular unrest.",
    significance: "Dismantles the Tsarist Empire and establishes the first Marxist-Leninist state, changing global 20th-century history.",
    symbol: "🚩"
  },
  {
    year: 1919,
    yearLabel: "1919 CE",
    title: "Jallianwala Bagh Massacre",
    category: "early_modern",
    location: "Amritsar, Punjab, India",
    description: "British troops under Brigadier General Reginald Dyer open fire on an unarmed gathering of peaceful protestors and holidaymakers.",
    significance: "Shattered any moderate illusions about British benevolence, unifying and radicalizing the Indian self-determination struggle.",
    symbol: "🕊️"
  },
  {
    year: 1929,
    yearLabel: "1929 CE",
    title: "Great Depression Begins",
    category: "early_modern",
    location: "Wall Street, New York, USA",
    description: "A major US stock market crash triggers a worldwide financial default, wiping out commercial savings and bank balances.",
    significance: "Catalyzed hyperinflation and extreme unemployment across Europe, direct structural enablers for Hitler and fascist growth.",
    symbol: "📉"
  },
  {
    year: 1939,
    yearLabel: "1939 CE",
    title: "Germany Invades Poland",
    category: "early_modern",
    location: "Poland",
    description: "German tanks cross the Polish border after coordinating a secret non-aggression divide with the USSR.",
    significance: "Forces Britain and France to declare hostilities, formally launching World War II across global campaigns.",
    symbol: "⚔️"
  },
  {
    year: 1945,
    yearLabel: "1945 CE",
    title: "Atomic Bombings & UN Formation",
    category: "early_modern",
    location: "Hiroshima, Japan / San Francisco, USA",
    description: "The US deploys nuclear weapons on Hiroshima and Nagasaki, forcing Japan's surrender. Simultaneously, global delegates sign the UN Charter.",
    significance: "Ends WWII, inaugurates the atomic age of nuclear deterrence, and establishes the modern United Nations.",
    symbol: "⚛️"
  },
  {
    year: 1947,
    yearLabel: "1947 CE",
    title: "Independence and Partition of India",
    category: "cold_war",
    location: "New Delhi, India / Karachi, Pakistan",
    description: "The British Raj is dissolved, partitioning the subcontinent into two sovereign dominons: India and Pakistan, triggering massive migrations.",
    significance: "Represents the largest single decolonial shift of the 20th century, inspiring other anti-imperial movements.",
    symbol: "📜"
  },
  {
    year: 1957,
    yearLabel: "1957 CE",
    title: "Sputnik 1 Satellite Launch",
    category: "cold_war",
    location: "Baikonur Cosmodrome, USSR",
    description: "The Soviet Union launches the first human-engineered metallic sphere into orbital space path, transmitting radio pulses.",
    significance: "Launches the high-stakes Space Race, triggering massive science education funding across the United States.",
    symbol: "📡"
  },
  {
    year: 1962,
    yearLabel: "1962 CE",
    title: "Cuban Missile Crisis",
    category: "cold_war",
    location: "Havana, Cuba / Washington, D.C., USA",
    description: "A tense 13-day stand-off between the US and USSR after Soviet nuclear missile silos are discovered built in Cuba.",
    significance: "The closest humanity ever came to comprehensive global thermonuclear war before both sides navigated a peaceful compromise.",
    symbol: "🚀"
  },
  {
    year: 1969,
    yearLabel: "1969 CE",
    title: "Apollo 11 Moon Landing",
    category: "cold_war",
    location: "Sea of Tranquility, The Moon",
    description: "Neil Armstrong and Buzz Aldrin become the first humans to walk on an interplanetary celestial body, returning safely.",
    significance: "Fulfilled US President John F. Kennedy's ambitious space flight objective, showing pinnacle telecommunication and rocket engineering.",
    symbol: "👨‍🚀"
  },
  {
    year: 1989,
    yearLabel: "1989 CE",
    title: "Dismantling of the Berlin Wall",
    category: "cold_war",
    location: "Berlin, Germany",
    description: "Sovereign citizens spontaneously dismantle the high concreted wall that divided Berlin into Allied and Soviet zones for decades.",
    significance: "Serves as the ultimate visual symbol of the collapse of Eastern European Soviet satellite hegemonies.",
    symbol: "🧱"
  },
  {
    year: 1991,
    yearLabel: "1991 CE",
    title: "Collapse of the Soviet Union",
    category: "cold_war",
    location: "Moscow, USSR",
    description: "President Mikhail Gorbachev resigns and the Supreme Soviet formally votes to dissolve the USSR into fifteen sovereign Republics.",
    significance: "Marks the absolute termination of the bipolar Cold War era, making the US a temporary singular global superpower.",
    symbol: "🚩"
  }
];
