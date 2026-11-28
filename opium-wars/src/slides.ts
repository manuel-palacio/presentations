// Slide content and timing, shared by the Remotion composition and the web player page.
// Facts checked against Wikipedia (en: First Opium War, Second Opium War, Treaty of Nanking, Lin Zexu,
// Destruction of opium at Humen, Convention of Peking, Old Summer Palace); see README.md.
// Every text exists in English and Spanish: a plain string is the same in both, `{ en, es }` differs.
// Timing (slides, seconds) is shared, so both languages stay in sync with the music and the chapters.

export const FPS = 30;
export const TRANSITION = 20; // frames of crossfade between slides

export type Lang = "en" | "es";
export const LANGS: Lang[] = ["en", "es"];
export type L<T> = Record<Lang, T>;
/** A text: the same in both languages, or one per language. */
export type Text = string | L<string>;
export const tr = (text: Text, lang: Lang): string => (typeof text === "string" ? text : text[lang]);

export type Picture = { src: string; title: Text; year: Text };
export type Bar = { label: Text; value: number; display: Text };

export type Slide =
  | { kind: "title"; id: string; chapter: Text; seconds: number; image: string; heading: Text; subheading: Text; dates: Text }
  | { kind: "split"; id: string; chapter: Text; seconds: number; picture: Picture; eyebrow: Text; heading: Text; points: L<string[]>; side?: "left" | "right" }
  | { kind: "wide"; id: string; chapter: Text; seconds: number; picture: Picture; eyebrow: Text; heading: Text; points: L<string[]> }
  | { kind: "bars"; id: string; chapter: Text; seconds: number; eyebrow: Text; heading: Text; unit: Text; bars: Bar[]; note: Text }
  | { kind: "quote"; id: string; chapter: Text; seconds: number; image: string; quote: Text; caption: Text; focus?: string; plain?: boolean }
  | { kind: "credits"; id: string; chapter: Text; seconds: number };

export const META = {
  name: { en: "The Opium Wars", es: "Las guerras del opio" },
  tagline: { en: "Tea, silver and gunboats", es: "Té, plata y cañoneras" },
  places: { en: "China · 1839 – 1860", es: "China · 1839 – 1860" },
  years: "1839 – 1842 · 1856 – 1860",
  wikipedia: {
    en: "https://en.wikipedia.org/wiki/Opium_Wars",
    es: "https://es.wikipedia.org/wiki/Guerras_del_Opio",
  },
  description: {
    en: "An animated presentation about the Opium Wars between Britain, France and Qing China (1839–1860), made with Remotion.",
    es: "Una presentación animada sobre las guerras del opio entre Gran Bretaña, Francia y la China de los Qing (1839–1860), hecha con Remotion.",
  },
  footer: {
    en: "Made with Remotion. Period paintings, prints and photographs via Wikimedia Commons.",
    es: "Hecho con Remotion. Pinturas, grabados y fotografías de la época, vía Wikimedia Commons.",
  },
} satisfies Record<string, Text>;

const circa = (year: string): L<string> => ({ en: `c. ${year}`, es: `h. ${year}` });

