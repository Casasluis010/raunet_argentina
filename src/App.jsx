import { useState, useEffect } from "react";
import {
  Sun,
  Moon,
  Menu,
  X,
  Trophy,
  Search,
  ChevronDown,
  ExternalLink,
  MapPin,
  Mail,
  Users,
  Zap,
  CircleDot,
  Copy,
  Check,
  MessageCircle,
  Languages,
} from "lucide-react";
import RaunetScrollBackdrop from "./components/RaunetScrollBackdrop";
import FloatingRaunetBadge from "./components/FloatingRaunetBadge";
import { useAnimatedFavicon } from "./hooks/useAnimatedFavicon";

const LOGO_SRC = "/logo_raunet.jpeg";
const FOTO_PRINCIPAL_SRC = "/foto_principal.jpg";
const FOTO_REGLAS_SRC = "/foto_reglas.jpg";
const FOTO_GRUPAL_SRC = "/foto_grupal.jpg";
const FOTO_PARQUE_SRC = "/foto_parque.jpg";
const FOTO_TORNEO_SRC = "/torneo.jpg";
const FOTO_TORNEO_IZQ_SRC = "/torneo_izq.jpg";

const INSTAGRAM_URL = "https://www.instagram.com/raunet.argentina";
const WHATSAPP_URL = "https://chat.whatsapp.com/GRv6fXiBxoQJKc6Sxl47a6";
const OFFICIAL_EMAIL = "raunetargentina@gmail.com";

