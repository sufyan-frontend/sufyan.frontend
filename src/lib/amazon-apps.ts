// Apps by Muhammad Sufyan that are live on the Amazon Appstore, shown on /apps.
//
// To add an app: append one line here, put its icon (168 x 168 webp) in
// public/apps/icons/<slug>.webp and add its text in amazon-app-details.ts.
// The count, its own page (/apps/<slug>), the sitemap and the SEO data follow.
// Prices are the amazon.com prices of 28 Dec 2026; edit them here when they change.

export type AmazonAppGroup = "tv" | "kids" | "games" | "tools";

export type AmazonApp = {
  slug: string;
  name: string;
  tagline: string;
  /** US dollars, without the $ sign */
  price: string;
  asin: string;
  group: AmazonAppGroup;
};

export const amazonAppGroups: { id: AmazonAppGroup; title: string }[] = [
  { id: "tv", title: "Fire TV apps" },
  { id: "kids", title: "Apps for kids" },
  { id: "games", title: "Games" },
  { id: "tools", title: "Tools & everyday apps" },
];

export const amazonApps: AmazonApp[] = [
  { slug: "signdeck", name: "Signdeck", tagline: "Digital Signage & Menu Board", price: "1.55", asin: "B0HPKX7D6Y", group: "tv" },
  { slug: "auraframe", name: "Auraframe", tagline: "Photo Frame & Art Slideshow for TV", price: "2.99", asin: "B0HSNQLN1Z", group: "tv" },
  { slug: "frameside", name: "Frameside", tagline: "Photo Frame & Slideshow for TV", price: "3.37", asin: "B0HNC9B9XG", group: "tv" },
  { slug: "drift-off", name: "Drift Off", tagline: "Sleep Timer for TV", price: "2.42", asin: "B0HN5JM669", group: "tv" },
  { slug: "pawview", name: "Pawview", tagline: "TV for Cats & Dogs Home Alone", price: "2.99", asin: "B0H8QMHB6S", group: "tv" },
  { slug: "muselight", name: "Muselight", tagline: "Art Frame & Famous Paintings for TV", price: "1.89", asin: "B0HTK7RFQB", group: "tv" },
  { slug: "calmview", name: "Calmview", tagline: "Relaxing Scenes, Fireplace & Sleep Sounds for TV", price: "0.99", asin: "B0HCQVSDPG", group: "tv" },
  { slug: "tallyrise", name: "Tallyrise", tagline: "Sales Goal & Leaderboard for TV", price: "1.89", asin: "B0HSJZ2P36", group: "tv" },
  { slug: "cctv-wall-pro", name: "CCTV Wall Pro", tagline: "IP Camera Viewer for TV", price: "5.99", asin: "B0HJXY3XTK", group: "tv" },
  { slug: "vigil", name: "Vigil", tagline: "IP Camera Viewer for TV", price: "1.89", asin: "B0H7XHKL39", group: "tv" },
  { slug: "repwall", name: "Repwall", tagline: "Gym Timer & HIIT Interval Timer", price: "1.55", asin: "B0HS17J7NZ", group: "tv" },
  { slug: "mantel", name: "Mantel", tagline: "TV Clock & Weather", price: "2.55", asin: "B0HN8893XN", group: "tv" },
  { slug: "countdown-studio", name: "Countdown Studio", tagline: "Christmas & New Year Countdown for TV", price: "1.55", asin: "B0HN99M88X", group: "tv" },
  { slug: "weatherpane", name: "Weatherpane", tagline: "Weather Forecast & Station for TV", price: "1.99", asin: "B0HSCJW7D8", group: "tv" },
  { slug: "kitestep", name: "Kitestep", tagline: "Visual Schedule & Routine Chart for TV", price: "2.84", asin: "B0HD5TFX98", group: "tv" },
  { slug: "arena-scoreboard", name: "Arena Scoreboard", tagline: "Score Keeper for TV", price: "1.55", asin: "B0HN8F6K66", group: "tv" },
  { slug: "lampside", name: "Lampside", tagline: "TV Light Simulator, Looks Like Someone's Home", price: "2.99", asin: "B0HXGCQT49", group: "tv" },
  { slug: "albumlatch", name: "Albumlatch", tagline: "Photo & Video Gallery with Folder Lock", price: "2.99", asin: "B0HXG7YQQW", group: "tv" },
  { slug: "clatterboard", name: "Clatterboard", tagline: "Split-Flap Message Board & Flip Clock for TV", price: "0.99", asin: "B0HXFX6X7Y", group: "tv" },
  { slug: "fondframe", name: "Fondframe", tagline: "Digital Photo Frame & Slideshow for TV", price: "4.99", asin: "B0HX9X8SML", group: "tv" },
  { slug: "feltclock", name: "Feltclock", tagline: "Poker Timer & Blind Clock for TV", price: "2.99", asin: "B0HX4P9T2Q", group: "tv" },
  { slug: "camdeck", name: "CamDeck", tagline: "NVR & IP Camera Viewer for TV - CCTV, DVR, RTSP & ONVIF", price: "0.99", asin: "B0HX4LHLJD", group: "tv" },
  { slug: "sightboard", name: "Sightboard", tagline: "Eye Chart & Vision Screening for TV", price: "5.55", asin: "B0HW567PPW", group: "tv" },
  { slug: "screenwise", name: "Screenwise", tagline: "Kids' TV Time Limit for Fire TV", price: "2.99", asin: "B0HVZ1N1JX", group: "tv" },
  { slug: "recview", name: "Recview", tagline: "NVR & DVR Camera Viewer for TV", price: "4.99", asin: "B0HVQYVSRW", group: "tv" },
  { slug: "reelnook", name: "Reelnook", tagline: "Media Player for PC, NAS & Plex", price: "3.79", asin: "B0HTS86BR6", group: "tv" },
  { slug: "merrycall", name: "Merrycall", tagline: "Christmas Picture Bingo for TV", price: "2.99", asin: "B0HTKDM13T", group: "tv" },
  { slug: "dialglow", name: "Dialglow", tagline: "World Radio for TV", price: "1.99", asin: "B0HTKDJSMS", group: "tv" },
  { slug: "drift-off-pro", name: "Drift Off Pro", tagline: "Sleep Timer & Sleep Sounds for TV", price: "2.99", asin: "B0HTKBPX1T", group: "tv" },
  { slug: "yuleglow", name: "Yuleglow", tagline: "Christmas Fireplace & New Year Countdown for TV", price: "2.55", asin: "B0HTK9P6SS", group: "tv" },
  { slug: "nightcap", name: "Nightcap", tagline: "Sleep Timer & Sleep Sounds for TV", price: "0.99", asin: "B0HSNMHDJM", group: "tv" },
  { slug: "hallcall", name: "Hallcall", tagline: "Bingo Caller for TV", price: "2.99", asin: "B0HS1KC52D", group: "tv" },
  { slug: "homeboard-tv", name: "HomeBoard TV", tagline: "Clock, Calendar & Timer Dashboard", price: "2.99", asin: "B0H7MD9NH2", group: "tv" },
  { slug: "alif-bay", name: "Alif Bay", tagline: "Arabic Alphabet for Kids", price: "2.84", asin: "B0HKV97Y3D", group: "kids" },
  { slug: "crayon-trail", name: "Crayon Trail", tagline: "ABC Letter Tracing for Kids", price: "1.55", asin: "B0HQ4YLN2T", group: "kids" },
  { slug: "little-learners", name: "Little Learners", tagline: "ABC, Alif Baa & 123 - Kids English, Urdu & Math", price: "5.00", asin: "B0HLQDTR77", group: "kids" },
  { slug: "my-drawing", name: "My Drawing", tagline: "Drawing & Coloring for Kids", price: "1.55", asin: "B0HQ7MH2MF", group: "kids" },
  { slug: "chompy-fish", name: "Chompy Fish", tagline: "Hungry Fish Game for Kids", price: "2.99", asin: "B0HM45Z194", group: "kids" },
  { slug: "starbright-kids", name: "Starbright Kids", tagline: "ABC, Reading & Math Learning", price: "3.00", asin: "B0HLLQCLLX", group: "kids" },
  { slug: "splash-pals", name: "Splash Pals", tagline: "Coloring Book for Kids", price: "2.99", asin: "B0HD19NGYQ", group: "kids" },
  { slug: "walnut-chess", name: "Walnut Chess", tagline: "Play, Puzzles & Learn", price: "0.99", asin: "B0HLMR2Q9K", group: "games" },
  { slug: "jade-mahjong", name: "Jade Mahjong", tagline: "Solitaire Tile Match", price: "3.79", asin: "B0HKYW2ZG8", group: "games" },
  { slug: "word-search-treasury", name: "Word Search Treasury", tagline: "480 Puzzles", price: "1.99", asin: "B0HL9B1BWL", group: "games" },
  { slug: "masterpiece-jigsaw", name: "Masterpiece Jigsaw", tagline: "Art & Nature Puzzles", price: "3.79", asin: "B0HL4SZWQT", group: "games" },
  { slug: "game-night", name: "Game Night", tagline: "Ludo, Carrom, Chess & Party Games", price: "3.79", asin: "B0HKTFPKWL", group: "games" },
  { slug: "jewel-caravan", name: "Jewel Caravan", tagline: "Match 3 Puzzle Journey", price: "1.99", asin: "B0HL9452TD", group: "games" },
  { slug: "chimes", name: "Chimes", tagline: "Mahjong Solitaire & Tile Match", price: "1.55", asin: "B0HQ4N19VM", group: "games" },
  { slug: "royal-chess-3d", name: "Royal Chess 3D", tagline: "3D Chess Game", price: "2.99", asin: "B0HMJKBZ4R", group: "games" },
  { slug: "topple-cannon", name: "Topple Cannon", tagline: "Knock Down 3D", price: "1.99", asin: "B0HMG8FBDW", group: "games" },
  { slug: "jelly-jewels", name: "Jelly Jewels", tagline: "Match 3 Puzzle", price: "2.99", asin: "B0HM8HQL8X", group: "games" },
  { slug: "starblaze", name: "Starblaze", tagline: "Galaxy Shooter", price: "1.89", asin: "B0HM8F296G", group: "games" },
  { slug: "fib-party", name: "Fib Party", tagline: "Bluff & Trivia Game", price: "4.00", asin: "B0HLSWSMC9", group: "games" },
  { slug: "timber-blocks", name: "Timber Blocks", tagline: "Calm Block Puzzle, No Ads", price: "0.99", asin: "B0HLGMD8DY", group: "games" },
  { slug: "iron-arena-3d", name: "Iron Arena 3D", tagline: "Robot Shooter", price: "5.00", asin: "B0H21M9PHX", group: "games" },
  { slug: "glowscope", name: "Glowscope", tagline: "Kaleidoscope & Mirror Drawing", price: "1.47", asin: "B0HNLP6RWC", group: "tools" },
  { slug: "tilevoice-aac", name: "Tilevoice AAC", tagline: "Speech & Communication Board", price: "4.99", asin: "B0HP5KS6RJ", group: "tools" },
  { slug: "clayframe", name: "Clayframe", tagline: "Stop Motion Studio", price: "3.99", asin: "B0HMPG2718", group: "tools" },
  { slug: "voice-studio", name: "Voice Studio", tagline: "Voice Changer & Effects", price: "4.99", asin: "B0HKX4NRZX", group: "tools" },
  { slug: "talkbloom-aac", name: "Talkbloom AAC", tagline: "Talker & Speech Communication Board", price: "1.99", asin: "B0HSJ83679", group: "tools" },
  { slug: "markleaf", name: "Markleaf", tagline: "PDF Editor - Fill, Sign & Annotate", price: "2.99", asin: "B0HS24974S", group: "tools" },
  { slug: "hearth", name: "Hearth", tagline: "Recipe Keeper, Meal Planner & Shopping List", price: "2.99", asin: "B0HLDTPKCV", group: "tools" },
  { slug: "qr-studio", name: "QR Studio", tagline: "QR Code Maker", price: "1.55", asin: "B0HK8PKBBB", group: "tools" },
  { slug: "drawpad", name: "DrawPad", tagline: "Draw on Screen", price: "5.00", asin: "B0HJP273CY", group: "tools" },
  { slug: "noorvia", name: "Noorvia", tagline: "Quran, Hadith & Prayer Times", price: "4.99", asin: "B0HV4Q3RFY", group: "tools" },
  { slug: "daywise", name: "Daywise", tagline: "Dementia Clock & Day Calendar", price: "1.55", asin: "B0HPDQJKLK", group: "tools" },
  { slug: "button-rescue", name: "Button Rescue", tagline: "Power Button & Volume Button", price: "1.55", asin: "B0HP62JVV8", group: "tools" },
  { slug: "stagelight", name: "Stagelight", tagline: "Sheet Music Reader & Page Turner", price: "2.55", asin: "B0HP3LGTJB", group: "tools" },
  { slug: "lobbylog", name: "Lobbylog", tagline: "Visitor Sign In & Check-In Kiosk", price: "2.00", asin: "B0HP31G8VK", group: "tools" },
  { slug: "hush-diary", name: "Hush Diary", tagline: "Diary with Lock & Mood Journal", price: "1.55", asin: "B0HNGVR37J", group: "tools" },
  { slug: "brisk", name: "Brisk", tagline: "QR Code Scanner & QR Code Maker", price: "1.55", asin: "B0HNGR2X3J", group: "tools" },
  { slug: "lumen-calculator", name: "Lumen Calculator", tagline: "Scientific, Graphing & Converter", price: "1.50", asin: "B0HMXFHD9N", group: "tools" },
  { slug: "cubit-3d", name: "Cubit 3D", tagline: "Volume & Material Calculator", price: "2.99", asin: "B0HMD9WZ8B", group: "tools" },
  { slug: "moonling", name: "Moonling", tagline: "Baby Tracker - Feeding, Sleep & Diapers", price: "2.99", asin: "B0HLGFRW78", group: "tools" },
  { slug: "budget-nest", name: "Budget Nest", tagline: "Budget Planner & Expense Tracker", price: "2.99", asin: "B0HLF2ZXV1", group: "tools" },
  { slug: "invoice-maker", name: "Invoice Maker", tagline: "Invoices, Receipts & Estimates", price: "4.99", asin: "B0HKWVRD45", group: "tools" },
  { slug: "scan-studio", name: "Scan Studio", tagline: "PDF Document Scanner", price: "2.99", asin: "B0HKFB7Y8M", group: "tools" },
];

export const getAmazonApp = (slug: string) => amazonApps.find((a) => a.slug === slug);

export const amazonUrl = (app: AmazonApp) => `https://www.amazon.com/dp/${app.asin}`;
