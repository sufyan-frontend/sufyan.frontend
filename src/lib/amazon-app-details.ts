// Texts for the dynamic app page (/apps/[slug]), one entry per app in amazon-apps.ts.
//
// To add an app: add its line in amazon-apps.ts and its entry here, under the same slug.
// Apps with a full guide in apps.ts (DrawPad, QR Studio, Game Night, Invoice Maker)
// keep their guide page and need no entry here.

export type AmazonAppDetails = {
  summary: string;
  features: string[];
  /** slug of its page under /privacy */
  privacy?: string;
};

export const amazonAppDetails: Record<string, AmazonAppDetails> = {
  "signdeck": {
    summary:
      "Turn any TV with a Fire TV into a digital sign: menu boards with prices, announcements, photos, opening hours, a Wi-Fi welcome with a code to join, QR codes and a big clock, one after another. Edit everything from your phone's browser. Schedules, 9 designs, 24 languages. One price, no monthly fee, no account.",
    features: [
      "Turn any TV with a Fire TV into a digital sign or menu board, one price, no monthly fee",
      "Menus with prices, announcements, photos, Wi-Fi welcome, hours, QR codes and a big clock",
      "Edit every slide and send photos from your phone's browser, nothing to install",
      "Schedule slides by day, by hour or until a last day; dark screen at night",
      "9 designs, business name, clock and scrolling news ticker",
      "Stays on, goes back to the display when opened, portrait mode for a TV on its side",
      "24 languages. No ads, no account, no subscription",
    ],
    privacy: "signdeck",
  },
  "auraframe": {
    summary:
      "Turn your Fire TV into a luxury ambient display. Play your own personal videos & photos directly from device storage or transfer wirelessly from your phone via QR code. Features 4K museum masterpieces, Ken Burns motion, museum mats, ambient OLED clocks, and soothing soundscapes. No cloud, 100% private.",
    features: [
      "Play your own personal videos and photos in HD/4K on your Fire TV",
      "Send videos and photos directly from your phone by scanning a QR code (no cloud, 100% private)",
      "Curated museum art galleries (Van Gogh, Monet, Hokusai, Friedrich)",
      "Slow Ken Burns pan & zoom, authentic gallery mats, and aspect ratio soft-glow",
      "Calm procedural soundscapes: Fireplace, Soft Rain, Ocean Waves, and Brown Noise",
      "Ambient tabular clock with date, weather, and OLED burn-in prevention shift",
      "Gentle night dimming mode for late-night living room or bedroom comfort",
      "Zero ads, zero subscriptions, no sign-up: pay once and own forever",
    ],
    privacy: "auraframe",
  },
  "frameside": {
    summary:
      "Turn your Fire TV into a beautiful digital photo frame. Send photos from your phone by scanning a QR code: no app, no account, no cloud. Slow pan and zoom, soft backgrounds for portrait photos, a gallery mat, a clock, night dimming, and built-in art and nature galleries. No ads.",
    features: [
      "Turn your Fire TV into a beautiful digital photo frame and slideshow",
      "Send photos from your phone by scanning a QR code: no app, no account, no cloud",
      "Slow pan and zoom, fade or slide; portrait photos get a soft background instead of black bars",
      "Gallery mat mode frames each picture like a print on a gallery wall",
      "Albums, shuffle, timing from 5 seconds to an hour, a clock, captions and night dimming",
      "Built-in galleries: national-park photos and museum masterpieces (public domain)",
      "Photos stay on your TV; nothing is uploaded to the internet",
      "No ads, no subscription",
    ],
    privacy: "frameside",
  },
  "drift-off": {
    summary:
      "Fall asleep watching TV without leaving it on all night. Pick a time and keep watching. When it ends, your show pauses, Drift Off says goodnight, and Fire TV goes to sleep by itself. Includes gentle sleep sounds and a bedtime lock for kids' TVs. No ads, no account, no internet.",
    features: [
      "Sleep timer for Fire TV, from 15 minutes to 8 hours, set in two clicks of the remote",
      "Your show pauses on time, then the screen goes dark and Fire TV goes to sleep",
      "Goodnight screen: press OK for 15 more minutes if you are still awake",
      "Four gentle sleep sounds made on the device: rain, ocean, brown noise and fan",
      "Nightly bedtime for kids' TVs, with an optional lock until morning",
      "One-minute warning, goodnight countdown and volume fade, all adjustable",
      "No ads, no account, no internet permission",
    ],
    privacy: "drift-off",
  },
  "pawview": {
    summary:
      "TV for your cat or dog while you're out: 9 live animal shows, with birds, mice, fish and bugs for cats, and calm scenes with soft music for dogs. A timer lets the TV sleep afterwards. No internet, no ads, pay once.",
    features: [
      "9 live animal shows: 5 for cats, 4 for dogs with calm music",
      "Birds, mice, fish, butterflies and bugs that cats love to watch",
      "Calm meadow, park, beach and night scenes for dogs home alone",
      "Every animal drawn live, so the show never repeats; no internet needed",
      "Timer from 30 minutes to 8 hours, then the TV can sleep",
      "Cat Mix and Dog Mix, quiet breaks, and Calm, Normal or Lively",
      "Paw lock on tablets, so a paw can't stop the show",
      "No account, no ads, pay once",
    ],
    privacy: "pawview",
  },
  "muselight": {
    summary:
      "Turn your TV into a framed work of art. 870+ famous paintings and prints by Van Gogh, Monet, Hokusai, Rembrandt and more, in gallery mats and gold, walnut or black frames. Made to be left on. No account, no ads.",
    features: [
      "870+ famous public-domain paintings and prints: Van Gogh, Monet, Hokusai, Rembrandt, Vermeer, Turner and more",
      "Seven frame styles: gallery mat, gold, walnut, black, floating canvas, whole picture or full screen",
      "Mat and wall colours that match each painting, and a fine canvas texture for a real-art look",
      "16 collections, plus your own Favourites; 47 masterpieces work with no internet",
      "A museum label for every work, and the museum's own text for 550+ of them",
      "Made to be left on: no screensaver, change every 30 s to once a day, brightness and night dimming",
      "Made for the Fire TV remote; no account, no ads, pay once",
    ],
    privacy: "muselight",
  },
  "calmview": {
    summary:
      "Turn your TV into a crackling fireplace, a snowy forest, a mountain river or the northern lights. 16 calm scenes with real recorded sounds, a gentle sleep timer and a bedside clock. No internet needed, no ads, pay once.",
    features: [
      "16 calm scenes built in: fireplace, candles, rivers, snow, northern lights and more",
      "A real recorded sound for every scene, volume from the remote",
      "Seamless loops with no jump; nothing streams, no internet needed",
      "Sleep timer that fades picture and sound out, then the screen goes dark",
      "Small or large clock over the scene, 12 or 24 hours, burn-in care",
      "Favourites, filters, auto-change, shuffle and a dimmer for dark rooms",
      "No account, no ads, pay once",
    ],
    privacy: "calmview",
  },
  "tallyrise": {
    summary:
      "Turn the shop TV into a sales board: today's total in a goal ring, whether you're ahead of pace, and a leaderboard of who is selling most. Add sales with the remote, a tablet or your phone. No account, no ads, pay once.",
    features: [
      "Today's sales total in a big goal ring, readable from across the shop",
      "Shows if you are ahead or behind pace for the time of day",
      "Team leaderboard: who is selling most today and this week",
      "Fanfare and confetti when the daily goal is reached",
      "Add sales with the Fire TV remote, a tablet, or your phone by QR code",
      "Week, month, best day and goal streak at a glance",
      "Money in 52 currencies, or count customers, orders or anything else",
      "No account, no ads, no monthly fee: pay once",
    ],
    privacy: "tallyrise",
  },
  "cctv-wall-pro": {
    summary:
      "Watch your IP security cameras live on your Fire TV or Fire tablet: 1, 2, 4, 6 or 9 at once, full screen in one press, rotation and PTZ. Add cameras by ONVIF search, RTSP or from your phone. No cloud, no account, no ads.",
    features: [
      "Live IP cameras on your TV: 1, 2, 4, 6 or 9 at once",
      "Full screen in one press, Left and Right to switch cameras",
      "ONVIF camera search, profiles and PTZ with presets",
      "Add cameras from your phone by QR code, or by RTSP address",
      "Automatic rotation turns a spare TV into a security monitor",
      "Groups and saved layouts for home, shop and office",
      "Reconnects by itself and explains every problem in plain words",
      "No cloud, no account, no ads; passwords encrypted on the device",
    ],
    privacy: "cctvwallpro",
  },
  "vigil": {
    summary:
      "See your home security cameras live on your Fire TV. Vigil shows Tapo, Reolink, Hikvision, Dahua, Amcrest, EZVIZ and most ONVIF cameras and recorders on a 2 x 2 or 3 x 3 camera wall, full screen with one click, or cycling by themselves. Set up from your phone in a minute. No cloud, no account, no ads.",
    features: [
      "Live security cameras on your Fire TV: 4 or 9 at once, full screen in one click",
      "Works with Tapo, Reolink, Hikvision, Dahua, Amcrest, Lorex, EZVIZ, Uniview, Foscam, eufy and most ONVIF cameras and recorders",
      "Set up from your phone by scanning a QR code, no typing with the remote",
      "Finds ONVIF cameras on your network automatically",
      "Cycle mode turns a spare TV into a camera monitor",
      "Reconnects by itself and shows clearly when a camera is offline",
      "No cloud, no account, no ads: video goes straight from your camera to your TV",
    ],
    privacy: "vigil",
  },
  "repwall": {
    summary:
      "Turn your TV into a big gym wall timer the whole class can read: Tabata, HIIT, EMOM, AMRAP and For Time, 9 ready-made workouts plus your own, work and rest in full-screen colour with 3-2-1 beeps, and a wall clock between classes. No ads, no in-app purchases, works offline.",
    features: [
      "Huge full-screen digits the whole class can read from across the room",
      "Tabata, HIIT, EMOM, AMRAP and For Time, with sets and set breaks",
      "9 ready-made workouts, and save your own in My timers",
      "Work and rest in full-screen colour, with 3-2-1 beeps and a finish horn",
      "Round counter for AMRAP and For Time, with an optional time cap",
      "Five clock looks and a big wall clock between classes",
      "Works with the Fire TV remote: pause, skip and go back",
      "No ads, no account, no internet needed, 24 languages",
    ],
    privacy: "repwall",
  },
  "mantel": {
    summary:
      "A beautiful clock for your Fire TV. Choose from 12 clock faces, including a flip clock, a station clock, a luxury watch, a word clock, nixie tubes and a day clock, with live weather, a four-day forecast and world clocks. Mantel keeps the TV awake, dims at night and moves gently to protect your screen. No ads.",
    features: [
      "12 beautiful clock faces: flip clock, station clock, luxury watch, word clock, nixie tubes, LED, day clock and more",
      "Live weather and a four-day forecast for over 6,000 cities, in °C or °F",
      "World clocks: up to four cities, with day and night at a glance",
      "Keeps your Fire TV awake: no screensaver while the clock shows",
      "Night dimming and burn-in care for a TV that stays on all day",
      "Kitchen timer, hourly chime and automatic face cycling",
      "Six colour themes; change face and colour with the arrow keys on the remote",
      "No account, no ads, no tracking",
    ],
    privacy: "mantel",
  },
  "countdown-studio": {
    summary:
      "Count down to Christmas, New Year's Eve, birthdays, holidays and any big day on your Fire TV, with beautiful animated scenes. Includes a New Year's Eve countdown with fireworks at midnight, a stage timer for talks and sermons with a phone remote, a visual timer and a stopwatch. No ads.",
    features: [
      "Count down to Christmas, New Year, birthdays, holidays, weddings, vacations or any date",
      "Nine animated scenes: snow, fireworks, confetti, hearts, autumn leaves, spooky night, beach, stars, golden lights",
      "New Year's Eve party mode: a giant final ten seconds, then fireworks at midnight",
      "Holidays find their own dates every year, even Thanksgiving and Easter",
      "Stage timer for talks and sermons: amber, then red, then overtime, with messages for the speaker",
      "Run the timer from your phone with a QR code, no app needed",
      "Visual timer and stopwatch with laps",
      "No account, no ads, no internet needed",
    ],
    privacy: "countdown-studio",
  },
  "weatherpane": {
    summary:
      "Your weather, live on your TV: now, the next hours and the week ahead, big and clear from the sofa. Add your own Ecowitt, Ambient Weather or Tempest station and see its readings too. No account, no ads, pay once.",
    features: [
      "Live weather and a 7-day forecast for your town, big and clear on your TV",
      "The next 24 hours as a chart with rain, and today's high and low",
      "Shows your own Ecowitt, Ambient Weather or Tempest weather station",
      "Warnings for frost, strong gusts, rain starting and storms",
      "Big page: the temperature readable from across the room",
      "Set up from your phone with a QR code, no typing with the remote",
      "Stays on, dims at night and protects your screen from burn-in",
      "No account, no ads, no subscription: pay once",
    ],
    privacy: "weatherpane",
  },
  "kitestep": {
    summary:
      "Your child's morning, after-school and bedtime routines on the TV, one picture step at a time, with a timer ring, stars and rewards. Siblings side by side, 79 ready-made steps, edit from your phone. No ads, no account, pay once.",
    features: [
      "Kids' routines on the TV, one big picture step at a time",
      "Timer ring on every step and a soft chime when it's done",
      "Up to 4 children, side by side when they share a time",
      "79 ready-made picture steps, or your own words and pictures",
      "Stars for every step, saved up for a reward you choose",
      "Weekly star chart, visual timer and First / Then board",
      "Edit routines from your phone by QR code, no app to install",
      "No ads, no account, no subscription; a grown-up check guards settings",
    ],
    privacy: "kitestep",
  },
  "arena-scoreboard": {
    summary:
      "Turn your Fire TV into a real arena scoreboard. Keep score for basketball, football, soccer, baseball, hockey, volleyball, pickleball, tennis, table tennis, badminton, cornhole, darts and any game, with the remote or from your phone. Game clock, shot clock and horn. No ads.",
    features: [
      "13 sports with their real rules: basketball, football, soccer, baseball, hockey, volleyball, pickleball, tennis and more",
      "Score from your phone: scan the QR code, no app needed, several phones at once",
      "Or score with the Fire TV remote: Left/Right score, Down undoes, Play/Pause runs the clock",
      "Game clock with tenths, a shot clock and an arena horn",
      "Pickleball 4-2-1 calls, tennis tiebreaks, darts checkout hints, the baseball count and bases",
      "Undo anything; the game survives a restart or a power cut",
      "LED or modern digits in six colours, with your own team names and colours",
      "No account, no ads, no tracking",
    ],
    privacy: "arena-scoreboard",
  },
  "lampside": {
    summary:
      "Going out or on holiday? Your TV makes the house look lived in: TV light, a lamp, shadows of people on the curtain, footsteps, voices and a dog. A new plan every evening, from sunset to bedtime. No Wi-Fi. Pay once.",
    features: [
      "Your TV makes the house look and sound as if somebody is home",
      "Soft TV light that changes like a film, news, sport or a show",
      "Shadows of people, a dog and a cat on the curtain",
      "Footsteps, dishes, voices next door and a barking dog",
      "A new plan every evening, from sunset to bedtime",
      "See tonight and the next six evenings in advance",
      "Quiet hours for the neighbours, and a lamp in the morning",
      "Quick tour: go outside and see what the street sees",
      "Works with the remote alone, no phone or smart plug needed",
      "Private: no Wi-Fi, no camera, no account, no ads. Pay once",
    ],
    privacy: "lampside",
  },
  "albumlatch": {
    summary:
      "Open your photos, videos and music on the TV with the remote, from a USB drive or sent from your phone, and put a PIN on any folder that is not for everyone. No ads, no account, pay once.",
    features: [
      "Photos, videos and music in one simple gallery for the big screen",
      "Put a PIN on any folder, or hide it from Home",
      "Plug in a USB drive: its folders show up by themselves",
      "Send files from your phone by scanning a code, no app needed",
      "Full-screen photos with zoom, turn and slideshow",
      "Videos go on where you left them",
      "Music plays on while you look at your photos",
      "Favourites, and sorting by date or name",
      "Everything works with the Fire TV remote, with a built-in guide",
      "Private: no account, no ads, no uploads. Pay once",
    ],
    privacy: "albumlatch",
  },
  "clatterboard": {
    summary:
      "Turn your TV into an old station board. The flaps turn with a clatter and show the time, your own messages, your plan for today and countdowns. Works with the remote alone, without Wi-Fi. Pay once.",
    features: [
      "A split-flap board for your TV, with turning flaps and their clatter",
      "Write your own messages with the remote, no phone needed",
      "Colored tiles and hearts to draw with, and ready-made messages",
      "Today's plan like a departures board: green, yellow, red",
      "Countdowns to birthdays, trips and holidays in big digits",
      "Big clock and date, and a world clock with 68 cities",
      "Quotes, facts, jokes, a word of the day, the moon and color art",
      "Six boards, three letter sizes, and a sound you can turn off",
      "Night time: dark, silent, only the clock",
      "Private: no Wi-Fi, no account, no ads, no permissions. Pay once",
    ],
    privacy: "clatterboard",
  },
  "fondframe": {
    summary:
      "Turn your TV into a digital photo frame. Play photos from a USB drive, this TV or your phone, with today's memories, the date and place on each photo, and Smart skip for blurry shots and duplicates. No ads, no account, works offline.",
    features: [
      "A digital photo frame for your TV: photos from USB, this TV or your phone",
      "USB drives: every folder becomes an album",
      "Today's memories: On this day and 3 years ago, with title cards",
      "The date and place on every photo, worked out on the TV without internet",
      "Smart skip for blurry shots, duplicates and screenshots, with a restore list",
      "Face-aware slow zoom, portrait pairs, soft blur and gallery mat looks",
      "An album for each part of the day, and holiday albums every year",
      "Clock, night hours and calm sounds: fireplace, rain, ocean, brown noise",
      "Runs from the remote, with a full built-in guide and sample photos",
      "Private: no account, no ads, no cloud. Pay once",
    ],
    privacy: "fondframe",
  },
  "feltclock": {
    summary:
      "A poker tournament clock for your TV: a big countdown for every level, the blinds and antes, breaks with chimes, players left, average stack and payouts. Pick the players, chips and game length and Feltclock builds the blinds. Runs from the remote. No ads, no account, works offline.",
    features: [
      "A big poker tournament clock for your TV, read from across the room",
      "Blinds and antes built from players, chips and game length",
      "Edit any level: blinds, ante, length, or add a level or a break",
      "Chimes for every new level and break, and a one-minute warning",
      "Players left, average stack, rebuys and add-ons",
      "Prize pool and payouts for up to 10 places, in your currency",
      "Runs from the TV remote; dark and light looks with a dimmer",
      "Pay once: no ads, no account, works offline",
    ],
    privacy: "feltclock",
  },
  "camdeck": {
    summary:
      "Watch your CCTV cameras and DVR/NVR recorders live on Fire TV. CamDeck finds the cameras on your Wi-Fi and sets up with the remote. Works with RTSP and ONVIF cameras: Hikvision, Dahua, Reolink, CP Plus, Tapo and more. Not for cloud-only cameras (Ring, Blink, Nest, Arlo). No account, no cloud.",
    features: [
      "Your CCTV cameras and DVR/NVR recorders live on the TV",
      "Finds the cameras on your Wi-Fi, with brand and model",
      "Brand presets for Hikvision, Dahua, Reolink, CP Plus, Tapo and more",
      "All channels of a recorder added in one step",
      "Clear checks and fixes instead of a black screen",
      "1, 4, 9 or 16 cameras at once; sharp stream in full screen",
      "Set up with the remote; a phone is optional",
      "No account, no cloud, no ads: pay once",
    ],
    privacy: "camdeck",
  },
  "sightboard": {
    summary:
      "Turn a TV, Fire tablet or phone into an eye chart sized for your screen and your distance, so 20/20 on the screen matches a printed chart. Letters, Tumbling E, Landolt C, HOTV and pictures, plus red-green, clock dial, Amsler grid and contrast tests. Use your phone as the remote. For screening and practice. Pay once.",
    features: [
      "An eye chart sized for your screen and distance: 20/20 means 20/20",
      "Letters, plus Tumbling E, Landolt C, HOTV and pictures for children",
      "Red-green, clock dial, Amsler grid and contrast tests",
      "Exact sizes: pick your TV size or match a bank card on the screen",
      "Your phone as the remote, with the answers on it",
      "Mirror mode, 20/20, 6/6, decimal or logMAR, 24 languages",
      "For screening and practice. No account, no ads, pay once",
    ],
    privacy: "sightboard",
  },
  "screenwise": {
    summary:
      "A daily TV time limit for kids on Fire TV that works with YouTube, Netflix, games and every other app. Set minutes for school days and weekends. Warnings come 10 and 2 minutes before the end, then Screenwise pauses the show and puts up a friendly \"TV time is over\" screen. Give extra time or lock the TV with a secret arrow code on the remote, or from your phone.",
    features: [
      "Daily TV time limit for kids in every app: YouTube, Netflix, games and more",
      "Different minutes for school days and weekends, plus allowed TV hours",
      "Warnings 10 and 2 minutes before the end, with an optional soft chime",
      "Pauses the show when time is up and shows a friendly \"TV time is over\" screen",
      "Secret parent code of four arrow presses on the remote",
      "Give 15, 30 or 60 more minutes, a no-limit day or lock the TV, also from your phone",
      "Week view of minutes watched; no account, no ads, pay once",
    ],
    privacy: "screenwise",
  },
  "recview": {
    summary:
      "See every camera of your NVR or DVR recorder on the TV, live and recorded. Type the recorder's IP address and login once and all its channels appear: 1, 4, 9 or 16 at once, full screen, and playback of any time in the last week. Works with Hikvision, Dahua, Uniview, Reolink and other RTSP recorders. No account, no cloud.",
    features: [
      "See every camera of your NVR or DVR on the TV: 1, 4, 9 or 16 at once",
      "Type the recorder's IP and login once; Find cameras counts the channels",
      "Play back recordings from any time in the last week, right on the TV",
      "Works with Hikvision, Dahua, Uniview, Reolink and other RTSP recorders",
      "Set up from your phone: scan the code, type the address and password",
      "Tour mode, camera names, night dimming, opens on the wall at start-up",
      "No account, no cloud, no ads; passwords encrypted on the device",
    ],
    privacy: "recview",
  },
  "reelnook": {
    summary:
      "Play the films, shows, music and photos on your Windows PC, Mac or NAS on your TV. Shared folders and Plex/Jellyfin (DLNA) servers, MKV and 4K, subtitles, resume and next episode. No account, no ads.",
    features: [
      "Plays films, shows, music and photos from shared folders on a Windows PC, Mac or NAS (SMB 2/3)",
      "Finds Plex, Jellyfin, Emby and other DLNA media servers on your network by itself",
      "MKV, MP4, AVI and more up to 4K, with audio track and subtitle choice (SRT, ASS, VTT and built-in)",
      "Continue watching, resume or start over, and the next episode plays by itself",
      "Made for the Fire TV remote: skip with Left/Right, add a computer with the remote or from your phone",
      "Built-in sample films and a how-to guide, so it works from the first minute",
      "No account, no ads, no cloud: pay once, your files never leave your home",
    ],
    privacy: "reelnook",
  },
  "merrycall": {
    summary:
      "Picture bingo for the whole family on your Fire TV. The TV calls Christmas, winter or New Year pictures one at a time with a bell; players scan the code on the screen and get their own card on their phone, or you print cards. Tap BINGO! on the phone and the TV checks the card. No app and no account for players.",
    features: [
      "Picture bingo on your Fire TV for Christmas, winter and New Year's Eve",
      "Players scan a QR code and play on their own phone: no app, no account",
      "Tap BINGO! on the phone and the TV checks the card and shows the winner",
      "Print up to 100 numbered cards; the TV checks any card by its number",
      "3 x 3, 4 x 4 or 5 x 5 cards; win with a line, four corners or a full card",
      "Call with the remote, or let the TV call a picture every few seconds",
      "Stays on your Wi-Fi: no cloud, no ads, pay once",
    ],
    privacy: "merrycall",
  },
  "dialglow": {
    summary:
      "50,000+ live radio stations on your TV: every genre, every country. A calm full-screen player that keeps the TV awake, with favourites and a sleep timer. No sign-up, no ads.",
    features: [
      "50,000+ live radio stations from around the world, by genre, country or name",
      "A calm full-screen Now Playing screen with the song title, station logo and a big clock",
      "Keeps the TV awake while music plays: no screensaver, no return to the home screen",
      "Favourites, recently played, and autoplay of your last station when the app opens",
      "Sleep timer (15 minutes to 3 hours) that fades the music out softly",
      "Made for the Fire TV remote, with its own on-screen keyboard and Play/Pause, Next and Previous keys",
      "No account, no ads, no tracking: pay once",
    ],
    privacy: "dialglow",
  },
  "drift-off-pro": {
    summary:
      "Fall asleep to your show without it playing all night. Turn on Every night and a sleep timer starts by itself when your show plays, or pick a time yourself. When the time is up, the volume fades, the show pauses and the TV says goodnight. Mix two of 10 calm sleep sounds, see your nights, and set a kids' bedtime lock. No ads, no account, no internet.",
    features: [
      "Every night: a sleep timer starts by itself when your show plays, in the hours you choose",
      "Or pick a time yourself, from 15 minutes to 8 hours, in two clicks of the remote",
      "When time is up the volume fades, your show pauses and the TV says goodnight",
      "Still awake? Press OK for 15 more minutes",
      "10 calm sleep sounds, and mix two of them, like rain with a fan",
      "See your nights: when your TV went off, and your weekly average",
      "Night clock and a kids' bedtime lock with a grown-up code; no ads, no account, no internet",
    ],
    privacy: "driftoffpro",
  },
  "yuleglow": {
    summary:
      "A crackling Christmas fireplace for your TV, with falling snow, carols and a countdown to Christmas or New Year that ends in fireworks at midnight. No internet, no ads, pay once.",
    features: [
      "A crackling Christmas fireplace for your TV: 4 fires to choose from",
      "Real wood fire sound and soft Christmas carols, each on or off",
      "Countdown to Christmas or New Year over the fire, in any corner",
      "New Year's Eve: the final ten seconds full screen, then fireworks at midnight",
      "Gentle falling snow, on or off",
      "Sleep timer, brightness and an optional clock",
      "Made for the Fire TV remote; works by touch on tablets",
      "No internet, no ads, no account, pay once",
    ],
    privacy: "yuleglow",
  },
  "nightcap": {
    summary:
      "Fall asleep to your show without it playing all night. Pick a time and go back to your show: when the time is up, the volume fades, the show pauses and the TV says goodnight. 10 calm sleep sounds, a night clock and a kids' bedtime lock. No ads, no account, no internet.",
    features: [
      "Sleep timer for Fire TV from 15 minutes to 8 hours, started in two clicks of the remote",
      "When time is up the volume fades, your show pauses and the TV says goodnight",
      "Still awake? Press OK for 15 more minutes",
      "10 calm sleep sounds: real recordings of rain, ocean, storm, stream, fire and a spring night, plus fan and noise",
      "A big, dim night clock in amber, red or white",
      "Nightly bedtime for kids' TVs with a lock until morning and a grown-up code",
      "No ads, no account, no internet permission",
    ],
    privacy: "nightcap",
  },
  "hallcall": {
    summary:
      "Turn your TV into a bingo caller: big balls and a full board the whole room can see, and every number read out in a real caller's voice. 75-ball and 90-ball with 7 patterns and the classic calls, automatic caller, check-a-card. No ads, no in-app purchases, works offline.",
    features: [
      "Every ball read out in a real recorded caller's voice",
      "Big ball and full board, clear from the back of the hall",
      "75-ball with 7 patterns, 90-ball with one line, two lines, full house",
      "Classic 90-ball calls: \"Two little ducks, 22\", \"Legs eleven\" and more",
      "Automatic caller every 5 to 30 seconds, undo and repeat",
      "Check a winning card in seconds: green if called, red if not",
      "Works with the Fire TV remote; the game survives a power cut",
      "No ads, no account, no internet needed",
    ],
    privacy: "hallcall",
  },
  "homeboard-tv": {
    summary:
      "Turn your TV into a home dashboard: a big clock and date over 10 beautiful wallpapers, a calendar, timer, stopwatch, notes and reminders that pop up on screen. Add things from your phone. No ads, no account, pay once.",
    features: [
      "A big clock and date over 10 beautiful wallpapers, or your own photos",
      "Month calendar with repeating events, readable from the sofa",
      "Kitchen timer with presets and a chime, plus a stopwatch with laps",
      "Reminders that pop up on the TV with a soft chime, with Snooze",
      "Notes for the family; pin one to the home screen",
      "Type notes and events or send photos from your phone over Wi-Fi",
      "Night mode, calm clock and burn-in care for an always-on screen",
      "No account, no ads, works offline, pay once",
    ],
    privacy: "homeboard",
  },
  "alif-bay": {
    summary:
      "Learn the 28 letters of the Arabic alphabet, the Quranic script, with big letters, tap-to-hear sounds, a picture word for every letter and a matching game. For young children on Fire tablets. No ads, no internet, no in-app purchases.",
    features: [
      "All 28 letters of the Arabic alphabet, in qaida order",
      "A picture word for every letter, in Arabic, English and Urdu",
      "Start, middle and end forms, shown right to left",
      "A ten-question matching game with stars",
      "Works fully offline, with no ads and no in-app purchases",
    ],
    privacy: "alif-bay",
  },
  "crayon-trail": {
    summary:
      "Children learn to write the alphabet by tracing big letters with a crayon. Numbered starts and arrows show the right stroke order for A to Z, a to z and 0 to 9, and every finished letter earns stars and confetti. No ads, no account, no internet.",
    features: [
      "Trace capitals A-Z, small letters a-z and numbers 0-9 with a crayon",
      "Numbered starting dots and arrows teach the right stroke order",
      "Real writing lines so small letters sit in the right place",
      "Up to 3 stars per letter, confetti and happy sounds",
      "8 crayon colours, and crayons on either side for left-handed children",
      "Grown-up settings behind a times-table question. No ads, no account, no internet",
    ],
    privacy: "crayontrail",
  },
  "little-learners": {
    summary:
      "English, Urdu and math for ages 3 to 7 in one app. 45 levels and 98 activities, from ABC and Alif Baa to reading words, adding and telling the time, plus a games corner. Every line is spoken and shown as text. Pay once: no ads, nothing to buy, works offline.",
    features: [
      "English, Urdu and math in one app: 45 levels, 98 activities",
      "Learn all the Urdu letters, letter shapes, joining and reading",
      "ABC, tracing, phonics, rhymes, reading and spelling in English",
      "Counting, shapes, patterns, adding, taking away, time and more",
      "Every instruction spoken and shown as a subtitle, tap to repeat",
      "Games corner: drawing, xylophone, bubbles, memory, peekaboo, jigsaw",
      "Stars, stickers, certificates and 10 funny monster avatars",
      "Parents' progress report, up to 6 children, daily time limit",
      "Works on Fire tablets and Fire TV (remote supported)",
      "Pay once: no ads, no in-app purchases, works offline",
    ],
    privacy: "little-learners",
  },
  "my-drawing": {
    summary:
      "Draw with crayons, markers and spray paint, or tap to fill 24 coloring pages. Every picture is saved in My Gallery. No ads, no in-app purchases, works offline.",
    features: [
      "Draw with crayon, marker or spray paint in 3 sizes and 12 colors",
      "24 coloring pages with tap-to-fill that stays inside the lines",
      "Undo, eraser and clear, so mistakes are never a problem",
      "My Gallery saves every picture; open one and keep drawing",
      "Pictures are kept automatically, even if the app is closed",
      "Grown-ups gate in front of sharing, rating and store links",
      "Pay once: no ads, no in-app purchases, no internet needed",
    ],
    privacy: "my-drawing",
  },
  "chompy-fish": {
    summary:
      "Swim, chomp and grow! Eat the little fish, dodge the big hungry ones and become the biggest fish in the sea. 60 levels in 6 ocean worlds, 6 giant bosses, power-ups and 12 fish friends. Made for kids: no ads, no in-app purchases, plays offline.",
    features: [
      "Eat little fish, grow big, and become the biggest fish in the sea: easy for kids to play, hard to put down",
      "60 levels in 6 ocean worlds, with feeding frenzies, pearl hunts and 6 giant boss battles",
      "Power-ups (MEGA, magnet, speed, shield) and 12 fish friends to unlock with pearls",
      "Gentle mode for little ones, a voice that reads every goal, and Fire TV remote support",
      "Pay once: no ads, no in-app purchases, no data collected, plays offline",
    ],
    privacy: "chompy-fish",
  },
  "starbright-kids": {
    summary:
      "Letters, reading and math for ages 2 to 7, with a friendly voice for every step. 36 lessons and 74 activities in three worlds, from animal sounds and colors to reading sentences, adding and telling time. Pay once: no ads, no in-app purchases, no subscription, works offline.",
    features: [
      "36 lessons and 74 activities for ages 2 to 7: toddler games, English and math",
      "Every instruction is spoken in a friendly voice and shown as text, so pre-readers play alone",
      "From ABC, tracing and sight words to reading sentences; from counting to time and fractions",
      "Stars, stickers, certificates and 11 animal friends to unlock; kind feedback, no game over",
      "Pay once: no ads, no in-app purchases, no subscription; plays offline on Fire tablets (touch) and Fire TV (remote)",
    ],
    privacy: "starbright-kids",
  },
  "splash-pals": {
    summary:
      "Tap to color 20 cute pictures with glitter and rainbow magic, earn stars for animal pals, and turn your child's own drawing into a page. No ads, no in-app purchases.",
    features: [
      "20 cute pictures to color: unicorn, dino, kitty, puppy, dragon, castle, rocket and more",
      "Tap to fill, plus glitter, rainbow, hearts, stars, stripes and dots magic fills",
      "Markers and crayons stay inside the lines, so pictures always look neat",
      "Magic Camera turns your child's own drawing into a coloring page",
      "Earn stars for every picture and collect 16 cute animal pals",
      "Printable Super Artist certificate and an art wall for every finished picture",
      "Little hands mode for ages 2 to 4, and work is saved automatically",
      "Pay once: no ads, no in-app purchases, no internet needed",
    ],
    privacy: "splash-pals",
  },
  "walnut-chess": {
    summary:
      "Chess made for Fire TV and Fire tablets. Play the computer on 10 levels, solve 6,583 real puzzles, review your games move by move, or play a friend on one screen. Learn the rules step by step. Pay once: no ads, nothing to buy, fully offline.",
    features: [
      "Play the computer on 10 levels, from Newcomer to Grandmaster, with hints and takebacks",
      "6,583 real puzzles: rated puzzles, 27 themed collections, a Daily Puzzle and Puzzle Rush",
      "Game review marks every mistake and blunder and shows the better move",
      "Plays with the Fire TV remote or by touch on Fire tablets; two players on one screen",
      "Pay once: no ads, no in-app purchases, works fully offline",
    ],
  },
  "jade-mahjong": {
    summary:
      "Classic Mahjong Solitaire for Fire TV and Fire tablets. Match free pairs of tiles to clear 63 beautiful boards, from the famous Turtle to the Dragon and the Butterfly. Every deal can be won, and it plays fully offline. Pay once: no ads, no in-app purchases.",
    features: [
      "63 classic boards, and every deal can be won",
      "Plays with the Fire TV remote or by touch on Fire tablets",
      "Daily Challenge, 189 stars to earn and best times to beat",
      "Hint, Undo and Shuffle: relax and play at your own pace",
      "Pay once: no ads, no in-app purchases, works fully offline",
    ],
    privacy: "jade-mahjong",
  },
  "word-search-treasury": {
    summary:
      "480 relaxing word search puzzles in 30 themes, from Animals and Ocean Life to Outer Space and Bakery, in big, clear letters. Every grid also hides a mystery word for a third star, and there's a new Daily Puzzle every day. Play with your Fire TV remote or by touch on Fire tablets. Pay once: no ads, no in-app purchases, and it plays fully offline.",
    features: [
      "480 word search puzzles in 30 themes, over 2,000 words",
      "Big, clear letters on an easy-on-the-eyes paper page",
      "Easy 8×8 to Expert 14×14, and every puzzle is open from the start",
      "A hidden mystery word in every grid for a third star",
      "A new Daily Puzzle every day with a streak to keep",
      "Quick Play: a fresh puzzle from a surprise theme any time",
      "Plays with the Fire TV remote or by touch on Fire tablets",
      "Free hints earned by playing, never sold",
      "Pay once: no ads, no in-app purchases, fully offline",
    ],
    privacy: "word-search-treasury",
  },
  "masterpiece-jigsaw": {
    summary:
      "214 beautiful jigsaw puzzles for Fire TV and Fire tablets: Van Gogh, Hokusai, Monet and other great masters, plus stunning national park and NASA photographs. Real jigsaw pieces, 12 to 216 per puzzle. Pay once: everything unlocked, no ads, fully offline.",
    features: [
      "214 jigsaw puzzles: great masterpieces plus national park and NASA photographs",
      "Real round-tab jigsaw pieces, from 12 to 216 per puzzle",
      "Hints, edge sorting, ghost picture and peek, with every puzzle saved as you go",
      "Plays with the Fire TV remote or by touch; gallery slideshow turns your TV into art",
      "Pay once: everything unlocked, no ads, works fully offline",
    ],
    privacy: "masterpiece-jigsaw",
  },
  "jewel-caravan": {
    summary:
      "Swap and match glowing gems across 150 levels on a journey along the Silk Road. Set off cascades, make Line gems, Bombs and the Caravan Star, break crates, free chained gems and bring the treasure down. Play with your Fire TV remote or by touch on Fire tablets. Pay once: no ads, no lives, no in-app purchases, and it plays fully offline.",
    features: [
      "150 levels across six lands of the Silk Road",
      "Line gems, Bombs, the Caravan Star and giant special-gem combos",
      "Sand, crates, chained gems and treasure chests to master",
      "A new Daily Puzzle every day with a streak to keep",
      "Zen Garden: relax with no moves limit and no goals",
      "Plays with the Fire TV remote or by touch on Fire tablets",
      "Every level play-tested to be fair and winnable",
      "No lives, no waiting: boosters are earned, never sold",
      "Pay once: no ads, no in-app purchases, fully offline",
    ],
    privacy: "jewel-caravan",
  },
  "chimes": {
    summary:
      "Classic mahjong solitaire with a calm cherry-blossom look: match free pairs of tiles and clear the board. 120 levels on 24 boards in four difficulties, from relaxing Easy to the 144-tile Turtle. A new Daily Challenge every day, 22 achievements, themes and stars to earn. Every board can be won. Plays fully offline, no ads.",
    features: [
      "Classic mahjong solitaire: match free pairs of tiles and clear the board",
      "120 levels on 24 boards in 4 difficulties, up to the classic 144-tile Turtle",
      "Every board can be won, with Hint, Shuffle and Undo when you're stuck",
      "A new Daily Challenge every day, 22 achievements, stats and your top 10 scores",
      "Earn coins for 5 tile colours and 4 scenes; nothing to buy",
      "Plays with the Fire TV remote or by touch; 24 languages",
      "Fully offline. No ads, no account, no in-app purchases",
    ],
    privacy: "chimes",
  },
  "royal-chess-3d": {
    summary:
      "A 3D chess game for Fire tablets: play the computer on five difficulty levels, from Novice to Master, or play a friend on the same tablet.",
    features: [
      "Five difficulty levels, from Novice to Master",
      "Two players on the same tablet",
      "Leave a game and continue it later",
      "Statistics with your wins, losses, draws and winning streaks",
      "Plays fully offline and asks for no permissions",
      "No ads, no account, no in-app purchases",
    ],
    privacy: "royal-chess-3d",
  },
  "topple-cannon": {
    summary:
      "Tap to fire the cannon and knock every crate off the platform! Real 3D physics, TNT barrels, shattering bottles and super shots across 120 levels in 6 worlds. Fun for kids and grown-ups: no ads, no in-app purchases, plays offline.",
    features: [
      "Tap to fire and knock every crate off the platform, with real 3D physics in every shot",
      "120 levels in 6 worlds, with TNT chain reactions, shattering bottles, moving platforms and low gravity on the Moon",
      "Super shots (Mega Ball, Triple Shot, Rapid Fire, Bomb Ball), 6 cannons and 8 balls to unlock with coins",
      "Easy mode with unlimited balls for little ones, 3-star challenges for grown-ups, Fire TV remote support",
      "Pay once: no ads, no in-app purchases, no data collected, plays offline",
    ],
    privacy: "topple-cannon",
  },
  "jelly-jewels": {
    summary:
      "Swap and match glossy jewels across 200 levels in 10 sparkling worlds! Line up 4 for a Line jewel, an L or T for a Bomb, a square for a Comet and 5 for a Prism, then swap two specials together for giant combos. Clear jelly, break chains, crack rocks, bring the crowns down and stop the goo. Finish with moves to spare for a Jewel Rush! Play with your Fire TV remote or by touch on Fire tablets. Pay once: no ads, no lives, no in-app purchases, and it plays fully offline.",
    features: [
      "200 levels across 10 sparkling worlds",
      "Line jewels, Bombs, Comets, Prisms and giant special-jewel combos",
      "Jelly, chains, rocks, crowns, goo and timer jewels to master",
      "Boards in every shape: hearts, diamonds, castles and more",
      "Jewel Rush finale: leftover moves turn into points",
      "Plays with the Fire TV remote or by touch on Fire tablets",
      "Every level play-tested to be fair and winnable",
      "Helpers and coins earned by playing, plus a daily gift",
      "No lives, no waiting, no ads, no in-app purchases",
      "Plays fully offline - nothing collected",
    ],
    privacy: "jelly-jewels",
  },
  "starblaze": {
    summary:
      "Blast through the galaxy in a bright arcade space shooter! Your guns fire by themselves: just fly, dodge and destroy. 48 missions in 6 sectors, 6 giant bosses, 6 starfighters to unlock and an Endless mode. No ads, no in-app purchases, plays offline.",
    features: [
      "Bright arcade space shooting: the guns fire by themselves, so you just fly, dodge and blast",
      "48 missions in 6 sectors, with asteroid storms, minefields, bonus crystal runs and 6 giant boss battles",
      "Spread shot, laser and homing missiles, wingmen, shields and Nova Bombs",
      "6 starfighters and 5 upgrades to unlock with crystals, plus an Endless mode with a best score",
      "Plays great with the Fire TV remote or touch. No ads, no in-app purchases, plays offline",
    ],
    privacy: "starblaze",
  },
  "fib-party": {
    summary:
      "Fib Party is a bluffing and trivia game for a party.",
    features: [
    ],
  },
  "timber-blocks": {
    summary:
      "A calm wooden block puzzle for Fire TV and Fire tablets. Fit pieces on a 9 x 9 board and clear rows, columns and squares. Classic, 60 Adventure levels, a Daily Puzzle and a relaxing Zen mode. Pay once: no ads, nothing to buy, fully offline.",
    features: [
      "Calm wooden block puzzle: fill rows, columns and 3 x 3 squares on a 9 x 9 board",
      "Four modes: endless Classic, 60 Adventure levels, a Daily Puzzle and no-pressure Zen",
      "Boosters are earned in play, never sold; the Hint is free and unlimited",
      "Plays with the Fire TV remote or by touch on Fire tablets",
      "Pay once: no ads, no in-app purchases, works fully offline",
    ],
    privacy: "timber-blocks",
  },
  "iron-arena-3d": {
    summary:
      "Fight robot armies in a 3D arena shooter. 1000 levels, 20 arenas, 20 special powers, 8 weapons and giant boss fights. Plays fully offline, with no ads.",
    features: [
      "Fast 3D first-person robot shooter: 1000 levels across 20 different arenas",
      "20 special powers, from Black Hole and Time Freeze to Nuke and God Mode",
      "8 weapons plus grenades, giant boss fights and rewards every 10 levels",
      "Touch controls with AUTO FIRE / AUTO FIGHT modes, and controller support",
      "Fully offline: no ads, no in-app purchases, no data collected",
    ],
    privacy: "iron-arena",
  },
  "glowscope": {
    summary:
      "Draw one line and watch it bloom into a glowing kaleidoscope. Mirror drawing up to 16 ways, Rainbow and Glow pens, and a canvas that floats over any app on your screen, with a laser pen, shapes, text and photos. Every drawing saves itself.",
    features: [
      "Magic kaleidoscope: one tap turns your lines into a glowing rainbow mandala",
      "Mirror drawing: left-right, 4 ways, or a kaleidoscope of 6 to 16 copies",
      "Draw over any app on your screen, then switch to Touch to use it while your marks stay",
      "Laser pen that fades by itself - great for showing and teaching",
      "Rainbow, Glow, Pen, Marker, Highlighter and Dashed brushes, plus any colour",
      "Shapes, text in five fonts and photos - move, resize, turn and copy",
      "Every drawing saves itself in My drawings",
      "Save as PNG with or without paper, or share in one tap",
      "Tablet and phone layouts, four colour themes, 21 languages",
      "No account, no ads, no in-app purchases, no internet permission",
    ],
    privacy: "glowscope",
  },
  "tilevoice-aac": {
    summary:
      "A talking picture board (AAC) for children and adults who can't speak, or find speaking hard. Tap pictures to build a sentence and Tilevoice says it out loud. 400 starter words in 16 folders, colour-coded the way speech therapists teach, your own photos and recorded voices, a keyboard, and 17 languages. No ads, no account, no internet.",
    features: [
      "Tap pictures to build a sentence, and Tilevoice says it out loud",
      "400 starter words: 32 core words and 16 folders, ready on day one",
      "Colour-coded with the Fitzgerald Key that speech therapists use",
      "Your own photos and a family member's recorded voice on any tile",
      "Keyboard with word suggestions and saved phrases for people who can spell",
      "Hold-to-choose and ignore-repeated-taps for hands that shake or tap by mistake",
      "17 languages for every screen and all the starter words, right to left for Arabic and Urdu",
      "Settings behind a grown-ups sum. No ads, no account, no internet, no subscription",
    ],
    privacy: "tilevoice",
  },
  "clayframe": {
    summary:
      "Make stop motion movies with your toys: snap a picture, move your model, snap again. Ghost pictures, titles, music, sound effects, green screen and video export. No ads.",
    features: [
      "Stop motion camera with ghost pictures (onion skin) of up to 3 earlier pictures, grid and light lock",
      "Timer and time-lapse; take pictures with the volume keys or a Bluetooth selfie remote",
      "Timeline editor: copy, move, hold, reverse, bounce and undo",
      "Title cards in 6 styles, 7 music tracks, 24 sound effects and voiceover",
      "10 movie looks, including Silent film, Noir and Retro",
      "Green screen with 8 backgrounds or your own photo",
      "Export as MP4 video with sound or a looping GIF",
      "Pay once: no ads, no in-app purchases, no account, works offline",
    ],
    privacy: "clayframe",
  },
  "voice-studio": {
    summary:
      "Record your voice, or open any audio file, and turn it into 28 voices: a natural male or female voice, a child, a giant, a robot, a ghost, a choir, a cave, a stadium announcer, a walkie-talkie and more. Mix your own voice with simple sliders, clean up background noise, then save or share the clip. Everything happens on your tablet, with no ads, no account and no internet.",
    features: [
      "28 voices: natural male and female, characters, places and effects",
      "Natural-sounding voices that change pitch and voice size separately",
      "Create and save your own voices with simple sliders",
      "Background noise clean-up and automatic level matching",
      "Open any audio file and apply a voice to it",
      "Save, rename, share, or copy clips to the Music folder",
      "Live headphone preview while you speak",
      "Works fully offline: no ads, no account, no in-app purchases",
    ],
    privacy: "voice-studio",
  },
  "talkbloom-aac": {
    summary:
      "A talking picture board (AAC) for anyone who can't speak. Tap pictures to build a sentence and Talkbloom says it out loud, in the tablet's voice or a family member's recorded voice. 373 words, 24 languages. No ads, no account, works offline.",
    features: [
      "Tap pictures to build a sentence, and Talkbloom says it out loud",
      "373 starter words in 16 folders, colour-coded the way therapists teach",
      "Record a family member's voice for any tile or phrase",
      "Make recordings younger or deeper; voice styles for the tablet's voice",
      "Type to talk with suggestions that learn your words",
      "Saved phrases, History, a big Show screen and an attention bell",
      "Hold to choose, ignore repeated taps and switch scanning",
      "24 languages for every screen and word; no ads, no account, offline",
    ],
    privacy: "talkbloom",
  },
  "markleaf": {
    summary:
      "Fill in, sign and mark up any PDF on your Fire tablet: type in the blanks, add your saved signature with one tap, highlight, draw and add notes, then save a copy or share it. No account, no ads, no subscription, works offline.",
    features: [
      "Fill in forms: type in the blanks and tick the boxes",
      "Draw your signature once, then add it to any PDF with one tap",
      "Highlight in 5 colours, draw with a pen in 6 colours and 3 sizes",
      "Undo, redo, eraser and zoom to sign exactly on the line",
      "Save a copy with your marks, or share it by email",
      "Stylus-only mode for the Fire Max 11 pen",
      "No account, no internet: your PDFs stay on your tablet",
    ],
    privacy: "markleaf",
  },
  "hearth": {
    summary:
      "Every recipe you love, in one warm place on your Fire tablet. Save recipes from any website in one tap and leave the ads and life stories behind, or type in family favourites with your own photos. Scale any recipe to the servings you need and switch between US cups and metric. Plan the week's meals, turn the plan into a shopping list that sorts itself by aisle, then cook with a big, clear cook mode that keeps the screen on and starts timers with a tap. Comes with 24 photographed recipes to get you started. No account, no ads, no subscription.",
    features: [
      "Save recipes from any website in one tap, without the ads and life stories",
      "Add your own recipes with photos from the camera or gallery",
      "Scale servings and switch between US cups and metric, including oven temperatures",
      "Cook mode: big steps, screen stays on, one-tap timers from the recipe text",
      "Weekly meal planner with breakfast, lunch, dinner and snacks",
      "Shopping list grouped by aisle, with amounts added up across recipes",
      "24 photographed starter recipes included",
      "Search by ingredient, favourites, ratings and \"30 minutes or less\" filter",
      "Private: no account, no ads, no tracking; backup and restore to one file",
      "Pay once: no subscription and no in-app purchases",
    ],
    privacy: "hearth",
  },
  "noorvia": {
    summary:
      "The Holy Quran with Urdu and English, 36,000+ hadith, prayer times, Qibla, Hijri calendar, duas and daily habits. Works without internet. No ads. Phones, tablets and Fire TV.",
    features: [
      "The Holy Quran: 114 surahs in the Uthmani script with Urdu (Kanz-ul-Iman and more) and English",
      "More than 36,000 hadith from Bukhari, Muslim and 8 more books, in Arabic, English and Urdu",
      "Recitation by 10 Qaris: stream, or download a surah and listen offline",
      "Prayer times for 34,000+ cities, Qibla, Hijri calendar, duas, 99 Names and tasbeeh",
      "Works without internet, no ads, accounts and progress stay on your device",
    ],
    privacy: "noorvia",
  },
  "daywise": {
    summary:
      "Daywise turns your Fire tablet or Fire TV into a big, calm day clock for seniors and anyone who loses track of the days: the weekday, morning or afternoon, the time and the date in huge words. Gentle spoken reminders for pills, meals and water with a big Done button, a dim night mode, family notes, and settings only the family can reach. 24 languages. No ads.",
    features: [
      "A big day clock: the weekday, morning or afternoon, the time and the date in huge words",
      "Gentle reminders for pills, meals and water: a soft chime, spoken aloud, and a big Done button",
      "Asks again every 10 minutes until Done is pressed, up to 3 times",
      "Calm night mode: a very dim screen that says it's night time",
      "A note from the family under the date, and today's reminders at a glance",
      "Tap to hear the time; optional hourly announcement",
      "Settings behind a long press and an optional PIN; lock the screen to the clock",
      "Fire tablets and Fire TV, 24 languages, no ads, no account, no permissions",
    ],
    privacy: "daywise",
  },
  "button-rescue": {
    summary:
      "Power button or volume buttons broken or hard to press? Button Rescue puts them on your screen: open the power menu to power off or restart, lock the screen, and turn the volume up or down, from the app, a floating button over every app, shortcuts and quick-settings tiles. Shake to wake turns the screen back on. 17 languages, no ads, no account, no internet.",
    features: [
      "Power off or restart without the power button: opens your tablet's own power menu",
      "Lock the screen with one tap, and shake the tablet to turn the screen back on",
      "Volume up, down and mute, plus sliders for media, notifications and alarms",
      "A floating button over every app, with power, lock, volume and screenshot",
      "Home-screen shortcuts and quick-settings tiles for Lock, Power and Volume",
      "Drag it anywhere; choose its size, see-through look and the buttons in its menu",
      "Private: reads nothing on your screen and has no internet permission",
      "17 languages, light and dark. No ads, no account, no subscription",
    ],
    privacy: "buttonrescue",
  },
  "stagelight": {
    summary:
      "Turn your Fire tablet into a music stand. Read your sheet music full screen and turn pages with a tap, a swipe or a Bluetooth pedal. Build setlists for gigs and services, write fingerings on the page, crop margins for bigger notes, and play in night mode. Metronome built in. No ads, works offline.",
    features: [
      "Your sheet music full screen: PDFs and photos of paper pages, two pages side by side when held sideways",
      "Turn pages with a tap, a swipe or a Bluetooth page-turner pedal, without stopping",
      "Half-page turns show the top of the next page while you finish the last line",
      "Setlists for gigs and services: the next piece opens by itself",
      "Write on your music with pens and highlighters; eraser and undo",
      "Crop margins for bigger notes; night mode and warm paper for any stage",
      "Built-in metronome with tap tempo; bookmarks for fake books and long scores",
      "No ads, no account, no permissions; back up and restore your whole library",
    ],
    privacy: "stagelight",
  },
  "lobbylog": {
    summary:
      "Turn a Fire tablet into a front-desk kiosk. Visitors sign in and out by themselves, take a number for the waitlist, or rate their visit. Staff see who is on site, call the next party with a chime and export everything to Excel. Private: no account, no internet, every record stays on your tablet.",
    features: [
      "Visitors sign in and out on your Fire tablet by themselves: no paper sheet, no pen",
      "Ask what you need: phone, company, who they're visiting, reason, your own questions, an agreement and a signature",
      "Private: visitors never see anyone else's details; staff records are behind a PIN",
      "Waitlist with numbers, wait estimates and a \"Now serving\" screen; call the next party with a chime",
      "Customer feedback with five faces and comments, and the results day by day",
      "See who is on site right now, sign everyone out after a fire drill, export to Excel (CSV)",
      "Kiosk lock, full screen, auto return to the welcome screen, closing-time sign-out",
      "Your name, logo and colours. No ads, no account, no internet, no subscription",
    ],
    privacy: "lobbylog",
  },
  "hush-diary": {
    summary:
      "A private diary with a lock, made for Fire tablets. Write about your day, add photos, track your mood and see your month in colour. Your diary is locked with a PIN or password and encrypted on your tablet, with a recovery code so you are never locked out. Over 100 writing prompts, insights, PDF export and backups. No ads, no account, no internet.",
    features: [
      "Diary with a lock: PIN or password, with entries and photos encrypted on your tablet",
      "A recovery code gets you back in if you forget your PIN, so you are never locked out",
      "Track your mood, the weather and what you did each day, and add up to 12 photos per entry",
      "Calendar coloured by mood, writing streaks, mood charts and a year in pixels",
      "Discover which activities lift your mood the most",
      "Over 100 writing prompts, search, tags, favourites and On This Day memories",
      "Password-protected backups with photos, PDF and text export, and a daily reminder",
      "No ads, no account and no internet permission: your diary never leaves your tablet",
    ],
    privacy: "hush-diary",
  },
  "brisk": {
    summary:
      "Scan QR codes and barcodes in a blink, and see exactly what they hold: links, Wi-Fi, contacts, events, places and payments, each with the right button. Brisk warns you about risky links before you open them, and makes beautiful QR codes of your own, with colours, logos and a \"Scan me\" frame. No ads, works offline.",
    features: [
      "Scans QR codes and barcodes instantly, even small, tilted or inverted ones, and pictures from your gallery",
      "Explains every code in plain words, with the right button: open, connect to Wi-Fi, save a contact, add an event",
      "Warns you about risky links: insecure pages, hidden addresses, look-alike letters and app downloads",
      "Makes QR codes for links, Wi-Fi, contacts, messages, events and places, with a live preview",
      "Style codes with colours, gradients, dot patterns, round corners, a logo and a \"Scan me\" frame",
      "Show a code full screen so guests can scan your Wi-Fi off your Fire tablet",
      "History with search, stars, filters and spreadsheet export; batch scanning mode",
      "No ads, no account, no internet permission",
    ],
    privacy: "brisk",
  },
  "lumen-calculator": {
    summary:
      "A calculator that shows the answer as you type, with scientific keys, graphs, unit converters, a programmer mode and everyday tools in one app.",
    features: [
      "Answers as you type",
      "Scientific keys with exact results",
      "Graphs of up to 5 functions, with trace and zoom",
      "18 unit converters",
      "Programmer mode",
      "15 everyday tools, with loan and EMI year by year and savings growth",
      "Six themes",
    ],
    privacy: "lumen",
  },
  "cubit-3d": {
    summary:
      "See your project in 3D and know exactly what to order. Cubit 3D works out the volume, weight, bags and cost of concrete, gravel, sand and soil, and how much is in any tank. Slabs, posts, steps, piles, trenches, heating oil tanks, pools and more. Metric or imperial, offline, no ads.",
    features: [
      "Live 3D model with dimension arrows: see exactly what you are measuring",
      "14 shapes: slabs, posts, pipes, piles, planters, spheres, pyramids, ramps, trenches, stairs and 4 kinds of tank",
      "Volume, weight, bags and cost for 17 materials, with extra for waste and a quantity",
      "Tank contents from a dipstick reading: litres, gallons, space left, cost to fill up",
      "Metric or imperial, 15 currencies, 5 languages. No ads, works offline",
    ],
    privacy: "cubit-3d",
  },
  "moonling": {
    summary:
      "The easy baby tracker for your Fire tablet. Log a feed, a nap or a diaper with one tap and see at a glance when your baby last ate, slept and was changed. A breastfeeding timer that remembers the side, bottle and pumping log, sleep timer, growth charts with WHO percentiles, a daily rhythm chart and a PDF report for the pediatrician. Night mode for 3 AM feeds. Private: no account, no ads, and your baby's data never leaves your tablet.",
    features: [
      "One tap to log a feed, nap or diaper, with live \"last fed\" and \"awake for\" timers",
      "Breastfeeding timer with Left and Right buttons that remembers the last side",
      "Bottle, pumping and solid food log in ounces or ml",
      "Sleep timer, plus a daily rhythm chart of sleep, feeds and diapers",
      "Growth charts with WHO percentiles for weight, length and head",
      "PDF report for the pediatrician: daily totals, growth, medicines",
      "Night mode: a dim amber screen for 3 AM feeds",
      "Health log for medicine, temperature, vaccines and symptoms",
      "Several babies, feeding reminders, backup and spreadsheet export",
      "Private: no account, no ads, no internet access. Pay once, no subscription",
    ],
    privacy: "moonling",
  },
  "budget-nest": {
    summary:
      "Take control of your money on your Fire tablet. Budget Nest tracks what you spend and earn, sets a monthly budget for each category, reminds you of rent, bills and subscriptions, and shows clear reports of where your money goes. Add an expense in seconds with a big keypad that also calculates. Private by design: no bank login, no account, no ads and no subscription. Your numbers never leave your tablet.",
    features: [
      "Track expenses, income and transfers in seconds with a big calculator keypad",
      "Monthly budgets per category, with what is left and a daily spending allowance",
      "Bills and repeating income added automatically, or marked paid by you",
      "Clear reports: spending by category, 12-month trend, day by day",
      "Cash, bank, credit card, savings and e-wallet accounts with live balances",
      "Search and filter every transaction",
      "24 currencies, custom categories with 41 icons, light and dark theme",
      "Private: no bank login, no account, no ads, no internet access, optional PIN lock",
      "Backup and restore, plus spreadsheet (CSV) export for Excel",
      "Pay once: no subscription and no in-app purchases",
    ],
  },
  "scan-studio": {
    summary:
      "Turn paper into clean PDFs with your Fire tablet. Snap a page or pick photos from your gallery: Scan Studio finds the edges, straightens the sheet and removes shadows so it looks like it came from a real scanner. Add as many pages as you need, sign with your finger, then share or save one small PDF. Works offline, no account, no ads, no subscription.",
    features: [
      "Scan paper into clean PDFs with the camera or from gallery photos",
      "Finds the page edges automatically, with a magnifier for fine-tuning",
      "Removes shadows and yellow light; Enhanced, Grayscale or Black & White",
      "Many pages in one PDF: add, rotate, reorder and re-crop pages",
      "Sign documents with your finger and place the signature anywhere",
      "Share by email, chat or cloud, or save the PDF to your tablet",
      "A4, US Letter or fit-to-scan pages; small, standard or high quality",
      "Works fully offline: no account, no ads, no tracking",
      "Pay once: no subscription and no in-app purchases",
    ],
    privacy: "scan-studio",
  },
};