export const SLIDES: Slide[] = [
  {
    kind: "title", id: "title", chapter: { en: "Title", es: "Inicio" }, seconds: 8, image: "img/nemesis.jpg",
    heading: META.name, subheading: META.tagline, dates: META.places,
  },
  {
    kind: "split", id: "canton", chapter: { en: "The Canton System", es: "El sistema de Cantón" }, seconds: 11,
    picture: { src: "img/factories.jpg", title: { en: "The European Factories, Canton (William Daniell)", es: "Las factorías europeas de Cantón (William Daniell)" }, year: circa("1806") },
    eyebrow: "1757 – 1842", heading: { en: "One port, on China’s terms", es: "Un solo puerto, con las reglas de China" },
    points: {
      en: [
        "From 1757 Europeans could trade at Canton (Guangzhou) only",
        "They lived and stored goods in the Thirteen Factories, outside the city walls",
        "All business went through licensed Chinese merchants, the Hong",
        "Out of season they had to leave for Macau",
      ],
      es: [
        "Desde 1757 los europeos solo podían comerciar en Cantón (Guangzhou)",
        "Vivían y almacenaban sus mercancías en las Trece Factorías, fuera de las murallas",
        "Todo el negocio pasaba por comerciantes chinos con licencia, los hong",
        "Fuera de temporada tenían que marcharse a Macao",
      ],
    },
  },
  {
    kind: "split", id: "silver", chapter: { en: "Tea for opium", es: "Té a cambio de opio" }, seconds: 11, side: "right",
    picture: { src: "img/patna.jpg", title: { en: "Stacking room of the opium factory at Patna", es: "Almacén de la fábrica de opio de Patna" }, year: circa("1850") },
    eyebrow: { en: "The trade gap", es: "El desequilibrio comercial" }, heading: { en: "Tea out, silver in, then opium", es: "Sale té, entra plata… y luego opio" },
    points: {
      en: [
        "Britain bought tea by the shipload; China wanted payment in silver",
        "The East India Company grew opium in Bengal and sold it at auction",
        "Private traders smuggled it into China, where it was banned in 1796",
        "Now silver flowed out of China instead",
      ],
      es: [
        "Gran Bretaña compraba té a barcos llenos; China exigía cobrar en plata",
        "La Compañía de las Indias Orientales cultivaba opio en Bengala y lo subastaba",
        "Comerciantes privados lo pasaban de contrabando a China, que lo había prohibido en 1796",
        "Ahora la plata salía de China",
      ],
    },
  },
  {
    kind: "bars", id: "chests", chapter: { en: "The flood", es: "La avalancha" }, seconds: 10,
    eyebrow: { en: "Opium shipped to China", es: "Opio enviado a China" }, heading: { en: "Chests of opium a year", es: "Cajas de opio al año" },
    unit: { en: "chests a year · one chest ≈ 64 kg", es: "cajas al año · una caja ≈ 64 kg" },
    bars: [
      { label: "1800 – 1818", value: 4000, display: { en: "≈ 4,000", es: "≈ 4.000" } },
      { label: "1831", value: 20000, display: { en: "≈ 20,000", es: "≈ 20.000" } },
    ],
    note: {
      en: "By 1838 Britain was selling about 1,400 tonnes of opium a year to China.",
      es: "En 1838 Gran Bretaña vendía a China unas 1.400 toneladas de opio al año.",
    },
  },
  {
    kind: "split", id: "lin", chapter: { en: "Commissioner Lin", es: "El comisario Lin" }, seconds: 11,
    picture: { src: "img/lin.jpg", title: { en: "Lin Zexu (Lam Qua)", es: "Lin Zexu (Lam Qua)" }, year: "" },
    eyebrow: "1839", heading: { en: "Commissioner Lin Zexu", es: "El comisario Lin Zexu" },
    points: {
      en: [
        "Sent to Canton by the Daoguang Emperor to end the trade",
        "Blockaded the foreign factories until the merchants gave in",
        "British and American dealers surrendered 20,283 chests",
        "Wrote an open letter to Queen Victoria; it went unanswered",
      ],
      es: [
        "El emperador Daoguang lo envió a Cantón para acabar con el tráfico",
        "Bloqueó las factorías extranjeras hasta que los comerciantes cedieron",
        "Los traficantes británicos y estadounidenses entregaron 20.283 cajas",
        "Escribió una carta abierta a la reina Victoria, que nunca respondió",
      ],
    },
  },
  {
    kind: "split", id: "humen", chapter: { en: "Humen", es: "Humen" }, seconds: 10, side: "right",
    picture: { src: "img/humen.jpg", title: { en: "Commissioner Lin and the destruction of the opium", es: "El comisario Lin y la destrucción del opio" }, year: "1839" },
    eyebrow: { en: "3 June 1839", es: "3 de junio de 1839" }, heading: { en: "The opium goes into the sea", es: "El opio acaba en el mar" },
    points: {
      en: [
        "At Humen it was dissolved with lime and salt in pits of seawater",
        "The ebb tide carried it out to sea, over 23 days",
        "More than 1,000 tonnes destroyed",
      ],
      es: [
        "En Humen se disolvió con cal y sal en fosas llenas de agua de mar",
        "La marea baja se lo llevó al mar, durante 23 días",
        "Se destruyeron más de 1.000 toneladas",
      ],
    },
  },
  {
    kind: "split", id: "war", chapter: { en: "The First Opium War", es: "La primera guerra del opio" }, seconds: 11,
    picture: { src: "img/junks.jpg", title: { en: "The Nemesis destroying Chinese war junks (E. Duncan)", es: "El Nemesis destruye juncos de guerra chinos (E. Duncan)" }, year: "1843" },
    eyebrow: "1839 – 1842", heading: { en: "Iron against wood", es: "Hierro contra madera" },
    points: {
      en: [
        "A British expedition reached China in June 1840",
        "The iron steamer Nemesis: the Qing navy had no answer to it",
        "Canton’s forts fell, then Shanghai in June 1842",
        "The fleet sailed up the Yangtze to the walls of Nanjing",
      ],
      es: [
        "Una expedición británica llegó a China en junio de 1840",
        "El vapor de hierro Nemesis: la armada Qing no tenía con qué responder",
        "Cayeron los fuertes de Cantón y, en junio de 1842, Shanghái",
        "La flota remontó el Yangtsé hasta las murallas de Nankín",
      ],
    },
  },
  {
    kind: "quote", id: "gladstone", chapter: { en: "Unjust in its origin", es: "Injusta en su origen" }, seconds: 10,
    image: "img/lanrick.jpg", focus: "50% 45%",
    quote: {
      en: "A war more unjust in its origin, a war more calculated to cover this country with disgrace, I do not know.",
      es: "No conozco una guerra más injusta en su origen, una guerra más calculada para cubrir de deshonra a este país.",
    },
    caption: {
      en: "William Gladstone, House of Commons, 1840 · behind him, the opium clipper Lanrick",
      es: "William Gladstone, Cámara de los Comunes, 1840 · de fondo, el clíper opiero Lanrick",
    },
  },
  {
    kind: "wide", id: "nanking", chapter: { en: "Treaty of Nanking", es: "Tratado de Nankín" }, seconds: 12,
    picture: { src: "img/nanking.jpg", title: { en: "The signing of the Treaty of Nanking aboard HMS Cornwallis (John Platt)", es: "La firma del Tratado de Nankín a bordo del HMS Cornwallis (John Platt)" }, year: "1842" },
    eyebrow: { en: "29 August 1842", es: "29 de agosto de 1842" }, heading: { en: "The Treaty of Nanking", es: "El Tratado de Nankín" },
    points: {
      en: [
        "Hong Kong Island ceded to Britain",
        "Five treaty ports: Canton, Amoy, Fuzhou, Ningbo, Shanghai",
        "The Hong monopoly abolished",
        "21 million silver dollars in indemnity",
        "1843: British subjects placed beyond Chinese law",
      ],
      es: [
        "La isla de Hong Kong, cedida a Gran Bretaña",
        "Cinco puertos abiertos: Cantón, Amoy, Fuzhou, Ningbo y Shanghái",
        "Fin del monopolio de los hong",
        "21 millones de dólares de plata de indemnización",
        "1843: los británicos quedan fuera de la ley china",
      ],
    },
  },
  {
    kind: "split", id: "arrow", chapter: { en: "The Second Opium War", es: "La segunda guerra del opio" }, seconds: 11, side: "right",
    picture: { src: "img/taku.jpg", title: { en: "North Taku Fort after its capture (Felice Beato)", es: "El fuerte norte de Taku tras su captura (Felice Beato)" }, year: "1860" },
    eyebrow: "1856 – 1860", heading: { en: "The Arrow War", es: "La guerra del Arrow" },
    points: {
      en: [
        "8 October 1856: Qing officials seize the Arrow, a British-registered ship",
        "Britain and France go to war together",
        "1858: they take the Taku Forts and impose the Treaty of Tianjin",
        "When the Qing resist, the allies march on Beijing in 1860",
      ],
      es: [
        "8 de octubre de 1856: los Qing apresan el Arrow, un barco con registro británico",
        "Gran Bretaña y Francia entran juntas en guerra",
        "1858: toman los fuertes de Taku e imponen el Tratado de Tianjin",
        "Ante la resistencia Qing, los aliados marchan sobre Pekín en 1860",
      ],
    },
  },
  {
    kind: "quote", id: "palace", chapter: { en: "The Summer Palace", es: "El Palacio de Verano" }, seconds: 10, plain: true,
    image: "img/looting.jpg", focus: "50% 40%",
    quote: { en: "October 1860: the Old Summer Palace burns", es: "Octubre de 1860: arde el Antiguo Palacio de Verano" },
    caption: {
      en: "Lord Elgin ordered the emperor’s gardens looted and burned, in revenge for tortured and killed prisoners · engraving by Godefroy Durand",
      es: "Lord Elgin ordenó saquear y quemar los jardines del emperador, en venganza por prisioneros torturados y asesinados · grabado de Godefroy Durand",
    },
  },
  {
    kind: "split", id: "peking", chapter: { en: "Convention of Peking", es: "Convención de Pekín" }, seconds: 11,
    picture: { src: "img/smokers.jpg", title: { en: "Chinese opium smokers (Thomas Allom)", es: "Fumadores de opio chinos (Thomas Allom)" }, year: circa("1843") },
    eyebrow: { en: "24 October 1860", es: "24 de octubre de 1860" }, heading: { en: "The Convention of Peking", es: "La Convención de Pekín" },
    points: {
      en: [
        "The opium trade made legal",
        "Kowloon ceded to Britain, added to Hong Kong",
        "Foreign ambassadors allowed to live in Beijing",
        "More ports opened, and the interior to merchants and missionaries",
      ],
      es: [
        "El comercio de opio pasa a ser legal",
        "Kowloon, cedido a Gran Bretaña y unido a Hong Kong",
        "Los embajadores extranjeros pueden residir en Pekín",
        "Más puertos abiertos, y el interior, a comerciantes y misioneros",
      ],
    },
  },
  {
    kind: "split", id: "legacy", chapter: { en: "Legacy", es: "Legado" }, seconds: 11, side: "right",
    picture: { src: "img/ruins.jpg", title: { en: "Ruins of the Old Summer Palace (Ernst Ohlmer)", es: "Ruinas del Antiguo Palacio de Verano (Ernst Ohlmer)" }, year: circa("1873") },
    eyebrow: { en: "Legacy", es: "Legado" }, heading: { en: "A century of humiliation", es: "Un siglo de humillación" },
    points: {
      en: [
        "The “unequal treaties” shaped China’s foreign relations for a century",
        "Extraterritoriality was abolished only in 1943",
        "Hong Kong returned to China on 1 July 1997",
        "In China, 1839 marks the start of modern history",
      ],
      es: [
        "Los «tratados desiguales» marcaron las relaciones exteriores de China durante un siglo",
        "La extraterritorialidad no se abolió hasta 1943",
        "Hong Kong volvió a China el 1 de julio de 1997",
        "En China, 1839 marca el comienzo de la historia moderna",
      ],
    },
  },
  { kind: "credits", id: "credits", chapter: { en: "Credits", es: "Créditos" }, seconds: 7 },
];

