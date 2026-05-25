import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Compass,
  ScrollText,
  MapPin,
  Map as MapIcon,
  Calendar,
  Play,
  Pause,
  Search,
  BookOpen,
  Clock,
  ArrowRight,
  Sun,
  Moon,
  X,
  FileText,
  Check,
  ChevronRight,
  HelpCircle,
  Award,
  Globe,
  Sliders,
  Shield,
  Activity,
  Cpu,
  Bookmark,
  Crown,
  Flame
} from "lucide-react";

import {
  ERAS_DATA,
  EVENTS_DATA,
  HISTORICAL_FIGURES,
  EMPIRES_DATA,
  INVENTIONS_DATA,
  DISASTERS_DATA,
  HistoricalEra,
  HistoricalEvent
} from "./data";

import {
  DEDICATED_EMPIRES_DATA,
  DEDICATED_CIVILIZATIONS_DATA,
  DetailedEmpireProfile,
  EmpireTimelineEvent
} from "./empires_data";

import {
  REVOLUTION_SECTIONS,
  REVOLUTION_TIMELINE_EVENTS,
  RevolutionSection,
  RevolutionPoint,
  RevTimelineEvent
} from "./revolutions_data";

export default function App() {
  const [activeEraId, setActiveEraId] = useState<string>("ancient");
  const [activeTab, setActiveTab] = useState<"encyclopedia" | "scrolls" | "empires" | "revolutions">("encyclopedia");
  const [empireCategory, setEmpireCategory] = useState<"civilizations" | "empires">("civilizations");
  const [selectedEmpireId, setSelectedEmpireId] = useState<string>("mesopotamian_civilization");
  const [empireActiveYear, setEmpireActiveYear] = useState<number>(-3500);
  const [empireSearchText, setEmpireSearchText] = useState<string>("");

  // Age of Revolutions states
  const [activeRevSectionId, setActiveRevSectionId] = useState<string>("political");
  const [revSearchQuery, setRevSearchQuery] = useState<string>("");
  const [selectedRevEventYear, setSelectedRevEventYear] = useState<number>(1776);

  // Scholars dossier pop-over modal state
  const [isEventModalOpen, setIsEventModalOpen] = useState<boolean>(false);

  // Sync active empire or civilization year on selection change
  useEffect(() => {
    const emp = DEDICATED_EMPIRES_DATA.find((e) => e.id === selectedEmpireId) ||
                DEDICATED_CIVILIZATIONS_DATA.find((e) => e.id === selectedEmpireId);
    if (emp && emp.timeline.length > 0) {
      setEmpireActiveYear(emp.timeline[0].year);
    }
  }, [selectedEmpireId]);

  // Sync selected ID when switching categories to provide a seamless transition
  useEffect(() => {
    const defaultId = empireCategory === "civilizations" ? "mesopotamian_civilization" : "roman_empire";
    setSelectedEmpireId(defaultId);
  }, [empireCategory]);

  const [activeYear, setActiveYear] = useState<number>(-250);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1500); // ms per tick
  const [scrollSearchQuery, setScrollSearchQuery] = useState<string>("");

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      return saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
    }
    return true;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Current Era profile
  const activeEra = useMemo(() => {
    return ERAS_DATA.find((e) => e.id === activeEraId) || ERAS_DATA[1];
  }, [activeEraId]);

  // Handle Era switching: set active year to a nice midpoint or default
  const handleEraSelect = (eraId: string) => {
    setActiveEraId(eraId);
    setIsPlaying(false);
    const targetEra = ERAS_DATA.find((e) => e.id === eraId);
    if (targetEra) {
      // Set to start of the era (or reasonable default for prehistoric)
      if (eraId === "prehistoric") {
        setActiveYear(-12000); // Zoom straight to Neolithic agricultural revolution
      } else {
        setActiveYear(targetEra.startYear);
      }
      // Pick first matching event as selected
      const firstEvent = EVENTS_DATA.find((ev) => ev.eraId === eraId);
      if (firstEvent) {
        setSelectedEventId(firstEvent.id);
      } else {
        setSelectedEventId(null);
      }
    }
  };

  // Determine dynamic playback step size
  const getStepSize = (eraId: string) => {
    switch (eraId) {
      case "prehistoric":
        return 50000;
      case "ancient":
        return 100;
      case "medieval":
        return 50;
      case "renaissance":
        return 15;
      case "revolutions":
        return 10;
      case "world_wars":
        return 2;
      case "cold_war":
        return 2;
      case "contemporary":
        return 1;
      default:
        return 10;
    }
  };

  // Autoplay Effect
  useEffect(() => {
    let intervalId: any = null;
    if (isPlaying) {
      intervalId = setInterval(() => {
        setActiveYear((prev) => {
          const step = getStepSize(activeEraId);
          let next = prev + step;
          if (next > activeEra.endYear) {
            // Loop back to start
            if (activeEraId === "prehistoric") {
              return -500000; // reasonable start point for playback
            }
            return activeEra.startYear;
          }
          return next;
        });
      }, playbackSpeed);
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isPlaying, playbackSpeed, activeEraId, activeEra]);

  // Sync selected event when year changes to have responsive focusing
  useEffect(() => {
    const eventsThisEra = EVENTS_DATA.filter((e) => e.eraId === activeEraId);
    // Find closest event <= activeYear
    const discovered = eventsThisEra
      .filter((e) => e.year <= activeYear)
      .sort((a, b) => b.year - a.year);
    if (discovered.length > 0) {
      // Only auto-update if the current selected is not from this era or is ahead of activeYear
      const currentSelected = EVENTS_DATA.find((e) => e.id === selectedEventId);
      if (!currentSelected || currentSelected.eraId !== activeEraId || currentSelected.year > activeYear) {
        setSelectedEventId(discovered[0].id);
      }
    }
  }, [activeYear, activeEraId, selectedEventId]);

  // Filtering events based on active year slider
  const visibleEvents = useMemo(() => {
    return EVENTS_DATA.filter((ev) => {
      if (ev.eraId !== activeEraId) return false;
      return ev.year <= activeYear;
    });
  }, [activeEraId, activeYear]);

  // All events in this Era regardless of playhead (for preview sidebar)
  const allEraEvents = useMemo(() => {
    return EVENTS_DATA.filter((ev) => ev.eraId === activeEraId).sort((a, b) => a.year - b.year);
  }, [activeEraId]);

  // Global search matching
  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];
    return EVENTS_DATA.filter(
      (ev) =>
        ev.title.toLowerCase().includes(query) ||
        ev.shortDescription.toLowerCase().includes(query) ||
        ev.detailedAccount.toLowerCase().includes(query) ||
        ev.figures.some((f) => f.toLowerCase().includes(query)) ||
        ev.location.toLowerCase().includes(query) ||
        ev.tags.some((t) => t.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  // Detailed focused event
  const selectedEvent = useMemo(() => {
    return EVENTS_DATA.find((e) => e.id === selectedEventId) || null;
  }, [selectedEventId]);

  const formatYearLabel = (yr: number) => {
    if (yr < 0) {
      const abs = Math.abs(yr);
      if (abs >= 1000000) {
        return `${(abs / 1000000).toFixed(1)} Million BCE`;
      }
      return `${abs.toLocaleString()} BCE`;
    }
    return `${yr} CE`;
  };

  const selectSearchResult = (ev: HistoricalEvent) => {
    setActiveEraId(ev.eraId);
    setActiveYear(ev.year);
    setSelectedEventId(ev.id);
    setIsEventModalOpen(true);
    setSearchQuery("");
  };

  // Preset primordial scrolls translations
  const scrollDocs = useMemo(() => {
    const list = [
      {
        id: "scroll_hammurabi",
        title: "The Code of Hammurabi Basalt Inscription",
        year: -1792,
        lang: "Akkadian Cuneiform",
        original: "⚖️ 𒀭𒈨𒌍  വലിയ  হাম্মুরাবি [Wedge-shaped clay stylus markers...]",
        translation: "If a free scholar accuses another of a critical offense but does not prove it, his accuser shall be put to death. If a builder constructs a home poorly and it collapses causing death, that builder shall pay with his life.",
        significance: "One of the earliest compiled legal rule systems in history, standardizing justice rather than tribal whims."
      },
      {
        id: "scroll_gita",
        title: "Srimad Bhagavad Gita — Ch. II, Ver 20",
        year: -3139,
        lang: "Vedic Sanskrit",
        original: "न जायते म्रियते वा कदाचिन् नायं भूत्वा भविता वा न भूयः। अजो नित्यः शाश्वतोऽयं पुराणो न हन्यते हन्यमाने शरीरे॥",
        translation: "The soul is never born, nor does it die; nor once having been, does it ever cease to be. Unborn, eternal, indestructible and primeval, it is not slain when the body is slain.",
        significance: "Metaphysical pillar spoken on the Kurukshetra field, teaching duty, spiritual alignment, and selfless action."
      },
      {
        id: "scroll_ashoka",
        title: "Ashoka Major Rock Edict — Girnar",
        year: -250,
        lang: "Prakrit (Brahmi Script)",
        original: "𑀅𑀦𑀼𑀲𑀬𑀦𑁄 𑀤𑁂𑀯𑀸𑀦𑀁𑀧𑀺𑀬𑀲𑁆𑀲𑀸 - सर्व मणिसिया पजा ममा (All men are my children)",
        translation: "Along all travel highways, I have ordered wells dug and medicinal roots planted for the healing of both human beings and animal herds. Let there be no bloodshed or harmful tribute wars.",
        significance: "Documents Ashoka's revolutionary turn to ethical state pacifism, environmentalism, and animal welfare."
      },
      {
        id: "scroll_pratap",
        title: "Sacred Pledge of Mewar Sovereignty",
        year: 1576,
        lang: "Mewari Rajput Dialect",
        original: "जब तक मूं म्हाने Mewar आजाद नी करा लूं, चांदी री थाळी छोड़ पत्ता माथे भोजन करूंला और महलां रा सुख त्यागूंगा।",
        translation: "Until the sacred soil of Mewar is liberated from external subjection, I shall not dine from gold or silver plates, nor sleep upon comfortable beds, nor dwell in fortified palaces. I will sustain on wild roots in the Aravali caves.",
        significance: "The legendary patriotic refusal of Maharana Pratap to surrender Mewar's independence, choosing guerrilla resilience."
      },
      {
        id: "scroll_copernicus",
        title: "De Revolutionibus Orbium Coelestium Manuscript",
        year: 1543,
        lang: "Renaissance Latin",
        original: "In medio vero omnium residet Sol. Quis enim in hoc pulcherrimo templo lampadem hanc in alio vel meliori loco poneret...",
        translation: "At the center of everything resides the Sun. For who, in this most glorious temple, would place this light in another or better location than that from which it can illuminate everything at once?",
        significance: "Calculated planetary orbits relative to a static center sun, reversing centuries of religious geocentric dogma."
      },
      {
        id: "scroll_gandhi",
        title: "Satyagraha Address at Dandi Beach",
        year: 1930,
        lang: "Gujarati & Indian English",
        original: "With this pinch of salt, I am shaking the foundations of the mighty British Empire. Let our fight remain absolutely non-violent.",
        translation: "By lifting this simple, untaxed salt on the public ocean shore, we peacefully declare British salt monopolies null and void. Let our non-cooperation be total, but let our hands remain clean.",
        significance: "Instigated the massive civil disobedience movement that paralyzed the British administration without fired weapons."
      },
      {
        id: "scroll_nehru",
        title: "Tryst with Destiny Inaugural Address",
        year: 1947,
        lang: "Modern Indian English",
        original: "At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom. A moment comes, which comes but rarely in history...",
        translation: "Long years ago we made a tryst with destiny, and now the time comes when we shall redeem our pledge... The soul of a nation, long suppressed, finds utterance today.",
        significance: "Celebrates the birth of modern sovereign India and the departure of the British colonial regime."
      },
      {
        id: "scroll_computer",
        title: "First Inter-computer ARPANET Log Entry",
        year: 1969,
        lang: "Early Machine Logs",
        original: "22:30 Oct 29, 1969 — UCLA to Stanford. Transmitted: 'LO' (Crashes on 'G' of LOGIN)",
        translation: "System successfully transmitted the first two letters 'LO' across a 50-kbps telephone data cable before a buffer overflow crashed the Stanford receiver, paving the way for the internet.",
        significance: "The humble birth of physical packet-switched global communication networks."
      }
    ];

    if (!scrollSearchQuery.trim()) return list;
    const q = scrollSearchQuery.toLowerCase();
    return list.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.translation.toLowerCase().includes(q) ||
        s.significance.toLowerCase().includes(q) ||
        s.lang.toLowerCase().includes(q)
    );
  }, [scrollSearchQuery]);

  // Color theme selectors
  const c_bg = darkMode ? "bg-[#110D0A] text-[#EDE3D3]" : "bg-[#FAF6EE] text-[#342A21]";
  const c_surface = darkMode ? "bg-[#1C1510] border-[#362920]" : "bg-[#F3EAD8] border-[#DECBA7]";
  const c_card = darkMode ? "bg-[#251C16] border-[#3E2F25] text-amber-100" : "bg-[#FCF9F2] border-[#E8DDCA] text-[#4A3B2E]";
  const c_border = darkMode ? "border-[#3A2D23]" : "border-[#E1D4BD]";
  const c_textGold = darkMode ? "text-[#E6B980]" : "text-[#8E6334]";
  const c_textMuted = darkMode ? "text-amber-200/60" : "text-[#756450]";
  const c_input = darkMode ? "bg-[#18110D] border-[#3C2E25] text-[#EDE3D3] focus:border-[#E6B980]" : "bg-[#FDFBF7] border-[#DCD0B7] text-[#342A21] focus:border-[#8E6334]";

  return (
    <div id="humanity-timeline-app" className={`flex flex-col h-screen w-full font-serif overflow-hidden transition-colors duration-300 ${c_bg}`}>
      
      {/* MUSEUM TITLE BANNER */}
      <nav id="top-nav" className={`flex flex-col md:flex-row items-center justify-between px-6 py-3 border-b shadow-sm z-30 shrink-0 gap-3 md:gap-0 ${c_surface}`}>
        <div id="brand-group" className="flex items-center gap-4">
          <div className="w-10 h-10 bg-[#8E6334] rounded-sm flex items-center justify-center text-amber-50 text-xl font-bold font-serif italic shadow-md">
            H
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight flex items-center gap-2">
              CHRONICLES <span className="font-normal italic text-xs md:text-base opacity-90">of</span> HUMANITY
            </h1>
            <p className={`text-[10px] tracking-[0.2em] font-sans uppercase font-semibold ${c_textGold}`}>
              Universal Historical Timeline & Archives Matrix
            </p>
          </div>
        </div>

        {/* Global Nav Tabs */}
        <div id="tabs-container" className="flex items-center gap-4 md:gap-6 font-sans text-xs uppercase tracking-widest font-bold">
          <button
            id="tab-encyclopedia"
            onClick={() => setActiveTab("encyclopedia")}
            className={`flex items-center gap-2 py-1.5 border-b-2 transition-all cursor-pointer ${
              activeTab === "encyclopedia"
                ? "text-[#8E6334] dark:text-[#E6B980] border-[#8E6334] dark:border-[#E6B980]"
                : "text-neutral-500 hover:text-[#8E6334] border-transparent"
            }`}
          >
            <BookOpen size={14} /> Historical Encyclopedia
          </button>

          <button
            id="tab-empires"
            onClick={() => setActiveTab("empires")}
            className={`flex items-center gap-2 py-1.5 border-b-2 transition-all cursor-pointer ${
              activeTab === "empires"
                ? "text-[#8E6334] dark:text-[#E6B980] border-[#8E6334] dark:border-[#E6B980]"
                : "text-neutral-500 hover:text-[#8E6334] border-transparent"
            }`}
          >
            <Crown size={14} /> Civilizations and Empires
          </button>

          <button
            id="tab-revolutions"
            onClick={() => setActiveTab("revolutions")}
            className={`flex items-center gap-2 py-1.5 border-b-2 transition-all cursor-pointer ${
              activeTab === "revolutions"
                ? "text-[#8E6334] dark:text-[#E6B980] border-[#8E6334] dark:border-[#E6B980]"
                : "text-neutral-500 hover:text-[#8E6334] border-transparent"
            }`}
          >
            <Flame size={14} /> Age of Revolutions
          </button>

          <button
            id="tab-scrolls"
            onClick={() => setActiveTab("scrolls")}
            className={`flex items-center gap-2 py-1.5 border-b-2 transition-all cursor-pointer ${
              activeTab === "scrolls"
                ? "text-[#8E6334] dark:text-[#E6B980] border-[#8E6334] dark:border-[#E6B980]"
                : "text-neutral-500 hover:text-[#8E6334] border-transparent"
            }`}
          >
            <ScrollText size={14} /> Scroll Translation Matrix
          </button>
        </div>

        {/* Dark/Light Toggler */}
        <div className="flex items-center gap-3">
          <button
            id="theme-toggle"
            onClick={() => setDarkMode((prev) => !prev)}
            className={`p-2 rounded-full cursor-pointer transition-all ${
              darkMode ? "bg-[#2A2018] text-amber-300 hover:bg-[#3E2D21]" : "bg-[#FAF6EE] text-amber-900 border hover:bg-neutral-100"
            }`}
            title={darkMode ? "Antique Parchment Skin" : "Midnight Obsidian Skin"}
          >
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </nav>



      {/* SEARCH SYSTEM BAR */}
      <div className={`px-6 py-2 border-b flex flex-col md:flex-row items-center justify-between gap-3 shrink-0 ${c_surface}`}>
        <div className="relative w-full md:w-[480px]">
          <Search className={`absolute left-3 top-1/2 -translate-y-1/2 size-4 ${c_textGold}`} />
          <input
            type="text"
            placeholder="Search figures or events (e.g., Mahabharata, Pratap, Julius Caesar, Newton)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-9 pr-9 py-1.5 rounded-md text-xs font-sans transition-all outline-none border ${c_input}`}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-200"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1 overflow-x-auto max-w-full pb-1 md:pb-0 scrollbar-none">
          <span className="text-[10px] uppercase font-bold text-neutral-500 whitespace-nowrap mr-2">Quick Search:</span>
          {["Mahabharata", "Caesar", "Alexander", "Pratap", "Newton", "Sputnik", "AI"].map((term) => (
            <button
              key={term}
              onClick={() => setSearchQuery(term)}
              className={`text-[10px] font-sans font-bold px-2.5 py-1 rounded-full border transition-all cursor-pointer whitespace-nowrap ${
                searchQuery === term
                  ? "bg-[#8E6334] text-white border-transparent"
                  : "bg-amber-100/10 hover:bg-[#8E6334]/20 border-neutral-600/30 text-neutral-400"
              }`}
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {/* SEARCH PREVIEW RESULTS OVERLAY */}
      {searchQuery && (
        <div className={`px-6 py-3 border-b max-h-48 overflow-y-auto shrink-0 animate-fade-in ${c_card}`}>
          <div className="flex justify-between items-center mb-2">
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#8E6334] dark:text-[#E6B980] font-sans">
              Global Historical Registry Matches ({searchResults.length})
            </h4>
            <button onClick={() => setSearchQuery("")} className="text-xs text-neutral-400 hover:text-neutral-100 flex items-center gap-1">
              ✕ Close
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {searchResults.length > 0 ? (
              searchResults.map((ev) => {
                const eraStr = ERAS_DATA.find((e) => e.id === ev.eraId)?.shortName || "";
                return (
                  <button
                    key={ev.id}
                    onClick={() => selectSearchResult(ev)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded bg-amber-500/10 border border-[#8E6334]/30 hover:bg-[#8E6334]/35 text-xs font-sans text-left transition-all cursor-pointer"
                  >
                    <MapPin size={12} className="text-[#8E6334] dark:text-[#E6B980]" />
                    <span className="font-bold">{ev.title}</span>
                    <span className="opacity-70 text-[10px]">({eraStr} • {formatYearLabel(ev.year)})</span>
                  </button>
                );
              })
            ) : (
              <p className="text-xs italic text-red-600 dark:text-red-400 flex items-center gap-2 py-1">
                <HelpCircle size={14} /> No exact matches. Try writing another query like 'Vesuvius', 'Rome', 'India', 'Egypt' or click quick tabs above.
              </p>
            )}
          </div>
        </div>
      )}

      {/* MAIN CONTAINER */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        


        {/* MIDDLE HERO CONTENT PANEL */}
        <main className="flex-1 flex flex-col relative overflow-hidden">
          
          {/* TAB 1: CARTOGRAPHY & CHRONOLOGY TIMELINE */}
          {false && (
            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden absolute inset-0">
              
              {/* Left Side: SVB MAP GRIDS */}
              <div className="flex-1 relative overflow-hidden flex flex-col justify-between p-4 border-b lg:border-b-0 lg:border-r">
                <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(#8E6334_1px,transparent_1px)] [background-size:24px_24px]"></div>
                
                {/* SVG WORLD GRID DESIGN */}
                <div className={`w-full h-full max-h-[500px] border rounded-lg p-3 relative flex flex-col justify-between select-none ${c_card}`}>
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-3 left-4 opacity-70 flex flex-col gap-0.5">
                    <span className="text-[9px] font-bold tracking-[0.25em] font-sans text-neutral-400">WORLD GEOGRAPHY MATRIX</span>
                    <span className={`text-[11px] font-serif italic ${c_textGold}`}>Equinox & Meridian Markers</span>
                  </div>

                  <div className="absolute top-3 right-4 opacity-40">
                    <Compass size={40} className="animate-spin-slow text-[#8E6334] dark:text-[#E6B980]" />
                  </div>

                  {/* SVG WORLD CONTOURS AND REGION DOTS */}
                  <div className="flex-1 relative flex items-center justify-center">
                    <svg viewBox="0 0 100 100" className="w-[100%] h-[100%] max-h-[380px] pointer-events-auto">
                      
                      {/* Grid Lines */}
                      <line x1="0" y1="50" x2="100" y2="50" stroke="#8E6334" strokeWidth="0.15" strokeDasharray="3,3" opacity="0.4" />
                      <line x1="50" y1="0" x2="50" y2="100" stroke="#8E6334" strokeWidth="0.15" strokeDasharray="3,3" opacity="0.4" />
                      
                      {/* Stylized Continents Outlines */}
                      {/* Americas */}
                      <path d="M5,15 C10,12 18,30 25,35 C30,38 22,55 24,70 C25,80 20,95 24,95 C28,95 33,85 28,70 C24,58 35,42 28,35 C23,30 20,20 12,18 Z" fill="currentColor" className="opacity-[0.06] text-[#8E6334]" />
                      {/* Africa & Middle East */}
                      <path d="M42,35 C48,25 58,26 53,35 C50,40 55,48 57,55 C59,62 50,75 48,82 C46,88 44,75 43,65 C41,60 38,55 36,45 C35,40 38,36 42,35 Z" fill="currentColor" className="opacity-[0.06] text-[#8E6334]" />
                      {/* Europe */}
                      <path d="M38,15 C45,10 52,18 48,28 C45,34 38,30 38,15 Z" fill="currentColor" className="opacity-[0.06] text-[#8E6334]" />
                      {/* Asia & Eurasia */}
                      <path d="M47,24 C55,10 75,12 85,18 C95,22 92,40 85,55 C80,62 70,60 65,42 C60,40 58,45 52,38 Z" fill="currentColor" className="opacity-[0.06] text-[#8E6334]" />
                      {/* India subcontinent */}
                      <path d="M57,36 C60,36 67,40 67,45 C67,48 64,52 63,55 C62,53 59,48 58,42 Z" fill="currentColor" className="opacity-[0.09] text-[#8E6334]" />
                      {/* Australia */}
                      <path d="M75,70 C85,68 90,75 88,85 C83,90 73,85 75,70 Z" fill="currentColor" className="opacity-[0.06] text-[#8E6334]" />

                      {/* Geographic labels */}
                      <text x="22" y="50" fontSize="2.2" fontFamily="sans-serif" className="fill-neutral-500 opacity-60 tracking-wider">AMERICAS</text>
                      <text x="44" y="58" fontSize="2.2" fontFamily="sans-serif" className="fill-neutral-500 opacity-60 tracking-wider">AFRICA</text>
                      <text x="40" y="24" fontSize="2.2" fontFamily="sans-serif" className="fill-neutral-500 opacity-60 tracking-wider">EUROPE</text>
                      <text x="61" y="44" fontSize="2.2" fontFamily="sans-serif" className="fill-neutral-500 opacity-85 font-bold tracking-widest text-emerald-800 dark:text-emerald-300">BHARAT</text>
                      <text x="73" y="28" fontSize="2.2" fontFamily="sans-serif" className="fill-neutral-500 opacity-60 tracking-wider">ASIA</text>

                      {/* Active Year indicator inside map */}
                      <rect x="70" y="86" width="28" height="11" rx="2" fill="currentColor" className="text-amber-800/10 dark:text-amber-150/15" stroke="#8E6334" strokeWidth="0.1" />
                      <text x="72" y="91" fontSize="2" fontFamily="sans-serif" className="fill-neutral-400 font-bold tracking-widest">MAP CHRONO</text>
                      <text x="72" y="95" fontSize="2.8" fontFamily="serif" className="fill-[#8E6334] dark:fill-[#E6B980] font-bold">{formatYearLabel(activeYear)}</text>

                      {/* Static major civilization centers */}
                      {[
                        { name: "Ancient Greece", x: 44, y: 31 },
                        { name: "Sumeria", x: 53, y: 34 },
                        { name: "Nile Valley", x: 48, y: 37 },
                        { name: "Indus Basin", x: 59, y: 37 },
                        { name: "Central China", x: 74, y: 34 },
                        { name: "Rome", x: 41, y: 31 }
                      ].map((civ, idx) => (
                        <g key={idx}>
                          <circle cx={civ.x} cy={civ.y} r="0.6" className="fill-orange-500/20" />
                          <text x={civ.x + 1} y={civ.y + 0.6} fontSize="1.5" className="fill-neutral-400 opacity-50" fontStyle="italic">{civ.name}</text>
                        </g>
                      ))}

                      {/* Dynamic active event markers displayed coordinates */}
                      {visibleEvents.map((ev) => {
                        const isSelected = selectedEventId === ev.id;
                        return (
                          <g
                            key={ev.id}
                            className="cursor-pointer group"
                            onClick={() => setSelectedEventId(ev.id)}
                          >
                            {/* Outer pulsing ring for selected */}
                            {isSelected && (
                              <circle
                                cx={ev.coordinates.x}
                                cy={ev.coordinates.y}
                                r="4"
                                className="fill-amber-500/20 stroke-[#8E6334] dark:stroke-[#E6B980] animate-ping"
                                strokeWidth="0.3"
                              />
                            )}

                            {/* Outer hover/highlight circle */}
                            <circle
                              cx={ev.coordinates.x}
                              cy={ev.coordinates.y}
                              r={isSelected ? "2.5" : "1.8"}
                              className={`transition-all duration-300 stroke-[#110D0A] ${
                                isSelected
                                  ? "fill-amber-500 dark:fill-[#E6B980]"
                                  : "fill-[#8E6334]/80 dark:fill-[#E6B980]/70 group-hover:fill-amber-400"
                              }`}
                              strokeWidth="0.3"
                            />

                            {/* Mini year tags overlay */}
                            <text
                              x={ev.coordinates.x}
                              y={ev.coordinates.y - 3}
                              fontSize="1.9"
                              textAnchor="middle"
                              className={`font-sans font-bold transition-opacity ${
                                isSelected
                                  ? "opacity-100 fill-amber-500 dark:fill-[#E6B980]"
                                  : "opacity-0 group-hover:opacity-100 fill-neutral-300"
                              }`}
                            >
                              {formatYearLabel(ev.year)}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-sans opacity-70">
                    <span className="flex items-center gap-1"><MapPin size={11} /> Coordinates: Standard Mercator Grid</span>
                    <span>Showing {visibleEvents.length} Discovered Events / {allEraEvents.length} total in Era</span>
                  </div>
                </div>

                {/* ERA TIMELINE STEPPER DOT BAR */}
                <div className={`mt-4 p-3.5 rounded-lg border flex flex-col gap-2 ${c_card}`}>
                  <h4 className="text-[10px] uppercase tracking-wider font-bold text-neutral-400 font-sans">
                    Chronology Trajectory Step Guide (Era Benchmarks)
                  </h4>
                  <div className="relative flex items-center justify-between w-full h-8 pt-2">
                    <div className="absolute top-[18px] left-2 right-2 h-[2px] bg-neutral-600/40"></div>
                    {allEraEvents.map((ev) => {
                      const isDiscovered = ev.year <= activeYear;
                      const isSelected = selectedEventId === ev.id;
                      return (
                        <button
                          key={ev.id}
                          onClick={() => {
                            setActiveYear(ev.year);
                            setSelectedEventId(ev.id);
                          }}
                          className="relative z-10 flex flex-col items-center group cursor-pointer focus:outline-none"
                        >
                          <div
                            className={`w-3.5 h-3.5 rounded-full border transition-all duration-300 flex items-center justify-center ${
                              isSelected
                                ? "bg-amber-400 border-white scale-125 shadow-md"
                                : isDiscovered
                                ? "bg-[#8E6334] border-[#DECBA7]"
                                : "bg-neutral-800 border-neutral-700"
                            }`}
                          >
                            <div className="w-1 h-1 rounded-full bg-white"></div>
                          </div>
                          
                          {/* Year tooltips */}
                          <span className="text-[8px] font-mono mt-1 opacity-60 group-hover:opacity-100 whitespace-nowrap">
                            {formatYearLabel(ev.year)}
                          </span>

                          {/* Hover Floating Info card */}
                          <div className="absolute bottom-6 hidden group-hover:block bg-[#1C1510] border border-[#DECBA7]/35 text-[#EDE3D3] text-[9px] p-2 rounded shadow-2xl z-50 pointer-events-none min-w-[120px]">
                            <p className="font-bold">{ev.title}</p>
                            <p className="italic">{ev.location}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Side: DEEP DIVE DOSSIER PANEL */}
              <div className="w-full lg:w-96 p-4 overflow-y-auto shrink-0 flex flex-col gap-4">
                {selectedEvent ? (
                  <div className={`p-4 rounded-lg border h-full flex flex-col justify-between gap-4 shadow-sm ${c_card}`}>
                    
                    {/* TOP HEADER */}
                    <div className="space-y-1.5 border-b pb-3 border-neutral-700/50">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-sans font-bold uppercase tracking-widest bg-amber-500/10 text-amber-500 py-0.5 px-2 rounded">
                          {selectedEvent.category}
                        </span>
                        <span className={`text-[11px] font-sans font-bold flex items-center gap-1 ${c_textGold}`}>
                          <Calendar size={11} /> {formatYearLabel(selectedEvent.year)}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold font-serif leading-tight">
                        {selectedEvent.title}
                      </h3>
                      <p className="text-xs italic text-neutral-400 flex items-center gap-1">
                        <MapPin size={11} /> Origin Location: <strong>{selectedEvent.location}</strong>
                      </p>
                    </div>

                    {/* MEDIUM BODY DETAILS */}
                    <div className="flex-1 space-y-4">
                      
                      {/* Short Snapshot */}
                      <blockquote className="border-l-2 border-[#8E6334] pl-3 italic text-xs leading-relaxed text-neutral-400">
                        "{selectedEvent.shortDescription}"
                      </blockquote>

                      {/* Historical Dossier Expansion */}
                      <div className="space-y-1.5">
                        <h4 className="text-[11px] font-sans uppercase font-bold text-neutral-400 tracking-wider">
                          Scholarly Dossier (Deep Account)
                        </h4>
                        <p className="text-xs leading-relaxed opacity-95">
                          {selectedEvent.detailedAccount}
                        </p>
                      </div>

                      {/* Associated Figures */}
                      {selectedEvent.figures.length > 0 && (
                        <div className="space-y-1">
                          <h4 className="text-[11px] font-sans uppercase font-bold text-neutral-400 tracking-wider">
                            Key Propellor Figures
                          </h4>
                          <div className="flex flex-wrap gap-1.5 pt-0.5">
                            {selectedEvent.figures.map((fig, idx) => (
                              <span key={idx} className="text-[10px] font-sans font-medium px-2 py-0.5 rounded bg-[#8E6334]/15 border border-[#8E6334]/30">
                                ⭐ {fig}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Associated tags */}
                      <div className="flex flex-wrap gap-1">
                        {selectedEvent.tags.map((tag, idx) => (
                          <span key={idx} className="text-[9px] font-sans opacity-70 bg-neutral-800 border border-neutral-700/50 py-0.5 px-2 rounded-full">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* INTERACTIVE SOURCE SCROLL FAST DEEPLINK */}
                    <div className="border-t pt-3 border-neutral-700/50 flex flex-col gap-1.5">
                      <span className="text-[9px] font-sans tracking-wide text-neutral-500 uppercase font-bold">
                        Academic Archival Link
                      </span>
                      <button
                        onClick={() => {
                          setScrollSearchQuery(selectedEvent.title.split(":")[0]);
                          setActiveTab("scrolls");
                        }}
                        className="w-full py-1.5 px-3 rounded text-center text-[11px] font-sans font-bold bg-amber-500/10 hover:bg-[#8E6334]/20 border border-[#8E6334]/30 cursor-pointer flex items-center justify-center gap-1 transition-all"
                      >
                        <ScrollText size={12} /> Inspect Primary Original Scroll <ArrowRight size={10} />
                      </button>
                    </div>

                  </div>
                ) : (
                  <div className={`p-6 rounded-lg border text-center font-sans italic text-neutral-400 h-full flex items-center justify-center ${c_card}`}>
                    Select any timeline dot or playhead to unveil a comprehensive scholarly historical dossier.
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB 2: HISTORICAL ENCYCLOPEDIA */}
          {activeTab === "encyclopedia" && (
            <div className="flex-1 p-6 overflow-y-auto space-y-8 animate-fade-in parchment-scroll">
              
              {/* HIGHLIGHT: EMPHERAL THEME SUMMARY */}
              <section className="space-y-3">
                <h3 className="text-xl font-bold font-serif border-b pb-2 flex items-center gap-2">
                  <Award size={18} className={c_textGold} /> The Grand Arc of Empires & Civilizations
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {EMPIRES_DATA.map((emp, idx) => (
                    <div key={idx} className={`p-4 rounded border flex flex-col justify-between gap-2 transition-all hover:scale-[1.01] ${c_card}`}>
                      <div className="space-y-1">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-[#8E6334] dark:text-[#E6B980]">{emp.name}</span>
                          <span className="text-[10px] bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded font-mono">{emp.duration}</span>
                        </div>
                        <p className="text-[10px] text-neutral-400 font-sans tracking-tight">Origin Region: <strong>{emp.region}</strong></p>
                        <p className="text-xs leading-relaxed">{emp.legacy}</p>
                      </div>
                      <div className="text-[9px] text-[#8E6334] dark:text-[#E6B980] font-sans text-right font-medium italic">Scholarly Log #{idx+1}</div>
                    </div>
                  ))}
                </div>
              </section>

              {/* INVENTIONS MATRIX */}
              <section className="space-y-3 pt-4">
                <h3 className="text-xl font-bold font-serif border-b pb-2 flex items-center gap-2">
                  <Cpu size={18} className={c_textGold} /> Universal Breakthroughs & Inventions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {INVENTIONS_DATA.map((inv, idx) => (
                    <div key={idx} className={`p-3.5 rounded border transition-all ${c_card}`}>
                      <div className="flex justify-between items-start mb-1 h-12">
                        <h4 className="text-xs font-bold font-serif leading-snug">{inv.name}</h4>
                        <span className="text-[9px] bg-neutral-800 px-1.5 py-0.3 rounded-full text-amber-200 mt-0.5">{inv.period}</span>
                      </div>
                      <p className="text-[10px] text-neutral-400 italic mb-1.5">Origin: {inv.origin}</p>
                      <p className="text-xs leading-relaxed font-sans">{inv.impact}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* PANDEMICS & CATASTROPHES */}
              <section className="space-y-3 pt-4">
                <h3 className="text-xl font-bold font-serif border-b pb-2 flex items-center gap-2 text-rose-800 dark:text-rose-400">
                  <Activity size={18} /> Global Plagues & Historical Catastrophes
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {DISASTERS_DATA.map((dis, idx) => (
                    <div key={idx} className={`p-4 rounded border flex flex-col justify-between gap-3 ${c_card} border-rose-500/25`}>
                      <div className="space-y-1">
                        <div className="flex justify-between items-center border-b pb-1 border-neutral-700/40">
                          <span className="text-xs font-bold text-rose-800 dark:text-rose-400">{dis.name}</span>
                          <span className="text-[9px] font-mono text-[#8E6334] dark:text-[#E6B980]">{dis.date}</span>
                        </div>
                        <p className="text-xs font-medium italic text-neutral-400">"{dis.description}"</p>
                        <p className="text-xs leading-relaxed font-sans mt-1.5">{dis.impact}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* KEY HISTORICAL FIGURES COLUMN */}
              <section className="space-y-4 pt-4">
                <h3 className="text-xl font-bold font-serif border-b pb-2 flex items-center gap-2">
                  <Award size={18} className={c_textGold} /> Master Figures of World Progress
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {HISTORICAL_FIGURES.map((fig, idx) => (
                    <div key={idx} className={`p-4 rounded-lg border flex flex-col justify-between gap-1.5 ${c_card}`}>
                      <div className="space-y-1">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-sm leading-tight text-[#8E6334] dark:text-[#E6B980]">{fig.name}</span>
                          <span className="text-[9px] bg-amber-500/10 px-1 py-0.2 rounded text-neutral-400">{fig.period}</span>
                        </div>
                        <p className="text-[10px] uppercase tracking-wider font-semibold opacity-60 font-sans">{fig.role}</p>
                        <p className="text-xs leading-relaxed italic">"{fig.achievement}"</p>
                      </div>
                      <div className="text-[10px] text-right font-semibold opacity-50 mt-1 font-sans">Era Key: {fig.era}</div>
                    </div>
                  ))}
                </div>
              </section>

              {/* CHRONOLOGICAL RANGE SUMMARY MATRIX TABLE */}
              <section className="space-y-3 pt-4">
                <h3 className="text-xl font-bold font-serif border-b pb-2 flex items-center gap-2">
                  <FileText size={18} className={c_textGold} /> Broad Historical Reference Map
                </h3>
                <div className="overflow-x-auto rounded-lg border border-neutral-700/50 bg-[#1C1510] text-[#EDE3D3] shadow-md">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-neutral-800 border-b border-neutral-700 text-[10px] uppercase font-sans tracking-wider text-neutral-300">
                        <th className="px-5 py-3">Era / Civilization Phase</th>
                        <th className="px-5 py-3">Approximate Span</th>
                        <th className="px-5 py-3">Pioneering Attributes & Key Drivers</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800 font-sans">
                      <tr className="hover:bg-neutral-800/40">
                        <td className="px-5 py-3.5 font-serif font-bold text-amber-200">Prehistoric Era</td>
                        <td className="px-5 py-3.5 italic">Before 3500 BCE</td>
                        <td className="px-5 py-3.5 text-neutral-300">Agricultural developments, stone scrapers, tribal village grids, representational cave pigments, animal herding foundations.</td>
                      </tr>
                      <tr className="hover:bg-neutral-800/40">
                        <td className="px-5 py-3.5 font-serif font-bold text-amber-200">Ancient Civilizations</td>
                        <td className="px-5 py-3.5 italic">3500 BCE – 500 CE</td>
                        <td className="px-5 py-3.5 text-neutral-300">Cuneiform scriptures, Nile Pharaonic monuments, Indus structural drainage grids, classical philosopher academies, Roman highways.</td>
                      </tr>
                      <tr className="hover:bg-neutral-800/40">
                        <td className="px-5 py-3.5 font-serif font-bold text-amber-200">Middle Ages / Medieval</td>
                        <td className="px-5 py-3.5 italic">500 CE – 1500 CE</td>
                        <td className="px-5 py-3.5 text-neutral-300">Islamic golden math, Dravidian granitic temples, Mongol steppe pony campaigns, Viking navigation logs, feudal baronial covenants (Magna Carta).</td>
                      </tr>
                      <tr className="hover:bg-neutral-800/40">
                        <td className="px-5 py-3.5 font-serif font-bold text-amber-200">Renaissance & Age of Exploration</td>
                        <td className="px-5 py-3.5 italic">1400 CE – 1700 CE</td>
                        <td className="px-5 py-3.5 text-neutral-300">European classical artistic rebirth, Copernicus heliocentrism, global oceanic maps, rise of firearms-laden empires (Mughal-Safavid networks).</td>
                      </tr>
                      <tr className="hover:bg-neutral-800/40">
                        <td className="px-5 py-3.5 font-serif font-bold text-amber-200">Industrial & Revolutionary Age</td>
                        <td className="px-5 py-3.5 italic">1700 CE – 1900 CE</td>
                        <td className="px-5 py-3.5 text-neutral-300">Colonial mercantilism, Watt rotational steam boilers, American & French self-determination battles, telegraph loops, electric voice.</td>
                      </tr>
                      <tr className="hover:bg-neutral-800/40">
                        <td className="px-5 py-3.5 font-serif font-bold text-amber-200">World War Era</td>
                        <td className="px-5 py-3.5 italic">1900 CE – 1945 CE</td>
                        <td className="px-5 py-3.5 text-neutral-300">Alliance trenches, Bolshevik systems, Wall Street banking collapses, Mahatma Gandhi Satyagraha dandi marches, uranium atom splits.</td>
                      </tr>
                      <tr className="hover:bg-neutral-800/40">
                        <td className="px-5 py-3.5 font-serif font-bold text-amber-200">Cold War Era</td>
                        <td className="px-5 py-3.5 italic">1945 CE – 1991 CE</td>
                        <td className="px-5 py-3.5 text-neutral-300">Decolonization (sovereign India/Pakistan), Cuban nuclear standoffs, Sputnik and Moon walking feats, mainframes, digital database roots.</td>
                      </tr>
                      <tr className="hover:bg-neutral-800/40">
                        <td className="px-5 py-3.5 font-serif font-bold text-amber-200">Modern Digital Era</td>
                        <td className="px-5 py-3.5 italic">1991 CE – Present Day</td>
                        <td className="px-5 py-3.5 text-neutral-300">Fiber networks, multi-touch pocket smartphones, robotic planet exploration, neural machine models (Generative AI), Chandrayaan lunar pole assays.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

            </div>
          )}

          {/* TAB 3: SCROLL TRANSLATION MATRIX */}
          {activeTab === "scrolls" && (
            <div className="flex-1 p-6 overflow-y-auto space-y-6 animate-fade-in parchment-scroll">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b pb-4">
                <div>
                  <h3 className="text-xl font-bold font-serif flex items-center gap-1.5">
                    <ScrollText size={18} className={c_textGold} /> Primordial Scrolls Translation Matrix
                  </h3>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Compare original scripts (hieroglyphic, runic, cuneiform, Mewari, Sanskrit) with modern scholarly English translations.
                  </p>
                </div>

                <div className="relative w-full md:w-64">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3 text-[#8E6334] dark:text-[#E6B980]" />
                  <input
                    type="text"
                    placeholder="Filter manuscripts..."
                    value={scrollSearchQuery}
                    onChange={(e) => setScrollSearchQuery(e.target.value)}
                    className="w-full text-xs font-sans pl-8 pr-4 py-1 rounded bg-[#18110D] border border-neutral-700 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {scrollDocs.length > 0 ? (
                  scrollDocs.map((sc, idx) => (
                    <div key={sc.id} className={`p-5 rounded-lg border shadow-sm flex flex-col justify-between gap-4 ${c_card}`}>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center border-b pb-2 border-neutral-700/50">
                          <span className="font-serif font-bold text-[#8E6334] dark:text-[#E6B980] flex items-center gap-1">
                            📜 {sc.title}
                          </span>
                          <span className="text-[10px] bg-neutral-800 text-neutral-300 py-0.5 px-2 rounded font-mono">
                            {formatYearLabel(sc.year)}
                          </span>
                        </div>

                        {/* Language Type Badge */}
                        <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-neutral-400">
                          Primary Script Language: <span className="text-[#8E6334] dark:text-[#E6B980]">{sc.lang}</span>
                        </div>

                        {/* ORIGINAL GLYPH BOX */}
                        <div className="p-3.5 bg-neutral-900 border border-neutral-800 rounded font-mono text-xs text-amber-200/90 whitespace-pre-wrap select-text leading-relaxed overflow-x-auto">
                          <div className="text-[8px] uppercase tracking-wider font-sans text-neutral-500 mb-1">Dossier Original Script Fragment</div>
                          {sc.original}
                        </div>

                        {/* EN TRANSLATION WORKSPACE */}
                        <div className="space-y-1">
                          <div className="text-[8px] uppercase tracking-wider font-sans text-neutral-500">Official Scholarly Translation</div>
                          <p className="text-xs leading-relaxed font-sans">{sc.translation}</p>
                        </div>

                        {/* SIGNIFICANCE LOG */}
                        <div className="pt-2 bg-amber-500/5 p-2 rounded text-[10px] leading-relaxed italic text-neutral-400 border-l border-[#8E6334]/50">
                          <strong>Historical Legacy:</strong> {sc.significance}
                        </div>
                      </div>

                      <div className="flex justify-between items-center text-[9px] font-sans text-neutral-500">
                        <span>Registry ID: HIST-{sc.id.toUpperCase()}</span>
                        <span className="text-emerald-500 font-bold flex items-center gap-0.5">
                          <Check size={11} /> Certified Decrypted
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs italic text-red-500 col-span-2 text-center py-6">
                    No manuscripts matched your keyword "{scrollSearchQuery}". Try "Ashoka", "Gita", "Dandi" or "Hammurabi".
                  </p>
                )}
              </div>
            </div>
          )}

          {/* TAB 3.5: AGE OF REVOLUTIONS & INDUSTRIALISATION */}
          {activeTab === "revolutions" && (
            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden absolute inset-0 animate-fade-in parchment-scroll text-sm">
              
              {/* SUB SIDEBAR: CATEGORIES OF REVOLUTIONS */}
              <div id="revolutions-sub-sidebar" className={`w-full lg:w-80 border-b lg:border-b-0 lg:border-r flex flex-col shrink-0 ${c_surface}`}>
                <div className={`p-4 border-b ${c_border} flex flex-col gap-1.5`}>
                  <span className="text-[9px] uppercase tracking-[0.25em] font-sans font-bold text-neutral-400">
                    Saga Chapters
                  </span>
                  <h3 className={`text-sm font-serif font-bold ${c_textGold}`}>
                    Revolutions & Industry Register
                  </h3>
                  <p className="text-[11px] text-neutral-405 dark:text-neutral-400 font-sans leading-normal">
                    Transformative shifts, global conflicts, decolonization, and digital advances shaping the modern world (1700 – 1991 CE).
                  </p>
                </div>

                <div className="flex-1 overflow-y-auto p-3 space-y-2">
                  {REVOLUTION_SECTIONS.map((sec) => {
                    const isActive = activeRevSectionId === sec.id;
                    const secTheme = darkMode ? sec.color : sec.lightColor;
                    
                    return (
                      <button
                        key={sec.id}
                        onClick={() => {
                          setActiveRevSectionId(sec.id);
                        }}
                        className={`w-full text-left p-3 rounded-lg border transition-all cursor-pointer flex items-center gap-3 group relative ${
                          isActive
                            ? `${secTheme.activeBg}`
                            : `border-neutral-800/45 dark:border-neutral-800/40 hover:border-[#8E6334]/50 hover:bg-[#8E6334]/5`
                        }`}
                      >
                        {/* Selected Indicator */}
                        {isActive && (
                          <div className="absolute left-0 top-3 bottom-3 w-1 bg-[#8E6334] dark:bg-[#E6B980] rounded-r"></div>
                        )}
                        <span className="text-xl shrink-0 group-hover:scale-110 transition-transform">{sec.icon}</span>
                        <div className="flex-1 min-w-0">
                          <h4 className={`text-xs font-bold font-serif ${isActive ? secTheme.text : 'text-neutral-300 dark:text-neutral-250'}`}>
                            {sec.title}
                          </h4>
                          <p className="text-[10px] text-neutral-450 dark:text-neutral-400 truncate mt-0.5">
                            {sec.points.length} Essential Milestones
                          </p>
                        </div>
                        <ChevronRight size={12} className="text-neutral-500 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    );
                  })}
                </div>

                {/* Decorative Stats Box */}
                <div className={`p-4 border-t ${c_border} ${c_bg} bg-opacity-40`}>
                  <div className={`border rounded-lg p-3 space-y-2 select-none ${c_card} text-[11px] leading-relaxed`}>
                    <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-neutral-450">
                      <Clock size={11} className={c_textGold} /> Period Metrics
                    </div>
                    <p className="text-neutral-405 dark:text-neutral-400">
                      The era marked a <strong>10x surge</strong> in global energy use and the establishment of constitutional democracies across all continents.
                    </p>
                  </div>
                </div>
              </div>

              {/* CENTER CORE: DETAILED CHRONICLES PANEL */}
              <div className="flex-1 flex flex-col overflow-hidden">
                {/* Active Category Header */}
                {(() => {
                  const activeSec = REVOLUTION_SECTIONS.find((s) => s.id === activeRevSectionId) || REVOLUTION_SECTIONS[0];
                  const secTheme = darkMode ? activeSec.color : activeSec.lightColor;

                  const filteredPoints = activeSec.points.filter((pt) => {
                    const q = revSearchQuery.toLowerCase().trim();
                    if (!q) return true;
                    return (
                      pt.title.toLowerCase().includes(q) ||
                      pt.description.toLowerCase().includes(q) ||
                      pt.significance.toLowerCase().includes(q) ||
                      (pt.context && pt.context.toLowerCase().includes(q))
                    );
                  });

                  return (
                    <>
                      <div className={`p-5 border-b ${c_border} ${c_surface} flex flex-col md:flex-row justify-between items-start md:items-center gap-4`}>
                        <div className="space-y-1 max-w-xl">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">{activeSec.icon}</span>
                            <h2 className={`text-lg font-bold font-serif ${secTheme.text}`}>
                              {activeSec.title}
                            </h2>
                          </div>
                          <p className={`text-xs ${c_textMuted} leading-relaxed`}>
                            {activeSec.description}
                          </p>
                        </div>

                        {/* Search points inside active category */}
                        <div className="relative w-full md:w-64">
                          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3 text-[#8E6334] dark:text-[#E6B980]" />
                          <input
                            type="text"
                            placeholder={`Search ${activeSec.title.toLowerCase()}...`}
                            value={revSearchQuery}
                            onChange={(e) => setRevSearchQuery(e.target.value)}
                            className={`w-full text-xs font-sans pl-8 pr-4 py-1.5 rounded outline-none border focus:ring-1 ${c_input}`}
                          />
                        </div>
                      </div>

                      {/* Scrollable Points Grid */}
                      <div className="flex-1 overflow-y-auto p-5 space-y-5">
                        {filteredPoints.length > 0 ? (
                          filteredPoints.map((pt) => (
                            <div
                              key={pt.id}
                              className={`p-4 rounded-xl border transition-all ${c_card} hover:shadow-md hover:border-[#8E6334]/30 space-y-3.5`}
                            >
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 border-b pb-2 border-neutral-800/20 dark:border-neutral-700/20">
                                <h3 className={`text-sm font-bold font-serif ${c_textGold}`}>
                                  {pt.title}
                                </h3>
                                {pt.yearLabel && (
                                  <span className="text-[10px] uppercase tracking-wider font-sans font-bold bg-[#8E6334]/15 px-2 py-0.5 rounded text-[#8E6334] dark:text-[#E6B980] border border-[#8E6334]/20 self-start sm:self-auto">
                                    📅 {pt.yearLabel}
                                  </span>
                                )}
                              </div>

                              <p className="text-xs leading-relaxed text-neutral-350 dark:text-neutral-200">
                                {pt.description}
                              </p>

                              {pt.context && (
                                <div className="p-3 bg-neutral-900/45 dark:bg-black/20 rounded-md border border-neutral-800/40">
                                  <span className="text-[8px] uppercase tracking-wider font-mono text-neutral-400 dark:text-neutral-500 block mb-1">Historical Canvas</span>
                                  <p className="text-[11px] leading-relaxed italic text-neutral-300 dark:text-neutral-450">
                                    {pt.context}
                                  </p>
                                </div>
                              )}

                              <div className="bg-amber-500/5 dark:bg-amber-500/3 p-3 rounded-lg border-l-2 border-[#8E6334] dark:border-[#E6B980] text-xs">
                                <strong className={`text-[10px] uppercase font-bold tracking-wider block mb-1 ${c_textGold}`}>
                                  Legacy & Significance
                                </strong>
                                <span className="text-neutral-350 dark:text-neutral-300 leading-normal italic">
                                  {pt.significance}
                                </span>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className={`p-8 text-center border-2 border-dashed rounded-xl ${c_border} max-w-md mx-auto my-8`}>
                            <p className="text-xs text-neutral-450 font-sans italic">
                              No events matched your search term "{revSearchQuery}".
                            </p>
                          </div>
                        )}
                      </div>
                    </>
                  );
                })()}
              </div>

              {/* RIGHT CHRONOLOGY SEGMENT */}
              <div id="revolutions-timeline-sidebar" className={`w-full lg:w-[26rem] border-t lg:border-t-0 lg:border-l flex flex-col shrink-0 ${c_surface}`}>
                {/* Timeline Header */}
                <div className={`p-4 border-b ${c_border} flex flex-col gap-1.5`}>
                  <span className="text-[9px] uppercase tracking-[0.25em] font-sans font-bold text-neutral-400">
                    Chronological Ledger
                  </span>
                  <h3 className="text-xs font-sans font-bold">
                    Interactive Era Timeline (1700 – 1991 CE)
                  </h3>
                  <p className="text-[10px] text-neutral-450 dark:text-neutral-400">
                    Click on any node to review detailed historical consequences.
                  </p>
                </div>

                {/* Timeline interactive mini review card */}
                {(() => {
                  const activeEvent = REVOLUTION_TIMELINE_EVENTS.find((ev) => ev.year === selectedRevEventYear) || REVOLUTION_TIMELINE_EVENTS[2];
                  return (
                    <div className="p-3 border-b border-[#8E6334]/20 bg-amber-500/5 dark:bg-amber-500/3 m-3 rounded-lg flex flex-col gap-1.5 shrink-0">
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className={`text-[#8E6334] dark:text-[#E6B980] uppercase tracking-wider font-sans`}>
                          Selected Node: {activeEvent.yearLabel}
                        </span>
                        <span className="text-xs">{activeEvent.symbol}</span>
                      </div>
                      <h4 className="text-xs font-serif font-bold text-neutral-200 dark:text-neutral-100 uppercase tracking-tight">
                        {activeEvent.title}
                      </h4>
                      <div className="text-[9px] text-neutral-400 uppercase tracking-widest leading-none">
                        📍 {activeEvent.location} • Chapter: {activeEvent.category}
                      </div>
                      <p className="text-[11px] leading-relaxed text-neutral-305 dark:text-neutral-400 mt-1">
                        {activeEvent.description}
                      </p>
                      <div className="border-t border-dashed border-[#8E6334]/25 pt-1.5 mt-1 text-[10px] leading-normal italic text-neutral-450 dark:text-neutral-400">
                        <strong>Impact:</strong> {activeEvent.significance}
                      </div>
                    </div>
                  );
                })()}

                {/* Timeline scroll path */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 relative">
                  {/* Vertical rule wire */}
                  <div className="absolute left-[25px] top-6 bottom-6 w-0.5 bg-neutral-800/65 dark:bg-neutral-850/80"></div>

                  {REVOLUTION_TIMELINE_EVENTS.map((ev) => {
                    const isSelected = selectedRevEventYear === ev.year;
                    let catColor = "bg-neutral-500";
                    if (ev.category === "political") { catColor = "bg-red-500 animate-pulse"; }
                    if (ev.category === "industrial") { catColor = "bg-amber-500 animate-pulse"; }
                    if (ev.category === "scientific") { catColor = "bg-emerald-500 animate-pulse"; }
                    if (ev.category === "colonial") { catColor = "bg-blue-500 animate-pulse"; }
                    if (ev.category === "indian") { catColor = "bg-orange-500 animate-pulse"; }
                    if (ev.category === "early_modern") { catColor = "bg-purple-500 animate-pulse"; }
                    if (ev.category === "cold_war") { catColor = "bg-cyan-500 animate-pulse"; }

                    return (
                      <div
                        key={ev.year}
                        onClick={() => {
                          setSelectedRevEventYear(ev.year);
                          // Option to auto-switch parent category
                          setActiveRevSectionId(ev.category);
                        }}
                        className={`group relative flex gap-3.5 pl-1.5 pt-0.5 transition-all cursor-pointer ${
                          isSelected ? "opacity-100" : "opacity-75 hover:opacity-100"
                        }`}
                      >
                        {/* Circle Bullet Badge */}
                        <div className="relative z-10 w-4 h-4 rounded-full flex items-center justify-center mt-1 border-2 border-neutral-900 bg-[#1C1510] shadow-md group-hover:scale-110 transition-transform">
                          <div className={`w-1.5 h-1.5 rounded-full ${catColor}`}></div>
                        </div>

                        {/* Node Card details */}
                        <div className={`flex-1 p-2.5 rounded-lg border text-xs transition-all ${
                          isSelected
                            ? "bg-[#251C16] border-[#8E6334] dark:border-[#E6B980]"
                            : "bg-black/10 border-neutral-800/45 hover:border-neutral-800"
                        }`}>
                          <div className="flex justify-between items-center gap-2 mb-0.5">
                            <span className={`text-[11px] font-sans font-bold leading-none ${
                              ev.category === "political" ? "text-red-400" :
                              ev.category === "industrial" ? "text-amber-400" :
                              ev.category === "scientific" ? "text-emerald-400" :
                              ev.category === "colonial" ? "text-blue-400" :
                              ev.category === "indian" ? "text-orange-400" :
                              ev.category === "early_modern" ? "text-purple-400" : "text-cyan-400"
                            }`}>
                              {ev.yearLabel}
                            </span>
                            <span className="text-[10px]">{ev.symbol}</span>
                          </div>
                          
                          <h4 className="font-serif font-bold text-neutral-250 dark:text-neutral-200 uppercase tracking-tight text-[11px]">
                            {ev.title}
                          </h4>
                          
                          <span className="text-[9px] text-neutral-450 uppercase tracking-widest block font-sans mt-0.5">
                            📍 {ev.location}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: GREAT EMPIRES & TIMELINES */}
          {activeTab === "empires" && (() => {
            const getEmpireColor = (id: string, dark: boolean) => {
              switch (id) {
                case "roman_empire":
                  return dark 
                    ? { border: "border-red-900/60", text: "text-red-400", bg: "bg-red-500/10", hoverBg: "hover:bg-red-500/20", activeBg: "bg-red-950/40 border-red-500" } 
                    : { border: "border-red-200", text: "text-red-800", bg: "bg-red-50/50", hoverBg: "hover:bg-red-100/50", activeBg: "bg-red-100/85 border-red-600" };
                case "mongol_empire":
                  return dark 
                    ? { border: "border-yellow-905/60", text: "text-yellow-400", bg: "bg-yellow-500/10", hoverBg: "hover:bg-yellow-500/20", activeBg: "bg-yellow-950/40 border-yellow-500" } 
                    : { border: "border-yellow-200", text: "text-yellow-800", bg: "bg-yellow-50/50", hoverBg: "hover:bg-yellow-105/50", activeBg: "bg-yellow-100/85 border-yellow-600" };
                case "ottoman_empire":
                  return dark 
                    ? { border: "border-emerald-950/60", text: "text-emerald-400", bg: "bg-emerald-500/10", hoverBg: "hover:bg-emerald-500/20", activeBg: "bg-emerald-950/40 border-emerald-550" } 
                    : { border: "border-emerald-200", text: "text-emerald-800", bg: "bg-emerald-50/50", hoverBg: "hover:bg-emerald-100/50", activeBg: "bg-emerald-105/85 border-emerald-600" };
                case "british_empire":
                  return dark 
                    ? { border: "border-blue-900/60", text: "text-blue-400", bg: "bg-blue-500/10", hoverBg: "hover:bg-blue-500/20", activeBg: "bg-blue-950/40 border-blue-500" } 
                    : { border: "border-blue-200", text: "text-blue-800", bg: "bg-blue-50/50", hoverBg: "hover:bg-blue-100/50", activeBg: "bg-blue-100/85 border-blue-600" };
                case "mughal_empire":
                  return dark 
                    ? { border: "border-teal-900/60", text: "text-teal-400", bg: "bg-teal-500/10", hoverBg: "hover:bg-teal-500/20", activeBg: "bg-teal-950/40 border-teal-555" } 
                    : { border: "border-teal-200", text: "text-teal-800", bg: "bg-teal-50/50", hoverBg: "hover:bg-teal-100/50", activeBg: "bg-teal-100/85 border-teal-600" };
                case "maurya_empire":
                  return dark 
                    ? { border: "border-orange-900/60", text: "text-orange-400", bg: "bg-orange-500/10", hoverBg: "hover:bg-orange-500/20", activeBg: "bg-orange-950/40 border-orange-500" } 
                    : { border: "border-orange-200", text: "text-orange-850", bg: "bg-orange-50/50", hoverBg: "hover:bg-orange-100/50", activeBg: "bg-orange-100/85 border-orange-600" };
                case "gupta_empire":
                  return dark 
                    ? { border: "border-indigo-900/60", text: "text-indigo-400", bg: "bg-indigo-500/10", hoverBg: "hover:bg-indigo-500/20", activeBg: "bg-indigo-950/40 border-indigo-500" } 
                    : { border: "border-indigo-200", text: "text-indigo-850", bg: "bg-indigo-50/50", hoverBg: "hover:bg-indigo-100/50", activeBg: "bg-indigo-100/85 border-indigo-600" };
                case "persian_empire":
                  return dark 
                    ? { border: "border-purple-900/60", text: "text-purple-400", bg: "bg-purple-500/10", hoverBg: "hover:bg-purple-500/20", activeBg: "bg-purple-950/40 border-purple-500" } 
                    : { border: "border-purple-200", text: "text-purple-800", bg: "bg-purple-50/50", hoverBg: "hover:bg-purple-100/50", activeBg: "bg-purple-100/85 border-purple-600" };
                case "russian_empire":
                  return dark 
                    ? { border: "border-stone-800/60", text: "text-stone-300", bg: "bg-stone-500/10", hoverBg: "hover:bg-stone-550/20", activeBg: "bg-stone-900/40 border-stone-500" } 
                    : { border: "border-stone-300", text: "text-stone-800", bg: "bg-stone-100/50", hoverBg: "hover:bg-stone-200/50", activeBg: "bg-stone-200/85 border-stone-600" };
                case "spanish_empire":
                  return dark 
                    ? { border: "border-rose-909/60", text: "text-rose-450", bg: "bg-rose-500/10", hoverBg: "hover:bg-rose-500/20", activeBg: "bg-rose-950/40 border-rose-500" } 
                    : { border: "border-rose-200", text: "text-rose-800", bg: "bg-rose-50/50", hoverBg: "hover:bg-rose-100/50", activeBg: "bg-rose-100/85 border-rose-600" };
                default:
                  return dark 
                    ? { border: "border-amber-900/40", text: "text-amber-400", bg: "bg-amber-500/5", hoverBg: "hover:bg-amber-500/10", activeBg: "bg-amber-950/40 border-amber-500" } 
                    : { border: "border-amber-200", text: "text-amber-800", bg: "bg-amber-50/50", hoverBg: "hover:bg-amber-100/50", activeBg: "bg-amber-100/85 border-amber-600" };
              }
            };

            // Filter empires or civilizations based on sidebar query & active category
            const activeCategoryData = empireCategory === "civilizations" ? DEDICATED_CIVILIZATIONS_DATA : DEDICATED_EMPIRES_DATA;

            const filteredDataset = activeCategoryData.filter((emp) => {
              const q = empireSearchText.toLowerCase().trim();
              if (!q) return true;
              return (
                emp.name.toLowerCase().includes(q) ||
                emp.region.toLowerCase().includes(q) ||
                emp.capital.toLowerCase().includes(q) ||
                emp.legacy.toLowerCase().includes(q) ||
                emp.languages.some((l) => l.toLowerCase().includes(q))
              );
            });

            const activeEmp = DEDICATED_CIVILIZATIONS_DATA.find((e) => e.id === selectedEmpireId) ||
                              DEDICATED_EMPIRES_DATA.find((e) => e.id === selectedEmpireId) ||
                              DEDICATED_CIVILIZATIONS_DATA[0];
            
            // Find active slider event based on empireActiveYear
            const activeChronoEvent = activeEmp.timeline.find((ev) => ev.year === empireActiveYear) || activeEmp.timeline[0];
            const activeEventIdx = activeEmp.timeline.findIndex((ev) => ev.year === empireActiveYear);

            // Timeline navigation callbacks
            const handlePrevMilestone = () => {
              if (activeEventIdx > 0) {
                setEmpireActiveYear(activeEmp.timeline[activeEventIdx - 1].year);
              }
            };

            const handleNextMilestone = () => {
              if (activeEventIdx < activeEmp.timeline.length - 1) {
                setEmpireActiveYear(activeEmp.timeline[activeEventIdx + 1].year);
              }
            };

            const c_empTheme = getEmpireColor(activeEmp.id, darkMode);

            return (
              <div className="flex-1 flex flex-col lg:flex-row overflow-hidden absolute inset-0 animate-fade-in">
                
                {/* SUB SIDEBAR: EMPIRES AND CIVILIZATIONS LIST */}
                <div id="empires-sub-sidebar" className={`w-full lg:w-80 border-b lg:border-b-0 lg:border-r flex flex-col shrink-0 ${c_surface}`}>
                  
                  {/* Category Switcher */}
                  <div className={`p-3.5 border-b ${c_border} flex flex-col gap-2`}>
                    <span className="text-[9px] uppercase tracking-[0.15em] font-sans font-bold text-neutral-400">
                      Select Ledger
                    </span>
                    <div className="flex rounded-md bg-neutral-900/60 p-0.5 border border-neutral-800">
                      <button
                        onClick={() => setEmpireCategory("civilizations")}
                        className={`flex-1 text-[11px] font-sans font-bold py-1 px-1.5 rounded transition-all cursor-pointer text-center ${
                          empireCategory === "civilizations"
                            ? "bg-[#8E6334] text-[#FFF] shadow-sm"
                            : "text-neutral-400 hover:text-neutral-200"
                        }`}
                      >
                        🏺 Civilizations
                      </button>
                      <button
                        onClick={() => setEmpireCategory("empires")}
                        className={`flex-1 text-[11px] font-sans font-bold py-1 px-1.5 rounded transition-all cursor-pointer text-center ${
                          empireCategory === "empires"
                            ? "bg-[#8E6334] text-[#FFF] shadow-sm"
                            : "text-neutral-400 hover:text-neutral-200"
                        }`}
                      >
                        👑 Empires
                      </button>
                    </div>
                  </div>

                  {/* Search Bar */}
                  <div className={`p-4 border-b ${c_border} flex flex-col gap-2`}>
                    <h3 className="text-xs uppercase tracking-[0.2em] font-sans font-bold text-neutral-400">
                      Search {empireCategory === "civilizations" ? "Civilizations" : "Empires"}
                    </h3>
                    <div className="relative">
                      <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3 text-neutral-400" />
                      <input
                        type="text"
                        placeholder={empireCategory === "civilizations" ? "Filter ancient civilizations..." : "Filter 10 great empires..."}
                        value={empireSearchText}
                        onChange={(e) => setEmpireSearchText(e.target.value)}
                        className={`w-full text-xs font-sans pl-8 pr-4 py-1.5 rounded outline-none border focus:ring-1 ${c_input}`}
                      />
                      {empireSearchText && (
                        <button
                          onClick={() => setEmpireSearchText("")}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-200"
                        >
                          <X size={12} />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Filtered Empires Scroll List */}
                  <div className="flex-1 overflow-y-auto p-3 space-y-2">
                    {filteredDataset.length > 0 ? (
                      filteredDataset.map((emp) => {
                        const isSelected = selectedEmpireId === emp.id;
                        const colors = getEmpireColor(emp.id, darkMode);
                        return (
                          <button
                            key={emp.id}
                            onClick={() => setSelectedEmpireId(emp.id)}
                            className={`w-full text-left p-3 rounded-lg border transition-all cursor-pointer flex items-start gap-3 ${
                              isSelected 
                                ? `${colors.activeBg} shadow-md` 
                                : `${colors.bg} ${colors.border}/30 ${colors.hoverBg} hover:border-[#8E6334]/40`
                            }`}
                          >
                            <span className="text-2xl pt-0.5">{emp.symbol}</span>
                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between items-start">
                                <h4 className={`text-xs font-bold font-serif leading-tight ${isSelected ? "text-amber-500 dark:text-amber-300" : "text-neutral-100"}`}>
                                  {emp.name}
                                </h4>
                              </div>
                              <p className="text-[10px] font-mono tracking-tighter text-neutral-400 mt-0.5">
                                {emp.duration}
                              </p>
                              <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                                <span className="text-[8px] uppercase font-sans font-bold px-1.5 py-0.2 rounded bg-neutral-800 text-neutral-400">
                                  {emp.region.split(",")[0]}
                                </span>
                                <span className="text-[8px] font-sans italic opacity-70 text-neutral-500">
                                  Cap: {emp.capital.split(" (")[0]}
                                </span>
                              </div>
                            </div>
                          </button>
                        );
                      })
                    ) : (
                      <p className="text-xs text-neutral-400 italic text-center py-6 font-sans">
                        No {empireCategory === "civilizations" ? "civilizations" : "empires"} matched your filter.
                      </p>
                    )}
                  </div>
                </div>

                {/* EMPIRES CONTEXT WORKSPACE */}
                <div id="empires-view-port" className="flex-1 overflow-y-auto p-6 space-y-6 parchment-scroll">
                  
                  {/* HERO HEADER */}
                  <div className={`p-6 rounded-lg border relative overflow-hidden flex flex-col md:flex-row gap-6 items-start md:items-center ${c_card} ${c_empTheme.border}/20`}>
                    <div className="text-5xl md:text-6xl p-4 rounded-xl bg-neutral-900 border border-neutral-800 shrink-0 select-none shadow">
                      {activeEmp.symbol}
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-2xl md:text-3xl font-extrabold font-serif tracking-tight">
                          {activeEmp.name}
                        </h2>
                        <span className={`text-xs font-mono font-bold px-3 py-0.5 rounded-full bg-neutral-800 ${c_empTheme.text}`}>
                          {activeEmp.duration}
                        </span>
                      </div>
                      <p className="text-xs italic text-neutral-400 max-w-2xl leading-relaxed">
                        {activeEmp.description}
                      </p>
                    </div>
                    <div className="absolute top-2 right-4 text-[10px] uppercase font-mono tracking-widest font-bold opacity-30 select-none">
                      Imperial Profile
                    </div>
                  </div>

                  {/* QUICK FACT SHEET */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { title: "Sovereign Capital(s)", value: activeEmp.capital, icon: "📍" },
                      { title: "Peak Territorial Reach", value: activeEmp.peakArea, icon: "🗺️" },
                      { title: "Imperial Languages", value: activeEmp.languages.join(", "), icon: "🗣️" },
                      { title: "Style of Governance", value: activeEmp.government, icon: "👑" }
                    ].map((fact, idx) => (
                      <div key={idx} className={`p-3.5 rounded border flex flex-col gap-1.5 shadow-sm ${c_card} hover:scale-[1.01] transition-all`}>
                        <span className="text-[10px] uppercase tracking-wider font-sans font-semibold text-neutral-400 flex items-center gap-1">
                          {fact.icon} {fact.title}
                        </span>
                        <p className="text-xs font-serif font-bold text-neutral-100 leading-snug">
                          {fact.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* SHADOW BOX: DEDICATED MILESTONE SLIDER ENGINE */}
                  <div className={`p-6 rounded-xl border flex flex-col gap-5 ${c_card} ${c_empTheme.border}/30 shadow-md ${darkMode ? "bg-[#1E1712]" : "bg-[#fcf8ef]"}`}>
                    
                    {/* Header Controls */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 border-neutral-700/50 gap-3">
                      <div>
                        <h3 className="text-sm font-sans uppercase font-bold tracking-[0.15em] text-[#8E6334] dark:text-[#E6B980] flex items-center gap-1.5">
                          <Clock size={15} /> Active Imperium Timeline Playhead
                        </h3>
                        <p className="text-[11px] text-neutral-400 font-sans mt-0.5">
                          Steer the dial or click benchmark dots below to explore chronological milestone dossiers.
                        </p>
                      </div>

                      {/* Previous/Next Controls */}
                      <div className="flex items-center gap-2 font-sans">
                        <button
                          onClick={handlePrevMilestone}
                          disabled={activeEventIdx <= 0}
                          className="px-2.5 py-1 text-xs rounded border border-neutral-700 hover:border-neutral-500 bg-neutral-900 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer font-bold shrink-0"
                        >
                          ◀ Prev
                        </button>
                        <span className="text-xs font-mono font-bold bg-neutral-900 px-3 py-1 rounded border border-neutral-800 text-neutral-300">
                          {activeEventIdx + 1} / {activeEmp.timeline.length}
                        </span>
                        <button
                          onClick={handleNextMilestone}
                          disabled={activeEventIdx >= activeEmp.timeline.length - 1}
                          className="px-2.5 py-1 text-xs rounded border border-neutral-700 hover:border-neutral-500 bg-neutral-900 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer font-bold shrink-0"
                        >
                          Next ▶
                        </button>
                      </div>
                    </div>

                    {/* INTERACTIVE DOT STEPPER TRACK */}
                    <div className="relative pt-3 pb-2 flex flex-col gap-2">
                      <div className="absolute top-[21px] left-3 right-3 h-[2px] bg-neutral-700/40"></div>
                      <div className="flex justify-between items-center w-full px-1 z-10">
                        {activeEmp.timeline.map((ev, idx) => {
                          const isActive = ev.year === empireActiveYear;
                          const isPast = ev.year < empireActiveYear;
                          return (
                            <button
                              key={idx}
                              onClick={() => setEmpireActiveYear(ev.year)}
                              className="flex flex-col items-center group focus:outline-none cursor-pointer"
                            >
                              <div
                                className={`w-4 h-4 rounded-full border transition-all duration-300 flex items-center justify-center ${
                                  isActive
                                    ? "bg-amber-400 border-white scale-125 shadow-md"
                                    : isPast
                                    ? `bg-amber-800/80 border-[#DECBA7]`
                                    : "bg-neutral-800 border-neutral-700"
                                }`}
                              >
                                {isActive && <div className="w-1.5 h-1.5 rounded-full bg-neutral-900"></div>}
                              </div>
                              <span className="text-[9px] font-mono tracking-tighter mt-1.5 font-bold">
                                {formatYearLabel(ev.year)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* DISCOVERED MILESTONE SCREEN CARD */}
                    {activeChronoEvent ? (
                      <div className="p-4 rounded-lg bg-neutral-900/60 border border-neutral-800 space-y-3.5 shadow-inner">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-2.5 border-neutral-800 gap-1.5">
                          <h4 className="text-base font-bold font-serif leading-snug text-neutral-105 flex items-center gap-1.5">
                            📌 {activeChronoEvent.title}
                          </h4>
                          <span className={`text-xs font-mono font-bold rounded-md px-2.5 py-0.8 bg-neutral-800 border border-neutral-750 ${c_empTheme.text}`}>
                            Year {formatYearLabel(activeChronoEvent.year)}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                          <div className="md:col-span-2 space-y-1.5">
                            <span className="text-[9px] uppercase tracking-wider font-sans font-bold text-neutral-500">
                              Chronology Narrative Account
                            </span>
                            <p className="leading-relaxed text-neutral-300 font-serif">
                              {activeChronoEvent.description}
                            </p>
                          </div>
                          
                          <div className="p-3 bg-neutral-900 rounded border border-neutral-800/50 flex flex-col justify-between gap-2.5">
                            <div className="space-y-1.5">
                              <span className="text-[8px] uppercase tracking-wider font-sans font-bold text-neutral-500">
                                Recorded Location
                              </span>
                              <p className="font-sans font-bold text-neutral-100 flex items-center gap-1">
                                <MapPin size={12} className={c_empTheme.text} /> {activeChronoEvent.location}
                              </p>
                            </div>
                            
                            <div className="space-y-1">
                              <span className="text-[8px] uppercase tracking-wider font-sans font-bold text-neutral-500">
                                Historical Imprint & Outcome
                              </span>
                              <p className="text-[11px] leading-relaxed italic text-amber-200/75 pr-1">
                                {activeChronoEvent.significance}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs italic text-neutral-400 text-center py-4">
                        Click on any milestone benchmark year above to project its detailed historical chronicle.
                      </p>
                    )}
                  </div>

                  {/* DOUBLE COLUMN: LEGACY + LEADERS */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Column 1: Legacy (7 cols) */}
                    <div className="lg:col-span-7 space-y-4">
                      <div className={`p-5 rounded-lg border h-full space-y-3.5 shadow-sm ${c_card}`}>
                        <h4 className="text-xs uppercase tracking-widest font-sans font-bold text-neutral-400 flex items-center gap-1.5 pb-2 border-b border-neutral-800">
                          📜 Sovereign Footprint & Legacy Imprint
                        </h4>
                        <p className="text-xs leading-relaxed font-serif text-neutral-200 pr-2">
                          {activeEmp.legacy}
                        </p>
                      </div>
                    </div>

                    {/* Column 2: Famous Leaders (5 cols) */}
                    <div className="lg:col-span-5 space-y-4">
                      <div className={`p-5 rounded-lg border h-full space-y-3.5 shadow-sm ${c_card}`}>
                        <h4 className="text-xs uppercase tracking-widest font-sans font-bold text-neutral-400 flex items-center gap-1.5 pb-2 border-b border-neutral-800">
                          🔱 Prominent Sovereigns & Architects
                        </h4>
                        <div className="space-y-3.5 max-h-56 overflow-y-auto pr-1">
                          {activeEmp.famousLeaders.map((leader, i) => (
                            <div key={i} className="text-xs pb-3 border-b border-neutral-800/50 last:border-0 last:pb-0">
                              <div className="flex justify-between items-center flex-wrap gap-1">
                                <strong className={`font-serif text-neutral-100 ${c_empTheme.text}`}>
                                  👑 {leader.name}
                                </strong>
                                <span className="text-[9px] font-mono bg-neutral-800 text-neutral-400 px-1.5 rounded">
                                  {leader.period}
                                </span>
                              </div>
                              <p className="text-[9px] uppercase font-sans font-bold text-neutral-400 mt-0.5 tracking-wide">
                                Role: {leader.role}
                              </p>
                              <p className="text-[11px] leading-relaxed italic text-neutral-350 mt-1">
                                {leader.achievement}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* FULL VERTICAL CHRONOLOGICAL ROADMAP (The "Timeline for them" Requirement) */}
                  <div className="space-y-4">
                    <div className="border-b pb-2 border-neutral-800">
                      <h3 className="text-base font-bold font-serif flex items-center gap-2">
                        🛡️ Detailed Ephemeral Timeline Chronology of the {activeEmp.name}
                      </h3>
                      <p className="text-xs text-neutral-400 font-sans mt-0.5">
                        A full chronological survey depicting the evolutionary landmarks of the state from rise to transition.
                      </p>
                    </div>

                    <div className="relative pl-6 space-y-6">
                      {/* Vertical line connector */}
                      <div className="absolute left-2 top-2 bottom-2 w-[1.5px] bg-neutral-800"></div>

                      {activeEmp.timeline.map((item, idx) => {
                        const isSelectedInChrono = item.year === empireActiveYear;
                        return (
                          <div
                            key={idx}
                            id={`chrono-item-${idx}`}
                            onClick={() => setEmpireActiveYear(item.year)}
                            className={`p-4 rounded-lg border text-xs transition-all cursor-pointer relative group flex flex-col gap-2 ${
                              isSelectedInChrono
                                ? `${c_empTheme.activeBg} ${c_empTheme.border} md:-translate-y-1 shadow-md scale-[1.01]`
                                : `bg-neutral-900/40 hover:bg-neutral-900/70 border-neutral-800`
                            }`}
                          >
                            {/* Bullet Circle marker */}
                            <div
                              className={`absolute -left-[21px] top-4.5 w-2.5 h-2.5 rounded-full border border-neutral-900 z-10 transition-all ${
                                isSelectedInChrono
                                  ? "bg-amber-400 scale-125"
                                  : "bg-neutral-850 group-hover:bg-amber-600"
                              }`}
                            ></div>

                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                              <span className="font-mono tracking-wide font-black text-[#8E6334] dark:text-[#E6B980] flex items-center gap-1.5">
                                📅 Year {formatYearLabel(item.year)}
                              </span>
                              <span className="text-[10px] font-sans opacity-70 flex items-center gap-1 text-neutral-400">
                                📍 {item.location}
                              </span>
                            </div>

                            <h4 className="text-xs font-bold leading-snug font-serif text-neutral-105">
                              {item.title}
                            </h4>

                            <p className="leading-relaxed opacity-90 pr-2">
                              {item.description}
                            </p>

                            <div className="mt-1 pt-1.5 border-t border-neutral-800/50 flex justify-between items-center text-[10px] text-neutral-400 italic">
                              <span>Outcome: {item.significance}</span>
                              <span className="text-[8.5px] font-sans uppercase font-bold text-neutral-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                Click to select playhead
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              </div>
            );
          })()}

        </main>
      </div>

      {/* GLOBAL EVENT SCHOLARLY DOSSIER MODAL */}
      {isEventModalOpen && selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in duration-200">
          <div className={`w-full max-w-lg rounded-xl border p-6 flex flex-col justify-between gap-5 shadow-2xl relative ${c_card} max-h-[85vh] overflow-y-auto`}>
            
            {/* Close button */}
            <button
              onClick={() => setIsEventModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-neutral-800/10 hover:bg-neutral-800/30 dark:bg-amber-100/5 dark:hover:bg-amber-100/15 cursor-pointer transition"
            >
              <X size={15} />
            </button>

            {/* TOP HEADER */}
            <div className="space-y-2 border-b pb-4 border-neutral-700/50">
              <div className="flex justify-between items-center pr-6">
                <span className="text-[10px] font-sans font-bold uppercase tracking-widest bg-amber-500/10 text-amber-500 py-0.5 px-2.5 rounded">
                  {selectedEvent.category}
                </span>
                <span className={`text-[11px] font-sans font-bold flex items-center gap-1 ${c_textGold}`}>
                  <Calendar size={11} /> {formatYearLabel(selectedEvent.year)}
                </span>
              </div>
              <h3 className="text-xl font-bold font-serif leading-tight pr-6">
                {selectedEvent.title}
              </h3>
              <p className="text-xs italic text-neutral-400 flex items-center gap-1">
                <MapPin size={11} /> Origin Location: <strong>{selectedEvent.location}</strong>
              </p>
            </div>

            {/* BODY DETAILS */}
            <div className="space-y-4">
              
              {/* Short Snapshot */}
              <blockquote className="border-l-2 border-[#8E6334] pl-3.5 italic text-xs leading-relaxed text-neutral-400">
                "{selectedEvent.shortDescription}"
              </blockquote>

              {/* Historical Dossier Expansion */}
              <div className="space-y-1.5">
                <h4 className="text-[11px] font-sans uppercase font-bold text-neutral-400 tracking-wider">
                  Scholarly Dossier (Deep Account)
                </h4>
                <p className="text-xs leading-relaxed opacity-95">
                  {selectedEvent.detailedAccount}
                </p>
              </div>

              {/* Associated Figures */}
              {selectedEvent.figures.length > 0 && (
                <div className="space-y-1.5">
                  <h4 className="text-[11px] font-sans uppercase font-bold text-neutral-400 tracking-wider">
                    Key Propellor Figures
                  </h4>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {selectedEvent.figures.map((fig, idx) => (
                      <span key={idx} className="text-[10px] font-sans font-medium px-2.5 py-0.5 rounded bg-[#8E6334]/15 border border-[#8E6334]/30">
                        ⭐ {fig}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Associated tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {selectedEvent.tags.map((tag, idx) => (
                  <span key={idx} className="text-[9px] font-sans opacity-70 bg-neutral-800 border border-neutral-700/50 py-0.5 px-2 rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* ACTION FOOTER */}
            <div className="border-t pt-4 border-neutral-700/50 flex flex-col gap-2.5">
              <span className="text-[9px] font-sans tracking-wide text-neutral-500 uppercase font-bold">
                Academic Archival Link
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setScrollSearchQuery(selectedEvent.title.split(":")[0]);
                    setActiveTab("scrolls");
                    setIsEventModalOpen(false);
                  }}
                  className="flex-1 py-1.5 px-3 rounded text-center text-xs font-sans font-bold bg-amber-500/10 hover:bg-[#8E6334]/20 border border-[#8E6334]/30 cursor-pointer flex items-center justify-center gap-1.5 transition-all text-[#8E6334] dark:text-[#E6B980]"
                >
                  <ScrollText size={13} /> Inspect Original Scrolls <ArrowRight size={11} />
                </button>
                <button
                  onClick={() => setIsEventModalOpen(false)}
                  className="px-4 py-1.5 text-xs font-sans font-bold border border-neutral-700 hover:bg-neutral-800/10 rounded cursor-pointer transition"
                >
                  Dismiss
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* FOOTER BAR */}
      <footer id="main-footer" className={`px-6 py-2.5 border-t text-center text-[10px] font-sans uppercase tracking-[0.15em] shrink-0 ${c_surface} flex flex-col sm:flex-row justify-between items-center gap-2`}>
        <div className="opacity-70 font-semibold">
          © 2026 Chronicles of Humanity Board of Global Archivists • All Rights Assured
        </div>
        <div className="flex items-center gap-4 text-[10px] opacity-75 font-semibold">
          <span className="flex items-center gap-1"><Shield size={11} /> Standard License: Public Scholarly Domain</span>
          <span>Version 3.1.2 Archive Base</span>
        </div>
      </footer>

    </div>
  );
}