const TRANSLATIONS = {
  es: {
    nav: [
      { label: "Inicio", href: "#inicio" },
      { label: "Reglas", href: "#reglas" },
      { label: "Ranking Oficial", href: "#ranking" },
      { label: "Acerca de", href: "#acerca" },
      { label: "Contacto", href: "#contacto" },
    ],
    badge: "Comunidad Oficial en Argentina",
    heroTitleStart: "Donde la rapidez y la estrategia deciden el punto. Bienvenido al",
    heroDescStart: "Velocidad, reflejos y juego en 360° sin límites de cancha. Impulsamos el",
    heroDescEnd: "a lo largo y ancho del país con entrenamientos abiertos, torneos y competencia oficial.",
    ctaJoin: "Sumate a jugar",
    ctaRanking: "Ver Ranking Oficial",
    heroAlt: "Jugador lanzándose a golpear la pelota cerca de la red de Raunet",
    heroPill: "2 vs 2 • 3 Toques • 360°",
    features: [
      {
        title: "2 vs 2 Dinámico",
        desc: "Partidos rápidos en equipo donde la comunicación y los reflejos definen cada punto.",
      },
      {
        title: "Red Circular 360°",
        desc: "No existen lados ni líneas de fuera: una vez hecho el saque, podés atacar desde cualquier ángulo.",
      },
      {
        title: "En cualquier superficie",
        desc: "Césped, playa o gimnasio indoor. Solo necesitás una red, una pelota y ganas de jugar.",
      },
    ],
    rulesTag: "Reglamento Internacional",
    rulesTitle: "Reglas básicas del Raunet",
    rulesDesc:
      "Nuestro objetivo es que cada jugador en Argentina conozca las reglas oficiales con las que se compite a nivel internacional.",
    rulesAlt: "Jugadores disputando un punto alrededor de la red de Raunet",
    rules: [
      {
        titulo: "1. El Saque (Inicio del punto)",
        detalle:
          "Los 4 jugadores se ubican alrededor de la red a una distancia mínima reglamentaria (aprox. 2,10 m / 7 pies). El sacador golpea la pelota hacia la red para que rebote hacia el receptor contrario. Si la pelota toca el aro o rebota más de una vez en la red, es falta.",
      },
      {
        titulo: "2. Juego 360° y 3 Toques por Equipo",
        detalle:
          "Una vez efectuado el saque, no hay lados ni límites de cancha: los jugadores pueden moverse libremente en 360° alrededor de la red. Cada equipo dispone de hasta 3 toques alternados entre compañeros antes de devolver la pelota sobre la red.",
      },
      {
        titulo: "3. Golpes Válidos y Faltas Comunes",
        detalle:
          "La pelota debe golpearse de forma limpia (no se puede agarrar, lanzar ni arrastrar). Si la pelota toca el suelo, golpea el aro en cualquier momento del punto o rebota dos veces seguidas en la red, el punto es para el rival.",
      },
      {
        titulo: "4. Puntuación y Sets",
        detalle:
          "Los partidos suelen jugarse a 15 o 21 puntos con sistema rally (cada jugada suma punto) y diferencia mínima de 2 puntos para cerrar el set.",
      },
    ],
    rankingTag: "Temporada Oficial",
    rankingTitle: "Ranking Oficial Argentina",
    searchPlaceholder: "Buscar dupla o ciudad...",
    allCategories: "Todas las categorías",
    colPos: "Pos",
    colTeam: "Dupla / Equipo",
    colCity: "Ciudad",
    colCategory: "Categoría",
    colPoints: "Puntos",
    noResults: "No se encontraron duplas con ese filtro.",
    aboutTag: "Nuestra Historia",
    aboutTitle: "Acerca de Raunet Argentina",
    aboutP1:
      "Raunet Argentina nació como un grupo de jugadores y jugadoras que tomaron la iniciativa de promover, organizar y hacer crecer el Roundnet a nivel nacional.",
    aboutP2:
      "Hoy conectamos comunidades en distintas provincias, organizamos juntadas abiertas para principiantes y llevamos adelante el circuito competitivo oficial del país.",
    aboutMainAlt: "Comunidad de Raunet Argentina reunida en cancha",
    aboutCards: [
      {
        titulo: "Torneos Nacionales",
        alt: "Premiación y comunidad en torneo nacional de Raunet Argentina",
      },
      {
        titulo: "Juntadas en Parques",
        alt: "Juntada de Raunet Argentina en el parque con la red en el césped",
      },
      {
        titulo: "Comunidad y Encuentros",
        alt: "Jugadores posando juntos con la bandera de la comunidad de Raunet Argentina",
      },
    ],
    contactTag: "Sumate a la red",
    contactTitle: "¿Querés venir a jugar o traer el Raunet a tu ciudad?",
    contactDesc:
      "No necesitás experiencia previa ni tener red propia. Escribinos y te sumamos a la próxima juntada, clínica o torneo.",
    communityTitle: "Comunidad en Argentina",
    communityCities: "Buenos Aires • Córdoba • Rosario • Mendoza y más sedes",
    firstTimeStrong: "¿Es tu primera vez?",
    firstTimeText:
      "Llevá ropa cómoda, zapatillas deportivas, agua y protector solar. Las redes y pelotas las aporta el grupo en las juntadas.",
    emailLabel: "Email",
    copyAria: "Copiar correo electrónico",
    openGmail: "Abrir en Gmail",
    whatsappLabel: "WhatsApp",
    whatsappValue: "Grupo de la comunidad",
    instagramLabel: "Instagram",
    footerDesc:
      "Impulsando el Roundnet en todo el país con juego abierto, formación en reglas oficiales y competencia nacional.",
    footerSections: "Secciones",
    footerRulesTitle: "Comunidad y Reglamento",
    footerRulesP1:
      "Juego 2 vs 2 en 360° bajo lineamientos internacionales de Roundnet adaptados a la escena local.",
    footerRulesP2:
      "¿Querés sumar datos reales al ranking o actualizar sedes? Escribinos desde Contacto.",
    footerRights: "Raunet Argentina • Roundnet Oficial Argentina",
    backToTop: "Volver arriba ↑",
    themeAria: "Cambiar tema claro u oscuro",
    menuAria: "Abrir menú",
    langAria: "Cambiar idioma entre español e inglés",
  },
  en: {
    nav: [
      { label: "Home", href: "#inicio" },
      { label: "Rules", href: "#reglas" },
      { label: "Official Ranking", href: "#ranking" },
      { label: "About", href: "#acerca" },
      { label: "Contact", href: "#contacto" },
    ],
    badge: "Official Community in Argentina",
    heroTitleStart: "Where speed and strategy decide the point. Welcome to",
    heroDescStart: "Speed, reflexes, and 360° play with no court boundaries. We grow",
    heroDescEnd: "across the country with open sessions, tournaments, and official competition.",
    ctaJoin: "Join a session",
    ctaRanking: "View Official Ranking",
    heroAlt: "Player diving to hit the ball near the Raunet net",
    heroPill: "2 vs 2 • 3 Touches • 360°",
    features: [
      {
        title: "Fast-Paced 2 vs 2",
        desc: "High-energy team rallies where communication and quick reflexes decide every point.",
      },
      {
        title: "360° Circular Net",
        desc: "No sides and no out-of-bounds lines: once served, you can attack from any angle.",
      },
      {
        title: "Any Surface",
        desc: "Grass, beach, or indoor gym. All you need is a net, a ball, and energy to play.",
      },
    ],
    rulesTag: "International Rules",
    rulesTitle: "Basic Raunet Rules",
    rulesDesc:
      "Our goal is for every player in Argentina to know the official rules used in international competition.",
    rulesAlt: "Players competing for a point around the Raunet net",
    rules: [
      {
        titulo: "1. The Serve (Starting the Point)",
        detalle:
          "All 4 players position themselves around the net at a minimum official distance (approx. 2.10 m / 7 ft). The server hits the ball toward the net so it bounces toward the opposing receiver. If the ball hits the rim or bounces more than once on the net, it is a fault.",
      },
      {
        titulo: "2. 360° Play & 3 Touches per Team",
        detalle:
          "Once the serve is live, there are no sides or boundary lines: players can move freely 360° around the net. Each team has up to 3 alternating touches between teammates before returning the ball over the net.",
      },
      {
        titulo: "3. Valid Hits & Common Faults",
        detalle:
          "The ball must be struck cleanly (no catching, throwing, or carrying). If the ball hits the ground, strikes the rim during play, or double-bounces on the net, the point goes to the opponent.",
      },
      {
        titulo: "4. Scoring & Sets",
        detalle:
          "Matches are typically played to 15 or 21 points using rally scoring (every rally scores a point) with at least a 2-point lead to win the set.",
      },
    ],
    rankingTag: "Official Season",
    rankingTitle: "Argentina Official Ranking",
    searchPlaceholder: "Search team or city...",
    allCategories: "All categories",
    colPos: "Rank",
    colTeam: "Team",
    colCity: "City",
    colCategory: "Category",
    colPoints: "Points",
    noResults: "No teams match that filter.",
    aboutTag: "Our Story",
    aboutTitle: "About Raunet Argentina",
    aboutP1:
      "Raunet Argentina started as a group of players who took the initiative to promote, organize, and grow Roundnet nationwide.",
    aboutP2:
      "Today we connect communities across multiple provinces, host open beginner meetups, and run the country's official competitive circuit.",
    aboutMainAlt: "Raunet Argentina community gathered on the field",
    aboutCards: [
      {
        titulo: "National Tournaments",
        alt: "Awards and players together at a Raunet Argentina national tournament",
      },
      {
        titulo: "Park Meetups",
        alt: "Raunet Argentina park session with players and the net on the grass",
      },
      {
        titulo: "Community & Meetups",
        alt: "Players posing together holding the Raunet Argentina community banner",
      },
    ],
    contactTag: "Join the net",
    contactTitle: "Want to come play or bring Raunet to your city?",
    contactDesc:
      "No prior experience or personal net needed. Reach out and join the next meetup, clinic, or tournament.",
    communityTitle: "Community across Argentina",
    communityCities: "Buenos Aires • Córdoba • Rosario • Mendoza and more hubs",
    firstTimeStrong: "First time playing?",
    firstTimeText:
      "Bring comfortable clothes, athletic shoes, water, and sunscreen. Nets and balls are provided at group meetups.",
    emailLabel: "Email",
    copyAria: "Copy email address",
    openGmail: "Open in Gmail",
    whatsappLabel: "WhatsApp",
    whatsappValue: "Community group",
    instagramLabel: "Instagram",
    footerDesc:
      "Growing Roundnet across Argentina with open play, official rules education, and national competition.",
    footerSections: "Sections",
    footerRulesTitle: "Community & Rules",
    footerRulesP1:
      "2 vs 2 play in 360° following international Roundnet guidelines adapted to the local scene.",
    footerRulesP2:
      "Want to add official ranking data or update cities? Reach out via Contact.",
    footerRights: "Raunet Argentina • Official Roundnet Argentina",
    backToTop: "Back to top ↑",
    themeAria: "Toggle light or dark theme",
    menuAria: "Toggle menu",
    langAria: "Switch language between Spanish and English",
  },
};