export const slideFrames = (slide: Slide) => Math.round(slide.seconds * FPS);

/** First frame of each slide, accounting for the crossfade overlap. */
export const slideStarts = (): number[] => {
  const starts: number[] = [];
  let frame = 0;
  for (const slide of SLIDES) {
    starts.push(frame);
    frame += slideFrames(slide) - TRANSITION;
  }
  return starts;
};

export const TOTAL_FRAMES = SLIDES.reduce((sum, s) => sum + slideFrames(s), 0) - TRANSITION * (SLIDES.length - 1);

export const MUSIC = {
  src: "audio/river.m4a",
  title: { en: "Jiang He Shui (River)", es: "Jiang He Shui (El río)" },
  composer: { en: "a Chinese folk tune arranged by Huang Haihuai", es: "una melodía popular china con arreglo de Huang Haihuai" },
  performer: "Zhang Peijian",
  arrangement: { en: "for solo erhu", es: "para erhu solo" },
  license: "CC BY-SA 4.0",
  page: "https://commons.wikimedia.org/wiki/File:%E6%B1%9F%E6%B2%B3%E6%B0%B4.ogg",
} satisfies Record<string, Text>;

/** Words around names and titles, for the video and the page. */
const UI_EN = {
  imagesCredit: (n: number) => `All ${n} images: Wikimedia Commons, public domain or CC0. Made with Remotion.`,
  musicCredit: (lang: Lang) =>
    `Music: ${tr(MUSIC.title, lang)}, ${tr(MUSIC.composer, lang)}, ${tr(MUSIC.arrangement, lang)}, played by ${tr(MUSIC.performer, lang)} (${tr(MUSIC.license, lang)}).`,
  chapters: "Chapters",
  wikipedia: "Read more on Wikipedia",
  music: "Music",
  performedBy: "played by",
  imageCredits: "Image credits",
  /** An image license as written in credits.json, in this language. */
  license: (license: string) => license,
};

export const UI: L<typeof UI_EN> = {
  en: UI_EN,
  es: {
    imagesCredit: (n: number) => `Las ${n} imágenes: Wikimedia Commons, dominio público o CC0. Hecho con Remotion.`,
    musicCredit: (lang: Lang) =>
      `Música: ${tr(MUSIC.title, lang)}, ${tr(MUSIC.composer, lang)}, ${tr(MUSIC.arrangement, lang)}, interpretada por ${tr(MUSIC.performer, lang)} (${tr(MUSIC.license, lang)}).`,
    chapters: "Capítulos",
    wikipedia: "Leer más en Wikipedia",
    music: "Música",
    performedBy: "interpretada por",
    imageCredits: "Créditos de las imágenes",
    license: (license: string) => (license === "Public domain" ? "Dominio público" : license),
  },
};