const RANKING_DATA = [
  { pos: 1, dupla: "Dupla Ejemplo 1", ciudad: "CABA", categoria: "Open", puntos: 1450 },
  { pos: 2, dupla: "Dupla Ejemplo 2", ciudad: "Córdoba", categoria: "Open", puntos: 1320 },
  { pos: 3, dupla: "Dupla Ejemplo 3", ciudad: "Rosario", categoria: "Open", puntos: 1210 },
  { pos: 4, dupla: "Dupla Ejemplo 4", ciudad: "La Plata", categoria: "Mixto", puntos: 1140 },
  { pos: 5, dupla: "Dupla Ejemplo 5", ciudad: "Mendoza", categoria: "Mixto", puntos: 1050 },
  { pos: 6, dupla: "Dupla Ejemplo 6", ciudad: "CABA", categoria: "Femenino", puntos: 990 },
];

const FEATURE_ICONS = [Users, CircleDot, Zap];
const ACERCA_SOURCES = [
  { src: FOTO_TORNEO_SRC, positionClass: "object-top" },
  { src: FOTO_PARQUE_SRC, positionClass: "object-top" },
  { src: FOTO_TORNEO_IZQ_SRC, positionClass: "object-top" },
];

export default function App() {
  useAnimatedFavicon(LOGO_SRC);

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("raunet-theme") === "dark";
  });
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("raunet-lang") === "en" ? "en" : "es";
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [openRegla, setOpenRegla] = useState(0);
  const [busqueda, setBusqueda] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState("Todas");
  const [copiado, setCopiado] = useState(false);

  const t = TRANSLATIONS[lang];
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    OFFICIAL_EMAIL
  )}`;

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("raunet-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("raunet-theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("raunet-lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const rankingFiltrado = RANKING_DATA.filter((item) => {
    const coincideTexto =
      item.dupla.toLowerCase().includes(busqueda.toLowerCase()) ||
      item.ciudad.toLowerCase().includes(busqueda.toLowerCase());
    const coincideCat =
      categoriaFiltro === "Todas" || item.categoria === categoriaFiltro;
    return coincideTexto && coincideCat;
  });

  const handleCopiarEmail = () => {
    navigator.clipboard.writeText(OFFICIAL_EMAIL);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  };

  const toggleLang = () => {
    setLang((prev) => (prev === "es" ? "en" : "es"));
  };

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-raunet-navy dark:text-slate-100 transition-colors duration-300 selection:bg-raunet-accent selection:text-slate-950">
      <RaunetScrollBackdrop />

      <div className="relative z-10">
        <header className="sticky top-0 z-50 backdrop-blur-md bg-white/85 dark:bg-raunet-navy/85 border-b border-slate-200/80 dark:border-slate-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
            <a href="#inicio" className="flex items-center gap-2.5 group shrink-0">
              <img
                src={LOGO_SRC}
                alt="Escudo Raunet Argentina"
                className="w-9 h-9 rounded-lg object-contain bg-white p-0.5 border border-slate-200 dark:border-slate-700 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="font-extrabold tracking-tight text-lg uppercase">
                Raunet <span className="text-raunet-sky">Argentina</span>
              </span>
            </a>

            <nav className="hidden md:flex items-center gap-7 text-sm font-semibold">
              {t.nav.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-slate-600 hover:text-raunet-sky dark:text-slate-300 dark:hover:text-raunet-sky-light transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleLang}
                aria-label={t.langAria}
                className="px-2.5 py-2 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-raunet-card dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <Languages className="w-4 h-4 text-raunet-sky" />
                <span>{lang === "es" ? "EN" : "ES"}</span>
              </button>

              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                aria-label={t.themeAria}
                className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-raunet-card dark:hover:bg-slate-800 text-slate-700 dark:text-raunet-accent transition-colors cursor-pointer"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={t.menuAria}
                className="md:hidden p-2.5 rounded-xl bg-slate-100 dark:bg-raunet-card text-slate-700 dark:text-slate-200"
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav className="md:hidden px-4 pb-4 pt-2 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-raunet-navy flex flex-col gap-2">
              {t.nav.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-2.5 px-3 rounded-lg font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-raunet-card"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          )}
        </header>

        <FloatingRaunetBadge logoSrc={LOGO_SRC} />

        <section id="inicio" className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-raunet-sky/15 text-raunet-sky dark:bg-raunet-sky/20 dark:text-raunet-sky-light">
                <Zap className="w-3.5 h-3.5 text-raunet-accent" />
                {t.badge}
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08]">
                {t.heroTitleStart}{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-raunet-sky to-raunet-accent">
                  Raunet
                </span>
                .
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                {t.heroDescStart}{" "}
                <strong className="font-semibold text-slate-900 dark:text-white">Roundnet</strong>{" "}
                {t.heroDescEnd}
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <a
                  href="#contacto"
                  className="px-6 py-3.5 rounded-xl font-bold bg-raunet-accent text-slate-950 hover:brightness-105 shadow-lg shadow-raunet-accent/20 transition-all"
                >
                  {t.ctaJoin}
                </a>
                <a
                  href="#ranking"
                  className="px-6 py-3.5 rounded-xl font-bold bg-white/90 dark:bg-raunet-card/90 border border-slate-200 dark:border-slate-700 hover:border-raunet-sky transition-all"
                >
                  {t.ctaRanking}
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-xl bg-slate-900">
                <img
                  src={FOTO_PRINCIPAL_SRC}
                  alt={t.heroAlt}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-5 px-4 py-3 rounded-2xl bg-white dark:bg-raunet-card border border-slate-200 dark:border-slate-700 shadow-lg">
                <span className="w-4 h-4 rounded-full bg-raunet-accent animate-pulse" />
                <span className="text-xs font-extrabold uppercase tracking-wide">
                  {t.heroPill}
                </span>
              </div>
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-20 grid sm:grid-cols-3 gap-6">
            {t.features.map((item, idx) => {
              const Icon = FEATURE_ICONS[idx];
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-white/90 dark:bg-raunet-card/90 border border-slate-200/80 dark:border-slate-800 hover:-translate-y-1 transition-transform"
                >
                  <Icon className="w-8 h-8 text-raunet-sky mb-3" />
                  <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section
          id="reglas"
          className="py-20 bg-white/85 dark:bg-raunet-card/50 border-y border-slate-200/70 dark:border-slate-800"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-extrabold uppercase tracking-widest text-raunet-sky">
                {t.rulesTag}
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                {t.rulesTitle}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                {t.rulesDesc}
              </p>

              <div className="aspect-video rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-md mt-4">
                <img
                  src={FOTO_REGLAS_SRC}
                  alt={t.rulesAlt}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {t.rules.map((regla, idx) => {
                const abierta = openRegla === idx;
                return (
                  <div
                    key={regla.titulo}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/95 dark:bg-raunet-navy/95 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenRegla(abierta ? -1 : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-base hover:text-raunet-sky transition-colors cursor-pointer"
                    >
                      <span>{regla.titulo}</span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                          abierta ? "rotate-180 text-raunet-sky" : ""
                        }`}
                      />
                    </button>
                    {abierta && (
                      <div className="px-5 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/60 dark:border-slate-800 pt-3">
                        {regla.detalle}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="ranking" className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-raunet-accent">
                  <Trophy className="w-4 h-4" /> {t.rankingTag}
                </span>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight mt-1">
                  {t.rankingTitle}
                </h2>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder={t.searchPlaceholder}
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    className="pl-9 pr-4 py-2 rounded-xl text-sm bg-white/95 dark:bg-raunet-card/95 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-raunet-sky"
                  />
                </div>

                <select
                  value={categoriaFiltro}
                  onChange={(e) => setCategoriaFiltro(e.target.value)}
                  className="px-3.5 py-2 rounded-xl text-sm font-semibold bg-white/95 dark:bg-raunet-card/95 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-raunet-sky"
                >
                  <option value="Todas">{t.allCategories}</option>
                  <option value="Open">Open</option>
                  <option value="Mixto">Mixto</option>
                  <option value="Femenino">Femenino</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-raunet-card/95 shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-raunet-navy/60">
                    <th className="py-3.5 px-5">{t.colPos}</th>
                    <th className="py-3.5 px-5">{t.colTeam}</th>
                    <th className="py-3.5 px-5">{t.colCity}</th>
                    <th className="py-3.5 px-5">{t.colCategory}</th>
                    <th className="py-3.5 px-5 text-right">{t.colPoints}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800 text-sm">
                  {rankingFiltrado.map((row) => (
                    <tr
                      key={row.pos}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-4 px-5 font-black">
                        <span
                          className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs ${
                            row.pos === 1
                              ? "bg-raunet-accent text-slate-950"
                              : row.pos === 2
                              ? "bg-slate-300 text-slate-900"
                              : row.pos === 3
                              ? "bg-amber-600/80 text-white"
                              : "bg-slate-100 dark:bg-slate-800"
                          }`}
                        >
                          #{row.pos}
                        </span>
                      </td>
                      <td className="py-4 px-5 font-bold">{row.dupla}</td>
                      <td className="py-4 px-5 text-slate-600 dark:text-slate-400">
                        {row.ciudad}
                      </td>
                      <td className="py-4 px-5">
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-raunet-sky/15 text-raunet-sky dark:text-raunet-sky-light">
                          {row.categoria}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right font-extrabold text-raunet-sky">
                        {row.puntos} pts
                      </td>
                    </tr>
                  ))}
                  {rankingFiltrado.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-slate-500">
                        {t.noResults}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section
          id="acerca"
          className="py-20 bg-white/85 dark:bg-raunet-card/50 border-y border-slate-200/70 dark:border-slate-800"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-4">
                <span className="text-xs font-extrabold uppercase tracking-widest text-raunet-sky">
                  {t.aboutTag}
                </span>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                  {t.aboutTitle}
                </h2>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t.aboutP1}
                </p>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t.aboutP2}
                </p>
              </div>

              <div className="aspect-[16/10] rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-lg">
                <img
                  src={FOTO_GRUPAL_SRC}
                  alt={t.aboutMainAlt}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-5">
              {t.aboutCards.map((card, idx) => {
                const media = ACERCA_SOURCES[idx];
                return (
                  <div
                    key={card.titulo}
                    className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-900 shadow-sm"
                  >
                    <img
                      src={media.src}
                      alt={card.alt}
                      className={`w-full h-full object-cover ${media.positionClass} group-hover:scale-105 transition-transform duration-300`}
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-4">
                      <p className="text-sm font-bold text-white">{card.titulo}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contacto" className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-extrabold uppercase tracking-widest text-raunet-sky">
                {t.contactTag}
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                {t.contactTitle}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.contactDesc}
              </p>

              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/95 dark:bg-raunet-card/95 border border-slate-200 dark:border-slate-800">
                <MapPin className="w-6 h-6 text-raunet-sky shrink-0" />
                <div>
                  <p className="font-bold text-sm">{t.communityTitle}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t.communityCities}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-raunet-sky/10 border border-raunet-sky/25 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                <strong className="font-bold text-raunet-sky dark:text-raunet-sky-light">
                  {t.firstTimeStrong}
                </strong>{" "}
                {t.firstTimeText}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <div className="flex items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-white/95 dark:bg-raunet-card/95 border border-slate-200 dark:border-slate-800 hover:border-raunet-sky transition-colors">
                <div className="flex items-center gap-3.5 min-w-0">
                  <Mail className="w-5 h-5 text-raunet-sky shrink-0" />
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.emailLabel}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 min-w-0">
                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-semibold truncate hover:text-raunet-sky transition-colors"
                  >
                    {OFFICIAL_EMAIL}
                  </a>
                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noreferrer"
                    title={t.openGmail}
                    className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-raunet-sky/15 text-raunet-sky hover:bg-raunet-sky/25 shrink-0 transition-colors"
                  >
                    Gmail <ExternalLink className="w-3 h-3" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopiarEmail}
                    aria-label={t.copyAria}
                    className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 shrink-0 cursor-pointer transition-colors"
                  >
                    {copiado ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-white/95 dark:bg-raunet-card/95 border border-slate-200 dark:border-slate-800 hover:border-raunet-accent transition-colors group"
              >
                <div className="flex items-center gap-3.5">
                  <MessageCircle className="w-5 h-5 text-raunet-accent shrink-0" />
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.whatsappLabel}
                  </span>
                </div>
                <span className="text-sm font-semibold flex items-center gap-1.5 group-hover:text-raunet-accent transition-colors">
                  {t.whatsappValue} <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-white/95 dark:bg-raunet-card/95 border border-slate-200 dark:border-slate-800 hover:border-raunet-sky transition-colors group"
              >
                <div className="flex items-center gap-3.5">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5 text-raunet-sky shrink-0"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.instagramLabel}
                  </span>
                </div>
                <span className="text-sm font-semibold flex items-center gap-1.5 group-hover:text-raunet-sky transition-colors">
                  @raunet.argentina <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>
          </div>
        </section>

        <footer className="bg-white/95 dark:bg-raunet-card/95 border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid gap-10 md:grid-cols-12 text-sm">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <img
                  src={LOGO_SRC}
                  alt="Logo Raunet Argentina"
                  className="w-7 h-7 rounded-md object-contain bg-white p-0.5 border border-slate-200 dark:border-slate-700"
                />
                <span className="font-extrabold uppercase tracking-tight text-slate-900 dark:text-white text-base">
                  Raunet <span className="text-raunet-sky">Argentina</span>
                </span>
              </div>
              <p className="text-xs leading-relaxed max-w-sm">
                {t.footerDesc}
              </p>
              <div className="flex flex-wrap gap-4 pt-1">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-raunet-sky hover:underline"
                >
                  {t.instagramLabel} <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-raunet-accent hover:underline"
                >
                  {t.whatsappLabel} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">
                {t.footerSections}
              </p>
              <ul className="space-y-2 text-xs">
                {t.nav.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-raunet-sky transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">
                {t.footerRulesTitle}
              </p>
              <p className="text-xs leading-relaxed">
                {t.footerRulesP1}
              </p>
              <p className="text-xs text-slate-500">
                {t.footerRulesP2}
              </p>
            </div>
          </div>

          <div className="border-t border-slate-200/80 dark:border-slate-800">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <p>© {new Date().getFullYear()} {t.footerRights}</p>
              <a
                href="#inicio"
                className="font-semibold text-raunet-sky hover:underline"
              >
                {t.backToTop}
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}