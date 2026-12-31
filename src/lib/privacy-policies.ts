/**
 * Per-app privacy policies, rendered by src/app/privacy/[slug]/page.tsx.
 * Each entry's slug is its public URL (/privacy/<slug>) and is linked from the
 * app's store listing, so never rename a slug once it has shipped.
 */

export interface PrivacySection {
  title: string;
  content: string[];
}

export interface AppPrivacyPolicy {
  slug: string;
  /** App name as used in headings, e.g. "Game Night". */
  name: string;
  /** What the footer says the policy covers. Defaults to "<name> app". */
  subject?: string;
  /** Month shown under the heading, e.g. "September 2026". */
  updated: string;
  /** Back link. Defaults to the apps index. */
  back?: { href: string; label: string };
  description: string;
  intro: string;
  sections: PrivacySection[];
}

export const privacyPolicies: AppPrivacyPolicy[] = [
  {
    slug: "alif-bay",
    name: "Alif Bay",
    updated: "September 2026",
    description:
      "What the Alif Bay Arabic alphabet app for children does and does not collect. It has no internet access and asks for no permissions, so nothing can leave the tablet.",
    intro:
      "Alif Bay teaches young children the 28 letters of the Arabic alphabet on Fire tablets and Android. It collects nothing, sends nothing and has no account, and it does not ask for a single Android permission. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Alif Bay Collects",
        content: [
          "Nothing. Alif Bay has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks a child or a parent for a name, age, email, photo, voice or location.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it works with the tablet fully offline.",
        ],
      },
      {
        title: "What Stays On The Tablet",
        content: [
          "To show a child's progress, the app remembers which letters have been opened and how many stars have been earned in the matching game. It also remembers two settings: the colour theme and the voice.",
          "That is the complete list. There are no names, ages, device identifiers or timestamps. The data lives in the app's own private storage, is excluded from Android and Amazon backups and device transfer, and is deleted when the app is uninstalled. The Settings screen also has a button that resets the progress.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The app declares no Android permissions: not internet, storage, camera, microphone, contacts, location or phone. The recordings, pictures and font are bundled inside the app.",
        ],
      },
      {
        title: "Children",
        content: [
          "Alif Bay is made for young children and follows Amazon's Child-Directed App Policy and the US Children's Online Privacy Protection Act (COPPA). Because it collects no personal information at all, there is nothing to disclose, consent to, review or delete.",
          "The app contains no advertising, no in-app purchases, no chat, no web browser and no links out of the app, so a child cannot be sent anywhere or asked to buy anything. Resetting progress is behind a simple parental gate.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Alif Bay ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Alif Bay, email sufyantechsolutions@gmail.com with the subject line: Alif Bay Privacy.",
        ],
      },
    ],
  },
  {
    slug: "chompy-fish",
    name: "Chompy Fish",
    updated: "October 2026",
    description:
      "What the Chompy Fish ocean game for children does and does not collect. It has no internet access and asks for no permissions, so nothing can leave the tablet or TV.",
    intro:
      "Chompy Fish is an ocean action game for children on Fire tablets, Fire TV and Android: swim, eat smaller fish, grow and beat the bosses. It collects nothing, sends nothing and has no account, and it does not ask for a single Android permission. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Chompy Fish Collects",
        content: [
          "Nothing. Chompy Fish has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks a child or a parent for a name, age, email, photo, voice or location.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it plays fully offline.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "To remember a child's progress, the app keeps a few things in its own private storage: the levels won and the stars earned on each, the pearls collected, which fish friends have been unlocked and which one is chosen, a count of fish eaten, and the settings (music, sound effects, voice and gentle mode).",
          "That is the complete list. There are no names, ages, device identifiers or timestamps. The data is excluded from Android and Amazon backups and device transfer, other apps cannot read it, and it is deleted when the app is uninstalled. The Settings screen also has a Reset button, which asks before it clears anything.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The app declares no Android permissions: not internet, storage, camera, microphone, contacts, location, phone or vibration. Every fish, sea, sound and tune is made by the app itself or bundled inside it.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Chompy Fish is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases and never sees any payment details. Fish friends are unlocked with pearls found while playing, never with money.",
        ],
      },
      {
        title: "Children",
        content: [
          "Chompy Fish is made for children and follows Amazon's Child-Directed App Policy and the US Children's Online Privacy Protection Act (COPPA). Because it collects no personal information at all, there is nothing to disclose, consent to, review or delete.",
          "The app contains no advertising, no in-app purchases, no chat, no online play, no web browser and no links out of the app, so a child cannot be sent anywhere or asked to buy anything.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Chompy Fish ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Chompy Fish, email sufyantechsolutions@gmail.com with the subject line: Chompy Fish Privacy.",
        ],
      },
    ],
  },
  {
    slug: "cubit-3d",
    name: "Cubit 3D",
    updated: "October 2026",
    description:
      "What the Cubit 3D volume and material calculator does and does not collect. It has no internet access and asks for no permissions, so nothing can leave the device unless you share a result yourself.",
    intro:
      "Cubit 3D is a volume and material calculator for Fire tablets and Android: type the sizes of a slab, a post hole, a pile, a trench, some stairs or a tank, see the shape in 3D, and get the volume, weight, bags and cost. It collects nothing, sends nothing and has no account, and it does not ask for a single Android permission. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Cubit 3D Collects",
        content: [
          "Nothing. Cubit 3D has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for a name, email, photo or location.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it works fully offline.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "So that your work is still there next time, the app keeps in its own private storage: the sizes and units you typed for each shape, the liquid levels of the tanks, the quantity, the materials, bag sizes and waste allowance you chose, any prices you entered, and your settings (metric or imperial, currency and language).",
          "If you tap Save, it also keeps that calculation under the name you give it, with its figures, so the saved list can show a project total.",
          "That is the complete list. There are no device identifiers and no location. The data is excluded from Android and Amazon backups and from device-to-device transfer, other apps cannot read it, and it is deleted when the app is uninstalled. You can delete any saved calculation in the app at any time.",
        ],
      },
      {
        title: "Sharing",
        content: [
          "The Share buttons hand a plain-text summary of a calculation (or of your saved list) to Android's own share menu. Nothing is sent unless you tap Share and then choose an app, such as email or a messenger, yourself. What happens to the text after that is up to the app you picked.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The app declares no Android permissions: not internet, storage, camera, microphone, contacts, location or phone. The 3D models are drawn by the app itself, and nothing is ever downloaded.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Cubit 3D is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases and never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Cubit 3D is a general-audience tool and is not directed at children. Because it collects no personal information at all, there is nothing to disclose, consent to, review or delete.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Cubit 3D ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Cubit 3D, email sufyantechsolutions@gmail.com with the subject line: Cubit 3D Privacy.",
        ],
      },
    ],
  },
  {
    slug: "drawpad",
    name: "DrawPad",
    subject: "DrawPad Android app",
    updated: "September 2026",
    back: { href: "/apps/drawpad", label: "Back to DrawPad" },
    description:
      "What the DrawPad Android app does and does not collect. Nothing leaves your phone.",
    intro:
      "DrawPad is an offline drawing app for Android. It collects nothing, sends nothing and has no account. This page sets out exactly what the app can and cannot do, including why it asks for the permissions it asks for.",
    sections: [
      {
        title: "What DrawPad Collects",
        content: [
          "Nothing. DrawPad has no accounts, no sign-in, no analytics, no advertising and no crash reporting. It does not ask for your name, email, phone number or location, and it has no way to send anything anywhere.",
          "The app does not request the INTERNET permission at all, so it cannot transmit data even if it wanted to.",
        ],
      },
      {
        title: "Your Drawings",
        content: [
          "Everything you draw stays in the app's memory on your own phone. Drawings are not uploaded, backed up or shared.",
          "When you tap Save, DrawPad writes a PNG into Pictures/DrawPad in your own gallery. That file belongs to you and DrawPad never reads it back or sends it anywhere.",
        ],
      },
      {
        title: "Photos You Add",
        content: [
          "If you use the Image button, Android's own picker asks you to choose one photo. DrawPad receives only the photo you picked, uses it on the canvas, and nothing else. It cannot browse your gallery and it never copies your photos anywhere.",
        ],
      },
      {
        title: "Display Over Other Apps",
        content: [
          'To draw on the screen, DrawPad needs Android’s "Display over other apps" permission. This permission only lets the app place its own transparent canvas on top of the screen. It does not let DrawPad see, read or capture what is underneath.',
        ],
      },
      {
        title: "The Accessibility Service",
        content: [
          "DrawPad includes an optional accessibility service, and it exists for exactly one technical reason: only an accessibility service is allowed to place a window above the status bar and the notification shade. Without it the drawing disappears whenever the shade is pulled down.",
          'The service is declared with canRetrieveWindowContent="false". It cannot read the text, contents or structure of any screen, and it does not. It receives no window content, performs no actions on your behalf, and sends nothing anywhere.',
          "It also lets the volume keys act as shortcuts while the overlay is running. It never records what you type.",
          "The service is entirely optional. DrawPad works without it; you simply cannot draw over the notification shade.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "SYSTEM_ALERT_WINDOW — to place the drawing canvas over the screen.",
          "FOREGROUND_SERVICE, FOREGROUND_SERVICE_SPECIAL_USE and POST_NOTIFICATIONS — to show the ongoing notification Android requires while the overlay is running, so you can always stop it.",
          "WRITE_EXTERNAL_STORAGE, on Android 9 and below only — to save a PNG into your gallery. On Android 10 and above no storage permission is used at all.",
          "That is the complete list. In particular DrawPad does not request INTERNET, camera, microphone, contacts, location or phone permissions.",
          "The optional accessibility service is bound by Android itself through BIND_ACCESSIBILITY_SERVICE; it is enabled only if you turn it on in Settings, and can be turned off there at any time.",
        ],
      },
      {
        title: "Children",
        content: [
          "DrawPad collects no data from anyone, including children, and contains no advertising or external links.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of DrawPad ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about DrawPad, email sufyantechsolutions@gmail.com with the subject line: DrawPad Privacy.",
        ],
      },
    ],
  },
  {
    slug: "game-night",
    name: "Game Night",
    updated: "September 2026",
    back: { href: "/apps/game-night", label: "Back to Game Night" },
    description:
      "What the Game Night app does and does not collect. It asks for no permissions at all, so nothing can leave your TV or tablet.",
    intro:
      "Game Night is an offline collection of board, card, party and arcade games for Fire TV, Fire tablets and Android. It collects nothing, sends nothing and has no account — it does not ask for a single Android permission. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Game Night Collects",
        content: [
          "Nothing. Game Night has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for your name, email, phone number or location.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and every game works with the device fully offline.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "To pick up where you left off, the app remembers a few settings in its own private storage on the device: the scoreboard names and scores, how many dice and wheel slices you use, the timer length, whether a game is played against the computer, the number of players, best scores in the arcade games, and whether the music is on.",
          "Scoreboard names are whatever you type in, such as \"Player 1\" or a family member's first name. They are used only to show the scoreboard on screen and are never sent anywhere.",
          "This data is not included in Android's cloud backup, and uninstalling the app deletes all of it.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The released APK requests no Android permissions whatsoever — not internet, storage, camera, microphone, contacts, location or phone.",
          "The sound effects are generated on the device, and the background music is a file bundled inside the app. Neither needs a permission.",
        ],
      },
      {
        title: "Children",
        content: [
          "Game Night is made for families to play together, and it collects no data from anyone, including children. It contains no advertising, no in-app purchases, no chat, no sharing with other players online and no links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Game Night ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Game Night, email sufyantechsolutions@gmail.com with the subject line: Game Night Privacy.",
        ],
      },
    ],
  },
  {
    slug: "hearth",
    name: "Hearth",
    updated: "September 2026",
    description:
      "What the Hearth recipe app does and does not collect. No account, no ads, no tracking; your recipes stay on your device, and it only goes online to import a recipe you ask for.",
    intro:
      "Hearth is a recipe keeper, meal planner and shopping list for Fire tablets. It has no account, no ads and no tracking, and collects nothing. Your recipes stay on the device, and the app only goes online to import a recipe from a web page you choose. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Hearth Collects",
        content: [
          "Nothing. Hearth has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for your name, email, phone number or location, and the developer never receives any data from it.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "Your recipes, the photos you add, your meal plan, your shopping list and your settings (measurements, theme, text size, keep-screen-on) are kept in the app's own private storage on the device.",
          "Other apps cannot read it, it is not included in Android's cloud backup, and uninstalling the app deletes all of it. The only copies that ever leave the device are the backup files, recipes and shopping lists you choose to save or share yourself, through the system file screen or share sheet.",
        ],
      },
      {
        title: "Importing Recipes From The Web",
        content: [
          "Hearth goes online only when you ask it to import a recipe: you paste a web address, or share a page to Hearth from your browser. The app then downloads that one page, reads the recipe from it and downloads the recipe's photo. It connects directly to that website; nothing passes through any server of the developer's.",
          "Like any browser, this request reaches the website you chose, which can see your device's IP address. Hearth sends no cookies, no identifiers and nothing about you or your other recipes. If you never use Import, Hearth never goes online.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "INTERNET, used only for importing a recipe from a web address you give it, as described above.",
          "No other permissions: not storage, camera, microphone, contacts, location or phone. Photos are chosen through the system photo picker or taken with the system camera app, which hand the app only the one picture you pick.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Hearth is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app contains no in-app purchases and never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Hearth is a kitchen tool for all ages and collects no data from anyone, including children. It contains no advertising, no in-app purchases, no chat and no social features.",
        ],
      },
      {
        title: "Pictures",
        content: [
          "The photos of the 24 starter recipes are CC0 or public-domain images, stored inside the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Hearth ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Hearth, email sufyantechsolutions@gmail.com with the subject line: Hearth Privacy.",
        ],
      },
    ],
  },
  {
    slug: "invoice-maker",
    name: "Invoice Maker",
    updated: "September 2026",
    description:
      "What Invoice Maker does with your business data. Everything stays on your device, the app has no internet access, and a document or backup only leaves when you share it.",
    intro:
      "Invoice Maker makes invoices, receipts and estimates on Fire tablets and Android. Your business data stays on the device, the app has no internet access, and a document or backup only leaves the device when you share it yourself. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Invoice Maker Collects",
        content: [
          "Nothing. Invoice Maker has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any of your data.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it works fully offline.",
        ],
      },
      {
        title: "Your Business Data",
        content: [
          "Everything you type into the app stays on your device: your business name, address, tax number, logo and signature; your customers' names and contact details; your products, prices and tax rates; and every invoice, receipt, estimate and payment you record.",
          "It is stored in the app's private storage, where other apps cannot read it, and it is deleted when the app is uninstalled or when you choose Delete all data in Settings.",
          "If you have switched on your device's own backup (for example Android device backup), the operating system may include the app's data in that backup. That is controlled by your device settings, not by Invoice Maker.",
        ],
      },
      {
        title: "Customer Details You Enter",
        content: [
          "You may type in details about your own customers so they appear on your documents. You are responsible for having their permission to keep those details. Invoice Maker only stores them on your device and never sends them anywhere.",
        ],
      },
      {
        title: "When Something Leaves The Device",
        content: [
          "Only when you choose to. Share hands a PDF, or a backup file, to the app you pick (for example email, WhatsApp or Google Drive), and from then on that app's own privacy policy applies. Save PDF and Save a backup file write to a folder you choose. Print sends the document to your printer through the system print service.",
          "A backup file contains all of your business data, including customers and documents, in readable form. Keep it somewhere private.",
          "Invoice Maker never shares anything on its own.",
        ],
      },
      {
        title: "Files You Open",
        content: [
          "When you choose a logo, a signature image or a backup file to restore, the app reads it through the system file picker, which grants access to that one file only. Images are copied into the app's private storage; the original file is never changed.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Invoice Maker is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app contains no in-app purchases and never sees any payment details. Payments you record inside the app are just notes about what your customers paid you.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None that reach outside the app. The only permission in the app is one Android adds for its own internal use. There is no internet, storage, camera, contacts, location or phone permission.",
        ],
      },
      {
        title: "Children",
        content: [
          "Invoice Maker is a business tool for a general audience and is not directed at children. It collects no personal information from anyone.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Invoice Maker ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Invoice Maker, email sufyantechsolutions@gmail.com with the subject line: Invoice Maker Privacy.",
        ],
      },
    ],
  },
  {
    slug: "iron-arena",
    name: "Iron Arena 3D",
    updated: "October 2026",
    description:
      "What the Iron Arena 3D robot shooter does and does not collect. It has no internet access and asks only to vibrate, so nothing can leave your tablet.",
    intro:
      "Iron Arena 3D is an offline 3D robot shooter for Fire tablets and Android. It has no internet access and collects nothing. Its only permission is a short vibration when you are hit. Your levels, stars and settings stay on the device. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Iron Arena 3D Collects",
        content: [
          "Nothing. Iron Arena 3D has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for your name, email, phone number or location, and the developer never receives any data from it.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it plays fully offline.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "To remember your progress, the app keeps a few things in its own private storage on the device: the highest campaign level you have reached, the stars earned on each level, the rewards you have unlocked, your best Endless score and wave, and your settings (look sensitivity, auto mode, aim assist, sound, vibration and graphics quality).",
          "None of this identifies you, and other apps cannot read it. If you have turned on your device's own backup, Android may include it in that backup so your progress can come back on a new device. Uninstalling the app deletes all of it.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "One: VIBRATE, for a short buzz when you take a hit. It can be switched off in Settings. The app requests no other permission: not internet, storage, camera, microphone, contacts, location or phone.",
          "Every sound, model and arena is generated by the app on the device. None of this needs a permission.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Iron Arena 3D is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases and never sees any payment details. Weapons, powers and rewards are earned by playing and cannot be bought.",
        ],
      },
      {
        title: "Children",
        content: [
          "Iron Arena 3D is an action game in which the player shoots robots and drones; it has no human characters and no blood. It collects no data from anyone, including children, and contains no advertising, no in-app purchases, no chat, no online play and no links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Iron Arena 3D ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Iron Arena 3D, email sufyantechsolutions@gmail.com with the subject line: Iron Arena 3D Privacy.",
        ],
      },
    ],
  },
  {
    slug: "jade-mahjong",
    name: "Jade Mahjong",
    updated: "September 2026",
    description:
      "What the Jade Mahjong app does and does not collect. It asks for no permissions and has no internet access, so nothing can leave your TV or tablet.",
    intro:
      "Jade Mahjong is a Mahjong solitaire game for Fire TV and Fire tablets. It asks for no permissions at all, has no internet access, and collects nothing. Your progress stays on the device. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Jade Mahjong Collects",
        content: [
          "Nothing. Jade Mahjong has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for your name, email, phone number or location, and the developer never receives any data from it.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it plays fully offline.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "To remember your progress, the app keeps a few things in its own private storage on the device: the stars earned on each level, best times and scores, your statistics, the Daily Challenge days you have completed, the game in progress, and your settings (table theme, music, sound effects, timer and tile shading).",
          "None of this identifies you. Other apps cannot read it, it is not included in Android's cloud backup, and uninstalling the app deletes all of it. Reset all progress in Settings deletes it too.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The released app requests no Android permissions whatsoever: not internet, storage, camera, microphone, contacts, location or phone.",
          "The music and sound effects are files bundled inside the app, and the boards are built on the device. None of this needs a permission.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Jade Mahjong is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app contains no in-app purchases and never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Jade Mahjong is suitable for all ages and collects no data from anyone, including children. It contains no advertising, no in-app purchases, no chat, no online play and no links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Jade Mahjong ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Jade Mahjong, email sufyantechsolutions@gmail.com with the subject line: Jade Mahjong Privacy.",
        ],
      },
    ],
  },
  {
    slug: "jelly-jewels",
    name: "Jelly Jewels",
    updated: "October 2026",
    description:
      "What the Jelly Jewels app does and does not collect. It asks for no permissions and has no internet access, so nothing can leave your TV or tablet.",
    intro:
      "Jelly Jewels is a match-3 puzzle game for Fire TV and Fire tablets. It asks for no permissions at all, has no internet access, and collects nothing. Your progress stays on the device. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Jelly Jewels Collects",
        content: [
          "Nothing. Jelly Jewels has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for your name, email, phone number or location, and the developer never receives any data from it.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it plays fully offline.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "To remember your journey, the app keeps a few things in its own private storage on the device: the levels you have won with their stars and best scores, the coins and helpers (Hammer, Free Swap, Shuffle and the start-of-level helpers) you have earned, your daily gift streak, which tips you have already seen, a few totals of levels won and lost, and your settings (music, sound effects, voice and hints).",
          "None of this identifies you. Other apps cannot read it, it is not included in Android's cloud backup, and uninstalling the app deletes all of it. Start Over in Settings deletes it too.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The released app requests no Android permissions whatsoever: not internet, storage, camera, microphone, contacts, location or phone.",
          "The music, the sound effects, the voice and all 200 levels are bundled inside the app, and every jewel and screen is drawn on the device. None of this needs a permission.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Jelly Jewels is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app contains no in-app purchases and never sees any payment details. Coins and helpers are earned by playing and can never be bought with money.",
        ],
      },
      {
        title: "Children",
        content: [
          "Jelly Jewels is suitable for all ages and collects no data from anyone, including children. It contains no advertising, no in-app purchases, no gambling, no chat, no online play and no links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Jelly Jewels ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Jelly Jewels, email sufyantechsolutions@gmail.com with the subject line: Jelly Jewels Privacy.",
        ],
      },
    ],
  },
  {
    slug: "jewel-caravan",
    name: "Jewel Caravan",
    updated: "September 2026",
    description:
      "What the Jewel Caravan app does and does not collect. It asks for no permissions and has no internet access, so nothing can leave your TV or tablet.",
    intro:
      "Jewel Caravan is a match-3 puzzle game for Fire TV and Fire tablets. It asks for no permissions at all, has no internet access, and collects nothing. Your progress stays on the device. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Jewel Caravan Collects",
        content: [
          "Nothing. Jewel Caravan has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for your name, email, phone number or location, and the developer never receives any data from it.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it plays fully offline.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "To remember your journey, the app keeps a few things in its own private storage on the device: the levels you have won with their stars and best scores, the Hammers and Shuffles you have earned, your Daily Puzzle days and streak, your best Zen Garden score, a few lifetime totals (gems matched, special gems made, best cascade), and your settings (music, sound effects, idle hints and calm effects).",
          "None of this identifies you. Other apps cannot read it, it is not included in Android's cloud backup, and uninstalling the app deletes all of it. Reset progress in Settings deletes it too.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The released app requests no Android permissions whatsoever: not internet, storage, camera, microphone, contacts, location or phone.",
          "The music, the sound effects and all 150 levels are bundled inside the app, and every gem and screen is drawn on the device. None of this needs a permission.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Jewel Caravan is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app contains no in-app purchases and never sees any payment details. The Hammer and Shuffle boosters are earned by playing and can never be bought.",
        ],
      },
      {
        title: "Children",
        content: [
          "Jewel Caravan is suitable for all ages and collects no data from anyone, including children. It contains no advertising, no in-app purchases, no gambling, no chat, no online play and no links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Jewel Caravan ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Jewel Caravan, email sufyantechsolutions@gmail.com with the subject line: Jewel Caravan Privacy.",
        ],
      },
    ],
  },
  {
    slug: "little-learners",
    name: "Little Learners",
    updated: "October 2026",
    description:
      "What the Little Learners app (English, Urdu, math and games for children) does and does not collect. It has no internet access, no ads and no in-app purchases, so nothing can leave the device.",
    intro:
      "Little Learners teaches children aged 3 to 7 English, Urdu and math on Fire tablets, Fire TV and Android. It collects nothing, sends nothing and has no account, ads or in-app purchases. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Little Learners Collects",
        content: [
          "Nothing. Little Learners has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks a child for a name, age, email, photo, voice or location.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it works fully offline on Fire tablets, Fire TV and Android devices.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "To show progress and rewards, the app remembers for each child: the stars earned in each activity (which also feed the parents' progress report), which letter, word and tracing cards have been seen, the number level reached in the math games, the stickers placed in the sticker book, and the hat, glasses and perch colour chosen for Mitthu the parrot.",
          "For the family it remembers the child profiles, the settings a parent chose (languages, music, voice and the daily play-time limit) and the minutes played today. A profile has a cartoon monster picture and, only if a parent types one in the parents' area, a first name or nickname.",
          "That is the complete list. There are no device identifiers and no history of when or where the app was used. The data lives in the app's own private storage, is excluded from Android and Amazon backups and device transfer, and is deleted when the app is uninstalled. A parent can remove a child's profile, with all its stars and stickers, at any time in the parents' area.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None that a user is asked for. The app declares no Android permissions: not internet, storage, camera, microphone, contacts, location or phone. Every voice recording, picture, sound and font is bundled inside the app.",
        ],
      },
      {
        title: "Children",
        content: [
          "Little Learners is made for children aged 3 to 7 and follows Amazon's Child-Directed App Policy and the US Children's Online Privacy Protection Act (COPPA). Because it collects no personal information and sends nothing off the device, there is nothing to disclose, consent to, review or delete.",
          "The app is bought once and contains no advertising, no in-app purchases, no subscriptions, no chat, no web browser and no links out of the app, so a child cannot be sent anywhere or asked to buy anything. The parents' area is behind a parental gate.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Little Learners ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Little Learners, email sufyantechsolutions@gmail.com with the subject line: Little Learners Privacy.",
        ],
      },
    ],
  },
  {
    slug: "masterpiece-jigsaw",
    name: "Masterpiece Jigsaw",
    updated: "September 2026",
    description:
      "What the Masterpiece Jigsaw app does and does not collect. It asks for no permissions and has no internet access, so nothing can leave your TV or tablet.",
    intro:
      "Masterpiece Jigsaw is a collection of jigsaw puzzles of great art and nature photographs for Fire TV and Fire tablets. It asks for no permissions at all, has no internet access, and collects nothing. Your finished pictures and puzzles in progress stay on the device. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Masterpiece Jigsaw Collects",
        content: [
          "Nothing. Masterpiece Jigsaw has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for your name, email, phone number or location, and the developer never receives any data from it.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it plays fully offline.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "To remember your progress, the app keeps a few things in its own private storage on the device: which pictures you have finished, with your best time for each size, the puzzles you have started and where each piece is, and your settings (ghost picture, easy snapping, timer, slideshow speed, music and sound effects).",
          "None of this identifies you. Other apps cannot read it, it is not included in Android's cloud backup, and uninstalling the app deletes all of it. Reset progress in Settings deletes your finished pictures and puzzles in progress too.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The released app requests no Android permissions whatsoever: not internet, storage, camera, microphone, contacts, location or phone.",
          "The pictures, the music and the sound effects are files bundled inside the app, and every jigsaw piece is cut and drawn on the device. None of this needs a permission.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Masterpiece Jigsaw is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app contains no in-app purchases and never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Masterpiece Jigsaw is suitable for all ages and collects no data from anyone, including children. It contains no advertising, no in-app purchases, no chat, no online play and no links out of the app.",
        ],
      },
      {
        title: "Pictures",
        content: [
          "The artworks come from the Open Access collections of The Metropolitan Museum of Art and The Cleveland Museum of Art (CC0), and the photographs from NASA and the US National Park Service (public domain). They are stored inside the app; nothing is downloaded while you play.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Masterpiece Jigsaw ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Masterpiece Jigsaw, email sufyantechsolutions@gmail.com with the subject line: Masterpiece Jigsaw Privacy.",
        ],
      },
    ],
  },
  {
    slug: "moonling",
    name: "Moonling",
    updated: "September 2026",
    description:
      "What the Moonling baby tracker does and does not collect. No account, no ads, no tracking and no internet access; your baby's log stays on your device.",
    intro:
      "Moonling is a baby tracker for feeding, sleep and diapers on Fire tablets. It has no account, no ads, no tracking and no internet access, and collects nothing. Your baby's log stays on the device. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Moonling Collects",
        content: [
          "Nothing. Moonling has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it.",
          "The app has no internet permission at all, so it cannot send anything anywhere, even if it wanted to.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "Your baby's name, birthday and the log you keep (feeds, sleep, diapers, pumping, foods, growth measurements, health notes and notes), and your settings (units, clock, night mode, reminder), are kept in the app's own private storage on the device.",
          "Other apps cannot read it, it is not included in Android's cloud backup, and uninstalling the app deletes all of it. The only copies that ever leave the device are the PDF reports, spreadsheets and backup files you choose to save or share yourself, through the system file screen or share sheet.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "Notifications (POST_NOTIFICATIONS), used only for the optional feeding reminder. It is asked for only when you turn the reminder on, and only on Android versions that require it.",
          "Run at start-up (RECEIVE_BOOT_COMPLETED), used only to set the feeding reminder again after the device restarts.",
          "No other permissions: not internet, storage, camera, microphone, contacts, location or phone.",
        ],
      },
      {
        title: "Health Information",
        content: [
          "Moonling is a diary for parents, not a medical device, and gives no medical advice. Growth percentiles are worked out on the device from the WHO Child Growth Standards. Anything you record about your baby's health stays on your device unless you share a report yourself.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Moonling is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app contains no in-app purchases and never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Moonling is an app for parents and carers, not for children to use. It collects no data from anyone, and contains no advertising, no in-app purchases, no chat and no social features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Moonling ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Moonling, email sufyantechsolutions@gmail.com with the subject line: Moonling Privacy.",
        ],
      },
    ],
  },
  {
    slug: "nonogram-gallery",
    name: "Nonogram Gallery",
    updated: "September 2026",
    description:
      "What the Nonogram Gallery app does and does not collect. It asks for no permissions and has no internet access, so nothing can leave your TV or tablet.",
    intro:
      "Nonogram Gallery is a collection of picture logic puzzles for Fire TV and Fire tablets. It asks for no permissions at all, has no internet access, and collects nothing. Your solved pictures and saved grids stay on the device. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Nonogram Gallery Collects",
        content: [
          "Nothing. Nonogram Gallery has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for your name, email, phone number or location, and the developer never receives any data from it.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it plays fully offline.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "To remember your progress, the app keeps a few things in its own private storage on the device: which puzzles you have solved, with your best time and stars for each, the grids you have started, and your settings (mistake check, crossing finished lines, timer, music and sound effects).",
          "None of this identifies you. Other apps cannot read it, it is not included in Android's cloud backup, and uninstalling the app deletes all of it. Reset progress in Settings deletes your solved pictures and grids too.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The released app requests no Android permissions whatsoever: not internet, storage, camera, microphone, contacts, location or phone.",
          "The puzzles, the pictures, the music and the sound effects are files bundled inside the app, and every grid is drawn on the device. None of this needs a permission.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Nonogram Gallery is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app contains no in-app purchases and never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Nonogram Gallery is suitable for all ages and collects no data from anyone, including children. It contains no advertising, no in-app purchases, no chat, no online play and no links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Nonogram Gallery ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Nonogram Gallery, email sufyantechsolutions@gmail.com with the subject line: Nonogram Gallery Privacy.",
        ],
      },
    ],
  },
  {
    slug: "qr-studio",
    name: "QR Studio",
    subject: "QR Studio Android app",
    updated: "October 2026",
    back: { href: "/apps/qr-studio", label: "Back to QR Studio" },
    description:
      "What the QR Studio Android app does and does not collect. It has no internet permission, so nothing can leave your phone.",
    intro:
      "QR Studio is an offline QR code maker for Fire tablets and Android. It collects nothing, sends nothing and has no account — it does not even hold the permission that would let it reach the internet. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What QR Studio Collects",
        content: [
          "Nothing. QR Studio has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for your name, email, phone number or location.",
          "The app does not request the INTERNET permission at all. It has no technical ability to send anything anywhere, and you can confirm this yourself in Android's app info screen under Permissions.",
        ],
      },
      {
        title: "What You Type Into a Code",
        content: [
          "A QR code is made from whatever you type — a link, a phone number, a Wi-Fi password, a contact card, a location. All of it is turned into a code on the phone itself, by maths running inside the app.",
          "None of it is uploaded, logged or kept anywhere outside the app.",
          "A Wi-Fi password or a contact card placed into a code lives inside the picture that code makes. That picture stays on your phone until you choose to share or print it.",
        ],
      },
      {
        title: "What Is Kept On Your Device",
        content: [
          "My codes: every code you save, share or show is kept in the app's own private storage on your device - its text, its look and a small picture of it - so you can open it again. You can delete any of them in My codes, and all of them are removed when you uninstall the app.",
          "The code you were last working on, your language, your theme (Light or Dark) and your recent colours are kept the same way, so the app opens where you left it.",
          "Android's own device backup may include this private storage, as it does for most apps, if you have turned backup on for your device. QR Studio itself never sends it anywhere.",
        ],
      },
      {
        title: "Images You Save",
        content: [
          "Save picture writes a PNG into Pictures/QR Studio in your own gallery. Save for print writes an SVG vector file into Downloads. Both files belong to you; the app never reads them back and never sends them anywhere.",
          "Share hands the image to Android's own share sheet, and you pick the app it goes to. QR Studio does not choose a destination.",
          "Show puts the code on the full screen at full brightness for someone to scan. Nothing is sent; it only changes the screen.",
        ],
      },
      {
        title: "A Logo You Add",
        content: [
          "If you add a logo to the middle of a code, Android's own picker asks you to choose one picture. The app receives only that one picture, draws it into the code, and does nothing else with it. It cannot browse your gallery on its own.",
        ],
      },
      {
        title: "Links To The Appstore",
        content: [
          "Rate QR Studio and More apps open pages in the Amazon Appstore app (or amazon.com in the browser where there is no Appstore). QR Studio sends nothing with them; anything you do there is covered by Amazon's own privacy notice.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "WRITE_EXTERNAL_STORAGE, on Android 9 and below only — to write a saved image into your gallery. On Android 10 and above no storage permission is used at all, because saving goes through Android's MediaStore.",
          "READ_EXTERNAL_STORAGE, on Android 9 and below only — so that a logo you pick from the gallery can be opened on those older versions.",
          "com.sufyan.qr.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION — a private, app-only permission the AndroidX libraries declare so that the app's own internal broadcasts cannot be received by other apps. It grants no access to anything on your phone.",
          "That is the complete list, checked against the released APK rather than the source. QR Studio does not request INTERNET, camera, microphone, contacts, location, phone or any other permission.",
          "The app cannot scan codes with the camera; it only creates them. That is why no camera permission is asked for.",
        ],
      },
      {
        title: "Children",
        content: [
          "QR Studio is for a general audience. It collects no data from anyone, including children, and contains no advertising, no in-app purchases, no chat and no social features. Its only links lead to the Amazon Appstore, as described above.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of QR Studio ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about QR Studio, email sufyantechsolutions@gmail.com with the subject line: QR Studio Privacy.",
        ],
      },
    ],
  },
  {
    slug: "royal-chess-3d",
    name: "Royal Chess 3D",
    updated: "October 2026",
    description:
      "What the Royal Chess 3D game does and does not collect. It has no internet access and asks for no permissions, so nothing can leave the tablet.",
    intro:
      "Royal Chess 3D is a 3D chess game for Fire tablets: play the computer on five difficulty levels, from Novice to Master, or play a friend on the same tablet. It collects nothing, sends nothing and has no account, and it does not ask for a single Android permission. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Royal Chess 3D Collects",
        content: [
          "Nothing. Royal Chess 3D has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for a name, age, email, photo, voice or location.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it plays fully offline.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "To remember your games and preferences, the app keeps a few things in its own private storage: the game in progress (the moves played, the difficulty and the colour you chose) so you can continue it later, your wins, losses and draws at each difficulty level with your current and best winning streak, the number of two-player games played, the difficulty and colour you last picked, and your settings (board and piece set, sound, legal-move highlights, board coordinates, graphics quality, animation speed and whether the board turns in two-player mode).",
          "That is the complete list. There are no names, device identifiers or timestamps. A finished game is removed from storage. The data is excluded from Android and Amazon backups and from device-to-device transfer, other apps cannot read it, and it is deleted when the app is uninstalled. The Statistics screen also has a Reset button, which asks before it clears anything.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The app declares no Android permissions: not internet, storage, camera, microphone, contacts, location, phone or vibration. The boards, pieces and sound effects are made by the app itself, the textures and fonts are bundled inside it, and nothing is ever downloaded.",
          "The game is drawn with Android's built-in WebView, which only loads the files packaged inside the app. There is no web browser and there are no links out of the app.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Royal Chess 3D is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases and never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Royal Chess 3D is a general-audience game that is suitable for all ages, and it is not directed at children. Because it collects no personal information at all, there is nothing to disclose, consent to, review or delete.",
          "The app contains no advertising, no in-app purchases, no chat, no online play, no web browser and no links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Royal Chess 3D ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Royal Chess 3D, email sufyantechsolutions@gmail.com with the subject line: Royal Chess 3D Privacy.",
        ],
      },
    ],
  },
  {
    slug: "scan-studio",
    name: "Scan Studio",
    updated: "September 2026",
    description:
      "What the Scan Studio document scanner does and does not collect. It asks for no permissions and has no internet access; your scans stay on your device unless you share them.",
    intro:
      "Scan Studio is a PDF document scanner for Fire tablets. It asks for no permissions at all, has no internet access, and collects nothing. Your scans and your signature stay on the device until you choose to share or save a PDF. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Scan Studio Collects",
        content: [
          "Nothing. Scan Studio has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for your name, email, phone number or location, and the developer never receives any data from it.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it works fully offline.",
        ],
      },
      {
        title: "Your Scans And Your Signature",
        content: [
          "The photos you scan, the finished pages, your documents' names and the signature you draw are stored only in the app's own private storage on your device. Other apps cannot read them.",
          "They are not uploaded anywhere and are excluded from Android's cloud backup. Deleting a document removes its pages; deleting the signature in Settings removes it; uninstalling the app deletes everything.",
        ],
      },
      {
        title: "When A Document Leaves Your Device",
        content: [
          "Only when you choose to. Share PDF hands the file to the app you pick in the Android share sheet (for example email, a messaging app or a cloud drive), and Save PDF writes it to the place you pick. From then on, that app or place handles the file under its own privacy policy.",
          "Scan Studio itself never sends a document anywhere on its own.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The released app requests no Android permissions whatsoever: not internet, storage, camera, microphone, contacts, location or phone.",
          "To take a photo, Scan Studio opens your device's own camera app, which already holds the camera permission; the photo comes back to Scan Studio only. Photos from your gallery are opened through the system photo picker, which gives the app only the pictures you choose.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Scan Studio is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app contains no in-app purchases or subscriptions and never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Scan Studio is a productivity tool meant for teenagers and adults. It collects no data from anyone, including children, and contains no advertising, no chat and no links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Scan Studio ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Scan Studio, email sufyantechsolutions@gmail.com with the subject line: Scan Studio Privacy.",
        ],
      },
    ],
  },
  {
    slug: "solitaire-royale",
    name: "Solitaire Royale",
    updated: "September 2026",
    description:
      "What the Solitaire Royale app does and does not collect. It asks for no permissions and has no internet access, so nothing can leave your TV or tablet.",
    intro:
      "Solitaire Royale is a collection of five solitaire card games for Fire TV and Fire tablets. It asks for no permissions at all, has no internet access, and collects nothing. Your games and statistics stay on the device. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Solitaire Royale Collects",
        content: [
          "Nothing. Solitaire Royale has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for your name, email, phone number or location, and the developer never receives any data from it.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it plays fully offline.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "To remember your games, the app keeps a few things in its own private storage on the device: your statistics for each game (games played and won, best times, best scores and streaks), the Daily Challenge days you have won, the games in progress, and your settings (card back, table colour, four-colour suits, winnable deals, automatic finish, timer, music and sound effects).",
          "None of this identifies you. Other apps cannot read it, it is not included in Android's cloud backup, and uninstalling the app deletes all of it. Reset statistics in Settings deletes the statistics too.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The released app requests no Android permissions whatsoever: not internet, storage, camera, microphone, contacts, location or phone.",
          "The music, the sound effects and the list of winnable deals are files bundled inside the app, and every card is drawn on the device. None of this needs a permission.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Solitaire Royale is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app contains no in-app purchases and never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Solitaire Royale is suitable for all ages and collects no data from anyone, including children. It contains no advertising, no in-app purchases, no gambling, no chat, no online play and no links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Solitaire Royale ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Solitaire Royale, email sufyantechsolutions@gmail.com with the subject line: Solitaire Royale Privacy.",
        ],
      },
    ],
  },
  {
    slug: "starblaze",
    name: "Starblaze",
    updated: "October 2026",
    description:
      "What the Starblaze arcade space shooter does and does not collect. It has no internet access and asks for no permissions, so nothing can leave the tablet or TV.",
    intro:
      "Starblaze is an arcade space shooter for Fire tablets, Fire TV and Android: fly a starfighter through 48 missions in six sectors, collect crystals, upgrade your ship and beat the bosses. It collects nothing, sends nothing and has no account, and it does not ask for a single Android permission. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Starblaze Collects",
        content: [
          "Nothing. Starblaze has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks a player for a name, age, email, photo, voice or location.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it plays fully offline.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "To remember a player's progress, the app keeps a few things in its own private storage: the missions won with the stars and best score on each, the crystals collected, which ships have been bought and which one is flying, the hangar upgrade levels, the best Endless score and wave, a few totals (missions won, enemies destroyed, bosses beaten), and the settings (music, sound effects, voice, difficulty, touch speed and screen shake).",
          "That is the complete list. There are no names, ages, device identifiers or timestamps. The data is excluded from Android and Amazon backups and from device-to-device transfer, other apps cannot read it, and it is deleted when the app is uninstalled. The Settings screen also has a Reset button, which asks before it clears anything.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The app declares no Android permissions: not internet, storage, camera, microphone, contacts, location, phone or vibration. Every ship, sound, tune and voice line is made by the app itself or bundled inside it.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Starblaze is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases and never sees any payment details. Ships and upgrades are bought with crystals collected while playing, never with money.",
        ],
      },
      {
        title: "Children",
        content: [
          "Starblaze is made for players of all ages, children included. Because it collects no personal information at all, it is consistent with the US Children's Online Privacy Protection Act (COPPA): there is nothing to disclose, consent to, review or delete.",
          "The app contains no advertising, no in-app purchases, no chat, no online play, no web browser and no links out of the app, so a child cannot be sent anywhere or asked to buy anything.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Starblaze ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Starblaze, email sufyantechsolutions@gmail.com with the subject line: Starblaze Privacy.",
        ],
      },
    ],
  },
  {
    slug: "starbright-kids",
    name: "Starbright Kids",
    updated: "September 2026",
    description:
      "What the Starbright Kids learning app (English, Math and toddler games) does and does not collect. It has no internet access, no ads and no in-app purchases, so nothing can leave the device.",
    intro:
      "Starbright Kids teaches children aged 2 to 7 English, math and early skills on Fire tablets, Fire TV and Android. It collects nothing, sends nothing and has no account, ads or in-app purchases. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Starbright Kids Collects",
        content: [
          "Nothing. Starbright Kids has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks a child for a name, age, email, photo, voice or location.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it works fully offline on Fire tablets, Fire TV and Android devices.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "To show progress and rewards, the app remembers for each child: the stars earned in each activity, how many times each activity was played and how many tries it took (for the parents' progress report), the number level reached in the math games, the sticker book, and the chosen animal friend, hat and glasses.",
          "For the family it remembers the child profiles, the settings a parent chose (music, voice and the daily play-time limit) and the minutes played today. A profile has a picture and, only if a parent types one in the parents' area, a first name or nickname.",
          "That is the complete list. There are no device identifiers and no history of when or where the app was used. The data lives in the app's own private storage, is excluded from Android and Amazon backups and device transfer, and is deleted when the app is uninstalled. A parent can remove a child's profile, with all its stars and stickers, at any time in the parents' area.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None that a user is asked for. The app declares no Android permissions: not internet, storage, camera, microphone, contacts, location or phone. Every voice recording, picture, sound and font is bundled inside the app.",
        ],
      },
      {
        title: "Children",
        content: [
          "Starbright Kids is made for children aged 2 to 7 and follows Amazon's Child-Directed App Policy and the US Children's Online Privacy Protection Act (COPPA). Because it collects no personal information and sends nothing off the device, there is nothing to disclose, consent to, review or delete.",
          "The app is bought once and contains no advertising, no in-app purchases, no subscriptions, no chat, no web browser and no links out of the app, so a child cannot be sent anywhere or asked to buy anything. The parents' area is behind a parental gate.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Starbright Kids ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Starbright Kids, email sufyantechsolutions@gmail.com with the subject line: Starbright Kids Privacy.",
        ],
      },
    ],
  },
  {
    slug: "timber-blocks",
    name: "Timber Blocks",
    updated: "September 2026",
    description:
      "What the Timber Blocks app does and does not collect. It has no internet access and asks only to vibrate, so nothing can leave your TV or tablet.",
    intro:
      "Timber Blocks is a wooden block puzzle for Fire TV and Fire tablets. It has no internet access and collects nothing; its only permission is a short vibration when lines clear. Your scores, stars and saved games stay on the device. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Timber Blocks Collects",
        content: [
          "Nothing. Timber Blocks has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for your name, email, phone number or location, and the developer never receives any data from it.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it plays fully offline.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "To remember your progress, the app keeps a few things in its own private storage on the device: the game in progress in each mode, your best Classic score, the stars you have earned in Adventure, which Daily puzzles you have solved, your boosters, trophies and play statistics, the theme you chose, and your settings (music, sound effects, vibration, showing clears ahead).",
          "None of this identifies you. Other apps cannot read it, it is not included in Android's cloud backup, and uninstalling the app deletes all of it. Reset progress in Settings deletes it too.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "One: VIBRATE, so a phone or tablet can give a short buzz when lines clear. It can be switched off in Settings, and a TV simply has nothing to buzz. The app requests no other permission: not internet, storage, camera, microphone, contacts, location or phone.",
          "The levels, the music and the sound effects are files bundled inside the app, and every board is drawn on the device. None of this needs a permission.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Timber Blocks is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app contains no in-app purchases and never sees any payment details. Boosters are earned by playing and cannot be bought.",
        ],
      },
      {
        title: "Children",
        content: [
          "Timber Blocks is suitable for all ages and collects no data from anyone, including children. It contains no advertising, no in-app purchases, no chat, no online play and no links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Timber Blocks ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Timber Blocks, email sufyantechsolutions@gmail.com with the subject line: Timber Blocks Privacy.",
        ],
      },
    ],
  },
  {
    slug: "topple-cannon",
    name: "Topple Cannon",
    updated: "October 2026",
    description:
      "What the Topple Cannon knock-down game does and does not collect. It has no internet access and asks for no permissions, so nothing can leave the tablet or TV.",
    intro:
      "Topple Cannon is a 3D cannon game for children and families on Fire tablets, Fire TV and Android: tap to fire and knock every crate off the platform. It collects nothing, sends nothing and has no account, and it does not ask for a single Android permission. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Topple Cannon Collects",
        content: [
          "Nothing. Topple Cannon has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks a child or a parent for a name, age, email, photo, voice or location.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it plays fully offline.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "To remember a player's progress, the app keeps a few things in its own private storage: the furthest level reached, the stars earned on each level, the coins collected, which cannons and balls have been unlocked and which ones are chosen, whether the first-shot hint has been shown, and the settings (music, sounds and easy mode).",
          "That is the complete list. There are no names, ages, device identifiers or timestamps. The data is excluded from Android and Amazon backups, other apps cannot read it, and it is deleted when the app is uninstalled. The Settings screen also has a Reset button, which asks before it clears anything.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The app declares no Android permissions: not internet, storage, camera, microphone, contacts, location, phone or vibration. Every model, picture, sound and tune is made by the app itself or bundled inside it.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Topple Cannon is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases and never sees any payment details. Cannons and balls are unlocked with coins earned while playing, never with money.",
        ],
      },
      {
        title: "Children",
        content: [
          "Topple Cannon is made for children and families and follows Amazon's Child-Directed App Policy and the US Children's Online Privacy Protection Act (COPPA). Because it collects no personal information at all, there is nothing to disclose, consent to, review or delete.",
          "The app contains no advertising, no in-app purchases, no chat, no online play, no web browser and no links out of the app, so a child cannot be sent anywhere or asked to buy anything.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Topple Cannon ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Topple Cannon, email sufyantechsolutions@gmail.com with the subject line: Topple Cannon Privacy.",
        ],
      },
    ],
  },
  {
    slug: "voice-studio",
    name: "Voice Studio",
    updated: "September 2026",
    description:
      "What the Voice Studio voice changer does with your recordings. Everything is processed on the device, the app has no internet access, and a clip only leaves when you share it.",
    intro:
      "Voice Studio changes your voice on Fire tablets and Android. Your recordings are processed on the device, the app has no internet access, and a clip only leaves the device when you share it yourself. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Voice Studio Collects",
        content: [
          "Nothing. Voice Studio has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for a name, email, age or location.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it works fully offline.",
        ],
      },
      {
        title: "Your Recordings",
        content: [
          "The microphone is used only while you are recording, after you tap the record button, and only while the app is on screen. Recording stops as soon as the app leaves the screen.",
          "Every voice effect is applied on the device itself. Recordings are never uploaded, analysed by a server, or used to train anything.",
          "Clips you save are kept in the app's own storage on the device. They are excluded from Android and Amazon cloud backups, and they are deleted when the app is uninstalled. You can delete any clip at any time from My clips.",
        ],
      },
      {
        title: "When A Clip Leaves The Device",
        content: [
          "Only when you choose to. Tapping Share hands the clip to the app you pick (for example email or a messaging app), and from then on that app's own privacy policy applies. Save to Music folder copies the clip to the device's shared Music/Voice Studio folder, where other apps on the same device can see it.",
          "Voice Studio never shares anything on its own.",
        ],
      },
      {
        title: "Audio Files You Open",
        content: [
          "If you open an existing audio file, the app reads it through the system file picker, which grants access to that one file only. The file is read once to apply a voice and is never changed or copied anywhere else.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "Microphone (RECORD_AUDIO): to record your voice, only while you are recording.",
          "Storage (WRITE_EXTERNAL_STORAGE), on Android 9 and older only: used solely for Save to Music folder. Newer versions of Android need no storage permission for this.",
          "There are no other permissions: not internet, camera, contacts, location or phone.",
        ],
      },
      {
        title: "Settings Kept On The Device",
        content: [
          "The app remembers the voice you last chose, whether background-noise clean-up is on, and any custom voices you create (their names and slider positions). These stay in the app's private storage and are removed when the app is uninstalled.",
        ],
      },
      {
        title: "Children",
        content: [
          "Voice Studio is a general-audience app and is not directed at children. It collects no personal information from anyone, so there is nothing to disclose, review or delete.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Voice Studio ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Voice Studio, email sufyantechsolutions@gmail.com with the subject line: Voice Studio Privacy.",
        ],
      },
    ],
  },
  {
    slug: "word-search-treasury",
    name: "Word Search Treasury",
    updated: "September 2026",
    description:
      "What the Word Search Treasury app does and does not collect. It asks for no permissions and has no internet access, so nothing can leave your TV or tablet.",
    intro:
      "Word Search Treasury is a word search puzzle game for Fire TV and Fire tablets. It asks for no permissions at all, has no internet access, and collects nothing. Your progress stays on the device. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Word Search Treasury Collects",
        content: [
          "Nothing. Word Search Treasury has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for your name, email, phone number or location, and the developer never receives any data from it.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it plays fully offline.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "To remember your progress, the app keeps a few things in its own private storage on the device: the puzzles you have solved with their stars and best times, the words found so far in a puzzle you have not finished, the hints you have earned, your Daily Puzzle days and streak, a few lifetime totals (words found, puzzles solved, mystery words found), and your settings (music, sound effects, letter ticks and the clock).",
          "None of this identifies you. Other apps cannot read it, it is not included in Android's cloud backup, and uninstalling the app deletes all of it. Reset progress in Settings deletes it too.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The released app requests no Android permissions whatsoever: not internet, storage, camera, microphone, contacts, location or phone.",
          "The word lists, the theme pictures, the music and the sound effects are bundled inside the app, and every puzzle is built on the device. None of this needs a permission.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Word Search Treasury is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app contains no in-app purchases and never sees any payment details. Hints are earned by solving puzzles and can never be bought.",
        ],
      },
      {
        title: "Children",
        content: [
          "Word Search Treasury is suitable for all ages and collects no data from anyone, including children. It contains no advertising, no in-app purchases, no gambling, no chat, no online play and no links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Word Search Treasury ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Word Search Treasury, email sufyantechsolutions@gmail.com with the subject line: Word Search Treasury Privacy.",
        ],
      },
    ],
  },
  {
    slug: "tidy-pdf",
    name: "Tidy PDF",
    subject: "Tidy PDF app for Windows",
    updated: "October 2026",
    description:
      "What the Tidy PDF Windows app does with your files. Every task runs on your own PC, nothing is uploaded, and there is no account, analytics or advertising.",
    intro:
      "Tidy PDF merges, splits, compresses, converts and signs PDF files on Windows PCs. It works fully offline: your documents are processed on your own computer and are never uploaded anywhere. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Tidy PDF Collects",
        content: [
          "Nothing. Tidy PDF has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives your documents or any information about you.",
          "The app contains no code that sends your files or your data over the internet. Every task runs on your PC, and the app works with no internet connection at all.",
        ],
      },
      {
        title: "Your Documents",
        content: [
          "Tidy PDF only opens the files you choose or drop into its window. It reads them and saves each result as a new file, next to the original or in a folder you pick in Settings. Your original files are never changed or overwritten.",
          "While a task runs, the result is written to a temporary file in the same folder. That file is deleted as soon as the task finishes or is cancelled.",
        ],
      },
      {
        title: "What Stays On Your PC",
        content: [
          "Tidy PDF remembers a few settings: light or dark mode, where to save results, whether Tidy PDF Pro is unlocked, and, in the free version, how many tasks you have done today.",
          "It also keeps a small log of errors to help fix problems. The log can contain file names and folder paths. It never leaves your PC unless you choose to send it to us, and Settings has a button that opens its folder.",
          "All of this is stored in the app's own folder on your PC and is removed when you uninstall Tidy PDF.",
        ],
      },
      {
        title: "Purchases",
        content: [
          "Tidy PDF Pro is an optional in-app purchase sold through the Microsoft Store. Microsoft handles the payment and your Microsoft account; Tidy PDF never sees any payment or account details.",
          "To check whether Pro is unlocked, the app asks the Microsoft Store on your PC. That exchange is between your PC and Microsoft and is covered by the Microsoft Privacy Statement.",
        ],
      },
      {
        title: "Children",
        content: [
          "Tidy PDF is a productivity tool for a general audience and is not directed at children. It collects no personal information from anyone.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Tidy PDF ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Tidy PDF, email sufyantechsolutions@gmail.com with the subject line: Tidy PDF Privacy.",
        ],
      },
    ],
  },
  {
    slug: "splash-pals",
    name: "Splash Pals",
    updated: "October 2026",
    description:
      "What the Splash Pals coloring book for children does and does not collect. It has no internet access; the camera is used only on the tablet, to turn a drawing into a page or to pick a color, and nothing leaves the device.",
    intro:
      "Splash Pals is a coloring book for children on Fire tablets and Android: tap a shape to fill it with color, earn stars and collect animal pals. It collects nothing, sends nothing and has no account. It can use the camera, but only on the tablet itself and only when a child chooses Magic Camera or Color Catcher. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Splash Pals Collects",
        content: [
          "Nothing. Splash Pals has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks a child or a parent for a name, age, email, voice or location.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it works fully offline.",
        ],
      },
      {
        title: "The Camera",
        content: [
          "Magic Camera takes a photo of a drawing on paper and turns it into black lines that the child can color in. The photo is processed on the tablet; only the finished line drawing is kept, as a page in the app's own storage. The photo itself is not saved and is never sent anywhere.",
          "Color Catcher shows the camera picture and reads the color in the middle of it, so the child can paint with that color. Only the color value is kept. No picture is saved.",
          "Android asks for the camera permission the first time either feature is used. Everything else in the app works without it, and the permission can be turned off at any time in the tablet's settings.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "The app keeps these things in its own private storage: the pictures a child finishes, unfinished pictures so they can be continued later, pages made with Magic Camera, the stars earned, the best result for each page, which pals have been unlocked and which one is chosen, colors caught with Color Catcher, the date of the last daily gift, and the settings (music, sounds, spoken praise and little hands mode).",
          "That is the complete list. There are no names, ages, device identifiers or location. The data is excluded from Android and Amazon backups, other apps cannot read it, and it is deleted when the app is uninstalled. The grown-ups screen also has a Start again button, which asks before it clears anything.",
        ],
      },
      {
        title: "Saving And Sharing Pictures",
        content: [
          "A finished picture or its certificate can be saved to the tablet's Photos, in a Splash Pals album, so it can be printed or kept. This happens only when someone taps Save.",
          "Sharing a picture opens Android's own share menu, and only after a grown-up answers a sum question. Splash Pals itself never sends a picture anywhere; whatever app the grown-up picks in the share menu handles it under its own policy.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "Camera: for Magic Camera and Color Catcher only, as described above.",
          "Storage: only on Android 9 and older, to save a picture to Photos when Save is tapped. Newer systems need no permission for that.",
          "No other permissions: not internet, microphone, contacts, location or phone.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Splash Pals is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases and never sees any payment details. Pals are unlocked with stars earned by coloring, never with money.",
        ],
      },
      {
        title: "Children",
        content: [
          "Splash Pals is made for children and follows Amazon's Child-Directed App Policy and the US Children's Online Privacy Protection Act (COPPA). Because it collects no personal information at all, there is nothing to disclose, consent to, review or delete.",
          "The app contains no advertising, no in-app purchases, no chat, no online play, no web browser and no links out of the app, so a child cannot be sent anywhere or asked to buy anything.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Splash Pals ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Splash Pals, email sufyantechsolutions@gmail.com with the subject line: Splash Pals Privacy.",
        ],
      },
    ],
  },
  {
    slug: "my-drawing",
    name: "My Drawing",
    updated: "November 2026",
    description:
      "What the My Drawing app for children does and does not collect. It has no internet access and no permissions; pictures stay inside the app on the tablet.",
    intro:
      "My Drawing is a drawing and coloring app for children on Fire tablets and Android: draw with crayon, marker and spray paint, or tap to fill 24 coloring pages, and keep every picture in My Gallery. It collects nothing, sends nothing and has no account. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What My Drawing Collects",
        content: [
          "Nothing. My Drawing has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks a child or a parent for a name, age, email, voice or location.",
          "The app requests no permissions at all, not even INTERNET. It has no technical ability to send anything anywhere, and it works fully offline.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "The app keeps these things in its own private storage: the pictures saved in My Gallery (for a coloring page, also its colors and which page it was, so it can be reopened), the picture on the easel if the app is closed in the middle of one, and the settings (sound effects on or off, and how often the rating question has been shown).",
          "That is the complete list. There are no names, ages, device identifiers or location. Other apps cannot read this storage, and it is deleted when the app is uninstalled. If the tablet's own backup is switched on, Android or Fire OS may include it in that backup, which the device owner controls.",
        ],
      },
      {
        title: "Sharing Pictures",
        content: [
          "A picture in My Gallery can be shared, but only after a grown-up answers a times-table question. Sharing opens Android's own share menu. My Drawing itself never sends a picture anywhere; whatever app the grown-up picks in the share menu handles it under its own policy.",
        ],
      },
      {
        title: "Links Out Of The App",
        content: [
          "The For grown-ups screen, reached only through the same times-table question, has two buttons: Rate this app and More apps from us. Both open the Amazon Appstore (or the Amazon website if the Appstore is not installed). After a few saved pictures the app may ask, at most twice, whether a grown-up would like to rate it; Rate us also goes through the question first.",
          "There are no other links, no web browser, no chat and no online play.",
        ],
      },
      {
        title: "Payments",
        content: [
          "My Drawing is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases and never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "My Drawing is made for children and follows Amazon's Child-Directed App Policy and the US Children's Online Privacy Protection Act (COPPA). Because it collects no personal information at all, there is nothing to disclose, consent to, review or delete.",
          "There is no advertising and nothing to buy inside the app, and everything that leaves the app is behind the grown-ups question.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of My Drawing ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about My Drawing, email sufyantechsolutions@gmail.com with the subject line: My Drawing Privacy.",
        ],
      },
    ],
  },
  {
    slug: "clayframe",
    name: "Clayframe",
    updated: "October 2026",
    description:
      "What the Clayframe stop motion studio does and does not collect. It has no internet access; the camera and microphone are used only on the tablet, and movies leave the device only when you export or share them.",
    intro:
      "Clayframe is a stop motion studio for Fire tablets and Android: take a picture, move your model a little, take another, then add titles, music and sound and play it back as a movie. It collects nothing, sends nothing and has no account. It uses the camera, and the microphone if you record a voiceover, but only on the tablet itself. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Clayframe Collects",
        content: [
          "Nothing. Clayframe has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for a name, age, email or location.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it works fully offline.",
        ],
      },
      {
        title: "The Camera",
        content: [
          "The camera screen shows the live picture so you can set up each shot. A picture is kept only when you press the shutter (or a volume key, a selfie remote or the timer does). Each picture is saved in the app's own private storage as part of your movie.",
          "Android asks for the camera permission the first time you open the camera. It can be turned off at any time in the tablet's settings; your saved movies stay and can still be edited and played.",
        ],
      },
      {
        title: "The Microphone",
        content: [
          "The microphone is used only to record a voiceover, and only while you are recording one. The recording is saved inside that movie in the app's private storage. Android asks for the microphone permission the first time you tap Record; everything else in the app works without it.",
        ],
      },
      {
        title: "Photos You Add",
        content: [
          "You can add pictures from the tablet to a movie, or pick a photo as a green-screen background. Clayframe opens Android's own file picker and can read only the files you choose there. A copy of each chosen picture is stored with the movie; the original is left untouched.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "The app keeps these things in its own private storage: your movies (their pictures, small preview copies, title cards, voiceover recordings, background photos and the movie settings such as speed, look, music and sound effects) and the app settings (default speed and shape, picture quality, ghost strength, grid, which camera to use, shutter sound, volume-key shutter and whether the tips card was closed).",
          "That is the complete list. There are no names, device identifiers or location. Movies are excluded from Android and Amazon backups, other apps cannot read them, and they are deleted when you delete the movie or uninstall the app.",
        ],
      },
      {
        title: "Exporting And Sharing",
        content: [
          "Export saves a finished movie as an MP4 video or a GIF in the tablet's gallery, in a Clayframe folder, so you can watch or keep it. This happens only when you tap Make movie.",
          "Share opens Android's own share menu. Clayframe itself never sends a movie anywhere; whatever app you pick in the share menu handles it under its own policy.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "Camera: to take the pictures for your movie, as described above.",
          "Microphone: to record a voiceover, only when you tap Record.",
          "Storage: only on Android 9 and older, to save an exported movie to the gallery. Newer systems need no permission for that.",
          "No other permissions: not internet, contacts, location or phone.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Clayframe is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Clayframe is a creative tool for all ages, and many families make movies with it together. Because it collects no personal information at all, there is nothing to disclose, consent to, review or delete. It contains no chat, no online play, no web browser and no links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Clayframe ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Clayframe, email sufyantechsolutions@gmail.com with the subject line: Clayframe Privacy.",
        ],
      },
    ],
  },
  {
    slug: "brushwave",
    name: "Brushwave",
    updated: "October 2026",
    description:
      "What the Brushwave drawing app does and does not collect. It has no internet access; drawings and photos stay on your device, and the photo cut-out runs on the device itself.",
    intro:
      "Brushwave is an offline drawing app for Fire tablets and Android: mirror and kaleidoscope drawing, ten brushes, shapes and text, a Photo Studio with an on-device background remover, and PNG and SVG export. It collects nothing, sends nothing and has no account. This page sets out exactly what the app can and cannot do, including why it asks for the permissions it asks for.",
    sections: [
      {
        title: "What Brushwave Collects",
        content: [
          "Nothing. Brushwave has no accounts, no sign-in, no analytics, no advertising and no crash reporting. It does not ask for your name, email, phone number or location.",
          "The app does not request the INTERNET permission at all, so it has no technical ability to send anything anywhere, and it works fully offline.",
        ],
      },
      {
        title: "Your Drawings",
        content: [
          "Drawings are saved automatically in the app's own private storage, so My drawings can reopen them. Other apps cannot read them, and they are deleted when you delete a drawing or uninstall the app.",
          "If your device's own backup is switched on, Android may include the app's files in that backup, under your device account's settings. Brushwave itself never uploads anything.",
          "When you tap Save, Brushwave writes a PNG into Pictures/Brushwave in your gallery; Save as SVG writes a vector file into Download/Brushwave. Those files belong to you and the app never sends them anywhere.",
        ],
      },
      {
        title: "Photos And The Background Remover",
        content: [
          "When you add a photo, Android's own picker asks you to choose it. Brushwave receives only the photo you picked; it cannot browse your gallery.",
          "Remove background works out the main subject of the photo with a small neural network (U2-Net) that is built into the app and runs on the device. The photo is never uploaded: there is no server and no internet connection involved. The cut-out, crop, effects and new background are kept with your drawing in the app's private storage.",
        ],
      },
      {
        title: "Sharing",
        content: [
          "Share opens Android's own share menu with a picture of your drawing. Brushwave never sends anything itself; whatever app you pick in the share menu handles the picture under its own policy.",
        ],
      },
      {
        title: "Display Over Other Apps",
        content: [
          'To let you draw on top of other apps, Brushwave asks for Android\'s "Display over other apps" permission when you first use that feature. It only lets the app place its own transparent canvas over the screen. It does not let Brushwave see, read or capture what is underneath.',
        ],
      },
      {
        title: "The Optional Accessibility Service",
        content: [
          "Brushwave includes an optional accessibility service for one technical reason: only an accessibility service may place a window above the status bar and the notification shade, so the on-screen drawing does not disappear when the shade is pulled down.",
          'The service is declared with canRetrieveWindowContent="false". It cannot read the text, contents or structure of any screen, and it does not. It performs no actions on your behalf and sends nothing anywhere. It also lets the volume keys act as shortcuts while drawing on the screen; it never records what you type.',
          "It is off unless you switch it on in Settings, and can be switched off there at any time. Everything else works without it.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "SYSTEM_ALERT_WINDOW: to place the drawing canvas over the screen, only when you use Draw on screen.",
          "FOREGROUND_SERVICE, FOREGROUND_SERVICE_SPECIAL_USE and POST_NOTIFICATIONS: to show the ongoing notification Android requires while the on-screen canvas is running, so you can always stop it.",
          "WRITE_EXTERNAL_STORAGE, on Android 9 and older only: to save a picture into your gallery. Newer systems need no storage permission for that.",
          "That is the complete list. Brushwave does not request internet, camera, microphone, contacts, location or phone permissions. The optional accessibility service is bound by Android itself through BIND_ACCESSIBILITY_SERVICE.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Brushwave is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Brushwave is a drawing tool for all ages. It collects no personal information from anyone, including children, and contains no advertising, chat, web browser or links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Brushwave ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Brushwave, email sufyantechsolutions@gmail.com with the subject line: Brushwave Privacy.",
        ],
      },
    ],
  },
  {
    slug: "lumen",
    name: "Lumen Calculator",
    updated: "October 2026",
    description:
      "What the Lumen Calculator app does and does not collect. It has no internet access and asks for no permissions; your calculations and history stay on your device.",
    intro:
      "Lumen is an offline calculator for Fire tablets and Android: a scientific calculator with history, graphing, 18 unit converters, a programmer mode and 15 everyday tools. It collects nothing, sends nothing and has no account, and it does not ask for a single Android permission. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Lumen Collects",
        content: [
          "Nothing. Lumen has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It does not ask for your name, email, phone number or location.",
          "The app does not request the INTERNET permission, so it has no technical ability to send anything anywhere, and it works fully offline.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "Lumen keeps your last 500 calculations in its history so you can look back at them, plus the functions you graph, the memory value and your settings (theme, number format, angle unit and so on). All of it is stored in the app's own private storage, which other apps cannot read.",
          'You can switch off "Save calculations" in Settings and clear the history at any time. Everything is deleted when you uninstall the app.',
          "If your device's own backup is switched on, Android may include the app's settings and history in that backup, under your device account's settings. Lumen itself never uploads anything.",
        ],
      },
      {
        title: "Copy And Share",
        content: [
          "Copy puts a result on your device's clipboard, where you can paste it into another app. Share opens Android's own share menu with the sum and its answer as text. Lumen never sends anything itself; whatever app you pick in the share menu handles the text under its own policy.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "None. Lumen does not request internet, storage, camera, microphone, contacts, location or phone permissions. The optional key vibration uses Android's standard touch feedback, which needs no permission.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Lumen is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Lumen is a calculator for a general audience. It collects no personal information from anyone, including children, and contains no advertising, chat, web browser or links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Lumen ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Lumen, email sufyantechsolutions@gmail.com with the subject line: Lumen Privacy.",
        ],
      },
    ],
  },
  {
    slug: "drift-off",
    name: "Drift Off",
    updated: "October 2026",
    description:
      "What the Drift Off sleep timer for Fire TV does and does not collect. It has no internet access; your timer, bedtime and settings stay on your Fire TV.",
    intro:
      "Drift Off is an offline sleep timer for Fire TV: it pauses what is playing at the time you choose, shows a goodnight screen, plays gentle sleep sounds it makes itself, and can stop a kids' TV at bedtime. It collects nothing, sends nothing and has no account. This page sets out exactly what the app can and cannot do, including why it asks for the permissions it asks for.",
    sections: [
      {
        title: "What Drift Off Collects",
        content: [
          "Nothing. Drift Off has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It does not ask for your name, email, phone number or location.",
          "The app does not request the INTERNET permission, so it has no technical ability to send anything anywhere, and it works fully offline. The sleep sounds are generated on the Fire TV itself; nothing is streamed.",
        ],
      },
      {
        title: "What Stays On Your Fire TV",
        content: [
          "Drift Off keeps the time your current timer ends, the timer length you used last, your bedtime settings (time, nights, wake-up time) and your choices for how the night ends. If you turn on the bedtime lock, it also keeps the four-arrow grown-up code you chose. All of it is stored in the app's own private storage, which other apps cannot read, and it is deleted when you uninstall the app.",
          "If your device's own backup is switched on, Android may include these settings in that backup, under your device account's settings. Drift Off itself never uploads anything.",
        ],
      },
      {
        title: "Other Apps And Your Viewing",
        content: [
          "To stop your show when the timer ends, Drift Off sends the same pause command the remote's pause button sends, and briefly takes over the sound, which tells the playing app to pause. It does not see which app is playing, what you are watching or for how long, and it keeps no record of your viewing.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "RECEIVE_BOOT_COMPLETED: to set your timer and bedtime again after the Fire TV restarts.",
          "SCHEDULE_EXACT_ALARM: so the timer ends on the minute you chose.",
          "USE_FULL_SCREEN_INTENT: on newer Fire TV software, the goodnight screen can only come to the front through a full-screen notification. It is used for nothing else.",
          "FOREGROUND_SERVICE, FOREGROUND_SERVICE_MEDIA_PLAYBACK and FOREGROUND_SERVICE_SPECIAL_USE: to keep a sleep sound playing, or to fade the volume over the last minutes of the timer, while another app is on screen.",
          "That is the complete list. Drift Off does not request internet, storage, camera, microphone, contacts, location or phone permissions.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Drift Off is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Drift Off is set up by grown-ups; its bedtime feature helps parents end TV time at night. It collects no personal information from anyone, including children, and contains no advertising, chat, web browser or links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Drift Off ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Drift Off, email sufyantechsolutions@gmail.com with the subject line: Drift Off Privacy.",
        ],
      },
    ],
  },
  {
    slug: "vigil",
    name: "Vigil",
    updated: "October 2026",
    description:
      "What the Vigil IP camera viewer for Fire TV does and does not collect. It connects only to the cameras you add, over your home network; no cloud, no account.",
    intro:
      "Vigil shows your own security cameras (RTSP and ONVIF cameras and recorders) live on your Fire TV. It talks to the cameras directly over your home network. There is no Vigil server, no cloud and no account, and nothing about you or your cameras is collected. This page sets out exactly what the app can and cannot do, including why it asks for the permissions it asks for.",
    sections: [
      {
        title: "What Vigil Collects",
        content: [
          "Nothing. Vigil has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It does not ask for your name, email, phone number or location.",
          "There is no Vigil server. The app never sends your camera pictures, addresses or logins anywhere; the developer cannot see them.",
        ],
      },
      {
        title: "Your Cameras And Their Video",
        content: [
          "The video goes straight from your camera to your Fire TV over your home network. Vigil shows it on screen and does not record, store or upload it.",
          "For each camera you add, Vigil keeps its name, brand, network address, stream address and login (username and password) in the app's own private storage on the Fire TV, so it can connect again. Other apps cannot read it, and it is deleted when you delete the camera or uninstall the app.",
          "Vigil's own data is excluded from Android backups, so your camera logins are not copied to any backup account.",
        ],
      },
      {
        title: "Finding Cameras On Your Network",
        content: [
          "\"Find cameras\" sends a standard ONVIF hello message on your home network and lists the cameras that answer. When you choose one and type its login, Vigil asks that camera, and only that camera, for its stream addresses. Nothing is sent outside your home network.",
        ],
      },
      {
        title: "Adding A Camera From Your Phone",
        content: [
          "While the \"Use your phone\" screen is open, the Fire TV serves a small web page on your home network at a random address shown in the QR code. The camera details you type on your phone go directly to your Fire TV. The page stops the moment you leave that screen, and nothing passes through the internet.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "INTERNET and ACCESS_NETWORK_STATE: to receive the video from your cameras on the home network and to ask ONVIF cameras for their stream addresses. Vigil contacts nothing on the internet.",
          "ACCESS_WIFI_STATE and CHANGE_WIFI_MULTICAST_STATE: \"Find cameras\" sends the ONVIF hello by Wi-Fi multicast, which some Fire TVs only let through when an app asks for it.",
          "That is the complete list. Vigil does not request storage, camera, microphone, contacts, location or phone permissions.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Vigil is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Vigil is a home-security tool for a general audience. It collects no personal information from anyone, including children, and contains no advertising, chat, web browser or links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Vigil ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Vigil, email sufyantechsolutions@gmail.com with the subject line: Vigil Privacy.",
        ],
      },
    ],
  },
  {
    slug: "mantel",
    name: "Mantel",
    updated: "October 2026",
    description:
      "What Mantel, the clock and weather app for Fire TV, does and does not collect. It asks the internet for one thing only: the weather forecast for the city you choose.",
    intro:
      "Mantel turns your Fire TV into a clock, with twelve clock faces, the weather, world clocks and a timer. It has no account and no Mantel server, and it collects nothing about you. The only time it uses the internet is to fetch the weather forecast for the city you pick, from the Norwegian Meteorological Institute (MET Norway). This page sets out exactly what that involves.",
    sections: [
      {
        title: "What Mantel Collects",
        content: [
          "Nothing. Mantel has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It does not ask for your name, email, phone number or location.",
          "There is no Mantel server, so the developer never receives anything from the app.",
        ],
      },
      {
        title: "The Weather Forecast",
        content: [
          "To show the weather, Mantel asks MET Norway's public forecast service (api.met.no) for the forecast at the city you chose. The request contains that city's map position, taken from the list of cities built into the app and rounded to about a kilometre, together with the app's name, which MET Norway asks every app to send.",
          "This is the city's position, not yours: Mantel never reads the Fire TV's location. As with any request on the internet, MET Norway can see the internet address it comes from; its own terms cover that. Mantel asks again when the forecast runs out (about every half hour), when you choose another city or when you press \"Update the weather now\". Turning off \"Show the weather\" stops the requests altogether.",
          "Weather data: MET Norway, under the Creative Commons 4.0 BY International licence.",
        ],
      },
      {
        title: "Your First City",
        content: [
          "On first start Mantel suggests the biggest city in your Fire TV's time zone, worked out from the time-zone setting alone. You can change it at any time in the menu.",
        ],
      },
      {
        title: "Settings Kept On The Fire TV",
        content: [
          "Your choices (clock face, colour, weather city, world-clock cities, timer, chime, night hours and the like) and the last forecast are kept in the app's own private storage on the Fire TV, so the clock looks the same tomorrow and can show the weather while the internet is down. Other apps cannot read them, and they are deleted when you uninstall Mantel.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "INTERNET: to fetch the weather forecast described above, and for nothing else.",
          "That is the complete list. Mantel does not request storage, camera, microphone, contacts, location or phone permissions. It keeps the TV screen on while the clock is showing, which needs no permission.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Mantel is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Mantel is a clock for a general audience. It collects no personal information from anyone, including children, and contains no advertising, chat, web browser or links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Mantel ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Mantel, email sufyantechsolutions@gmail.com with the subject line: Mantel Privacy.",
        ],
      },
    ],
  },
  {
    slug: "arena-scoreboard",
    name: "Arena Scoreboard",
    updated: "October 2026",
    description:
      "What Arena Scoreboard, the scoreboard and score keeper for Fire TV, does and does not collect. It works entirely on your TV and your home network; no account, no cloud.",
    intro:
      "Arena Scoreboard turns your Fire TV into a scoreboard for basketball, football, soccer, baseball, hockey, volleyball, pickleball, tennis, table tennis, badminton, cornhole, darts and any other game. Everything happens on the TV itself. There is no Arena Scoreboard server, no account and no cloud, and nothing about you is collected. This page sets out exactly what the app can and cannot do, including how the phone remote works.",
    sections: [
      {
        title: "What Arena Scoreboard Collects",
        content: [
          "Nothing. Arena Scoreboard has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It does not ask for your name, email, phone number or location.",
          "There is no Arena Scoreboard server, so the developer never receives anything from the app.",
        ],
      },
      {
        title: "Games And Settings On The Fire TV",
        content: [
          "The game in progress (team names, colours, scores, clocks and the sport's options), the options you used last for each sport, and your display choices are kept in the app's own private storage on the Fire TV, so a game survives a restart or a power cut. Other apps cannot read them, and they are deleted when you uninstall the app.",
          "Team and player names are whatever you type. They are shown only on your own TV and on phones you connect as a remote, and are never sent anywhere else.",
        ],
      },
      {
        title: "The Phone Remote",
        content: [
          "When you open \"Phone remote\", the Fire TV serves a small score page on your home network, at an address with a random code that is shown in the QR code. A phone on the same Wi-Fi that opens it sees the scoreboard and can press its buttons; the phone and the TV talk directly over your home network, and nothing passes through the internet.",
          "The page keeps working while the app is open, so a phone that scanned the code can stay connected during the game. It stops when you leave the app. Anyone you give the address to, on your own network, can score; there is nothing else they can see or change.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "INTERNET: only so the Fire TV can serve the phone remote page on your home network, as described above. The app contacts nothing on the internet.",
          "That is the complete list. Arena Scoreboard does not request storage, camera, microphone, contacts, location or phone permissions. It keeps the TV screen on while it is open, which needs no permission.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Arena Scoreboard is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Arena Scoreboard is a scorekeeping tool for a general audience. It collects no personal information from anyone, including children, and contains no advertising, chat, web browser or links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Arena Scoreboard ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Arena Scoreboard, email sufyantechsolutions@gmail.com with the subject line: Arena Scoreboard Privacy.",
        ],
      },
    ],
  },
  {
    slug: "countdown-studio",
    name: "Countdown Studio",
    updated: "October 2026",
    description:
      "What Countdown Studio, the countdown and stage timer app for Fire TV, does and does not collect. It works entirely on your TV; no account, no cloud, no internet needed.",
    intro:
      "Countdown Studio shows countdowns to Christmas, New Year, birthdays and any date you choose on your Fire TV, and includes a stage timer, a visual timer and a stopwatch. Everything happens on the TV itself. There is no Countdown Studio server, no account and no cloud, and nothing about you is collected. This page sets out exactly what the app can and cannot do, including how the stage timer's phone remote works.",
    sections: [
      {
        title: "What Countdown Studio Collects",
        content: [
          "Nothing. Countdown Studio has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It does not ask for your name, email, phone number or location.",
          "There is no Countdown Studio server, so the developer never receives anything from the app, and the app needs no internet connection.",
        ],
      },
      {
        title: "Your Countdowns And Timers",
        content: [
          "The countdowns you add (their names, dates, times and scenes), the timer and stopwatch settings, and the messages you put on the screen are kept in the app's own private storage on the Fire TV, so they are still there after a restart. Other apps cannot read them, and they are deleted when you uninstall the app.",
          "Holiday dates are worked out on the TV itself from the TV's date and time zone.",
        ],
      },
      {
        title: "The Stage Timer's Phone Remote",
        content: [
          "When you open \"Phone remote\" on the stage timer, the Fire TV serves a small page on your home network, at an address with a random code that is shown in the QR code. A phone on the same Wi-Fi that opens it can start, pause and change the timer and put a message on the screen; the phone and the TV talk directly over your home network, and nothing passes through the internet.",
          "The page keeps working while the app is open and stops when you leave the app. Anyone you give the address to, on your own network, can control the timer; there is nothing else they can see or change.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "INTERNET: only so the Fire TV can serve the phone remote page on your home network, as described above. The app contacts nothing on the internet.",
          "That is the complete list. Countdown Studio does not request storage, camera, microphone, contacts, location or phone permissions. It keeps the TV screen on while it is open, which needs no permission.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Countdown Studio is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Countdown Studio is for a general audience. It collects no personal information from anyone, including children, and contains no advertising, chat, web browser or links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Countdown Studio ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Countdown Studio, email sufyantechsolutions@gmail.com with the subject line: Countdown Studio Privacy.",
        ],
      },
    ],
  },
  {
    slug: "frameside",
    name: "Frameside",
    updated: "October 2026",
    description:
      "What Frameside, the photo frame and slideshow app for Fire TV, does and does not collect. Your photos go from your phone to your TV over your own Wi-Fi and stay on the TV; no account, no cloud.",
    intro:
      "Frameside turns your Fire TV into a digital photo frame. You send photos from your phone to the TV over your home Wi-Fi, and the TV shows them as a slideshow. There is no Frameside server, no account and no cloud: your photos are never uploaded to the internet, and nothing about you is collected. This page sets out exactly what the app does with your photos.",
    sections: [
      {
        title: "What Frameside Collects",
        content: [
          "Nothing. Frameside has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It does not ask for your name, email, phone number or location.",
          "There is no Frameside server, so the developer never receives anything from the app, and never sees your photos.",
        ],
      },
      {
        title: "How Photos Reach The TV",
        content: [
          "When you open \"Add photos from your phone\", the Fire TV serves a small page on your home network, at an address with a random code that is shown in the QR code. A phone on the same Wi-Fi that opens it can choose photos and send them; they travel directly from the phone to the TV over your home network and never pass through the internet.",
          "Before sending, the page on your phone turns each photo the right way up and shrinks it to TV size. The page stops when you leave the app. Anyone you give the address to, on your own network, can send photos to your TV and see small previews of the latest ones; nothing else can be seen or changed.",
        ],
      },
      {
        title: "Your Photos On The TV",
        content: [
          "Your photos, their small previews and the album names are kept in the app's own private storage on the Fire TV. Other apps cannot read them, and they are excluded from Android backups. You can delete any photo, any album, or all of them in the app, and everything is deleted when you uninstall it.",
          "Frameside keeps only the picture itself at TV size, not the original file; details such as where a photo was taken are not stored.",
        ],
      },
      {
        title: "The Built-In Galleries",
        content: [
          "The Nature and Art pictures that come with the app are public-domain images from the US National Park Service, The Metropolitan Museum of Art and the Cleveland Museum of Art, stored inside the app. Showing them involves no internet connection.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "INTERNET: only so the Fire TV can serve the page your phone uses to send photos, on your home network, as described above. The app contacts nothing on the internet.",
          "That is the complete list. Frameside does not request storage, camera, microphone, contacts, location or phone permissions. It keeps the TV screen on while it is open, which needs no permission.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Frameside is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Frameside is for a general audience. It collects no personal information from anyone, including children, and contains no advertising, chat, web browser or links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Frameside ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Frameside, email sufyantechsolutions@gmail.com with the subject line: Frameside Privacy.",
        ],
      },
    ],
  },
  {
    slug: "minaret",
    name: "Minaret",
    updated: "October 2026",
    description:
      "What Minaret, the prayer times and masjid display app for Fire TV, does and does not collect. Prayer times are calculated on the TV; no account, no location tracking, nothing sent to the internet.",
    intro:
      "Minaret shows prayer times on your Fire TV, at home or in a masjid. It works out every time on the TV itself from the position of the sun, for a city you choose by hand. There is no Minaret server, no account and no cloud, and nothing about you is collected. This page sets out exactly what the app keeps and why.",
    sections: [
      {
        title: "What Minaret Collects",
        content: [
          "Nothing. Minaret has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It does not ask for your name, email, phone number or location.",
          "There is no Minaret server, so the developer never receives anything from the app.",
        ],
      },
      {
        title: "Your Place And The Prayer Times",
        content: [
          "Minaret does not use the TV's location. On first start it suggests the biggest city in the TV's time zone; you confirm it, pick another from the list of cities built into the app, or type coordinates. The city, the calculation method and your other settings are kept only on the TV.",
          "The prayer times, the Hijri date and the Qibla direction are calculated on the TV. No internet connection is used for any of them.",
        ],
      },
      {
        title: "Setting Up From Your Phone",
        content: [
          "When you open \"Set up from your phone\", the Fire TV serves a small page on your home network, at an address with a random code that is shown in the QR code. A phone on the same Wi-Fi that opens it can change the masjid's name, iqamah and Jumu'ah times and notices, send an adhan recording, and view the month's timetable. Everything travels directly between the phone and the TV over your home network and never passes through the internet.",
          "The page stops when you leave the app. Anyone you give the address to, on your own network, can make these changes; nothing else on the TV can be seen or changed.",
        ],
      },
      {
        title: "Adhan Recordings And Notices",
        content: [
          "An adhan recording you send is stored in the app's own private storage on the Fire TV and played only on that TV. So are the masjid name and notices you type. Other apps cannot read them, and they are excluded from Android backups. You can remove a recording in the app, and everything is deleted when you uninstall it.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "INTERNET: only so the Fire TV can serve the page your phone uses to set it up, on your home network, as described above. The app contacts nothing on the internet.",
          "That is the complete list. Minaret does not request location, storage, camera, microphone, contacts or phone permissions. It keeps the TV screen on while it is open, which needs no permission.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Minaret is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Minaret is for a general audience. It collects no personal information from anyone, including children, and contains no advertising, chat, web browser or links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Minaret ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Minaret, email sufyantechsolutions@gmail.com with the subject line: Minaret Privacy.",
        ],
      },
    ],
  },
  {
    slug: "device-vitals",
    name: "Device Vitals",
    updated: "October 2026",
    description:
      "What Device Vitals, the battery health, storage and cleaner app, does and does not collect. It has no internet permission: everything it reads stays on your device.",
    intro:
      "Device Vitals checks your battery's health, shows what fills your storage, and helps you clean out junk files. To do that it reads information about your device, its files and its apps, but it has no permission to use the internet at all, so nothing it reads can ever leave your device. There is no account, no server and no advertising. This page sets out exactly what the app reads and why.",
    sections: [
      {
        title: "What Device Vitals Collects",
        content: [
          "Nothing. Device Vitals has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It does not ask for your name, email, phone number or location.",
          "The app does not even request Android's internet permission, so it cannot send anything anywhere. The developer never receives any information from it.",
        ],
      },
      {
        title: "Battery Readings",
        content: [
          "The app reads the battery's level, charging current, voltage, temperature and the capacity figures Android reports. If you turn on the optional battery monitor, it keeps a log of these readings and of each charge, so it can measure how much your battery holds and ring the charge and heat alarms you set.",
          "This log is kept in the app's own private storage on your device, covers recent days only, and is deleted when you uninstall the app. The monitor shows a notification while it runs and can be turned off at any time.",
        ],
      },
      {
        title: "Your Files",
        content: [
          "With your permission (All files access on Android 11 and newer, storage access on older versions), the app looks through shared storage to sort files by kind, find large files, duplicates and junk such as temporary files, logs, thumbnails and leftover installers. It reads names, sizes and dates, and compares the content of same-sized files only to find exact duplicates.",
          "Nothing is deleted unless you choose it and confirm. Your files are never copied, uploaded or shared by the app.",
        ],
      },
      {
        title: "Your Apps",
        content: [
          "With your permission (Usage access), the app reads how much space each installed app uses, its cache, and when you last opened it, so it can show which apps use the most space and how much cache can be cleared. It lists your installed apps for the same reason. From the app list you can open Android's own app info or uninstall screens.",
          "Clearing app caches is done by Android itself, after it asks you to confirm.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "All files access / storage: to find and remove junk, large files and duplicates you choose. Usage access and the list of installed apps: to show app sizes and caches. Uninstall request: to open Android's uninstall dialog for an app you pick.",
          "Foreground service, notifications, start at boot, vibration and battery-optimisation exemption: only for the optional battery monitor and its alarms. That is the complete list; there is no internet, camera, microphone, contacts or location permission.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Device Vitals is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Device Vitals is for a general audience. It collects no personal information from anyone, including children, and contains no advertising, chat, web browser or links out of the app.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Device Vitals ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Device Vitals, email sufyantechsolutions@gmail.com with the subject line: Device Vitals Privacy.",
        ],
      },
    ],
  },
  {
    slug: "brisk",
    name: "Brisk",
    updated: "October 2026",
    description:
      "What Brisk, the QR code scanner and QR code maker, does and does not collect. It has no internet permission: codes are read on your device and your history stays there.",
    intro:
      "Brisk reads QR codes and barcodes with your camera or from your pictures, and makes QR codes of your own. It does all of this on your device. Brisk has no permission to use the internet, no account and no advertising, so nothing it reads can be sent anywhere. This page sets out exactly what the app touches and why.",
    sections: [
      {
        title: "What Brisk Collects",
        content: [
          "Nothing. Brisk has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It does not ask for your name, email, phone number or location.",
          "The app does not request Android's internet permission, so it cannot send anything anywhere. The developer never receives any information from it.",
        ],
      },
      {
        title: "The Camera",
        content: [
          "With your permission, Brisk uses the camera only to look for codes in the live picture. The picture is read in memory, frame by frame, and thrown away at once. Nothing is recorded, saved or shared. You can refuse the camera and still scan pictures from your gallery.",
        ],
      },
      {
        title: "Pictures You Choose",
        content: [
          "When you pick a picture to scan, or share one to Brisk, the app reads that one picture to find codes in it. When you add your own logo to a QR code you make, that picture is used to draw the code. Brisk keeps no copy of either picture.",
          "QR codes you save are written to your gallery in Pictures/Brisk; codes you share go only to the app you choose.",
        ],
      },
      {
        title: "Your History",
        content: [
          "The codes you scan or make are kept in a history in the app's own private storage on your device, so you can find them again. You can delete any of them, clear it all, or turn history off in Settings, and everything is deleted when you uninstall the app. If you export your history, the spreadsheet goes only where you send it.",
        ],
      },
      {
        title: "Links And Actions",
        content: [
          "Brisk checks links for warning signs on your device, without contacting any server. A link, a map, a search, a phone call, a message or a payment is only handed to the matching app on your device when you tap its button. What that app does is covered by its own privacy policy.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "CAMERA: to read codes, as described above. VIBRATE: a short buzz when a code is read. WRITE_EXTERNAL_STORAGE, on Android 9 and older only: to save a QR code you made to your gallery.",
          "That is the complete list. Brisk does not request internet, location, contacts, microphone or phone permissions; adding a contact or an event opens your own contacts or calendar app for you to confirm.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Brisk is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details. Payment QR codes you scan are only displayed; paying happens in your own bank or wallet app.",
        ],
      },
      {
        title: "Children",
        content: [
          "Brisk is for a general audience. It collects no personal information from anyone, including children, and contains no advertising or chat.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Brisk ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Brisk, email sufyantechsolutions@gmail.com with the subject line: Brisk Privacy.",
        ],
      },
    ],
  },
  {
    slug: "hush-diary",
    name: "Hush Diary",
    updated: "October 2026",
    description:
      "What Hush Diary, the private diary with a lock, does and does not collect. It has no internet permission: your entries and photos are encrypted and stay on your device.",
    intro:
      "Hush Diary is a private diary. Everything you write, every mood you record and every photo you add stays on your device, encrypted, and the app has no permission to use the internet. There is no account, no advertising and no analytics. This page sets out exactly what the app touches and why.",
    sections: [
      {
        title: "What Hush Diary Collects",
        content: [
          "Nothing. Hush Diary has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives your entries, your moods, your photos or anything else from the app.",
          "The app does not request Android's internet permission, so it cannot send anything anywhere.",
        ],
      },
      {
        title: "Your Diary",
        content: [
          "Your entries, with their titles, text, moods, weather, activities, tags and dates, are stored only in the app's own private storage on your device. They are encrypted with AES-256.",
          "The first name you may give for the greeting, and your settings, are stored on your device only.",
          "Everything is deleted when you uninstall the app. Hush Diary is excluded from Android's cloud backup, so your diary is never copied to any online backup without you knowing; only a backup file you make yourself leaves the app.",
        ],
      },
      {
        title: "The Lock",
        content: [
          "If you set a PIN or password, your diary's key is kept only in a form locked by that PIN or password, and by a recovery code that is shown to you once and can be viewed again only while the diary is open. Neither your PIN, your password nor your recovery code is stored in readable form or sent anywhere.",
          "Nobody, including the developer, can open your diary without your PIN, password or recovery code. If you lose all of them, the diary cannot be recovered.",
          "When \"Hide in recent apps\" is on, the app also blocks screenshots of itself.",
        ],
      },
      {
        title: "Photos",
        content: [
          "When you add a photo to an entry, you choose it from your gallery. Hush Diary makes its own resized copy, encrypts it and keeps it in its private storage. Your original photo is not changed, and the app reads no other pictures.",
        ],
      },
      {
        title: "Backups, Exports And Sharing",
        content: [
          "A backup is one file, locked with a password you choose when you make it, saved to the place you pick. A PDF or text export is not locked, so anyone who has the file can read it. Sharing an entry as text hands it only to the app you choose. What happens to a file or text after that is up to you and that app.",
        ],
      },
      {
        title: "Notifications",
        content: [
          "If you turn on the daily reminder, the app shows a notification at the time you choose. It never contains anything from your diary. POST_NOTIFICATIONS and RECEIVE_BOOT_COMPLETED are used only for this reminder.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "POST_NOTIFICATIONS: the optional daily reminder. RECEIVE_BOOT_COMPLETED: to set the reminder again after a restart.",
          "That is the complete list. Hush Diary does not request internet, camera, microphone, location, contacts or storage permissions; photos are picked through the system's own picker.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Hush Diary is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Hush Diary is for a general audience and is not directed at children under 13. It collects no personal information from anyone, and contains no advertising, chat or social features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Hush Diary ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Hush Diary, email sufyantechsolutions@gmail.com with the subject line: Hush Diary Privacy.",
        ],
      },
    ],
  },
  {
    slug: "glowscope",
    name: "Glowscope",
    updated: "October 2026",
    description:
      "What Glowscope, the kaleidoscope and mirror drawing app, does and does not collect. It has no internet permission: your drawings stay on your device.",
    intro:
      "Glowscope is a drawing app with mirror and kaleidoscope drawing, and a canvas that can float over any app on your screen. It collects nothing, sends nothing and has no account. This page sets out exactly what the app can and cannot do, including why it asks for the permissions it asks for.",
    sections: [
      {
        title: "What Glowscope Collects",
        content: [
          "Nothing. Glowscope has no accounts, no sign-in, no analytics, no advertising and no crash reporting. It does not ask for your name, email, phone number or location, and the developer never receives anything from the app.",
          "The app does not request Android's internet permission, so it cannot send anything anywhere.",
        ],
      },
      {
        title: "Your Drawings",
        content: [
          "Every drawing saves itself into the app's own private storage on your device, so it can be opened again from My drawings. Your settings (colours, brush, theme and language) are stored there too. Nothing is uploaded.",
          "Android's own device backup may include this private storage, as it does for most apps, if you have turned backup on for your device. Glowscope itself never sends it anywhere.",
          "Everything is deleted when you uninstall the app.",
        ],
      },
      {
        title: "Saving And Sharing",
        content: [
          "When you tap Save to gallery, Glowscope writes a PNG into Pictures/Glowscope on your device. That file belongs to you; the app never reads it back or sends it anywhere.",
          "When you tap Share, Android's share sheet hands the picture only to the app you choose. What happens to it after that is up to you and that app.",
        ],
      },
      {
        title: "Photos You Add",
        content: [
          "If you use the Image button, Android's own picker asks you to choose one photo. Glowscope receives only the photo you picked and places it on the page. It cannot browse your gallery and never copies your photos anywhere.",
        ],
      },
      {
        title: "Display Over Other Apps",
        content: [
          'To draw on the screen, Glowscope needs Android’s "Display over other apps" permission. It only lets the app place its own transparent canvas and tool panel on top of the screen. It does not let Glowscope see, read or capture what is underneath.',
        ],
      },
      {
        title: "The Accessibility Service",
        content: [
          "Glowscope includes an optional accessibility service for one technical reason: only an accessibility service may place a window above the status bar and the notification shade. Without it, your marks disappear whenever the shade is pulled down.",
          'The service is declared with canRetrieveWindowContent="false". It cannot read the text, contents or structure of any screen, and it does not. It performs no actions on your behalf and sends nothing anywhere.',
          "While drawing on screen, it also lets the volume keys act as shortcuts. It never records what you type.",
          "The service is entirely optional. Glowscope works without it; you simply cannot draw over the notification shade.",
        ],
      },
      {
        title: "Links To The Appstore",
        content: [
          "Rate Glowscope and More apps open pages in the Amazon Appstore app. Glowscope sends nothing with them; anything you do there is covered by Amazon's own privacy notice.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "SYSTEM_ALERT_WINDOW: to place the drawing canvas over the screen.",
          "FOREGROUND_SERVICE, FOREGROUND_SERVICE_SPECIAL_USE and POST_NOTIFICATIONS: to show the ongoing notification Android requires while drawing on screen, so you can always stop it.",
          "WRITE_EXTERNAL_STORAGE and READ_EXTERNAL_STORAGE, on Android 9 and below only: to save a PNG into your gallery. On Android 10 and above no storage permission is used at all.",
          "That is the complete list. Glowscope does not request internet, camera, microphone, contacts, location or phone permissions.",
          "The optional accessibility service is bound by Android itself through BIND_ACCESSIBILITY_SERVICE; it is enabled only if you turn it on in Settings, and can be turned off there at any time.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Glowscope is sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Glowscope is for a general audience. It collects no personal information from anyone, including children, and contains no advertising, chat or social features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Glowscope ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Glowscope, email sufyantechsolutions@gmail.com with the subject line: Glowscope Privacy.",
        ],
      },
    ],
  },
  {
    slug: "stagelight",
    name: "Stagelight",
    updated: "October 2026",
    description:
      "What Stagelight, the sheet music reader and page turner, does and does not collect. It requests no permissions at all: your music, marks and setlists stay on your device.",
    intro:
      "Stagelight turns a tablet into a music stand: it shows your sheet music, turns pages by tap, swipe or Bluetooth pedal, keeps setlists, and lets you write on your music. It collects nothing, sends nothing and has no account. This page sets out exactly what the app touches and why.",
    sections: [
      {
        title: "What Stagelight Collects",
        content: [
          "Nothing. Stagelight has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It does not ask for your name, email, phone number or location.",
          "The app requests no Android permissions at all, including the internet permission, so it cannot send anything anywhere. The developer never receives any information from it.",
        ],
      },
      {
        title: "Your Music",
        content: [
          "When you import a PDF or photos of sheet music, you choose the files in your device's own file picker, and Stagelight copies them into its private storage on your device so they are always ready on the stand. The details you add (titles, composers, keys, tags, tempos, bookmarks), the marks you draw on pages and your setlists are kept there too.",
          "Everything is deleted when you delete a score or uninstall the app. Stagelight never uploads, shares or scans your music for any other purpose.",
        ],
      },
      {
        title: "Backups",
        content: [
          "If you make a backup, Stagelight writes one file to the place you pick in the system's save dialog, and nowhere else. Restoring reads only the backup file you choose.",
        ],
      },
      {
        title: "Page-Turner Pedals",
        content: [
          "Bluetooth page turners are paired in your device's own Bluetooth settings. Stagelight only listens for the key presses they send (such as the arrow and page keys) while a score is open, to turn pages. It does not use Bluetooth itself.",
        ],
      },
      {
        title: "Links To The Appstore",
        content: [
          "The Rate and More apps buttons open the Amazon Appstore, or amazon.com in your browser on devices without the Appstore. Stagelight sends nothing with them; what the Appstore does is covered by Amazon's own privacy policy.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Stagelight is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Stagelight is for a general audience, including young music students. It collects no personal information from anyone, including children, and contains no advertising, chat or social features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Stagelight ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Stagelight, email sufyantechsolutions@gmail.com with the subject line: Stagelight Privacy.",
        ],
      },
    ],
  },
  {
    slug: "lobbylog",
    name: "Lobbylog",
    updated: "October 2026",
    description:
      "What Lobbylog, the visitor sign-in, waitlist and feedback kiosk, does and does not collect. It requests no permissions at all: every record stays on the tablet.",
    intro:
      "Lobbylog turns a tablet at a front desk into a kiosk where visitors sign in and out, join a waitlist or rate their visit. The business that runs the kiosk decides what it asks. Lobbylog itself collects nothing, sends nothing and has no account. This page explains what is stored, where, and who can see it.",
    sections: [
      {
        title: "What The Developer Collects",
        content: [
          "Nothing. Lobbylog has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind.",
          "The app requests no Android permissions at all, including the internet permission, so it cannot send anything anywhere. The developer never receives any information from it, about the business or about its visitors.",
        ],
      },
      {
        title: "What Visitors Enter",
        content: [
          "Visitors type what the business's kiosk asks for: their name and, if the business turns them on, a phone number, email, company, the person they are visiting, the reason for the visit, answers to the business's own questions, a signature, a waitlist party size or service, and ratings with optional comments.",
          "All of it is saved only in the app's private storage on that tablet, for the business that runs it. Other visitors never see it: the sign-out list shows only a first name and an initial.",
        ],
      },
      {
        title: "Who Can See The Records",
        content: [
          "The visitor log, waitlist and comments are shown only in the staff area, which the business can protect with a PIN. Staff can save records as a spreadsheet file to a place they choose; from then on that file is the business's responsibility.",
          "Records older than the period the business chooses (30 days, 90 days, a year, or always) are deleted automatically, and staff can delete all records at any time. Uninstalling the app deletes everything.",
        ],
      },
      {
        title: "The Business's Responsibilities",
        content: [
          "The business that runs a Lobbylog kiosk decides what to ask and how long to keep it, and is responsible for telling its visitors how it uses their details, as local privacy law requires.",
        ],
      },
      {
        title: "Links To The Appstore",
        content: [
          "The Rate and More apps buttons, shown only in the staff area, open the Amazon Appstore, or amazon.com in a browser on devices without the Appstore. Lobbylog sends nothing with them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Lobbylog is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Children",
        content: [
          "Lobbylog is a tool for businesses and is not directed at children. It collects no personal information for the developer from anyone.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Lobbylog ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Lobbylog, email sufyantechsolutions@gmail.com with the subject line: Lobbylog Privacy.",
        ],
      },
    ],
  },
  {
    slug: "tilevoice",
    name: "Tilevoice",
    updated: "October 2026",
    description:
      "What Tilevoice, the AAC talking picture board, does and does not collect. It has no internet permission: words, photos and voice recordings stay on the tablet.",
    intro:
      "Tilevoice is an AAC (augmentative and alternative communication) app: people who cannot speak, or find speaking hard, tap picture tiles and the tablet says the words. Families and therapists can add their own photos and record a real voice for any word. Tilevoice collects nothing, sends nothing and has no account. This page sets out exactly what the app touches and why.",
    sections: [
      {
        title: "What The Developer Collects",
        content: [
          "Nothing. Tilevoice has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind.",
          "The app does not request Android's internet permission, so it cannot send anything anywhere. The developer never receives any information from it.",
        ],
      },
      {
        title: "Words, Photos And Recordings",
        content: [
          "The boards and words, the photos added to tiles and the voice recordings are kept only in the app's private storage on the tablet. Photos are chosen in the tablet's own picture picker or taken with its camera app; Tilevoice keeps a small square copy and nothing else.",
          "Phrases typed on the keyboard and the words used most are remembered on the tablet only, to suggest words. Everything is deleted when you start over, delete a tile, or uninstall the app.",
        ],
      },
      {
        title: "The Microphone",
        content: [
          "Tilevoice asks for the microphone only when a grown-up taps Record on a tile, to record a family member saying that word. Recording stops when they tap Stop, and the recording is played only when that tile is chosen. The microphone is never used at any other time, and nothing is ever listened to or sent anywhere.",
        ],
      },
      {
        title: "Speech",
        content: [
          "Words are spoken by the text-to-speech voice already installed on the tablet. Tilevoice uses offline voices only and sends no text anywhere.",
        ],
      },
      {
        title: "Backups",
        content: [
          "A backup is one file written to the place a grown-up picks in the tablet's save dialog, and nowhere else. Restoring reads only the file they choose.",
        ],
      },
      {
        title: "Children",
        content: [
          "Tilevoice is used by children and adults. It collects no personal information from anyone, contains no advertising, chat or social features, and has no links a child can reach: the settings, the Rate and More apps buttons, and the Appstore links are behind a grown-ups-only check.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Tilevoice is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Tilevoice ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Tilevoice, email sufyantechsolutions@gmail.com with the subject line: Tilevoice Privacy.",
        ],
      },
    ],
  },
  {
    slug: "buttonrescue",
    name: "Button Rescue",
    updated: "October 2026",
    description:
      "What Button Rescue, the on-screen power, lock and volume buttons app, does and does not collect. Its accessibility service reads nothing on the screen, and the app has no internet permission.",
    intro:
      "Button Rescue puts the power, lock and volume buttons on the screen for people whose hardware buttons are broken or hard to press. It opens the device's own power menu, locks the screen, changes the volume, shows a floating button, and can turn the screen on with a shake or a wave. It collects nothing, sends nothing and has no account. This page sets out exactly what the app touches and why.",
    sections: [
      {
        title: "What The Developer Collects",
        content: [
          "Nothing. Button Rescue has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind.",
          "The app does not request Android's internet permission, so it cannot send anything anywhere. The developer never receives any information from it.",
        ],
      },
      {
        title: "The Accessibility Service",
        content: [
          "Android allows only an accessibility service to open the power menu, lock the screen or take a screenshot for another app. Button Rescue uses its accessibility service for exactly these system actions (power menu, lock, screenshot, notifications, quick settings, back, home and recent apps) and to show its floating button. It is switched on by you in the system's Accessibility settings, after the app explains what it does, and you can switch it off there at any time.",
          "The service is set up to receive no accessibility events and no window content. It cannot see, read or record what is on your screen or what you type, and it collects nothing from other apps.",
        ],
      },
      {
        title: "Sensors And Waking The Screen",
        content: [
          "If you switch on Shake to wake or Wave to wake, the app reads the motion sensor and the proximity sensor only while the screen is off, and only for the time you choose in the settings, to notice a shake or a wave and turn the screen on. The readings are used at that moment and never stored or sent.",
        ],
      },
      {
        title: "Screen Lock On Older Devices",
        content: [
          "On Android 8 and older, locking the screen needs the device admin permission. Button Rescue asks for it only there, and only for the single power to lock the screen. It never uses any other admin power. Turn it off in Settings, Security, Device admin apps before uninstalling the app.",
        ],
      },
      {
        title: "Screenshots, Volume And Settings",
        content: [
          "Screenshots are taken by the system and saved by the system, in its usual place; Button Rescue never opens, reads or copies them. Volume changes go straight to the system. Your settings (the floating button's size and position, the language, the theme) are kept only on your device.",
        ],
      },
      {
        title: "Children",
        content: [
          "Button Rescue is a utility for all ages. It collects no personal information from anyone and contains no advertising, chat or social features.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Button Rescue is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Button Rescue ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Button Rescue, email sufyantechsolutions@gmail.com with the subject line: Button Rescue Privacy.",
        ],
      },
    ],
  },
  {
    slug: "cueglass",
    name: "Cueglass",
    updated: "October 2026",
    description:
      "What Cueglass, the teleprompter for Fire tablets and Fire TV, does and does not collect. Scripts stay on your device; the microphone only measures loudness for voice-paced scrolling; the phone remote works only on your home network.",
    intro:
      "Cueglass is a teleprompter: you write or import a script and it scrolls on the screen while you speak. It can be paced by your voice and driven from your phone's browser over your home Wi-Fi. Cueglass has no account and sends nothing to the developer. This page sets out exactly what the app touches and why.",
    sections: [
      {
        title: "What The Developer Collects",
        content: [
          "Nothing. Cueglass has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any information from it.",
        ],
      },
      {
        title: "Your Scripts",
        content: [
          "Scripts are kept only in the app's private storage on your device. A text file you open is read once to create a script; a script you save as a text file is written only to the place you pick in the system's save dialog. Deleting a script or uninstalling the app removes them.",
        ],
      },
      {
        title: "The Microphone",
        content: [
          "Cueglass uses the microphone only when you switch on Voice-paced scrolling, and only while a script is scrolling. It measures how loud the sound is, many times a second, to decide whether to move the text; each short slice of sound is turned into one loudness number and thrown away. Nothing is recorded, stored or sent anywhere.",
        ],
      },
      {
        title: "The Phone Remote And The Network",
        content: [
          "Cueglass asks for the internet permission only for the phone remote. When you open the phone remote screen, the app serves one small web page on your home network, at a random address shown in the QR code. A phone on the same Wi-Fi that opens that address can start, stop and adjust the prompter, see the titles of your scripts, and send a new script to the device. The page is not reachable from the internet, works only while Cueglass is open, and nothing is sent to the developer or any other server.",
        ],
      },
      {
        title: "Children",
        content: [
          "Cueglass is a tool for all ages. It collects no personal information from anyone and contains no advertising, chat or social features.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Cueglass is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Cueglass ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Cueglass, email sufyantechsolutions@gmail.com with the subject line: Cueglass Privacy.",
        ],
      },
    ],
  },
  {
    slug: "daywise",
    name: "Daywise",
    updated: "October 2026",
    description:
      "What Daywise, the day clock and reminder display for Fire tablets and Fire TV, does and does not collect. It asks for no permissions and has no internet access: reminders and settings stay on the device.",
    intro:
      "Daywise is a large day clock for people who lose track of the days, such as people living with dementia: it shows the day, the part of the day, the time and the date, speaks reminders the family sets up, and dims at night. It asks for no Android permissions at all, has no account and sends nothing to the developer. This page sets out exactly what the app touches and why.",
    sections: [
      {
        title: "What The Developer Collects",
        content: [
          "Nothing. Daywise has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind.",
          "The app requests no Android permissions, including no internet permission, so it cannot send anything anywhere. The developer never receives any information from it.",
        ],
      },
      {
        title: "Reminders, Notes And Settings",
        content: [
          "The reminders, the note on the clock, the record of which reminders were marked done (kept for two weeks, to show the family today's progress), and all settings are stored only in the app's private storage on the device. Uninstalling the app removes them.",
          "The optional caregiver PIN is stored only as a one-way hash, never as the number itself.",
        ],
      },
      {
        title: "Speech",
        content: [
          "Daywise speaks the time and reminders with the text-to-speech voice already installed on the device. It sends no text anywhere and does not use the microphone.",
        ],
      },
      {
        title: "Health Information",
        content: [
          "Daywise is a clock and reminder display, not a medical device, and it does not diagnose or treat any condition. Reminder texts such as medication reminders are written by the family and never leave the device.",
        ],
      },
      {
        title: "Children",
        content: [
          "Daywise is made for adults and older people and their families. It collects no personal information from anyone and contains no advertising, chat or social features.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Daywise is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Daywise ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Daywise, email sufyantechsolutions@gmail.com with the subject line: Daywise Privacy.",
        ],
      },
    ],
  },
  {
    slug: "signdeck",
    name: "Signdeck",
    updated: "October 2026",
    description:
      "What Signdeck, the digital signage and menu board app for Fire TV, does and does not collect. Boards and photos stay on the TV; the phone editor works only on your own network, while the app is open.",
    intro:
      "Signdeck turns a TV with a Fire TV into a sign: it shows menus, notices, photos, opening hours, a Wi-Fi welcome and QR codes one after another, and can be edited from a phone's browser on the same network. Signdeck has no account and sends nothing to the developer. This page sets out exactly what the app touches and why.",
    sections: [
      {
        title: "What The Developer Collects",
        content: [
          "Nothing. Signdeck has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any information from it.",
        ],
      },
      {
        title: "Your Boards And Photos",
        content: [
          "Boards, slides, settings and the photos you send to the TV are kept only in the app's private storage on the TV. Photos are made TV-sized and stored there with a small copy for the editors. Deleting a board or photo, or uninstalling the app, removes them.",
          "Text you put on slides, such as a Wi-Fi name and password, is shown on the screen because you asked for it to be shown. Only put on a slide what anyone in the room may see.",
        ],
      },
      {
        title: "The Phone Editor And The Network",
        content: [
          "Signdeck asks for the internet permission only for the phone editor. While Signdeck is open, the TV serves one small web page on your home or business network, at an address with a secret part that is shown in the QR code. A phone on the same network that opens that address can see and change your boards and send photos to the TV. The page is not reachable from the internet, works only while Signdeck is open, and nothing is sent to the developer or any other server. You can make a new secret address in Settings at any time, so phones that knew the old one can no longer edit.",
        ],
      },
      {
        title: "Starting When The TV Turns On",
        content: [
          "Signdeck can open its display again after the TV is switched on. For that it asks to be told when the device starts up (RECEIVE_BOOT_COMPLETED). On newer Android versions this also needs the \"display over other apps\" setting, which you can switch on yourself; Signdeck uses it only to open its own screen, never to draw over other apps.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate and More apps open the Amazon Appstore; the privacy link opens this page in a browser. QR codes on your slides are only shown on the screen; Signdeck never opens them itself.",
        ],
      },
      {
        title: "Children",
        content: [
          "Signdeck is a tool for businesses and organisations and is not directed at children. It collects no personal information from anyone and contains no advertising, chat or social features.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Signdeck is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Signdeck ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Signdeck, email sufyantechsolutions@gmail.com with the subject line: Signdeck Privacy.",
        ],
      },
    ],
  },
  {
    slug: "hubbub",
    name: "Hubbub",
    updated: "October 2026",
    description:
      "What Hubbub, the party game for Fire TV played on phones, does and does not collect. Players' names, answers and drawings stay on the TV for the game and are never sent anywhere.",
    intro:
      "Hubbub is a party game: the TV shows the game and friends play on their own phones, in the phone's web browser, over the home Wi-Fi. Hubbub has no account and sends nothing to the developer. This page sets out exactly what the app touches and why.",
    sections: [
      {
        title: "What The Developer Collects",
        content: [
          "Nothing. Hubbub has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any information from it.",
        ],
      },
      {
        title: "Players, Answers And Drawings",
        content: [
          "To play, each person types a name on their phone. The names, the answers people write, their votes and their drawings are kept only in the TV's memory while Hubbub is open, and are shown on the TV screen to the people in the room, which is the point of the game. They are not saved to storage and disappear when Hubbub is closed.",
          "A phone remembers its own player name and a random player number in its browser, so it can rejoin after a dropped connection. Nothing else is stored on the phone.",
        ],
      },
      {
        title: "The Players' Page And The Network",
        content: [
          "Hubbub asks for the internet permission only for the players' page. While Hubbub is open, the TV serves one small web page on your home network; phones on the same Wi-Fi open it by scanning the QR code or typing the short address shown on the TV. The page is not reachable from the internet, works only while Hubbub is open, and nothing is sent to the developer or any other server.",
        ],
      },
      {
        title: "Settings",
        content: [
          "Your language, the music and sound switches, relaxed timers and the app's look are stored in the app's private storage on the TV. Uninstalling the app removes them.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate and More apps open the Amazon Appstore; the privacy link opens this page in a browser.",
        ],
      },
      {
        title: "Children",
        content: [
          "Hubbub is a family game for all ages; its prompts and questions are written to be family-friendly. It collects no personal information from anyone, contains no advertising, chat with strangers or links out of the room, and only people on the same home network can join.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Hubbub is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Hubbub ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Hubbub, email sufyantechsolutions@gmail.com with the subject line: Hubbub Privacy.",
        ],
      },
    ],
  },
  {
    slug: "crayontrail",
    name: "Crayon Trail",
    updated: "November 2026",
    description:
      "What Crayon Trail, the ABC letter-tracing app for young children on Fire tablets, does and does not collect. It asks for no permissions, never goes online and collects nothing.",
    intro:
      "Crayon Trail helps children aged 3 to 7 learn to write their letters by tracing them with a finger, a crayon at a time, and earning stars. It is made for children, so it is built to collect nothing at all. This page sets out exactly what the app keeps and why.",
    sections: [
      {
        title: "What The Developer Collects",
        content: [
          "Nothing. Crayon Trail has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It does not collect, store or share personal information about children or adults, and the developer never receives any information from it.",
        ],
      },
      {
        title: "No Permissions And No Internet",
        content: [
          "Crayon Trail asks for no Android permissions. It does not have the internet permission, so it cannot send or receive anything over the internet. It does not use the camera, the microphone, location, contacts or files.",
        ],
      },
      {
        title: "What Stays On The Tablet",
        content: [
          "The app remembers which letters were finished, how many stars each one earned, the chosen crayon and the grown-up settings. This is kept only in the app's private storage on the tablet and is removed when the app is uninstalled. A grown-up can clear the stars at any time from the grown-ups panel.",
          "If the device's own backup is switched on, the operating system may include this small progress file in the device backup, as it does for most apps. Crayon Trail itself never sends it anywhere.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate and More apps open the Amazon Appstore (or Google Play, when the app was installed from there). Both sit behind a grown-ups question, a times-table sum, so that a child cannot open them by accident. There are no other links, and no web pages open inside the app.",
        ],
      },
      {
        title: "Children",
        content: [
          "Crayon Trail is made for children and follows the U.S. Children's Online Privacy Protection Act (COPPA) and similar laws: it collects no personal information from anyone, shows no advertising, and has no chat, sharing or social features.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Crayon Trail is a paid app sold through the Amazon Appstore. Amazon handles the purchase. The app contains no in-app purchases, no subscriptions and no advertising, and it never sees any payment details.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Crayon Trail ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Crayon Trail, email sufyantechsolutions@gmail.com with the subject line: Crayon Trail Privacy.",
        ],
      },
    ],
  },
  {
    slug: "chimes",
    name: "Chimes",
    updated: "November 2026",
    description:
      "What Chimes, the mahjong solitaire game for Fire TV and Fire tablets, does and does not collect. It asks for no permissions, never goes online and collects nothing.",
    intro:
      "Chimes is a mahjong solitaire tile-matching game for Fire TV and Fire tablets. It asks for no permissions, has no internet access and collects nothing. Your progress stays on the device. This page sets out exactly what the app keeps and why.",
    sections: [
      {
        title: "What Chimes Collects",
        content: [
          "Nothing. Chimes has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for your name, email, phone number or location, and the developer never receives any data from it.",
          "The app does not request the INTERNET permission. It cannot send or receive anything over the internet, and it plays fully offline.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "To remember your progress, the app keeps a few things in its own private storage on the device: the stars earned on each level, coins, achievements, statistics, your top 10 scores, the Daily Challenge days you have won, the themes you have unlocked, the game in progress, and your settings (language, music, sound effects, timer and tile shading).",
          "None of this identifies you, and other apps cannot read it. Uninstalling the app deletes all of it. If the device's own backup is switched on, the operating system may include this small progress file in the device backup, as it does for most apps; Chimes itself never sends it anywhere.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The app requests no Android permissions whatsoever: not internet, storage, camera, microphone, contacts, location or phone.",
          "The music and sound effects are files bundled inside the app, and the boards are dealt on the device. None of this needs a permission.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Us and More Games open the Amazon Appstore, and Privacy policy opens this page in the device's browser. They only open when you choose them. No web pages open inside the app.",
        ],
      },
      {
        title: "Coins And Payments",
        content: [
          "Chimes is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. The coins in the game are earned only by playing. They cannot be bought, sold or exchanged for money: there are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Chimes is suitable for all ages and is not directed at children. It collects no data from anyone, including children, and has no advertising, no chat and no online play.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Chimes ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Chimes, email sufyantechsolutions@gmail.com with the subject line: Chimes Privacy.",
        ],
      },
    ],
  },
  {
    slug: "hallcall",
    name: "Hallcall",
    updated: "November 2026",
    description:
      "What Hallcall, the bingo caller for Fire TV, Fire tablets and Android phones, does and does not collect. It asks for no permissions, never goes online and collects nothing.",
    intro:
      "Hallcall is a bingo caller for Fire TV, Fire tablets and Android phones: it draws the balls, shows them on a big board and reads each one out in a recorded caller's voice. It asks for no permissions, has no internet access and collects nothing. This page sets out exactly what the app keeps and why.",
    sections: [
      {
        title: "What Hallcall Collects",
        content: [
          "Nothing. Hallcall has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for your name, email, phone number or location, and the developer never receives any data from it.",
          "The app does not request the INTERNET permission. It cannot send or receive anything over the internet, and it works fully offline.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "So a game survives a power cut, the app keeps a few things in its own private storage on the device: the game in progress (75-ball or 90-ball, the prize pattern and the balls called so far), your settings (voice, chime, traditional calls, the automatic caller's timer, the board's look, light or dark screens and ask-before-leaving), and a count of finished games used to decide when to ask for a rating.",
          "None of this identifies you, and other apps cannot read it. Uninstalling the app deletes all of it. Hallcall is excluded from the device's cloud backup, so this file never leaves the device.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The app requests no Android permissions whatsoever: not internet, storage, camera, microphone, contacts, location or phone.",
          "The caller's voice is a set of sound files recorded in advance and bundled inside the app, the chime is made by the app itself, and the balls are drawn on the device. The app never records or listens to anything.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Hallcall and More apps open the Amazon Appstore, and Privacy opens this page in the device's browser. They only open when you choose them. No web pages open inside the app.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Hallcall is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions. Hallcall only calls numbers: it takes no bets, holds no money and pays no prizes.",
        ],
      },
      {
        title: "Children",
        content: [
          "Hallcall is suitable for all ages and is not directed at children. It collects no data from anyone, including children, and has no advertising, no chat and no online play.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Hallcall ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Hallcall, email sufyantechsolutions@gmail.com with the subject line: Hallcall Privacy.",
        ],
      },
    ],
  },
  {
    slug: "repwall",
    name: "Repwall",
    updated: "November 2026",
    description:
      "What Repwall, the gym and HIIT wall timer for Fire TV, Fire tablets and Android phones, does and does not collect. It never goes online and collects nothing.",
    intro:
      "Repwall is a big interval timer for gyms, studios and home workouts on Fire TV, Fire tablets and Android phones: Tabata, HIIT, EMOM, AMRAP and For Time, plus a wall clock. It has no internet access and collects nothing. This page sets out exactly what the app keeps, the two permissions it asks for, and why.",
    sections: [
      {
        title: "What Repwall Collects",
        content: [
          "Nothing. Repwall has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for your name, email, phone number or location, and the developer never receives any data from it.",
          "The app does not request the INTERNET permission. It cannot send or receive anything over the internet, and it works fully offline.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps a few things in its own private storage on the device: the timers you save in My timers (their names and times), your settings (language, clock look, light or dark screens, count-in length, sounds and countdown beeps, showing the time of day on the timer, opening the wall clock when the TV starts, ask before stopping a timer), and a count of finished workouts used to decide when to ask for a rating.",
          "None of this identifies you, and other apps cannot read it. Uninstalling the app deletes all of it. Repwall is excluded from the device's cloud backup, so this file never leaves the device.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "Run at startup (RECEIVE_BOOT_COMPLETED): only used when you switch on \"Open the wall clock when the TV starts\" in Settings, so the wall clock comes back by itself after a power cut. It is off until you turn it on.",
          "Display over other apps (SYSTEM_ALERT_WINDOW): newer Android versions only let an app open its screen after the TV starts if this is allowed. Repwall never draws over other apps; you grant it yourself in the system settings, and only if you want the clock to open at startup.",
          "Nothing else: not internet, storage, camera, microphone, contacts, location or phone. The beeps are made by the app itself.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Repwall and More apps open the Amazon Appstore, and Privacy opens this page in the device's browser. They only open when you choose them. No web pages open inside the app.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Repwall is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Repwall is suitable for all ages and is not directed at children. It collects no data from anyone, including children, and has no advertising, no chat and no online features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Repwall ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Repwall, email sufyantechsolutions@gmail.com with the subject line: Repwall Privacy.",
        ],
      },
    ],
  },
  {
    slug: "inkloop",
    name: "Inkloop",
    updated: "November 2026",
    description:
      "What Inkloop, a cursive handwriting app for children, does and does not collect. It asks for no permissions, never goes online and collects nothing.",
    intro:
      "Inkloop is a cursive handwriting app for children for Fire tablets, Fire TV and Android devices. It asks for no permissions, has no internet access and collects nothing. This page sets out exactly what the app keeps and why.",
    sections: [
      {
        title: "What Inkloop Collects",
        content: [
          "Nothing. Inkloop has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it.",
          "The app does not request the INTERNET permission. It cannot send or receive anything over the internet, and it works fully offline.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "To remember each child's progress, the app keeps a few things in its own private storage on the device: the child profiles (an optional first name and a colour), the stars earned on each letter, number and word, and the extra practice words a grown-up typed in, and your settings (language and sound, among others). A child's name is optional and is only shown on the device so siblings can find their own profile.",
          "Other apps cannot read this, and uninstalling the app deletes all of it. If the device's own backup is switched on, the operating system may include this small file in the device backup, as it does for most apps; Inkloop itself never sends it anywhere.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The app requests no Android permissions whatsoever: not internet, storage, camera, microphone, contacts, location or phone. The sounds are made by the app itself.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy open the Amazon Appstore or this page in the device's browser. They are only reachable after the grown-ups question, and only open when chosen. No web pages open inside the app.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Inkloop is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Inkloop is made for children and their parents. It collects no personal information from anyone, children included: nothing leaves the device, and there is no advertising, no chat, no sign-in and no online play. The parts meant for grown-ups (Settings, rating the app, More apps and this privacy page) sit behind a short maths question a young child cannot answer, so a child cannot leave the app by accident.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Inkloop ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Inkloop, email sufyantechsolutions@gmail.com with the subject line: Inkloop Privacy.",
        ],
      },
    ],
  },
  {
    slug: "clockling",
    name: "Clockling",
    updated: "November 2026",
    description:
      "What Clockling, a learn-to-tell-time app for children, does and does not collect. It asks for no permissions, never goes online and collects nothing.",
    intro:
      "Clockling is a learn-to-tell-time app for children for Fire tablets, Fire TV and Android devices. It asks for no permissions, has no internet access and collects nothing. This page sets out exactly what the app keeps and why.",
    sections: [
      {
        title: "What Clockling Collects",
        content: [
          "Nothing. Clockling has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it.",
          "The app does not request the INTERNET permission. It cannot send or receive anything over the internet, and it works fully offline.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "To remember each child's progress, the app keeps a few things in its own private storage on the device: the child profiles (an optional first name and a colour) and the stars earned on each level, and your settings (language and sound, among others). A child's name is optional and is only shown on the device so siblings can find their own profile.",
          "Other apps cannot read this, and uninstalling the app deletes all of it. If the device's own backup is switched on, the operating system may include this small file in the device backup, as it does for most apps; Clockling itself never sends it anywhere.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The app requests no Android permissions whatsoever: not internet, storage, camera, microphone, contacts, location or phone. The sounds are made by the app itself.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy open the Amazon Appstore or this page in the device's browser. They are only reachable after the grown-ups question, and only open when chosen. No web pages open inside the app.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Clockling is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Clockling is made for children and their parents. It collects no personal information from anyone, children included: nothing leaves the device, and there is no advertising, no chat, no sign-in and no online play. The parts meant for grown-ups (Settings, rating the app, More apps and this privacy page) sit behind a short maths question a young child cannot answer, so a child cannot leave the app by accident.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Clockling ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Clockling, email sufyantechsolutions@gmail.com with the subject line: Clockling Privacy.",
        ],
      },
    ],
  },
  {
    slug: "twistytrails",
    name: "Twisty Trails",
    updated: "November 2026",
    description:
      "What Twisty Trails, a maze game for young children, does and does not collect. It asks for no permissions, never goes online and collects nothing.",
    intro:
      "Twisty Trails is a maze game for young children for Fire tablets, Fire TV and Android devices. It asks for no permissions, has no internet access and collects nothing. This page sets out exactly what the app keeps and why.",
    sections: [
      {
        title: "What Twisty Trails Collects",
        content: [
          "Nothing. Twisty Trails has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it.",
          "The app does not request the INTERNET permission. It cannot send or receive anything over the internet, and it works fully offline.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "To remember each child's progress, the app keeps a few things in its own private storage on the device: the child profiles (an optional first name and a colour), the stars earned on each maze and which mazes are open, and your settings (language and sound, among others). A child's name is optional and is only shown on the device so siblings can find their own profile.",
          "Other apps cannot read this, and uninstalling the app deletes all of it. If the device's own backup is switched on, the operating system may include this small file in the device backup, as it does for most apps; Twisty Trails itself never sends it anywhere.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The app requests no Android permissions whatsoever: not internet, storage, camera, microphone, contacts, location or phone. The sounds are made by the app itself.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy open the Amazon Appstore or this page in the device's browser. They are only reachable after the grown-ups question, and only open when chosen. No web pages open inside the app.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Twisty Trails is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Twisty Trails is made for children and their parents. It collects no personal information from anyone, children included: nothing leaves the device, and there is no advertising, no chat, no sign-in and no online play. The parts meant for grown-ups (Settings, rating the app, More apps and this privacy page) sit behind a short maths question a young child cannot answer, so a child cannot leave the app by accident.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Twisty Trails ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Twisty Trails, email sufyantechsolutions@gmail.com with the subject line: Twisty Trails Privacy.",
        ],
      },
    ],
  },
  {
    slug: "readyline",
    name: "Readyline",
    updated: "November 2026",
    description:
      "What Readyline, the order-ready board for Fire TV, does and does not collect. It sends nothing to the internet and collects nothing.",
    intro:
      "Readyline turns a TV into an order-ready board for cafés, takeaways and counters: order numbers move from Preparing to Ready. It has no accounts and collects nothing. This page sets out exactly what the app keeps, the permissions it asks for, and why.",
    sections: [
      {
        title: "What Readyline Collects",
        content: [
          "Nothing. Readyline has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps a few things in its own private storage on the TV: the order numbers on the board and when each was added, the shop name and bottom message you typed, the board's titles and look, sound and voice settings, and the secret address of the phone remote.",
          "Order numbers are just numbers; the app asks for no customer names or details. Other apps cannot read this data, it is excluded from the device's cloud backup, and uninstalling the app deletes all of it.",
        ],
      },
      {
        title: "The Phone Remote And The Network",
        content: [
          "While Readyline is open, the TV serves one small web page on your shop's own Wi-Fi network, so staff can add and call orders from a phone's browser by scanning the QR code on the TV. This is why the app asks for the INTERNET permission: Android needs it for any network connection, even one that stays inside the shop.",
          "The page lives under a secret address that only the QR code shows, it is reachable only from the same local network, and nothing is sent to the internet or to the developer. The board works fully without it, from the TV remote.",
        ],
      },
      {
        title: "Spoken Calls",
        content: [
          "If you turn the voice on, order numbers are read out by the device's own text-to-speech engine. Readyline only passes it the number to say.",
        ],
      },
      {
        title: "Other Permissions",
        content: [
          "Run at startup (RECEIVE_BOOT_COMPLETED) and display over other apps (SYSTEM_ALERT_WINDOW) are only used if you switch on opening the board when the TV starts, so it comes back by itself after a power cut. Readyline never draws over other apps.",
          "Nothing else: no storage, camera, microphone, contacts, location or phone.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy open the Amazon Appstore or this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Readyline is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Readyline is suitable for all ages and is not directed at children. It collects no data from anyone, including children, and has no advertising, no chat and no online features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Readyline ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Readyline, email sufyantechsolutions@gmail.com with the subject line: Readyline Privacy.",
        ],
      },
    ],
  },
  {
    slug: "stayboard",
    name: "Stayboard",
    updated: "November 2026",
    description:
      "What Stayboard, the welcome board for holiday rentals, does and does not collect. It never goes online and collects nothing.",
    intro:
      "Stayboard turns the TV in a holiday rental into a welcome board for guests: the guest's name, house information, Wi-Fi details and checkout time. It has no internet access and collects nothing. This page sets out exactly what the app keeps, the permissions it asks for, and why.",
    sections: [
      {
        title: "What Stayboard Collects",
        content: [
          "Nothing. Stayboard has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it.",
          "The app does not request the INTERNET permission. It cannot send or receive anything over the internet.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "Everything the host types stays in the app's private storage on that TV: the place name, the host's name and phone number, the greeting and the current guest's name, the information pages, the guest Wi-Fi name, password and security type, checkout day and time, and the board's settings.",
          "The host's settings PIN is never stored as typed: only a salted SHA-256 hash of it is kept, together with a hashed recovery code. Other apps cannot read any of this, it is excluded from the device's cloud backup, and uninstalling the app deletes all of it.",
          "The Wi-Fi details and host phone number are shown on screen to whoever is in the room, which is the point of the board; the host can hide the Wi-Fi details at any time and should change the guest name between stays.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "Run at startup (RECEIVE_BOOT_COMPLETED) and display over other apps (SYSTEM_ALERT_WINDOW) are only used if the host switches on opening the board when the TV starts. Stayboard never draws over other apps.",
          "Nothing else: not internet, storage, camera, microphone, contacts, location or phone.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy open the Amazon Appstore or this page in the device's browser. They only open when chosen.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Stayboard is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Stayboard is suitable for all ages and is not directed at children. It collects no data from anyone, including children, and has no advertising, no chat and no online features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Stayboard ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Stayboard, email sufyantechsolutions@gmail.com with the subject line: Stayboard Privacy.",
        ],
      },
    ],
  },
  {
    slug: "cashbell",
    name: "Cashbell",
    updated: "November 2026",
    description:
      "What Cashbell, the offline cash register for small shops, does and does not collect. It never goes online and collects nothing.",
    intro:
      "Cashbell is a simple cash register for small shops, stalls and food trucks on Fire tablets, Fire TV and Android devices. It has no internet access and collects nothing. This page sets out exactly what the app keeps and why.",
    sections: [
      {
        title: "What Cashbell Collects",
        content: [
          "Nothing. Cashbell has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives your sales or any other data.",
          "The app does not request the INTERNET permission. It cannot send or receive anything over the internet.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "Your shop's data stays in the app's private storage on the device: the products and prices, the sales you ring up (items, totals, payment type and time), the shop name and receipt header and footer, currency and tax settings, and the owner PIN, which is only kept as a hash, never as typed.",
          "Cashbell does not ask for customer names or card numbers. Other apps cannot read this data, it is excluded from the device's cloud backup, and uninstalling the app deletes it, so make your own backups.",
        ],
      },
      {
        title: "Backups, Exports And Receipts",
        content: [
          "Backup, Restore and Export sales (CSV) use the device's own file picker: you choose where the file goes (for example a folder or your own cloud drive), and Cashbell only writes or reads that one file.",
          "Share receipt hands the receipt text to an app you pick (such as email or messaging). Nothing is sent unless you choose to share it.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The app requests no Android permissions: not internet, storage, camera, microphone, contacts, location or phone. Files are saved only through the file picker you control.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy open the Amazon Appstore or this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Cashbell is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Cashbell is suitable for all ages and is not directed at children. It collects no data from anyone, including children, and has no advertising, no chat and no online features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Cashbell ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Cashbell, email sufyantechsolutions@gmail.com with the subject line: Cashbell Privacy.",
        ],
      },
    ],
  },
  {
    slug: "markleaf",
    name: "Markleaf",
    updated: "November 2026",
    description:
      "What Markleaf, the PDF fill, sign and annotate app for Fire tablets, does and does not collect. It asks for no permissions, never goes online and collects nothing.",
    intro:
      "Markleaf lets you fill in, sign, highlight and mark up PDFs on Fire tablets and Android devices. It asks for no permissions, has no internet access and collects nothing. This page sets out exactly what the app keeps and why.",
    sections: [
      {
        title: "What Markleaf Collects",
        content: [
          "Nothing. Markleaf has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives your PDFs, your signature or any other data.",
          "The app does not request the INTERNET permission. It cannot send or receive anything over the internet, and it works fully offline.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "When you open a PDF in Markleaf, a copy is kept in the app's private storage so your original file is never changed. Next to it the app keeps your marks (pen, highlighter, text boxes and placed signatures) and a small cover picture for the shelf.",
          "The signature you draw is kept on the device so you can place it on the next form; you can delete it at any time in Settings. Your settings (theme and stylus-only mode) are kept there too.",
          "Other apps cannot read any of this, and uninstalling the app deletes all of it. If the device's own backup is switched on, the operating system may include the app's files in the device backup, as it does for most apps; Markleaf itself never sends them anywhere.",
        ],
      },
      {
        title: "Opening, Saving And Sharing",
        content: [
          "PDFs only come into the app when you choose them: with Open a PDF (the device's own file picker) or with Open with Markleaf from another app.",
          "Save a copy writes a new PDF, with your marks, to a place you pick in the file picker. Share hands that file to an app you choose, such as email. Nothing leaves the app unless you do one of these.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The app requests no Android permissions: not internet, storage, camera, microphone, contacts, location or phone. Files are opened and saved only through the system file picker that you control.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy policy open the Amazon Appstore or this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Markleaf is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Markleaf is suitable for all ages and is not directed at children. It collects no data from anyone, including children, and has no advertising, no chat and no online features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Markleaf ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Markleaf, email sufyantechsolutions@gmail.com with the subject line: Markleaf Privacy.",
        ],
      },
    ],
  },
  {
    slug: "weatherpane",
    name: "Weatherpane",
    updated: "November 2026",
    description:
      "What Weatherpane, the weather display for Fire TV, does and does not collect. It has no accounts and collects nothing about you.",
    intro:
      "Weatherpane turns a TV into a weather display: the forecast for a town or city you choose and, if you have one, the readings of your own weather station on your home network. It has no accounts and collects nothing about you. This page sets out exactly what the app sends, what it keeps, the permissions it asks for, and why.",
    sections: [
      {
        title: "What Weatherpane Collects",
        content: [
          "Nothing about you. Weatherpane has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it.",
        ],
      },
      {
        title: "The Forecast",
        content: [
          "To show the forecast, the app asks MET Norway (api.met.no, the Norwegian Meteorological Institute) for the weather at the place you chose, about every 30 minutes. The request carries only that place's latitude and longitude, rounded to about 100 metres around the town's centre, and the app's name. MET Norway's servers see the TV's internet address, as any website does; see the MET Norway privacy statement at met.no.",
          "The place is picked from a list of towns and cities built into the app (from GeoNames). The first time, the app chooses the biggest city in the TV's time zone; it does not use GPS or location services, and it never asks for your location.",
        ],
      },
      {
        title: "Your Weather Station And The Home Network",
        content: [
          "If you connect a weather station, its readings travel only inside your home network: the app reads an Ecowitt gateway's own page, receives the readings an Ecowitt or Ambient Weather console sends to the TV when you set up a \"Customized\" upload, or listens for the readings a WeatherFlow Tempest hub broadcasts on your Wi-Fi. None of this goes to the internet or to the developer.",
          "While Weatherpane is open, the TV also serves one small web page on your home network, so a phone that scans the QR code on the TV can choose the place, name the station and set it up without the remote. The page lives under a secret address that only the QR code shows and is reachable only from the same network.",
          "The app can search your home network for an Ecowitt gateway when you press \"Find on my network\": it asks each address on the network whether it is a gateway. It does this only when you press the button.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps in its own private storage on the TV: the place you chose, your units and settings, the station's name and the gateway's address if you typed them, the last forecast, and the last 48 hours of your station's readings for the Trends page.",
          "Other apps cannot read this data, it is excluded from the device's cloud backup, and uninstalling the app deletes all of it. The demo station's pretend readings are never stored.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "Internet (INTERNET): to download the forecast and to talk to your station and phone on your home network.",
          "Network and Wi-Fi state (ACCESS_NETWORK_STATE, ACCESS_WIFI_STATE): to show the TV's address on your network in the setup steps.",
          "Wi-Fi multicast (CHANGE_WIFI_MULTICAST_STATE): so the TV can hear a Tempest hub's broadcasts.",
          "Nothing else: no storage, camera, microphone, contacts, location or phone.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy open the Amazon Appstore or this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Weatherpane is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Weatherpane is suitable for all ages and is not directed at children. It collects no data from anyone, including children, and has no advertising, no chat and no social features.",
        ],
      },
      {
        title: "Credits",
        content: [
          "Forecast data: MET Norway, licensed under CC BY 4.0. Place names: GeoNames, licensed under CC BY 4.0.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Weatherpane ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Weatherpane, email sufyantechsolutions@gmail.com with the subject line: Weatherpane Privacy.",
        ],
      },
    ],
  },
  {
    slug: "chalkbay",
    name: "Chalkbay",
    updated: "November 2026",
    description:
      "What Chalkbay, the classroom screen and timer for Fire TV, does and does not collect. It works offline, asks for no permissions and collects nothing.",
    intro:
      "Chalkbay turns a TV into a classroom screen: a class board, a big timer, a fair name picker, a group maker, a traffic light, work signs and dice. It has no accounts and collects nothing. This page sets out exactly what the app keeps on the device, and why.",
    sections: [
      {
        title: "What Chalkbay Collects",
        content: [
          "Nothing. Chalkbay has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps a few things in its own private storage on the TV or tablet: your class lists (a class name and the pupils' names you type, or just a number of pupils), the message on the class board, the last timer length, and your settings (colours, sounds, fair picking and language).",
          "Pupils' names never leave the device. Other apps cannot read this data, it is excluded from the device's cloud backup, and uninstalling the app deletes all of it. You can change or delete any class at any time in My classes.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "None. Chalkbay asks for no permissions at all: no internet, storage, camera, microphone, contacts, location or phone. It works fully offline. Its bell and chime sounds are made by the app itself; there is no speech and no recording.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy in Settings open the Amazon Appstore or this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Chalkbay is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Chalkbay is a tool for teachers and is not directed at children, although a class watches its screen. It collects no data from anyone, including children, and has no advertising, no chat and no online features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Chalkbay ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Chalkbay, email sufyantechsolutions@gmail.com with the subject line: Chalkbay Privacy.",
        ],
      },
    ],
  },
  {
    slug: "talkbloom",
    name: "Talkbloom AAC",
    updated: "November 2026",
    description:
      "What Talkbloom AAC, the talking picture board for people who can't speak, does and does not collect. Everything stays on the device; the developer receives nothing.",
    intro:
      "Talkbloom is an AAC (augmentative and alternative communication) app: tap pictures or type, and the device speaks for you. What a person says can be very personal, so Talkbloom keeps all of it on the device. It has no accounts and collects nothing. This page sets out exactly what the app keeps, and why.",
    sections: [
      {
        title: "What Talkbloom Collects",
        content: [
          "Nothing. Talkbloom has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The app does not ask for internet access, and the developer never receives any data from it.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps these things in its own private storage on the tablet or phone: your boards, folders and tiles (words, pictures and colours), your saved phrases, the last 100 sentences spoken (History), how often each word was used (so the keyboard can suggest your own words first), photos you add to tiles, voice recordings you make for tiles and phrases, and your settings.",
          "Other apps cannot read this data. It is excluded from the device's automatic cloud backup, so it never leaves the device on its own. Uninstalling the app deletes all of it. You can clear History, delete any tile, phrase, photo or recording, or start over with the starter boards at any time.",
        ],
      },
      {
        title: "Backups You Make",
        content: [
          "Back up in Settings saves everything listed above into one file, in a place you choose (for example the device's storage or a cloud folder you use). That file is yours: the developer never sees it. Keep it somewhere private, because it can contain photos, recordings and things that were said. Restore reads such a file back; it checks the file first and ignores anything that isn't a Talkbloom backup.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Microphone: only to record a voice for a tile or phrase, and only while you press Record. Recordings are saved on the device and are never sent anywhere. Talkbloom works fully without this permission.",
          "Photos and camera: when you choose Photo or Camera for a tile, the device's own photo picker or camera app opens. Talkbloom only receives the one picture you choose, makes a small copy for the tile, and asks for no storage or camera permission.",
          "No internet, contacts, location or phone permissions.",
        ],
      },
      {
        title: "Speech",
        content: [
          "Talkbloom speaks with the text-to-speech engine installed on your device (for example Amazon's or Google's). On most devices these voices work offline. Some engines offer voices that need the internet, marked with a cloud in Talkbloom's voice list; if you choose one, that engine may send the text to its maker to be spoken, under the engine maker's own privacy policy. Recorded voices are always played from the device.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy open the Amazon Appstore or this page in the device's browser. They only open when chosen, and only after a grown-up answers a short sum, so a child can't leave the app by accident.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Talkbloom is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Children use Talkbloom to communicate, with a parent, carer or therapist setting it up. It collects no data from anyone, including children, has no advertising, no chat and no online features, and keeps settings, editing and every outside link behind the grown-ups' sum.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Talkbloom ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Talkbloom, email sufyantechsolutions@gmail.com with the subject line: Talkbloom Privacy.",
        ],
      },
    ],
  },
  {
    slug: "tallyrise",
    name: "Tallyrise",
    updated: "November 2026",
    description:
      "What Tallyrise, the sales goal and team leaderboard board for Fire TV, does and does not collect. It has no accounts, sends nothing to the internet and collects nothing.",
    intro:
      "Tallyrise turns a shop's TV into a sales board: today's total against a goal, whether the shop is ahead of pace, and a leaderboard of who is selling most. It has no accounts and collects nothing. This page sets out exactly what the app keeps on the device, and why.",
    sections: [
      {
        title: "What Tallyrise Collects",
        content: [
          "Nothing. Tallyrise has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps a few things in its own private storage on the TV, tablet or phone it runs on: the sales you add (time, amount or number, and which team member made the sale), the names you give your team, your goals and opening hours, the shop name shown on the board, and your settings (look, sounds, currency and language).",
          "None of this leaves the device. Other apps cannot read it, it is excluded from the device's cloud backup, and uninstalling the app deletes all of it. You can delete any sale in the sales log, remove a team member, clear all sales, or start fresh at any time.",
        ],
      },
      {
        title: "The Phone Page",
        content: [
          "Optionally, the TV can show a QR code that opens a small page on a phone, so sales and names can be entered from the phone. That page is served by the TV itself over your own Wi-Fi network, under a secret address only the QR code knows. It does not go through the internet or any server of ours, it works only while Tallyrise is open, and nothing typed on it is sent anywhere except to your TV.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet access only, and only for the phone page on your own network described above. Tallyrise sends nothing to the internet. It asks for no storage, camera, microphone, contacts, location or phone permissions. Its bell and fanfare sounds are made by the app itself; there is no speech and no recording.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy in Settings open the Amazon Appstore or this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Tallyrise is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. It records sales amounts that you type, but it does not take payments, and there are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Tallyrise is a business tool for shop owners and their staff and is not directed at children. It collects no data from anyone and has no advertising, no chat and no online features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Tallyrise ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Tallyrise, email sufyantechsolutions@gmail.com with the subject line: Tallyrise Privacy.",
        ],
      },
    ],
  },
  {
    slug: "cctvwallpro",
    name: "CCTV Wall Pro",
    updated: "November 2026",
    description:
      "What CCTV Wall Pro, the IP camera viewer and security camera wall for Fire TV and Fire tablets, does and does not collect. It has no accounts and no cloud: video goes straight from your cameras to your device.",
    intro:
      "CCTV Wall Pro shows live video from your own IP security cameras (RTSP and ONVIF) on a Fire TV, Fire tablet or Android device. It has no accounts, no cloud service and collects nothing. This page sets out exactly what the app keeps on the device, what it connects to, and why.",
    sections: [
      {
        title: "What CCTV Wall Pro Collects",
        content: [
          "Nothing. The app has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it and never sees your cameras or their video.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps, in its own private storage on the device: the cameras you add (name, description, stream addresses, brand, ONVIF details such as maker and model), your groups, saved layouts and settings, and for each camera when it last showed a picture and its last connection problem.",
          "Camera user names and passwords are encrypted with a key held in the Android Keystore, which never leaves the device. Logins are never written to logs, never included in problem reports, and are excluded from device backups. Deleting a camera deletes its login, and the app's database overwrites deleted records.",
          "No video, snapshots or recordings are stored: the app shows live video only. Uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Your Cameras And Your Network",
        content: [
          "The app connects only to the cameras you add, directly over your own network (RTSP for video, ONVIF for camera details and pan/tilt/zoom). Video goes from the camera to your device and nowhere else; there is no server of ours in between.",
          "Find ONVIF cameras sends a standard ONVIF hello (WS-Discovery) on your local network only, so that cameras on that network can answer. It reaches no device outside your network.",
          "Network diagnostics checks whether each of your cameras answers on its own address and port. It contacts nothing else.",
        ],
      },
      {
        title: "Add From Your Phone",
        content: [
          "Optionally, the app can show a QR code that opens a small form on your phone, so you can type a camera's details on the phone instead of with a TV remote. That page is served by your TV or tablet itself over your own Wi-Fi, at a secret address that changes each time and is only in the QR code. It works only while that screen is open, and what you type goes only to your device, not through the internet or any server of ours.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet and network state: to receive video from your cameras and talk to them over your local network, and for the phone form described above. Wi-Fi state and Wi-Fi multicast: for the ONVIF camera search on your local network. The app asks for no camera, microphone, location, contacts, storage or phone permissions.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate this app, Write a review, More apps and See all our apps open the Amazon Appstore. Share opens your device's share menu. Contact support and Report a problem open your e-mail app (the problem report contains your device model, Android version, app version and a summary of camera health with addresses but never any user names or passwords; you see it before sending). The user guide and this page open in your browser. None of these open unless you choose them. On a TV without a browser or e-mail app, a QR code is shown instead so you can open the link on your phone.",
        ],
      },
      {
        title: "Payments",
        content: [
          "CCTV Wall Pro is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "CCTV Wall Pro is a tool for adults who own security cameras. It is not directed at children and collects no data from anyone.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of CCTV Wall Pro ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about CCTV Wall Pro, email sufyantechsolutions@gmail.com with the subject line: CCTV Wall Pro Privacy.",
        ],
      },
    ],
  },
  {
    slug: "kioskly",
    name: "Kioskly",
    updated: "November 2026",
    description:
      "What Kioskly, the kiosk browser and web dashboard display for Fire TV and tablets, does and does not collect. It has no accounts, no analytics and collects nothing; it only loads the web pages you add.",
    intro:
      "Kioskly shows web pages you choose (a dashboard, a menu, a website, a page on your home network) full screen on a TV or tablet, all day, reloading them and letting them take turns. It has no accounts and collects nothing. This page sets out exactly what the app keeps on the device, what it loads, and why.",
    sections: [
      {
        title: "What Kioskly Collects",
        content: [
          "Nothing. Kioskly has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it, and never sees which pages you show.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps in its own private storage on the TV, tablet or phone it runs on: your list of pages (their names, web addresses, zoom, reload time, colour) and your settings (pages taking turns, night hours, clock, wallpaper, language). If you set a PIN lock, only a salted hash of it is stored, never the PIN itself.",
          "None of this leaves the device. It is excluded from the device's cloud backup, and uninstalling the app deletes all of it.",
        ],
      },
      {
        title: "The Web Pages You Add",
        content: [
          "Kioskly is a browser: it loads each page you add directly from that page's own website or device, like any web browser does. Those websites receive what any browser sends them (such as your IP address) and may set cookies, for example to keep you signed in to a dashboard. Their own privacy policies apply to what they collect. Kioskly adds nothing to those requests and reads nothing from the pages.",
          "Cookies and site data stay in the app's private storage on your device. Settings > About > Sign out of all sites removes them at any time. Pages cannot use the camera, microphone or location: Kioskly refuses those requests. Pages with an invalid security certificate are not opened.",
        ],
      },
      {
        title: "The Phone Page",
        content: [
          "Optionally, the screen shows a QR code that opens a small page on a phone, to type web addresses and choose the page on screen. That page is served by the TV or tablet itself over your own Wi-Fi network, under a secret address only the QR code knows. Nothing passes through any server of ours; it works only while Kioskly is open.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet access only: to load the pages you add and to serve the phone page on your own network. Kioskly asks for no storage, camera, microphone, contacts, location or phone permissions.",
        ],
      },
      {
        title: "Built-in Content",
        content: [
          "The demo dashboard is part of the app and works offline. The example pages added on first start (time.is and NASA's Astronomy Picture of the Day) are public websites that load from their own servers; you can delete them. The wallpapers are public-domain or CC0 photos from Wikimedia Commons.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate on Amazon and More apps open the Amazon Appstore, and Privacy policy opens this page (on a TV it shows a QR code for your phone). They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Kioskly is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Kioskly is a general-audience tool for home and business screens and is not directed at children. It collects no data from anyone. The PIN lock lets an adult keep the kiosk on the chosen pages.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Kioskly ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Kioskly, email sufyantechsolutions@gmail.com with the subject line: Kioskly Privacy.",
        ],
      },
    ],
  },
  {
    slug: "homeboard",
    name: "HomeBoard TV",
    updated: "November 2026",
    description:
      "What HomeBoard TV, the clock, calendar, timer, notes and reminders dashboard for Fire TV and tablets, does and does not collect. It has no accounts, sends nothing to the internet and collects nothing.",
    intro:
      "HomeBoard TV turns a TV or tablet into a home dashboard: a big clock and date over a wallpaper, a calendar, a timer, a stopwatch, notes and reminders. It has no accounts and collects nothing. This page sets out exactly what the app keeps on the device, and why.",
    sections: [
      {
        title: "What HomeBoard TV Collects",
        content: [
          "Nothing. HomeBoard TV has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it, and never sees your events, notes, reminders or photos.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps in its own private storage on the TV, tablet or phone it runs on: the calendar events, notes and reminders you add (their titles, dates, times, repeats and colours), any photos you send as wallpapers together with small preview copies, and your settings (wallpaper, display mode and night hours, clock style, text size, sounds and language).",
          "None of this leaves the device. Other apps cannot read it, it is excluded from the device's cloud backup, and uninstalling the app deletes all of it. You can delete any event, note, reminder or photo at any time, or remove everything with Start fresh in Settings.",
        ],
      },
      {
        title: "The Phone Page",
        content: [
          "Optionally, the TV shows a QR code that opens a small page on a phone, to type notes, events and reminders, start the timer or send a photo as the wallpaper. That page is served by the TV itself over your own Wi-Fi network, under a secret address only the QR code knows. Nothing passes through the internet or any server of ours; it works only while HomeBoard TV is open, and nothing is installed on the phone. If the TV is not on Wi-Fi, the app says so and the page stays off.",
          "A photo sent from the phone is resized on the phone and saved again by the TV, so information a photo may carry, such as a location, is not kept.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet access only, and only for the phone page on your own network described above. HomeBoard TV sends nothing to the internet. It asks for no storage, camera, microphone, contacts, location or phone permissions. Its timer and reminder chimes are made by the app itself; there is no recording.",
        ],
      },
      {
        title: "Built-in Wallpapers",
        content: [
          "The ten landscape photos that come with the app are in the public domain or released under CC0 (from Wikimedia Commons, including the U.S. National Park Service and Forest Service). They are part of the app; nothing is downloaded to show them.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate on Amazon and More apps open the Amazon Appstore, and Privacy policy opens this page (on a TV it shows a QR code for your phone). They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "HomeBoard TV is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "HomeBoard TV is a general-audience home dashboard and is not directed at children. It collects no data from anyone and has no advertising, no chat and no online features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of HomeBoard TV ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about HomeBoard TV, email sufyantechsolutions@gmail.com with the subject line: HomeBoard TV Privacy.",
        ],
      },
    ],
  },
  {
    slug: "hymnlight",
    name: "Hymnlight",
    updated: "December 2026",
    description:
      "What Hymnlight, the worship lyrics and hymn projection app for Fire TV and tablets, does and does not collect. It has no accounts, sends nothing to the internet and collects nothing.",
    intro:
      "Hymnlight shows the words of hymns and worship songs on a TV or tablet, big and clear, so a church, fellowship or home group can sing together. It comes with public-domain hymns, and you can add your own songs from a phone. It has no accounts and collects nothing. This page sets out exactly what the app keeps on the device, and why.",
    sections: [
      {
        title: "What Hymnlight Collects",
        content: [
          "Nothing. Hymnlight has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps a few things in its own private storage on the TV, tablet or phone it runs on: the songs you add (their titles, writers and words), the order of your song set, the church or group name, service time and notices for the welcome screen, a song licence number if you type one, and your settings (background, text size, language and similar).",
          "None of this leaves the device. Other apps cannot read it, it is excluded from the device's cloud backup, and uninstalling the app deletes all of it. You can change or delete any song you added, and clear the set or the notices, at any time.",
        ],
      },
      {
        title: "The Phone Page",
        content: [
          "Optionally, the TV can show a QR code that opens a small page on a phone, so you can type or paste song words, build the set, write the welcome notices and change slides during the service. That page is served by the TV itself over your own Wi-Fi network, under a secret address only the QR code knows. It does not go through the internet or any server of ours, it works only while Hymnlight is open, and nothing typed on it is sent anywhere except to your TV.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet access only, and only for the phone page on your own network described above. Hymnlight sends nothing to the internet. It asks for no storage, camera, microphone, contacts, location or phone permissions, and it records nothing.",
        ],
      },
      {
        title: "Song Words And Licences",
        content: [
          "The hymns built into the app were all published before 1929 and are in the public domain. Songs you add are your own responsibility: many modern worship songs need a church copyright licence (such as CCLI) to be shown on a screen. Hymnlight does not check, report or send any song usage anywhere.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy in Settings open the Amazon Appstore or this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Hymnlight is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Hymnlight is made for churches and groups to use, set up by an adult. It is not directed at children, but it collects no data from anyone, children included, and has no advertising, no chat, no social features and no online features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Hymnlight ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Hymnlight, email sufyantechsolutions@gmail.com with the subject line: Hymnlight Privacy.",
        ],
      },
    ],
  },
  {
    slug: "recview",
    name: "Recview",
    updated: "December 2026",
    description:
      "What Recview, the NVR and DVR camera viewer for Fire TV and tablets, does and does not collect. It has no accounts and no cloud: video goes straight from your own recorder to your TV.",
    intro:
      "Recview shows the cameras of your own NVR or DVR recorder (Hikvision, Dahua, Uniview, Reolink and other RTSP recorders) on a Fire TV, tablet or phone, live and recorded. It talks to the recorder directly on your own network. It has no accounts, no cloud service and collects nothing. This page sets out exactly what the app keeps on the device, what it connects to, and why.",
    sections: [
      {
        title: "What Recview Collects",
        content: [
          "Nothing. Recview has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it and never sees your recorder, your cameras or their video.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps, in its own private storage on the device: the recorders you add (the name you gave it, brand, network address, port and number of cameras), the names you gave the cameras and which ones show on the wall, and your settings (cameras on screen, tour, clock, night dimming, language and similar).",
          "Recorder user names and passwords are encrypted with a key held in the Android Keystore, which never leaves the device. Logins are never written to logs or shown on screen, and the app's data is excluded from device backups. Deleting a recorder deletes its login.",
          "No video, snapshots or recordings are saved by the app: live video and recordings are played straight from your recorder and are never copied to the device. Uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "What Recview Connects To",
        content: [
          "Only the recorders you add, on your own network, over RTSP (the standard video protocol these recorders use). When you press Find cameras, the app asks the recorder which channels have a camera, using the login you typed. Recordings are asked from the recorder for the day and time you choose.",
          "Recview does not use any cloud service, relay or server of ours or anyone else's, and does not connect to the recorder maker's cloud.",
        ],
      },
      {
        title: "The Phone Page",
        content: [
          "Optionally, the TV can show a QR code that opens a small page on a phone, so you can type the recorder's address and password, name cameras and use the phone as a remote. That page is served by the TV itself over your own Wi-Fi network, under a secret address only the QR code knows. It does not go through the internet or any server of ours, it works only while Recview is open, and the password typed there goes only to your TV, where it is encrypted as described above. The page never shows a saved password.",
        ],
      },
      {
        title: "Demo Cameras",
        content: [
          "The demo recorder plays short sample clips that are built into the app (public-domain and Creative Commons videos, credited in the app's Help). They are not anyone's real security cameras and need no network.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet and network state only: to reach your recorder and to serve the phone page on your own network, and to reconnect when the network comes back. Recview asks for no storage, camera, microphone, contacts, location or phone permissions.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy in Settings open the Amazon Appstore or this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Not An Official App",
        content: [
          "Recview is an independent app. It is not made, approved or supported by Hikvision, Dahua, Uniview, Reolink or any other recorder maker; their names are used only to say which recorders it works with.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Recview is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Recview is made for adults who own a camera recorder. It is not directed at children, and it collects no data from anyone, children included. It has no advertising, no chat and no social features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Recview ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Recview, email sufyantechsolutions@gmail.com with the subject line: Recview Privacy.",
        ],
      },
    ],
  },
  {
    slug: "kitestep",
    name: "Kitestep",
    updated: "November 2026",
    description:
      "What Kitestep, the visual schedule and kids' routine chart for Fire TV and tablets, does and does not collect. It has no accounts, sends nothing to the internet and collects nothing.",
    intro:
      "Kitestep shows a child's routines (morning, after school, bedtime) on the TV or tablet, one picture step at a time, with timers, stars and rewards. A parent or carer sets it up. It has no accounts and collects nothing. This page sets out exactly what the app keeps on the device, and why.",
    sections: [
      {
        title: "What Kitestep Collects",
        content: [
          "Nothing. Kitestep has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps a few things in its own private storage on the TV, tablet or phone it runs on: the children's first names (or any names you type), the animal and colour chosen for each child, your routines and their steps, times and days, which steps were done on each day for the last six weeks, the stars each child has earned, the rewards you set, and your settings (look, sounds, language and the grown-up check).",
          "None of this leaves the device. Other apps cannot read it, it is excluded from the device's cloud backup, and uninstalling the app deletes all of it. You can rename or remove a child, delete any routine, or start fresh at any time.",
        ],
      },
      {
        title: "The Phone Page",
        content: [
          "Optionally, the TV can show a QR code that opens a small page on a phone, so a parent can tick steps and type names and routines on the phone. That page is served by the TV itself over your own Wi-Fi network, under a secret address only the QR code knows. It does not go through the internet or any server of ours, it works only while Kitestep is open, and nothing typed on it is sent anywhere except to your TV.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet access only, and only for the phone page on your own network described above. Kitestep sends nothing to the internet. It asks for no storage, camera, microphone, contacts, location or phone permissions. It has no speech and records nothing; its chimes are made by the app itself.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy in Settings open the Amazon Appstore or this page in the device's browser. They only open when chosen, and they sit behind the grown-up check (a times-table sum), so a child can't open them by accident.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Kitestep is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions. The stars and rewards in the app are not money and cannot be bought.",
        ],
      },
      {
        title: "Children",
        content: [
          "Kitestep is a parenting tool: a grown-up sets it up and children follow their routines on the screen. It collects no data from anyone, children included, and has no advertising, no chat, no social features and no online features. Routines, children, settings and every link out of the app are behind the grown-up check.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Kitestep ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Kitestep, email sufyantechsolutions@gmail.com with the subject line: Kitestep Privacy.",
        ],
      },
    ],
  },
  {
    slug: "auraframe",
    name: "Auraframe",
    updated: "November 2026",
    description:
      "What Auraframe, the photo frame and art slideshow for Fire TV and Fire tablets, does and does not collect. It has no accounts, sends nothing to the internet and collects nothing.",
    intro:
      "Auraframe turns a TV or tablet into a photo frame: your own photos, sent from your phone over your home Wi-Fi, and built-in public-domain paintings and nature photos. It has no accounts and collects nothing. This page sets out exactly what the app keeps on the device, and why.",
    sections: [
      {
        title: "What Auraframe Collects",
        content: [
          "Nothing. Auraframe has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it, and never sees your photos.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The photos you send or pick are stored only in the app's own private storage on the TV, tablet or phone it runs on, together with small preview copies, the albums you make, which pictures you marked as favourites, and your settings (timing, frame, clock, night hours, sound and language).",
          "When a photo arrives, the app reads only what it needs to show it the right way up and to sort it: its orientation and the date it was taken. Other information a photo may carry, such as a location, is not used, and the copy kept by the app is re-saved without it.",
          "None of this leaves the device. Other apps cannot read it, it is excluded from the device's cloud backup, and uninstalling the app deletes all of it. You can delete any photo or album at any time, on the TV or from the phone page.",
        ],
      },
      {
        title: "The Phone Page",
        content: [
          "To add photos, the TV shows a QR code that opens a small page on a phone. That page is served by the TV itself over your own Wi-Fi network, under a secret address only the QR code knows. Photos go straight from the phone to the TV; they do not pass through the internet or any server of ours. The page works only while Auraframe is open, and nothing is installed on the phone.",
        ],
      },
      {
        title: "Photos Picked On A Tablet",
        content: [
          "On a Fire tablet you can also pick photos from the tablet itself. Android's own picker hands the app only the photos you choose; Auraframe asks for no permission to read your other files.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet access only, and only for the phone page on your own network described above. Auraframe sends nothing to the internet. It asks for no storage, camera, microphone, contacts, location or phone permissions. Its calm sounds (fireplace, rain, ocean, brown noise) are made by the app itself; there is no recording.",
        ],
      },
      {
        title: "Built-in Pictures",
        content: [
          "The paintings and nature photos that come with the app are in the public domain (mostly museum collections and the U.S. National Park Service). They are part of the app; nothing is downloaded to show them.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy in Settings open the Amazon Appstore or this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Auraframe is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Auraframe is a general-audience photo frame and is not directed at children. It collects no data from anyone and has no advertising, no chat and no online features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Auraframe ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Auraframe, email sufyantechsolutions@gmail.com with the subject line: Auraframe Privacy.",
        ],
      },
    ],
  },
  {
    slug: "nightcap",
    name: "Nightcap",
    updated: "November 2026",
    description:
      "What Nightcap, the sleep timer and sleep sounds app for Fire TV and Fire tablets, does and does not collect. It has no accounts, no internet permission and collects nothing.",
    intro:
      "Nightcap is a sleep timer for your TV: when the time you pick is up, it pauses what is playing and says goodnight. It also plays calm sleep sounds, shows a night clock and can keep a nightly bedtime. It has no accounts and collects nothing. This page sets out exactly what the app keeps on the device, and why.",
    sections: [
      {
        title: "What Nightcap Collects",
        content: [
          "Nothing. Nightcap has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It does not even have the internet permission, so it cannot send anything anywhere. The developer never receives any data from it.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps a few settings in its own private storage: the timer lengths you used, how the night should end (warning, volume fade, goodnight screen, sounds afterwards), your sleep sound and volume, the night clock's colour and brightness, the bedtime and its nights, the morning time and the grown-up code for the bedtime lock, and the language.",
          "None of this leaves the device. Other apps cannot read it, it is excluded from the device's cloud backup, and uninstalling the app deletes all of it.",
        ],
      },
      {
        title: "Pausing What Plays",
        content: [
          "When the timer ends, or at bedtime, Nightcap sends the same pause signal as the remote's pause button. It does not see or record what you are watching or listening to.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "A foreground service, so the timer keeps counting and sleep sounds keep playing while another app is on screen. Starting at boot, so bedtime alarms are set again after the device restarts. Display over other apps, only so the goodnight and bedtime screens can open over your show on newer Android versions, and only if you allow it in the device's settings. No internet, storage, camera, microphone, contacts, location or phone permissions.",
        ],
      },
      {
        title: "Sleep Sounds",
        content: [
          "Six of the sounds are public-domain or CC0 nature recordings that come inside the app; the fan and the three noises are made by the app itself. Nothing is downloaded and nothing is recorded.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy in Settings open the Amazon Appstore or this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Nightcap is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Nightcap's bedtime lock is set up by parents for a child's TV, but the app is not directed at children and collects no data from anyone. It has no advertising, no chat and no online features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Nightcap ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Nightcap, email sufyantechsolutions@gmail.com with the subject line: Nightcap Privacy.",
        ],
      },
    ],
  },
  {
    slug: "driftoffpro",
    name: "Drift Off Pro",
    updated: "December 2026",
    description:
      "What Drift Off Pro, the sleep timer and sleep sounds app for Fire TV and Fire tablets, does and does not collect. It has no accounts, no internet permission and collects nothing.",
    intro:
      "Drift Off Pro is a sleep timer for your TV: when the time you pick is up, it pauses what is playing and says goodnight. It can start a timer by itself every night, plays calm sleep sounds (two at once if you like), shows a night clock, keeps a list of your nights and can keep a nightly bedtime. It has no accounts and collects nothing. This page sets out exactly what the app keeps on the device, and why.",
    sections: [
      {
        title: "What Drift Off Pro Collects",
        content: [
          "Nothing. Drift Off Pro has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It does not even have the internet permission, so it cannot send anything anywhere. The developer never receives any data from it.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps a few settings in its own private storage: the timer lengths you used, how the night should end (warning, volume fade, goodnight screen, sounds afterwards), the Every night hours and timer length, whether opening the app starts a timer, your sleep sound, second sound and their volumes, the night clock's colour and brightness, the bedtime and its nights, the morning time and the grown-up code for the bedtime lock, and the language.",
          "Your nights: each time a timer or bedtime pauses the TV, the app notes the date and time, the timer's length and what paused it, so it can show them on the Your nights screen. It keeps the last 60 of these and nothing else about them.",
          "None of this leaves the device. Other apps cannot read it, it is excluded from the device's cloud backup, and uninstalling the app deletes all of it.",
        ],
      },
      {
        title: "Pausing What Plays",
        content: [
          "When the timer ends, or at bedtime, Drift Off Pro sends the same pause signal as the remote's pause button. It does not see or record what you are watching or listening to.",
          "Every night: during the hours you choose, the app asks the system only whether any sound is playing (a yes or no). When something has played for about 20 seconds it starts your timer. It never learns which app or what programme is playing.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "A foreground service, so the timer keeps counting, Every night keeps watching its hours and sleep sounds keep playing while another app is on screen. Notifications, to show the running timer with a Stop button on phones. Starting at boot, so the bedtime and Every night alarms are set again after the device restarts. Display over other apps, only so the goodnight and bedtime screens can open over your show on newer Android versions, and only if you allow it in the device's settings. No internet, storage, camera, microphone, contacts, location or phone permissions.",
        ],
      },
      {
        title: "Sleep Sounds",
        content: [
          "Six of the sounds are public-domain or CC0 nature recordings that come inside the app; the fan and the three noises are made by the app itself. Nothing is downloaded and nothing is recorded.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy in Settings open the Amazon Appstore or this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Drift Off Pro is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Drift Off Pro's bedtime lock is set up by parents for a child's TV, but the app is not directed at children and collects no data from anyone. It has no advertising, no chat and no online features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Drift Off Pro ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Drift Off Pro, email sufyantechsolutions@gmail.com with the subject line: Drift Off Pro Privacy.",
        ],
      },
    ],
  },
  {
    slug: "calmview",
    name: "Calmview",
    updated: "November 2026",
    description:
      "What Calmview, the relaxing scenes and nature sounds app for Fire TV and tablets, does and does not collect. It never goes online and collects nothing.",
    intro:
      "Calmview plays calm video scenes (a fireplace, a candle, waves, waterfalls, snow, northern lights) with real nature sounds on a TV, tablet or phone, with a clock and a sleep timer. Every scene and sound is inside the app. It has no accounts and collects nothing. This page sets out exactly what the app keeps on the device and why.",
    sections: [
      {
        title: "What Calmview Collects",
        content: [
          "Nothing. Calmview has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps in its own private storage on the device it runs on: your settings (sound, volume, clock, sleep timer length, dimmer, language), your favourite scenes and the last scene you watched.",
          "None of this leaves the device. It is excluded from the device's cloud backup, and uninstalling the app deletes all of it.",
        ],
      },
      {
        title: "No Internet Needed",
        content: [
          "Every video and sound ships inside the app, so Calmview never connects to the internet and asks for no internet permission. It works the same with Wi-Fi switched off.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "None. Calmview asks for no internet, storage, camera, microphone, contacts, location or phone permissions. It keeps the screen on only while a scene plays.",
        ],
      },
      {
        title: "Built-in Content",
        content: [
          "The scenes are public-domain films, most of them by the US National Park Service and NOAA, and the sounds are public-domain or CC0 recordings. Who made each one is listed in the app under Settings > About > Video and sound credits.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate on Amazon and More apps open the Amazon Appstore, and Privacy policy opens this page (on a TV it shows a QR code for your phone). They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Calmview is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Calmview is a general-audience app and is not directed at children. It collects no data from anyone, so it is safe to leave running in a child's room.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Calmview ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Calmview, email sufyantechsolutions@gmail.com with the subject line: Calmview Privacy.",
        ],
      },
    ],
  },
  {
    slug: "pawview",
    name: "Pawview",
    updated: "December 2026",
    description:
      "What Pawview, the TV app for cats and dogs home alone, does and does not collect. It never goes online and collects nothing.",
    intro:
      "Pawview plays live animal shows for pets on a TV, tablet or phone: birds, mice, fish, butterflies and bugs for cats, and calm scenes with soft music for dogs, with a timer so the TV can sleep afterwards. Every animal, scene and sound is made by the app itself. It has no accounts and collects nothing. This page sets out exactly what the app keeps on the device and why.",
    sections: [
      {
        title: "What Pawview Collects",
        content: [
          "Nothing. Pawview has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps in its own private storage on the device it runs on: your settings (sound level, how many animals are on screen, how often a mix changes show, timer length, quiet breaks, clock, paw lock, language), the last show you picked, and a count of finished shows used to ask for a rating at most twice.",
          "None of this leaves the device. It is excluded from the device's cloud backup, and uninstalling the app deletes all of it.",
        ],
      },
      {
        title: "No Internet Needed",
        content: [
          "Every show is drawn by the app as it plays and every sound is made by the app, so Pawview never connects to the internet and asks for no internet permission. It works the same with Wi-Fi switched off.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "None. Pawview asks for no internet, storage, camera, microphone, contacts, location or phone permissions. It keeps the screen on only while a show plays.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Pawview and More apps open the Amazon Appstore, and the Privacy dialog can open this page in a browser where the device has one. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Pawview is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Pawview is a general-audience app for pet owners and is not directed at children. It collects no data from anyone.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Pawview ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Pawview, email sufyantechsolutions@gmail.com with the subject line: Pawview Privacy.",
        ],
      },
    ],
  },
  {
    slug: "yuleglow",
    name: "Yuleglow",
    updated: "December 2026",
    description:
      "What Yuleglow, the Christmas fireplace and New Year countdown app for TV, does and does not collect. It never goes online and collects nothing.",
    intro:
      "Yuleglow turns a TV, tablet or phone into a crackling Christmas fireplace, with falling snow, carols and a countdown to Christmas or New Year that ends in a midnight celebration. Every scene, sound and countdown is built into the app. It has no accounts and collects nothing. This page sets out exactly what the app keeps on the device and why.",
    sections: [
      {
        title: "What Yuleglow Collects",
        content: [
          "Nothing. Yuleglow has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps in its own private storage on the device it runs on: your settings (fireplace scene, snow, fire sound, music, countdown mode, countdown position, clock, brightness and sleep timer) and a count of finished countdowns and long sessions used to ask for a rating at most twice.",
          "None of this leaves the device. It is not included in the device's cloud backup, and uninstalling the app deletes all of it.",
        ],
      },
      {
        title: "No Internet Needed",
        content: [
          "The fireplace videos, the code-drawn hearth, the snow, the fireworks and every sound are inside the app, and the countdown uses the device's own clock and time zone. Yuleglow never connects to the internet and works the same with Wi-Fi switched off.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "None. Yuleglow asks for no internet, storage, camera, microphone, contacts, location or phone permissions. It keeps the screen on while it is open so the fire is never covered by a screensaver.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Yuleglow and More apps open the Amazon Appstore, and the About dialog can open this page in a browser where the device has one. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Yuleglow is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no ads, no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Yuleglow is a general-audience app for the whole family and is not directed at children. It collects no data from anyone.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Yuleglow ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Yuleglow, email sufyantechsolutions@gmail.com with the subject line: Yuleglow Privacy.",
        ],
      },
    ],
  },
  {
    slug: "dialglow",
    name: "Dialglow",
    updated: "December 2026",
    description:
      "What Dialglow, the world radio app for TV, does and does not collect. It has no accounts and collects no personal data.",
    intro:
      "Dialglow plays live internet radio stations on a TV, tablet or phone. It has no accounts, no sign-in, no ads and no tracking. To find and play stations it has to go online, so this page sets out exactly which servers it talks to, what they receive, and what the app keeps on the device.",
    sections: [
      {
        title: "What Dialglow Collects",
        content: [
          "Nothing about you. Dialglow has no accounts, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it.",
        ],
      },
      {
        title: "The Station Directory",
        content: [
          "The list of stations comes from radio-browser.info, a free, public, community-run directory of internet radio. When you open a list or search, the app asks that directory for stations (for example the most popular stations in a country, a genre, or the name you typed). When you play a station, the app tells the directory which station was played, which is how the directory counts a station's popularity.",
          "Like any website, the directory's servers see the device's IP address and the app's name (Dialglow/1.0) with each request. No name, account, device ID or location is sent. The directory's own policies apply to what its servers log.",
        ],
      },
      {
        title: "The Radio Stations",
        content: [
          "Each station streams from its own server, which Dialglow does not own or run. While you listen, that station's server (and the server hosting its logo) sees the device's IP address, as with any radio player or website. Their own privacy policies apply. Dialglow does not send them anything else.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps in its own private storage on the device: your favourite stations, the stations you played recently, your settings (autoplay, clock, station logos, how soon the controls hide, the last sleep timer) and a count of app launches. Station logos are cached on the device so they load faster.",
          "None of this leaves the device. It is not included in the device's cloud backup, and uninstalling the app deletes all of it. Settings > Clear recently played removes the recent list at any time.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet and network state only: to load the station list and play the radio, and to tell you plainly when the device is offline. Dialglow asks for no storage, camera, microphone, contacts, location or phone permissions. It keeps the screen on only while the radio is playing.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Dialglow and More apps open the Amazon Appstore, and Privacy policy opens this page in a browser where the device has one. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Dialglow is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no ads, no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Dialglow is a general-audience app and is not directed at children. It collects no personal data from anyone. Radio stations are run by third parties and may broadcast news or talk for adults.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Dialglow ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Dialglow, email sufyantechsolutions@gmail.com with the subject line: Dialglow Privacy.",
        ],
      },
    ],
  },
  {
    slug: "reelnook",
    name: "Reelnook",
    updated: "December 2026",
    description:
      "What Reelnook, the network media player for TV, does and does not collect. It has no accounts, works only on your home network and collects no personal data.",
    intro:
      "Reelnook plays films, music and photos from shared folders on your own computers and NAS boxes (SMB) and from media servers on your home network (DLNA, such as Plex, Jellyfin, Emby or Windows Media). It has no accounts, no ads and no tracking, and it does not use the internet for any of its work. This page sets out exactly what it talks to and what it keeps on the device.",
    sections: [
      {
        title: "What Reelnook Collects",
        content: [
          "Nothing about you. Reelnook has no accounts, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it, and no file, title or picture of yours is ever sent anywhere.",
        ],
      },
      {
        title: "Your Home Network",
        content: [
          "To find what it can play, Reelnook looks on the local network the device is connected to: it asks media servers to answer a standard DLNA/UPnP discovery call, and it checks which addresses in the home network have file sharing switched on (and asks those computers their network name). It does this when it starts and when you choose Search again. These calls stay inside your home network.",
          "When you open a computer or media server, Reelnook connects to it directly to list folders and to play or show the files you choose. Files are read as they play; nothing is copied to the device except small preview pictures (see below).",
        ],
      },
      {
        title: "User Names and Passwords",
        content: [
          "If a shared folder needs a login, you type the computer's user name and password into Reelnook (or on your phone, see below). They are kept only in the app's private storage on this device and are only ever sent to that computer, as part of its normal sign-in. They are never sent to the developer or anywhere else. Removing the computer in Reelnook, or uninstalling the app, deletes them.",
        ],
      },
      {
        title: "Adding A Computer From Your Phone",
        content: [
          "While the Type on my phone screen is open, Reelnook runs a small web page on the TV itself, reachable only from your home network at an address with a one-time code shown in the QR code. What you type there goes straight from your phone to the TV over your own Wi-Fi. The page stops when you leave that screen.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps in its own private storage on the device: the computers you added (address, shared folder, user name, password, the name you gave it), the media servers it has seen, where you stopped each film (for Continue watching), which films you finished, your settings, and a count of app launches. To make folders quicker to browse, it also keeps small preview pictures (posters, covers and a still frame from films) in its cache.",
          "None of this leaves the device. It is not included in the device's cloud backup, and uninstalling the app deletes all of it.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet, network state, Wi-Fi state and Wi-Fi multicast: to reach the computers and media servers on your home network and to find media servers with the standard DLNA discovery call. Reelnook asks for no storage, camera, microphone, contacts, location or phone permissions. It keeps the screen on only while a film plays or a slideshow runs.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Reelnook and More apps open the Amazon Appstore, and Privacy policy opens this page in a browser where the device has one. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Reelnook is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no ads, no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Reelnook is a general-audience app and is not directed at children. It collects no personal data from anyone. It plays only the files on your own computers and servers.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Reelnook ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Reelnook, email sufyantechsolutions@gmail.com with the subject line: Reelnook Privacy.",
        ],
      },
    ],
  },
  {
    slug: "muselight",
    name: "Muselight",
    updated: "December 2026",
    description:
      "What Muselight, the art frame app for TV, does and does not collect. It has no accounts, no ads and no tracking, and collects no personal data.",
    intro:
      "Muselight shows famous public-domain paintings and prints on your TV, framed like a gallery. About fifty of them are stored inside the app; the rest come from the open-access image libraries of The Metropolitan Museum of Art and The Cleveland Museum of Art. It has no accounts, no ads and no tracking. This page sets out exactly what it connects to and what it keeps on the device.",
    sections: [
      {
        title: "What Muselight Collects",
        content: [
          "Nothing about you. Muselight has no accounts, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it.",
        ],
      },
      {
        title: "Internet Use",
        content: [
          "To show an artwork that is not stored in the app, Muselight downloads that picture straight from the museum's public image server (images.metmuseum.org or openaccess-cdn.clevelandart.org). As with any web request, those servers see the device's internet address and that a picture was requested; Muselight sends nothing else, no account and no identifier. The list of artworks itself is built into the app, so it does not search or browse the museums' sites.",
          "Without internet, Muselight shows the artworks stored in the app and any pictures it has already downloaded.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps in its own private storage on the device: your favourite artworks, the collection and artwork on screen when you left, your settings (frame style, timings, brightness, night hours) and a count of app launches. Downloaded pictures are kept in the app's cache (up to about 400 MB) so they show again quickly and without internet; the system may clear this cache at any time.",
          "None of this leaves the device. It is not included in the device's cloud backup, and uninstalling the app deletes all of it.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet and network state: to download artworks and to know when there is no connection (it then switches to the artworks stored in the app). Muselight asks for no storage, camera, microphone, contacts, location or phone permissions. It keeps the screen on while it shows art, because it is made to be left on like a picture frame.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Muselight and More apps open the Amazon Appstore, and Privacy policy opens this page in a browser where the device has one. They only open when you choose them.",
        ],
      },
      {
        title: "Artworks",
        content: [
          "The artworks are public domain and are shared by the museums under Creative Commons Zero (CC0). Muselight is an independent app and is not connected with, or endorsed by, either museum.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Muselight is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no ads, no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Muselight is a general-audience app and is not directed at children. It collects no personal data from anyone.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Muselight ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Muselight, email sufyantechsolutions@gmail.com with the subject line: Muselight Privacy.",
        ],
      },
    ],
  },
  {
    slug: "hushcam",
    name: "Hushcam",
    updated: "December 2026",
    description:
      "What Hushcam, the baby monitor for Fire TV, tablets and phones, does and does not collect. Picture and sound go straight from your camera device to your own screens on your home Wi-Fi. Nothing is uploaded, recorded or stored, and there is no account.",
    intro:
      "Hushcam turns a spare phone or tablet into a baby camera and shows the nursery on your Fire TV, tablet or phone, with a crying alert and lullabies you can play in the baby's room. Everything happens between your own devices on your own Wi-Fi. Hushcam has no accounts, no cloud service and collects nothing. This page sets out exactly what the app uses, what it keeps on the device, and what it connects to.",
    sections: [
      {
        title: "What Hushcam Collects",
        content: [
          "Nothing. Hushcam has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it and never sees or hears your home.",
        ],
      },
      {
        title: "Camera And Microphone",
        content: [
          "Only on the phone or tablet you set up as the camera (Be the camera), and only after you allow it. While the camera is on, the picture and the sound of the room are sent live to the screens you connect, on your own Wi-Fi, and nowhere else.",
          "Nothing is recorded: no video, photos or sound are saved on the camera device, on your screens or anywhere else. Crying is detected on the camera device from the loudness of the sound, as it happens; the sound itself is not kept or analysed for anything else.",
          "When you stop the camera or leave Hushcam, the camera and microphone are switched off. The TV and devices used only for watching never use a camera or microphone.",
        ],
      },
      {
        title: "Who Can Watch",
        content: [
          "Each camera device makes its own 6-digit code. A screen can see and hear the camera only with that code, and the camera device refuses for a minute after several wrong codes. You can make a new code at any time in Settings, which shuts out every screen that used the old one.",
          "Any phone on the same Wi-Fi can also watch in its web browser by scanning the QR code on the camera device. That page is served by the camera device itself, on your own network, under an address that contains the code. It does not go through the internet or any server of ours.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps, in its own private storage on the device: the cameras you add (the name you gave each, its network address, port and code), the camera device's own name and code, and your settings (alert sensitivity, beep, volume, lullaby time, language and similar). The app's data is excluded from device backups.",
          "Uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "What Hushcam Connects To",
        content: [
          "Only your own devices on your own local network. To find cameras, a screen announces and looks for Hushcam on the local network and may ask nearby addresses on the same Wi-Fi whether they are a Hushcam camera. These messages stay inside your home network.",
          "Hushcam does not use any cloud service, relay or server of ours or anyone else's, and it does not work over the internet.",
        ],
      },
      {
        title: "Lullabies And The Demo Nursery",
        content: [
          "The lullabies and calming sounds are made by the app itself on the camera device; nothing is downloaded. The demo nursery is a drawing made by the app, not a real camera or a real child, and needs no network.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Camera and microphone: only on the device used as the camera, as described above. Internet, network state and Wi-Fi multicast: to connect your devices to each other on your own Wi-Fi and to find cameras there. Hushcam asks for no storage, contacts, location or phone permissions.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy in Settings open the Amazon Appstore or this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Not A Medical Device",
        content: [
          "Hushcam is a convenience for parents. It is not a medical device, it does not monitor breathing or health, and it does not replace watching your child.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Hushcam is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Hushcam is made for parents and is not directed at children. It collects no data from anyone, children included, and the picture and sound of the nursery stay on your own devices. It has no advertising, no chat and no social features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Hushcam ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Hushcam, email sufyantechsolutions@gmail.com with the subject line: Hushcam Privacy.",
        ],
      },
    ],
  },
  {
    slug: "guestwall",
    name: "Guestwall",
    updated: "December 2026",
    description:
      "What Guestwall, the party photo wall for Fire TV, tablets and phones, does and does not collect. Guests' photos go straight from their phones to your TV over your own Wi-Fi. Nothing is uploaded to the internet, and there is no account.",
    intro:
      "Guestwall turns the TV at your party into a live photo wall. Guests scan a code on the screen and send photos from their phone's web browser; each photo appears on the wall a moment later. Everything happens between the guests' phones and your TV on the same Wi-Fi. Guestwall has no accounts, no cloud service and sends nothing to the developer. This page sets out exactly what the app uses, what it keeps on the TV, and what it connects to.",
    sections: [
      {
        title: "What Guestwall Collects",
        content: [
          "Nothing reaches the developer. Guestwall has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives or sees any photo, name or message.",
        ],
      },
      {
        title: "What Guests Send",
        content: [
          "A guest who scans the code opens a page served by the TV itself, on your own network. On that page the guest can type a name (shown under their photos), a few words (optional) and choose photos. The name and the words are kept short (30 and 80 characters). The guest's browser remembers the name on the guest's own phone for the next photo.",
          "Photos are made smaller on the guest's phone before they are sent, and the TV saves each one again as a new picture. Hidden details inside the original photo file, such as the place it was taken or the camera model, are not kept.",
          "The TV sees the guest's phone's address on the local network only while a photo is being sent; it does not store it.",
        ],
      },
      {
        title: "What Stays On The TV",
        content: [
          "In the app's own private storage on the TV or tablet: the photos guests sent with their small previews, each photo's name, words and time, and your settings (party name, look, layout, language and similar). The app's data is excluded from device backups.",
          "You can hide or delete any photo at any time. End the party deletes every photo and gives the guests a new code. Uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Who Can See The Photos",
        content: [
          "Photos are shown on your TV, to the people in the room. The guests' page only sends photos; it does not show other guests' photos.",
          "The host's page, opened by scanning a second code on the Photos screen, lets you approve, hide, delete and download the photos from your own phone. It is reached through an address with a long private code that only you see; anyone without it gets nothing. If you think someone else has it, End the party makes new codes.",
          "With Approve first on, a guest's photo appears on the wall only after you show it.",
        ],
      },
      {
        title: "What Guestwall Connects To",
        content: [
          "Only devices on your own local network: the TV runs a small web page for the guests and the host, and their phones connect to it over the same Wi-Fi. Guestwall does not use any cloud service, relay or server of ours or anyone else's, and photos never travel over the internet.",
        ],
      },
      {
        title: "Sample Party",
        content: [
          "The sample party's photos are public-domain (CC0) photos that come inside the app. The sample names and words are made up. Nothing is downloaded.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet and network state: to show the guests' and host's pages on your own Wi-Fi and to know the TV's address there. Guestwall asks for no camera, microphone, storage, contacts, location or phone permissions.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy in Settings open the Amazon Appstore or this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Guestwall is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions. Guests pay nothing and install nothing.",
        ],
      },
      {
        title: "Children",
        content: [
          "Guestwall is made for party hosts and is not directed at children. It collects no data for the developer from anyone, children included. Photos sent at a party stay on the host's TV, and the host can hide or delete any of them.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Guestwall ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Guestwall, email sufyantechsolutions@gmail.com with the subject line: Guestwall Privacy.",
        ],
      },
    ],
  },
  {
    slug: "screenwise",
    name: "Screenwise",
    updated: "December 2026",
    description:
      "What Screenwise, the kids' TV time limit for Fire TV, tablets and phones, does and does not collect. The limits and the minutes stay on the TV. There is no account, no cloud and no tracking.",
    intro:
      "Screenwise gives children a daily amount of TV time. It counts the minutes, warns before the end and pauses what is playing when the time is up. A parent unlocks the parent's screen with a code of four arrow presses, and can also give time or lock the TV from a phone on the same Wi-Fi. Screenwise has no accounts, no cloud service and sends nothing to the developer. This page sets out exactly what the app uses, what it keeps on the TV, and what it connects to.",
    sections: [
      {
        title: "What Screenwise Collects",
        content: [
          "Nothing reaches the developer. Screenwise has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind.",
        ],
      },
      {
        title: "What It Watches On The TV",
        content: [
          "To count TV time, Screenwise checks once a second whether something is playing with sound, or, if you choose so, whether the screen is on. It does not see or record which app, show, video or game is playing, and it keeps no list of what was watched. It only adds up minutes.",
          "When the time is up, Screenwise sends the TV the same Pause signal a remote's pause button sends.",
        ],
      },
      {
        title: "What Stays On The TV",
        content: [
          "In the app's own private storage on the TV or tablet: your settings (daily minutes, school days, TV hours, warnings, language), the parent code, the minutes watched on each of the last 30 days, and a short list of notes for the parent (for example that Screenwise was stopped for a while or that the TV's clock was changed). The app's data is excluded from device backups.",
          "Uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "The Parent Code",
        content: [
          "The parent code is four arrow presses chosen by the parent. It is kept only on the TV and never leaves it. After three wrong tries Screenwise waits 30 seconds before the next try.",
        ],
      },
      {
        title: "Control From Your Phone",
        content: [
          "Phone control shows a QR code. It opens a page served by the TV itself on your own network, through an address with a long private code. On that page you can see today's time and the week, give more time, and lock or unlock the TV. Anyone without the address gets nothing, and New phone link in Settings makes a new address and stops the old one.",
          "The page works only on the same Wi-Fi as the TV. Screenwise does not use any cloud service, relay or server of ours or anyone else's, and nothing travels over the internet.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet and network state: to show the phone page on your own Wi-Fi and to know the TV's address there.",
          "Foreground service: to keep counting TV time while other apps are playing; Android shows a 'TV time' notification while it runs. Notifications (Android 13 and newer): so that notification can show.",
          "Run at startup: so counting goes on after the TV restarts.",
          "Display over other apps (optional, only if you allow it): so the 'TV time is over' screen can come up by itself on newer Fire TVs and Android devices.",
          "Screenwise asks for no camera, microphone, storage, contacts, location or phone permissions.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy in Settings open the Amazon Appstore or this page in the device's browser. They only open when you choose them, and they are on the parent's screen only.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Screenwise is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Screenwise is made for parents and is used with children in the room: children see how much TV time is left and the 'TV time is over' screen. It collects no data from anyone, children included, and nothing leaves the TV. It shows no ads and has no chat and no links that a child can open.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Screenwise ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Screenwise, email sufyantechsolutions@gmail.com with the subject line: Screenwise Privacy.",
        ],
      },
    ],
  },
  {
    slug: "noorvia",
    name: "Noorvia",
    updated: "December 2026",
    description:
      "What Noorvia, the Quran, Hadith and prayer times app, does and does not collect. Accounts and progress stay on your device; there is no server, no ads and no tracking.",
    intro:
      "Noorvia brings the Holy Quran with Urdu and English translations, over 36,000 hadith, prayer times, Qibla, a Hijri calendar, duas, the 99 Names and daily habits to phones, tablets and Fire TV. All of this text is stored inside the app and works without internet. It has no server, no ads and no tracking. This page sets out exactly what it keeps and what it connects to.",
    sections: [
      {
        title: "What Noorvia Collects",
        content: [
          "Nothing about you reaches the developer. Noorvia has no server, no analytics, no advertising, no crash reporting and no tracking of any kind.",
        ],
      },
      {
        title: "Accounts On Your Device",
        content: [
          "You can use Noorvia as a guest or create an account. An account is made and kept only on the device you create it on: your name, your email address and your password. The password is never stored as text; the app keeps only a salted hash of it (PBKDF2). Nothing is sent anywhere, no email is ever sent to you, and an account cannot be used on another device.",
          "Each account, and the guest, keeps its own bookmarks, reading progress, habits, tasbeeh counts and settings. You can change your name, email or password, log out, or delete the account and everything it saved from the My account screen at any time.",
        ],
      },
      {
        title: "Location",
        content: [
          "Prayer times and the Qibla need your city. You can pick it from the list of cities inside the app, or tap Detect / Use my location, which asks for the location permission. The location is read once on the device to find the nearest city and is never sent anywhere. Saying no is fine: you can always choose your city by hand.",
        ],
      },
      {
        title: "Internet Use",
        content: [
          "The Quran text, translations, hadith, duas, names and cities are all inside the app. The internet is used only to play or download Quran recitation: the audio files are fetched from the Islamic Network audio server (cdn.islamic.network). As with any web request, that server sees the device's internet address and which audio file was requested; Noorvia sends nothing else, no account and no identifier. Recitations you download are saved in the app's own storage and then play without internet.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "Accounts, bookmarks, reading history, habits, tasbeeh counts, settings and downloaded recitations are kept in the app's private storage. None of it leaves the device, it is not included in the device's cloud backup, and uninstalling the app deletes all of it.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet and network state: to play and download recitation. Location (approximate and precise), only when you ask the app to find your location for prayer times. Vibrate: a short buzz for the tasbeeh counter. Noorvia asks for no storage, camera, microphone, contacts or phone permissions.",
        ],
      },
      {
        title: "Sharing",
        content: [
          "Copy and Share on an ayah, hadith or dua copy the text or open your device's own share menu. Nothing is shared unless you choose it, and only with the app you pick.",
          "Rate Noorvia and More apps open the Amazon Appstore (or amazon.com in your browser) only when you tap them. Amazon's own privacy notice covers what happens there; Noorvia sends nothing with them.",
        ],
      },
      {
        title: "Content Sources",
        content: [
          "Quran text and translations from Tanzil and AlQuran Cloud; hadith from the public-domain fawazahmed0 hadith collection; recitation from Islamic Network; the 99 Names from Aladhan; cities from GeoNames (CC BY 4.0). Noorvia is an independent app and is not connected with, or endorsed by, any of these projects.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Noorvia is sold through the Amazon Appstore. Amazon handles any purchase; the app never sees payment details. There are no ads, no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Noorvia is a general-audience app and is not directed at children. It collects no personal data from anyone.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Noorvia ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Noorvia, email sufyantechsolutions@gmail.com with the subject line: Noorvia Privacy.",
        ],
      },
    ],
  },
  {
    slug: "salahboard",
    name: "Salahboard",
    updated: "December 2026",
    description:
      "What Salahboard, the prayer times board for masjids and homes on Fire TV, tablets and phones, does and does not collect. It has no accounts, sends nothing to the internet and collects nothing.",
    intro:
      "Salahboard shows prayer times on a TV, tablet or phone: the adhan and iqamah times, Jumu'ah, notices, the Hijri date and Ramadan Sehri and Iftar, for a masjid or a home. It has no accounts and collects nothing. This page sets out exactly what the app keeps on the device, and why.",
    sections: [
      {
        title: "What Salahboard Collects",
        content: [
          "Nothing. Salahboard has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it, and never sees your masjid's name, notices, times or recordings.",
        ],
      },
      {
        title: "What Stays On Your Device",
        content: [
          "The app keeps in its own private storage on the TV, tablet or phone it runs on: the city or the coordinates you chose, the calculation method and time adjustments, the masjid name, iqamah and Jumu'ah times, the notices you add, the donation link and message, your display, sound and language settings, and any adhan recording you send from your phone (kept as the file you sent).",
          "Prayer times are worked out on the device itself from the place you chose; no location is ever looked up or sent anywhere, and the app does not ask for the device's location.",
          "None of this leaves the device. Other apps cannot read it, it is excluded from the device's cloud backup, and uninstalling the app deletes all of it. You can delete any notice or recording at any time, or clear everything with Start over in Settings.",
        ],
      },
      {
        title: "The Phone Page",
        content: [
          "Optionally, the TV shows a QR code that opens a small setup page on a phone, to type the masjid name and notices, set iqamah times, choose the city or exact location, send an adhan recording, or print a timetable. That page is served by the TV itself over your own Wi-Fi network, under a secret address only the QR code shows. Nothing passes through the internet or any server of ours; it works only while Salahboard is open on the screen, and nothing is installed on the phone. If the TV is not on a network, the app says so and the page stays off.",
          "Printing a timetable uses the phone's own print or save-as-PDF screen; the app does not see what happens to the printout.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet access only, and only for the phone page on your own network described above. Salahboard sends nothing to the internet. It asks for no location, storage, camera, microphone, contacts or phone permissions.",
        ],
      },
      {
        title: "Donation Link",
        content: [
          "If a masjid adds a donation link, the board shows it as a QR code for people to scan with their own phones. The TV does not open the link and the app does not process any donation; that happens on the masjid's own website, under its own privacy terms.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Salahboard and More apps open the Amazon Appstore. They only open when you choose them. The address of this page is shown in the app as text.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Salahboard is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Salahboard is a general-audience app and is not directed at children. It collects no data from anyone and has no advertising, no chat and no online features.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Salahboard ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Salahboard, email sufyantechsolutions@gmail.com with the subject line: Salahboard Privacy.",
        ],
      },
    ],
  },
  {
    slug: "merrycall",
    name: "Merrycall",
    updated: "December 2026",
    description:
      "What Merrycall, the Christmas, winter and New Year picture bingo for Fire TV, tablets and phones, does and does not collect. Players' phone cards come from the TV over your own Wi-Fi. Nothing is uploaded to the internet, and there is no account.",
    intro:
      "Merrycall is picture bingo for the whole family. The TV calls pictures one at a time, and players play on a card on their phone, which they get by scanning a code on the screen, or on a printed card. Everything happens between the players' phones and your TV on the same Wi-Fi. Merrycall has no accounts, no cloud service and sends nothing to the developer. This page sets out exactly what the app uses, what it keeps on the TV, and what it connects to.",
    sections: [
      {
        title: "What Merrycall Collects",
        content: [
          "Nothing reaches the developer. Merrycall has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives or sees any name, card or game.",
        ],
      },
      {
        title: "What Players Send",
        content: [
          "A player who scans the code opens a page served by the TV itself, on your own network. There the player can type a name (at most 20 characters, and it can be left empty), which the TV shows when that player calls bingo. When the player presses BINGO, the phone sends the card number and the name to the TV so the TV can check the card.",
          "The player's browser remembers the card number, the name and which squares were marked, on the player's own phone, so the card survives a page reload. Clearing the browser's site data removes it.",
          "The TV sees the phone's address on the local network only while the phone is asking for something; it does not store it.",
        ],
      },
      {
        title: "What Stays On The TV",
        content: [
          "In the app's own private storage on the TV or tablet: your settings (language, theme, card size, how to win, calling speed, sound), the number that decides which pictures are on each card, the game in progress (the order of the pictures, how many are called, and who called bingo with which card), and the list of phone cards given out with the names typed for them. The app's data is excluded from device backups.",
          "New cards in Game setup clears the list of phone cards and makes a new code for the players' page. Uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "The Print Page",
        content: [
          "The page for printing cards is reached through a second code with a long private part, shown only on your TV. It shows cards and nothing else; anyone without the code gets nothing. Printing happens in your own browser.",
        ],
      },
      {
        title: "What Merrycall Connects To",
        content: [
          "Only devices on your own local network: the TV runs a small web page for the players and the print page, and phones connect to it over the same Wi-Fi. Merrycall does not use any cloud service, relay or server of ours or anyone else's, and nothing travels over the internet. Without Wi-Fi the TV still calls pictures and checks printed cards.",
        ],
      },
      {
        title: "Pictures And Sounds",
        content: [
          "The pictures are Noto Emoji by Google (Apache License 2.0) and the bell sounds were made for Merrycall. All of them come inside the app; nothing is downloaded.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet and network state: to show the players' page and the print page on your own Wi-Fi and to know the TV's address there. Merrycall asks for no camera, microphone, storage, contacts, location or phone permissions.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy in Settings open the Amazon Appstore or this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Merrycall is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions. Players pay nothing and install nothing.",
        ],
      },
      {
        title: "Children",
        content: [
          "Merrycall is a family game run by an adult on the TV, and children often play. It collects no data for the developer from anyone, children included. A name typed on a phone stays on that phone and on your TV, and is used only to show who called bingo. Players can leave the name empty.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Merrycall ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Merrycall, email sufyantechsolutions@gmail.com with the subject line: Merrycall Privacy.",
        ],
      },
    ],
  },
  {
    slug: "roomcue",
    name: "Roomcue",
    updated: "December 2026",
    description:
      "What Roomcue, the meeting room display for Fire TV and Fire tablets, does and does not collect. It reads only the calendar links you add, straight from your calendar service. There is no account, no cloud of ours and no tracking.",
    intro:
      "Roomcue turns a Fire tablet by a meeting room door, or a TV in a lobby, into a sign that shows when each room is free. It reads each room's calendar through the private link you paste in, directly from Google, Microsoft or whichever calendar service you use. Roomcue has no accounts, no server of its own and sends nothing to the developer. This page sets out exactly what the app reads, what it keeps on the device, and what it connects to.",
    sections: [
      {
        title: "What Roomcue Collects",
        content: [
          "Nothing reaches the developer. Roomcue has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives or sees any room, calendar link or meeting.",
        ],
      },
      {
        title: "The Calendars You Add",
        content: [
          "For each room you give a name and, if you want, the room calendar's private iCal (.ics) link. Roomcue downloads that calendar from the address in the link, every few minutes as set in Settings, and reads the meetings of the next two weeks: their times, titles, organiser names and whether they are private. It does not read attendee lists or descriptions, and it never changes your calendar.",
          "The download goes straight from the device to your calendar service (for example Google or Microsoft). That service sees the request as it sees any calendar app: the device's internet address and a short app name. Roomcue sends nothing else with it.",
          "Meeting titles can be hidden in Settings, so every meeting shows only as Busy. Meetings marked private in your calendar never show their title.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage on the tablet or TV: the room names and calendar links, the last copy of each calendar (so the screen keeps working when the internet drops), walk-in bookings made with Use now (kept for a day), the lock code if you set one, and your settings. The app's data is excluded from device backups.",
          "Deleting a room deletes its link and its saved calendar. Uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Setting Up From A Phone",
        content: [
          "While the Rooms page, or the page of one room, is open on the screen, the screen serves a small page on your own Wi-Fi, reached through a code with a long private part shown only on that screen. On that page a phone or computer on the same network can add rooms, change them and paste calendar links, which are sent to the screen over your network only. The page stops as soon as you leave those pages. Anyone without the code gets nothing.",
        ],
      },
      {
        title: "What Roomcue Connects To",
        content: [
          "Only the calendar addresses you add, and, during setup, phones and computers on your own local network. Roomcue uses no cloud service, relay or server of ours or anyone else's.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet and network state: to download the calendars you add, to show the setup page on your own Wi-Fi and to know the device's address there. Roomcue asks for no camera, microphone, storage, contacts, location, calendar-account or phone permissions; it never signs in to your calendar account.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy in Settings open the Amazon Appstore or this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Roomcue is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Roomcue is a business tool for offices and is not directed at children. It collects no data for the developer from anyone.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Roomcue ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Roomcue, email sufyantechsolutions@gmail.com with the subject line: Roomcue Privacy.",
        ],
      },
    ],
  },
  {
    slug: "sightboard",
    name: "Sightboard",
    updated: "December 2026",
    description:
      "What Sightboard, the eye chart for Fire TV, Fire tablets and phones, does and does not collect. It collects nothing: no account, no test results kept, no internet use and no tracking.",
    intro:
      "Sightboard turns a TV, tablet or phone into an eye chart sized for the screen and the distance you set, for screening and practice. It has no accounts, no server of its own, does not go on the internet and sends nothing to the developer. This page sets out exactly what the app keeps on the device and what it connects to.",
    sections: [
      {
        title: "What Sightboard Collects",
        content: [
          "Nothing. Sightboard has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives anything from the app.",
        ],
      },
      {
        title: "Test Results",
        content: [
          "Sightboard does not record or save anyone's results. It shows the chart; the person testing reads the answers and writes down a result themselves if they want one. No name, age or other detail about the person being tested is asked for or kept.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: your settings, namely the screen size or card match, the test distance and units, the chart last shown, the language, and the private part of the phone remote's link. The app's data is excluded from device backups. Uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "The Phone Remote",
        content: [
          "While Sightboard is open on the screen, and unless you turn the phone remote off in Settings, the screen serves a small page on your own Wi-Fi, reached through a QR code with a private part shown only on that screen. A phone on the same network can use that page to change the chart and see the letters on the screen. The commands and the chart's letters travel over your local network only. The page stops when Sightboard closes. Anyone without the code gets nothing.",
        ],
      },
      {
        title: "What Sightboard Connects To",
        content: [
          "Only phones on your own local network that open the phone remote. Sightboard itself never connects to the internet and uses no cloud service, relay or server of ours or anyone else's.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet: needed only to serve the phone remote page on your own Wi-Fi. Sightboard asks for no camera, microphone, storage, contacts, location, account or phone permissions.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy in Settings open the Amazon Appstore or this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Sightboard is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Sightboard can be used by a parent, teacher, carer or eye care professional to check a child's sight. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Sightboard ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Sightboard, email sufyantechsolutions@gmail.com with the subject line: Sightboard Privacy.",
        ],
      },
    ],
  },
  {
    slug: "feltclock",
    name: "Feltclock",
    updated: "December 2026",
    description:
      "What Feltclock, the poker tournament clock for Fire TV, Fire tablets and phones, does and does not collect. It collects nothing: no account, no player names, no internet use and no tracking.",
    intro:
      "Feltclock runs a poker tournament on a TV, tablet or phone: it counts down each level, shows the blinds and antes, calls the breaks and works out the prize pool. It has no accounts, does not go on the internet and asks for no Android permissions at all. This page sets out exactly what the app keeps on the device and what it connects to.",
    sections: [
      {
        title: "What Feltclock Collects",
        content: [
          "Nothing. Feltclock has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives anything from the app.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it works fully offline.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: the tournament on the clock (its name, picked from a fixed list, its levels, chip and money amounts, and the number of players, entries, rebuys and add-ons), where the clock stands, the settings (look, brightness, time of day, chimes) and a count of games played, used only to decide when to ask for a rating.",
          "Feltclock never asks for or keeps the names of players or anything else about them; it only counts them. The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Money",
        content: [
          "Feltclock only does sums: it adds up buy-ins, rebuys, add-ons and any house fee you enter and splits the prize pool into payouts. It never takes, holds, sends or receives money, and it is not a gambling service.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "None. The app declares no Android permissions: not internet, storage, camera, microphone, contacts, location, account or phone. The chimes are made by the app itself and play at the device's media volume.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate, More apps and Privacy in Settings open the Amazon Appstore or this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Feltclock is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Feltclock is a tool for adults running a card game and is not directed at children. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Feltclock ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Feltclock, email sufyantechsolutions@gmail.com with the subject line: Feltclock Privacy.",
        ],
      },
    ],
  },
  {
    slug: "camdeck",
    name: "CamDeck",
    updated: "December 2026",
    description:
      "What CamDeck, the CCTV, DVR/NVR and IP camera viewer for Fire TV, Fire tablets and phones, does and does not collect. Video goes straight from your cameras to your screen on your home network; nothing is sent to the developer.",
    intro:
      "CamDeck shows the security cameras and DVR/NVR recorders on your home network live on your TV, tablet or phone. It has no account and no servers: the video travels from your cameras to your screen over your own Wi-Fi. This page sets out exactly what the app keeps on the device, what it connects to and why.",
    sections: [
      {
        title: "What CamDeck Collects",
        content: [
          "Nothing is sent to the developer. CamDeck has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind.",
          "Camera video, still pictures, camera addresses and passwords never leave your home network through CamDeck. The app does not record or save video.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: the cameras you add (their name, brand, IP address, port, channel and stream address), the camera login, and your settings (cameras on screen, tour, video quality, names, sound, keep screen on, phone setup and sample cameras).",
          "Camera passwords are stored encrypted with a key kept in the Android Keystore of the device. The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "What CamDeck Connects To",
        content: [
          "Only the cameras and recorders on your own network: CamDeck plays their video (RTSP), asks them for still pictures and stream details (HTTP and ONVIF) with the login you typed, and, when you choose Find my cameras, asks the devices on your Wi-Fi whether they are cameras (ONVIF discovery and a check of the video port).",
          "CamDeck does not connect to the internet on its own. It does not work with cloud-only cameras (such as Ring, Blink, Nest or Arlo) and never asks for an account with any camera company.",
        ],
      },
      {
        title: "Setting Up From A Phone",
        content: [
          "Optional. While you add a camera, CamDeck can open a small page on your home network, shown as a QR code, so you can type the camera details on your phone. The page is only reachable on your Wi-Fi, needs a secret code that is new each time, and closes by itself after 10 minutes or when you leave the add screen. What you type goes only to the TV. You can switch this off in Settings; everything also works with the remote alone.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet: to reach your cameras and recorders on your home network. Network state and Wi-Fi state: to know the TV's own address and whether a camera is on the same network. Wi-Fi multicast: to find ONVIF cameras when you choose Find my cameras. CamDeck asks for no camera, microphone, storage, contacts, location, account or phone permission.",
        ],
      },
      {
        title: "Contact Support",
        content: [
          "If you choose Contact support, CamDeck prepares an email for you to send yourself (on a TV, by a QR code you scan with your phone). It contains the device model, the Android version, the app version and the camera's brand, port, channel, video type and which check failed. It never contains the camera's address or password. Nothing is sent unless you send that email.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate CamDeck and More apps open the Amazon Appstore; Privacy opens this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "CamDeck is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "CamDeck is a tool for adults who own security cameras and is not directed at children. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of CamDeck ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about CamDeck, email sufyantechsolutions@gmail.com with the subject line: CamDeck Privacy.",
        ],
      },
    ],
  },
  {
    slug: "fondframe",
    name: "Fondframe",
    updated: "December 2026",
    description:
      "What Fondframe, the digital photo frame and slideshow for Fire TV, Fire tablets and phones, does and does not collect. Your photos are shown on the device and never uploaded; the app has no account, no ads and no tracking.",
    intro:
      "Fondframe turns a TV, tablet or phone into a photo frame: it shows the photos and videos on the device and on USB drives, and photos you send from your phone over your home Wi-Fi, with today's memories and the date and place of each photo. It has no account and no servers, and it makes no internet connections of its own. This page sets out exactly what the app keeps on the device, what it connects to and why.",
    sections: [
      {
        title: "What Fondframe Collects",
        content: [
          "Nothing is sent to the developer. Fondframe has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. Nothing is sold or shared.",
          "Your photos and videos are shown on the device and never uploaded. Fondframe makes no internet connections of its own.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: an index of your pictures (file and folder names, sizes, dates, the location saved in a photo and the place name worked out from it, where faces are in a picture, and the results of Smart skip), your favourites and hidden pictures, the photos and videos you sent from your phone, your settings (slideshow, look, clock, night hours, album schedule, holiday albums, sounds and volume) and a count of slideshows shown, used only to decide when to ask for a rating.",
          "Fondframe never changes, moves or deletes the photos and videos on your device or USB drives. The only pictures it can delete are the copies it received from your phone, and only after you confirm. The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Dates, Places And Faces",
        content: [
          "Fondframe reads the date and, if the camera saved one, the location stored inside each photo. It turns the location into a place name, such as a city and country, on the device itself, using a list of places built into the app (from GeoNames). Nothing is looked up online, and Fondframe never asks for the device's own location.",
          "To aim the slow zoom and keep faces inside a crop, Fondframe uses Android's built-in face finder on the device. It only notes where faces are in a picture; it does not recognise who anyone is, and nothing leaves the device.",
        ],
      },
      {
        title: "Sending Photos From A Phone",
        content: [
          "Optional. While the From your phone screen is open, the TV runs a small web page on your home network, shown as a QR code and an address. Photos and videos you send go straight from your phone to the TV over your own Wi-Fi; they do not pass through the internet or any server of ours. The page stops when you leave that screen, nothing is installed on the phone, and everything else in Fondframe works without it.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Photos and videos (storage on older Android versions): to show the photos and videos on the device and on USB drives. Fondframe asks for it only when you open This TV & USB. On Android 14 and later you can allow only selected photos.",
          "Photo locations (Android 10 and later): to read the place saved inside your photos, so it can be shown as a city and country. It is asked together with photo access, it gives only the location stored in your own photos, never the device's own location, and Fondframe works without it (photos then show no place).",
          "Internet: only for the optional phone page on your home network described above. Fondframe asks for no camera, microphone, contacts, device location, account or phone permission. Its calm sounds (fireplace, rain, ocean, brown noise) are made by the app itself, and it never records sound.",
        ],
      },
      {
        title: "Built-in Pictures",
        content: [
          "The sample photos that come with the app are public domain or CC0 pictures; their photographers are credited in Settings > About. They are part of the app; nothing is downloaded to show them.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Fondframe and More apps open the Amazon Appstore, or the same page on amazon.com in a web browser on a device without the Appstore. Privacy in Settings > About opens this page in the device's browser. They only open when you choose them. No web pages open inside the app.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Fondframe is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Fondframe is a general-audience photo frame and is not directed at children. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Fondframe ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Fondframe, email sufyantechsolutions@gmail.com with the subject line: Fondframe Privacy.",
        ],
      },
    ],
  },
  {
    slug: "tonemist",
    name: "Tonemist",
    updated: "December 2026",
    description:
      "What Tonemist, the tinnitus masking sound app for Fire TV, Fire tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no internet permission.",
    intro:
      "Tonemist plays a soft masking sound shaped around the tone of your own ringing, for day, reading and sleep. It has no account and no servers, and it cannot use the internet. This page sets out exactly what the app keeps on the device and why.",
    sections: [
      {
        title: "What Tonemist Collects",
        content: [
          "Nothing. Tonemist has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. Nothing is sold or shared.",
          "The app does not have Android's internet permission, so it cannot send anything from your device.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: the tone you matched (a frequency in hertz and whether it is a ringing, a hissing or a humming), your settings for the Day, Reading and Sleep presets, your other settings (which ear, fade, dark screen, clock), and a small count of listening sessions that decides when to ask for a rating.",
          "The app's data is excluded from device backups, and uninstalling the app deletes everything it kept. You can also delete your tone at any time with My tone > Forget my tone.",
        ],
      },
      {
        title: "Your Tone Is Not Shared",
        content: [
          "The tone you match describes how your ringing sounds to you. It is used only on your device, to shape the masking sound. It is never sent to us or to anyone else.",
        ],
      },
      {
        title: "Sound And Microphone",
        content: [
          "Tonemist only plays sound. It never records and does not ask for the microphone. Its masking sounds are made by the app itself; the rain, ocean, stream, storm, fireplace and night recordings are part of the app, are in the public domain or CC0, and are credited in Settings > About.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Foreground service (media playback): on tablets and phones, so the sound can keep playing while the screen is off, with a notification that has a Stop button. On a TV it is not used: the sound stops when you leave the app.",
          "Tonemist asks for no internet, microphone, camera, contacts, location, storage, account or phone permission.",
        ],
      },
      {
        title: "Not A Medical Device",
        content: [
          "Tonemist is for comfort. It does not diagnose, treat or cure tinnitus or any illness, and it keeps no medical records. If your ringing is new, sudden, in one ear only, or comes with hearing loss or dizziness, see a doctor.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Tonemist and More apps open the Amazon Appstore, or the same page on amazon.com in a web browser on a device without the Appstore. They only open when you choose them. No web pages open inside the app.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Tonemist is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Tonemist is a general-audience app for adults and is not directed at children. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Tonemist ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Tonemist, email sufyantechsolutions@gmail.com with the subject line: Tonemist Privacy.",
        ],
      },
    ],
  },
  {
    slug: "albumlatch",
    name: "Albumlatch",
    updated: "December 2026",
    description:
      "What Albumlatch, the photo and video gallery with a folder lock for Fire TV, Fire tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no uploads.",
    intro:
      "Albumlatch shows the photos, videos and music on your device, on a USB drive or sent from your phone, and puts a PIN on the folders you choose. It has no account and no servers. This page sets out exactly what the app reads, what it keeps on the device and why.",
    sections: [
      {
        title: "What Albumlatch Collects",
        content: [
          "Nothing. Albumlatch has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. Nothing is sold or shared.",
          "Your photos, videos, music and PDFs are never sent to us or to any server on the internet.",
        ],
      },
      {
        title: "Files On Your Device Or USB Drive",
        content: [
          "With your permission, Albumlatch reads the list of photos, videos and music that Android keeps, including those on a USB drive, and shows them. It only reads these files. It never changes, copies, moves or deletes them.",
          "You can say no and still use the app with its samples and with files you add yourself.",
        ],
      },
      {
        title: "Files Kept Inside Albumlatch",
        content: [
          "Files you send from your phone, and files you add with Choose files, are copied into the app's own private storage, where other apps cannot open them. You can delete them in Albumlatch at any time.",
          "Uninstalling Albumlatch deletes these copies. Your originals on the phone or tablet are not touched.",
        ],
      },
      {
        title: "PIN And Folder Locks",
        content: [
          "Your PIN and your recovery code are not stored as you typed or saw them, only as a salted hash that cannot be read back. We do not have them and cannot reset them for you.",
          "A lock works inside Albumlatch. Files that stay on your device or on a USB drive can still be opened by other apps or on a computer. The files are not encrypted.",
        ],
      },
      {
        title: "What Else Stays On The Device",
        content: [
          "In the app's own private storage: the names of locked and hidden folders, your favourites, the turns you gave to photos, the place where you left a video, your settings, and a small count of visits that decides when to ask for a rating.",
          "The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Sending Files From A Phone",
        content: [
          "This is optional. While the screen From your phone is open, Albumlatch shows a small web page on your own Wi-Fi, so a phone's browser can send files straight to your TV or tablet. The files do not go through the internet.",
          "The address contains a random code that is new every time, and the page stops when you leave that screen. The connection inside your home network is not encrypted, so use it on a Wi-Fi you trust.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Photos, videos and music (on older Android versions: Storage): to show the files on your device and on USB drives.",
          "Internet: only for the page described above, on your home network. Albumlatch does not connect to any server.",
          "Albumlatch asks for no camera, microphone, contacts, location, account or phone permission.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Albumlatch and More apps open the Amazon Appstore, or the same page on amazon.com in a web browser on a device without the Appstore. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Albumlatch is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Albumlatch is a general-audience app and is not directed at children. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Albumlatch ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Albumlatch, email sufyantechsolutions@gmail.com with the subject line: Albumlatch Privacy.",
        ],
      },
    ],
  },
  {
    slug: "clatterboard",
    name: "Clatterboard",
    updated: "December 2026",
    description:
      "What Clatterboard, the split-flap message board and clock for Fire TV, Fire tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no internet connection.",
    intro:
      "Clatterboard turns your screen into a board of turning flaps with the time, your own messages, your plan for the day and more. It has no account and no servers, and it does not even have Android's internet permission. This page sets out what the app keeps on the device and why.",
    sections: [
      {
        title: "What Clatterboard Collects",
        content: [
          "Nothing. Clatterboard has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. Nothing is sold or shared.",
          "The app does not have Android's internet permission, so it cannot send anything anywhere.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: the messages you write, your plan, your countdowns, the cities of your world clock, your settings, which of its own quotes, facts and jokes were already shown, and a small count of visits that decides when to ask for a rating.",
          "The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Time And Place",
        content: [
          "The clock, the plan and the world clock use the device's own clock and time zone. Clatterboard does not ask for your location. The moon is worked out on the device from the date.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "None. Clatterboard asks for no camera, microphone, storage, contacts, location, account, phone or internet permission.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Clatterboard and More apps open the Amazon Appstore, or the same page on amazon.com in a web browser on a device without the Appstore. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Clatterboard is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Clatterboard is a general-audience app and is not directed at children. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Clatterboard ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Clatterboard, email sufyantechsolutions@gmail.com with the subject line: Clatterboard Privacy.",
        ],
      },
    ],
  },
  {
    slug: "slowrail",
    name: "Slowrail",
    updated: "December 2026",
    description:
      "What Slowrail, the endless train window for Fire TV, Fire tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no internet connection.",
    intro:
      "Slowrail turns your screen into the window of a train that rolls through landscapes the app draws itself. It has no account and no servers, and it does not even have Android's internet permission. This page sets out what the app keeps on the device and why.",
    sections: [
      {
        title: "What Slowrail Collects",
        content: [
          "Nothing. Slowrail has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. Nothing is sold or shared.",
          "The app does not have Android's internet permission, so it cannot send anything anywhere.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: the route, light, weather, timer, sound and window you chose, how far along the line the train is, a random number that makes your line different from others, and a small count of visits that decides when to ask for a rating.",
          "The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Time, Place And Weather",
        content: [
          "The light outside the window follows the device's own clock. Slowrail does not ask for your location, and the weather in the app is made up by the app: it is not the weather where you are.",
        ],
      },
      {
        title: "Sound",
        content: [
          "The sound of the train is worked out by the app while it plays. Slowrail does not use the microphone and records nothing.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "None. Slowrail asks for no camera, microphone, storage, contacts, location, account, phone or internet permission.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Slowrail and More apps open the Amazon Appstore, or the same page on amazon.com in a web browser on a device without the Appstore. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Slowrail is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Slowrail is a general-audience app and is not directed at children. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Slowrail ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Slowrail, email sufyantechsolutions@gmail.com with the subject line: Slowrail Privacy.",
        ],
      },
    ],
  },
  {
    slug: "lampside",
    name: "Lampside",
    updated: "December 2026",
    description:
      "What Lampside, the app that makes a home look lived in for Fire TV, Fire tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no internet connection.",
    intro:
      "Lampside lights up a room in the evening with the light of a TV, lamps and shadows, so that a home looks lived in while you are away. It has no account and no servers, and it does not even have Android's internet permission. This page sets out what the app keeps on the device and why.",
    sections: [
      {
        title: "What Lampside Collects",
        content: [
          "Nothing. Lampside has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. Nothing is sold or shared.",
          "The app does not have Android's internet permission, so it cannot send anything anywhere. Nobody but you can see that you are away.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: the times, sounds and people you chose, the nearest city if you picked one, whether Lampside is started and since when, a random number that makes your evenings different from others, a list of the last thirty evenings with the times the light was on, and a small count that decides when to ask for a rating.",
          "The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Your Place And The Sunset",
        content: [
          "Lampside does not ask for your location. It works out the time of sunset from the time zone of the device, or from a city you pick in a list that is built into the app.",
        ],
      },
      {
        title: "Sound, Camera And Microphone",
        content: [
          "The footsteps, voices and the dog are made by the app while it plays. Lampside does not use a camera or a microphone and records nothing.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "None. Lampside asks for no camera, microphone, storage, contacts, location, account, phone or internet permission.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Lampside and More apps open the Amazon Appstore, or the same page on amazon.com in a web browser on a device without the Appstore. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Lampside is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Lampside is a general-audience app and is not directed at children. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Lampside ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Lampside, email sufyantechsolutions@gmail.com with the subject line: Lampside Privacy.",
        ],
      },
    ],
  },
  {
    slug: "lenslark",
    name: "Lenslark",
    updated: "December 2026",
    description:
      "What Lenslark, the camera app for Fire tablets and phones, does and does not collect. Photos, videos and everything the camera sees stay on your device; nothing is sent to the developer, and the app has no internet access at all.",
    intro:
      "Lenslark is a camera for taking photos and videos, reading QR and barcodes, editing pictures, making collages, counting things and taking a selfie with a hand sign. It has no account and no servers, and it does not use the internet. Everything the camera does happens on your own device. This page sets out exactly what the app keeps, what runs on the device and why.",
    sections: [
      {
        title: "What Lenslark Collects",
        content: [
          "Nothing is sent to the developer. Lenslark has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The app has no internet permission, so it cannot send anything anywhere even if it wanted to.",
          "Your photos and videos, the camera picture, and the things the camera sees are never uploaded. The app only saves the photos and videos you choose to take.",
        ],
      },
      {
        title: "Your Photos And Videos",
        content: [
          "Photos and videos you take are saved to your device's own gallery (the Pictures and Movies folders), the same place your other photos live, so any gallery app can see them. They stay on the device.",
          "Editing a picture, making a collage, or counting things all happen on the device and make new pictures in the same gallery. Deleting a photo in Lenslark deletes it from the device.",
        ],
      },
      {
        title: "What Runs On The Device",
        content: [
          "Smart focus and the selfie use small built-in AI models that run entirely on the device, with no internet: finding where a face is (it only finds that a face is there and where, never whose face it is, and does no face recognition), finding the main object to frame and keep sharp, drawing the outline of a thing you tap, counting the things in the picture, and reading the two-finger hand sign that takes a selfie by itself.",
          "These models look at the live camera picture only to do their job in the moment. They keep nothing, learn nothing and send nothing. The hand-sign selfie needs a newer device; on older tablets that one feature is simply off.",
        ],
      },
      {
        title: "Reading QR Codes And Barcodes",
        content: [
          "The scanner reads codes from the camera on the device. If you choose to keep a history of scanned codes, it is stored in the app's own private storage on the device only, and you can turn the history off or clear it in the app. Opening a link from a scanned code opens it in your own browser, which you choose to do.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Camera: to show the picture and take photos and videos. Microphone: only for the sound of videos; it is asked for when you first record a video, and without it videos are silent. Vibrate: for small taps you feel on the buttons. Storage (only on Android 9 and earlier): to save your photos and videos to the gallery. Lenslark asks for no internet, location, contacts, account or phone permission.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Lenslark and More apps open the Amazon Appstore; Privacy opens this page in the device's browser; a link in a scanned code opens in your browser; Share sends a photo or video to another app you pick. These only happen when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Lenslark is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Lenslark is a general camera tool for all ages and is not directed at children under 13. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Lenslark ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Lenslark, email sufyantechsolutions@gmail.com with the subject line: Lenslark Privacy.",
        ],
      },
    ],
  },
  {
    slug: "farglow",
    name: "Farglow",
    updated: "December 2026",
    description:
      "What Farglow, the space art picture frame for Fire TV, Fire tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no internet connection.",
    intro:
      "Farglow turns your screen into a picture frame for real pictures of space. All the pictures are inside the app. It has no account and no servers, and it does not even have Android's internet permission. This page sets out what the app keeps on the device and why.",
    sections: [
      {
        title: "What Farglow Collects",
        content: [
          "Nothing. Farglow has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. Nothing is sold or shared.",
          "The app does not have Android's internet permission, so it cannot send anything anywhere.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: your favorite pictures, the collection, order, sound, clock and brightness you chose, the picture that was shown last and the day it was shown, and a small count of visits that decides when to ask for a rating.",
          "The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Time And Place",
        content: [
          "The clock, the picture of the day and the darker picture at night follow the device's own clock. Farglow does not ask for your location.",
        ],
      },
      {
        title: "Your Own Photos",
        content: [
          "Farglow shows only the pictures that come with it. It does not look at your photos, videos or files and asks for no access to them.",
        ],
      },
      {
        title: "Sound",
        content: [
          "The background sounds are files inside the app. Farglow does not use the microphone and records nothing.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "None. Farglow asks for no camera, microphone, storage, contacts, location, account, phone or internet permission.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Farglow and More apps open the Amazon Appstore, or the same page on amazon.com in a web browser on a device without the Appstore. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Farglow is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Farglow is a general-audience app and is not directed at children. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Farglow ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Farglow, email sufyantechsolutions@gmail.com with the subject line: Farglow Privacy.",
        ],
      },
    ],
  },
  {
    slug: "tidelark",
    name: "Tidelark",
    updated: "December 2026",
    description:
      "What Tidelark, the tide clock app for Fire TV, Fire tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no internet connection.",
    intro:
      "Tidelark turns the screen into a tide clock for a beach that you choose. Every tide is worked out by the app itself on the device. It has no account and no servers, and it does not even have Android's internet permission. This page sets out what the app keeps on the device and why.",
    sections: [
      {
        title: "What Tidelark Collects",
        content: [
          "Nothing. Tidelark has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. Nothing is sold or shared.",
          "The app does not have Android's internet permission, so it cannot send anything anywhere.",
        ],
      },
      {
        title: "Your Location",
        content: [
          "Tidelark does not read the location of your device and has no location permission. You choose a place yourself, by town, ZIP code or state.",
          "The letters or the ZIP code you type are compared with a list inside the app and are forgotten when you leave that page. Only the places you choose are kept, on the device.",
          "On the first start the app shows a well-known beach. It picks one that fits the time zone set on the device; nothing about this is stored or sent.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: the places you chose, the look, the sound and volume, feet or meters, the clock and night settings, and a small count of visits that decides when to ask for a rating.",
          "The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Sound",
        content: [
          "The app makes the sounds of the sea itself. It does not use the microphone and records nothing.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "None. Tidelark asks for no location, camera, microphone, storage, contacts, Bluetooth, account, phone or internet permission.",
        ],
      },
      {
        title: "Where The Tides Come From",
        content: [
          "The tides are worked out from public data of NOAA, the National Oceanic and Atmospheric Administration of the United States, which is stored inside the app. NOAA has not made or approved Tidelark, and the app never contacts it.",
          "The tides are predictions. They are not for navigation and not for decisions about safety.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Tidelark and More apps open the Amazon Appstore, or the same page on amazon.com in a web browser on a device without the Appstore. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Tidelark is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Tidelark is a general-audience app and is not directed at children. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Tidelark ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Tidelark, email sufyantechsolutions@gmail.com with the subject line: Tidelark Privacy.",
        ],
      },
    ],
  },
  {
    slug: "zonelight",
    name: "Zonelight",
    updated: "December 2026",
    description:
      "What Zonelight, the world map clock app for Fire TV, Fire tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no internet connection.",
    intro:
      "Zonelight turns the screen into a map of the world with its day and night, and with the clocks of the cities you choose. Everything is worked out by the app itself on the device. It has no account and no servers, and it does not even have Android's internet permission. This page sets out what the app keeps on the device and why.",
    sections: [
      {
        title: "What Zonelight Collects",
        content: [
          "Nothing. Zonelight has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. Nothing is sold or shared.",
          "The app does not have Android's internet permission, so it cannot send anything anywhere.",
        ],
      },
      {
        title: "Your Location",
        content: [
          "Zonelight does not read the location of your device and has no location permission. You choose the cities yourself.",
          "The app reads the clock and the time zone set on the device. With them it shows the time of the cities, and on the first start it picks a big city of that time zone. Nothing about this is sent.",
          "The letters you type to find a city are compared with a list inside the app and are forgotten when you leave that page.",
        ],
      },
      {
        title: "Names You Give",
        content: [
          "You can give a city a name of your own, for example Mom or Office. These names are kept on the device only, and nobody else can see them through us. You can change or remove them at any time.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: the cities you chose and their names, the look, the clock, map and night settings, and a small count of visits that decides when to ask for a rating.",
          "The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "None. Zonelight asks for no location, camera, microphone, storage, contacts, Bluetooth, account, phone or internet permission.",
        ],
      },
      {
        title: "Where The Maps And Cities Come From",
        content: [
          "Satellite pictures: NASA Earth Observatory. Cities: GeoNames, under the Creative Commons Attribution 4.0 license. Country shapes: Natural Earth. Time zone rules: the IANA time zone database. All of it is stored inside the app, and the app never contacts any of them. None of them has made or approved Zonelight.",
          "The maps are finished pictures with the light of the sun worked out on top. They are not a live view from space.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Zonelight and More apps open the Amazon Appstore, or the same page on amazon.com in a web browser on a device without the Appstore. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Zonelight is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Zonelight is a general-audience app and is not directed at children. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Zonelight ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Zonelight, email sufyantechsolutions@gmail.com with the subject line: Zonelight Privacy.",
        ],
      },
    ],
  },
  {
    slug: "spindlewood",
    name: "Spindlewood",
    updated: "December 2026",
    description:
      "What Spindlewood, the vinyl record player app for Fire TV, Fire tablets and phones, does and does not collect. It collects nothing: no account, no ads and no tracking. Your music is only read, never sent.",
    intro:
      "Spindlewood plays music on a record player on your screen: old recordings that are inside the app, songs from the device or a USB drive, and songs from computers and media servers in your own home network. It has no account and no servers of its own. This page sets out what the app reads, what it talks to and what it keeps on the device.",
    sections: [
      {
        title: "What Spindlewood Collects",
        content: [
          "Nothing about you. Spindlewood has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it, and nothing is sold or shared.",
          "What you listen to is not recorded and not sent to anybody.",
        ],
      },
      {
        title: "Your Own Music",
        content: [
          "If you open This device and USB, the app asks for permission to read the music on the device and on USB drives. It reads the titles, the artists, the covers and the songs you play. The files are never copied, changed, deleted or uploaded.",
          "You can say no. The recordings inside the app and the music in your home network work without that permission.",
        ],
      },
      {
        title: "Your Home Network",
        content: [
          "Only when you open Home network, Spindlewood looks for music there: it asks media servers to answer with a standard DLNA/UPnP discovery call, and it checks which addresses in the home network have file sharing switched on and asks those computers for their network name. These calls stay inside your home network.",
          "When you open a computer or a media server, the app connects to it directly, lists the folders and plays the songs you choose. If a song from there was the last one you played, the app connects to that computer again when it opens.",
          "Spindlewood contacts no server on the internet for any of its work.",
        ],
      },
      {
        title: "User Names And Passwords",
        content: [
          "If a shared folder needs a login, you type the user name and the password of that computer. They are kept only in the app's private storage on this device and are only used to sign in to that computer. They are never sent to the developer or to anyone else. Removing the computer in the app, or uninstalling the app, deletes them.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: your settings, your favorites, the last album you played and where you stopped, the computers you added (address, shared folder, user name, password), the media servers it has seen, and a small count of visits that decides when to ask for a rating.",
          "The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet, network state and Wi-Fi multicast: to reach the computers and media servers in your home network. Music and audio (storage on older devices): to play your own songs, only if you allow it. Spindlewood asks for no location, camera, microphone, contacts, Bluetooth or phone permission.",
        ],
      },
      {
        title: "Where The Old Recordings Come From",
        content: [
          "The recordings inside the app come from the National Jukebox of the Library of Congress and were made between 1904 and 1922. They are stored in the app, and the app never contacts the Library. The Library of Congress has not made or approved Spindlewood. The full list of credits is in the user guide of the app.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Spindlewood and More apps open the Amazon Appstore, or the same page on amazon.com in a web browser on a device without the Appstore. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Spindlewood is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Spindlewood is a general-audience app and is not directed at children. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Spindlewood ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Spindlewood, email sufyantechsolutions@gmail.com with the subject line: Spindlewood Privacy.",
        ],
      },
    ],
  },
  {
    slug: "starloft",
    name: "Starloft",
    updated: "December 2026",
    description:
      "What Starloft, the night sky and planetarium app for Fire TV, Fire tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no internet connection.",
    intro:
      "Starloft shows the night sky over the town you choose: the stars, the moon, the planets and the constellations. Everything is worked out by the app itself on the device. It has no account and no servers, and it does not even have Android's internet permission. This page sets out what the app keeps on the device and why.",
    sections: [
      {
        title: "What Starloft Collects",
        content: [
          "Nothing. Starloft has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. Nothing is sold or shared.",
          "The app does not have Android's internet permission, so it cannot send anything anywhere.",
        ],
      },
      {
        title: "Your Location",
        content: [
          "Starloft does not read the location of your device and has no location permission. You choose the town yourself, and you can take any town in the world.",
          "The app reads the clock and the time zone set on the device. With them it works out the sky of this minute, and until you choose a town it shows the sky over the biggest town of that time zone. Nothing about this is sent.",
          "The letters you type to find a town are compared with a list inside the app and are forgotten when you leave that page.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: the town you chose and the last few before it, the view, the sky, clock, night and sound settings, and a small count of visits that decides when to ask for a rating. A day you choose under Another night is not kept.",
          "The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "None. Starloft asks for no location, camera, microphone, storage, contacts, Bluetooth, account, phone or internet permission.",
        ],
      },
      {
        title: "Where The Sky Comes From",
        content: [
          "Stars: Yale Bright Star Catalogue. Star names: International Astronomical Union. Lines of the constellations: d3-celestial by Olaf Frohn. Pictures of the moon, the planets and the Milky Way: NASA, ESA and partners. Towns: GeoNames, under the Creative Commons Attribution 4.0 license. All of it is stored inside the app, and the app never contacts any of them. None of them has made or approved Starloft. The full list of credits is in the user guide of the app.",
          "The sky is worked out and drawn by the app. It is not a camera picture.",
        ],
      },
      {
        title: "Sounds",
        content: [
          "The night sounds are made by the app itself and are off until you turn them on. The app has no microphone permission and never listens.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Starloft and More apps open the Amazon Appstore, or the same page on amazon.com in a web browser on a device without the Appstore. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Starloft is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Starloft is a general-audience app and is not directed at children. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Starloft ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Starloft, email sufyantechsolutions@gmail.com with the subject line: Starloft Privacy.",
        ],
      },
    ],
  },
  {
    slug: "glowden",
    name: "Glowden",
    updated: "December 2026",
    description:
      "What Glowden, the sensory room app for Fire TV, Fire tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no internet connection.",
    intro:
      "Glowden turns the screen into a sensory room: slow light and soft color that answer when a button is pressed. Everything is drawn by the app itself on the device. It has no account and no servers, and it does not even have Android's internet permission. This page sets out what the app keeps on the device and why.",
    sections: [
      {
        title: "What Glowden Collects",
        content: [
          "Nothing. Glowden has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. Nothing is sold or shared.",
          "The app does not have Android's internet permission, so it cannot send anything anywhere.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: the room you chose, the color of each room, speed, brightness, number of shapes, sound, volume, timer and clock settings, and a small count of visits that decides when to ask for a rating.",
          "Which buttons are pressed, how often and when is not recorded. The light answers a press and forgets it a few seconds later.",
          "The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Sound",
        content: [
          "The app makes all its sounds itself. It does not use the microphone and records nothing.",
        ],
      },
      {
        title: "Big Buttons And Switches",
        content: [
          "A switch or big button that is connected to the device as a keyboard works like the OK button. The device handles the connection; Glowden only sees that a key was pressed and has no Bluetooth permission.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "None. Glowden asks for no camera, microphone, storage, contacts, location, Bluetooth, account, phone or internet permission.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Glowden and More apps open the Amazon Appstore, or the same page on amazon.com in a web browser on a device without the Appstore. They only open when you choose them. While the buttons are locked they cannot be opened.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Glowden is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Glowden is a general-audience app for parents, teachers and carers, and is not directed at children. An adult may use it together with a child. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Glowden ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Glowden, email sufyantechsolutions@gmail.com with the subject line: Glowden Privacy.",
        ],
      },
    ],
  },
  {
    slug: "tellwren",
    name: "Tellwren",
    updated: "December 2026",
    description:
      "What Tellwren, the talking board for Fire TV, Fire tablets and phones, does and does not collect. No account, no ads, no tracking. What is said stays on the device; a second screen in the same home is optional.",
    intro:
      "Tellwren says sentences out loud for somebody who can't speak: a button is chosen, and the TV or tablet says it. The app has no account, and we run no servers for it. What is said can be very personal, so this page sets out exactly what the app keeps, where, and when anything leaves the device.",
    sections: [
      {
        title: "What Tellwren Collects",
        content: [
          "Nothing is sent to us. Tellwren has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. Nothing is sold or shared.",
          "We never see what is said, how often the app is used, or by whom.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: the settings, the sentences you save under My words (at most 60), a list of what was said with the time (at most the last 300 sentences), and a small count that decides when to ask for a rating.",
          "The list can speak of pain and other personal things, for example \"My knee hurts. Six out of ten.\" It is there so the family can look back or show it at the next visit. Everybody who uses the device can open it in the menu. You can empty it at any time: Menu, What was said, Clear.",
          "The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Voices",
        content: [
          "The ready sentences are recordings inside the app. They need no internet.",
          "A sentence you spell yourself is read by the text-to-speech voice of your device, if it has one. The app hands the sentence to that voice on the device. The voice belongs to the maker of the device, for example Amazon or Google, and its own privacy terms apply. Without such a voice the sentence is only shown on the screen.",
          "Tellwren does not use the microphone and records nothing.",
        ],
      },
      {
        title: "The Second Screen (Optional)",
        content: [
          "You can choose to show the sentences on a second TV, tablet or phone with Tellwren in the same home. This is off until you switch it on, and the app does everything without it.",
          "When it is on, each sentence goes directly from one device to the other over your own Wi-Fi. It does not pass through the internet or through any server. It is encrypted with the six-digit number that the second screen shows, so a device without that number cannot read it.",
          "The second screen keeps the last messages only while its waiting page is open. To stop, choose Menu, Another screen, Stop sending, or Stop on the waiting page.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet: Android asks for this permission for every kind of network use, also inside your home. Tellwren uses it only for the optional second screen described above.",
          "Tellwren asks for no camera, microphone, storage, contacts, location, Bluetooth, account or phone permission.",
        ],
      },
      {
        title: "Not For Emergencies",
        content: [
          "Tellwren can only be heard in the room. It cannot call anybody, it is not a medical device, and it does not replace the call button of a hospital or a nursing home. In an emergency, call your local emergency number.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Tellwren and More apps open the Amazon Appstore, or the same page on amazon.com in a web browser on a device without the Appstore. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Tellwren is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Tellwren is made for adults and their families and is not directed at children. It sends us nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Tellwren ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Tellwren, email sufyantechsolutions@gmail.com with the subject line: Tellwren Privacy.",
        ],
      },
    ],
  },
  {
    slug: "wordember",
    name: "Wordember",
    updated: "December 2026",
    description:
      "What Wordember, the word practice for Fire TV, Fire tablets and phones, does and does not collect. No account, no ads, no internet, no microphone. What is practiced stays on the device.",
    intro:
      "Wordember is practice for adults who know what a thing is but can't find its name: a picture is shown, and the word is said out loud. The app has no account, and we run no servers for it. This page sets out exactly what the app keeps, and where.",
    sections: [
      {
        title: "What Wordember Collects",
        content: [
          "Nothing is sent to us. Wordember has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. Nothing is sold or shared.",
          "The app does not have the permission to use the internet. It cannot send anything to anybody.",
        ],
      },
      {
        title: "The App Does Not Listen",
        content: [
          "Wordember does not use the microphone and records nothing. You say the word out loud, and you decide yourself whether it was right.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: the settings, which words were practiced and how well they went, the number of words for each day (at most the last 400 days), the names and words you add under My words (at most 40), and a small count that decides when to ask for a rating.",
          "These results can say something about how a person is doing. Everybody who uses the device can open them in the menu, under How it goes. You can delete them at any time: Menu, Settings, Start new. A name under My words is deleted by choosing it and then Delete.",
          "The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Voices",
        content: [
          "The words, hints and sentences are recordings inside the app. They need no internet.",
          "A name you add yourself is read by the text-to-speech voice of your device, if it has one. The app hands the name to that voice on the device. The voice belongs to the maker of the device, for example Amazon or Google, and its own privacy terms apply. Without such a voice the name is only shown on the screen.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "None. Wordember asks for no internet, microphone, camera, storage, contacts, location, Bluetooth, account or phone permission.",
        ],
      },
      {
        title: "Practice, Not Treatment",
        content: [
          "Wordember is word practice for home. It is not a medical device, not therapy and not a test, and it promises no result. A speech therapist can tell you which exercises are right for you.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Wordember and More apps open the Amazon Appstore, or the same page on amazon.com in a web browser on a device without the Appstore. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Wordember is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Wordember is made for adults and their families and is not directed at children. It sends us nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Wordember ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Wordember, email sufyantechsolutions@gmail.com with the subject line: Wordember Privacy.",
        ],
      },
    ],
  },
  {
    slug: "yesterlane",
    name: "Yesterlane",
    updated: "December 2026",
    description:
      "What Yesterlane, the app with old photos and conversation questions for Fire TV, Fire tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no internet connection.",
    intro:
      "Yesterlane shows real color photos from around 1940 and from the 1970s, each with two questions to talk about. All the photos and questions are inside the app. It has no account and no servers, and it does not even have Android's internet permission. This page sets out what the app keeps on the device and why.",
    sections: [
      {
        title: "What Yesterlane Collects",
        content: [
          "Nothing. Yesterlane has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. Nothing is sold or shared.",
          "The app does not have Android's internet permission, so it cannot send anything anywhere.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: your favorite pictures, the collection, order, word size, sound, clock and brightness you chose, the picture that was shown last and the day it was shown, and a small count of visits that decides when to ask for a rating.",
          "The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Time And Place",
        content: [
          "The clock, the picture of the day and the darker picture at night follow the device's own clock. Yesterlane does not ask for your location.",
        ],
      },
      {
        title: "Your Own Photos",
        content: [
          "Yesterlane shows only the pictures that come with it. It does not look at your photos, videos or files and asks for no access to them.",
        ],
      },
      {
        title: "Sound",
        content: [
          "The background sounds are files inside the app. Yesterlane does not use the microphone. It does not listen to your conversations and records nothing.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "None. Yesterlane asks for no camera, microphone, storage, contacts, location, account, phone or internet permission.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Yesterlane and More apps open the Amazon Appstore, or the same page on amazon.com in a web browser on a device without the Appstore. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Yesterlane is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Yesterlane is a general-audience app and is not directed at children. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Yesterlane ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Yesterlane, email sufyantechsolutions@gmail.com with the subject line: Yesterlane Privacy.",
        ],
      },
    ],
  },
  {
    slug: "tockwood",
    name: "Tockwood",
    updated: "December 2026",
    description:
      "What Tockwood, the old clocks app for TVs, tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no internet permission.",
    intro:
      "Tockwood turns a screen into an old clock that ticks, swings and chimes: a grandfather clock, a cuckoo clock and eight others. Everything is inside the app. It has no account and no servers, and it does not even ask for permission to use the internet. This page sets out what it keeps on the device.",
    sections: [
      {
        title: "What Tockwood Collects",
        content: [
          "Nothing about you. Tockwood has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it, and nothing is sold or shared.",
          "The app has no permission to use the internet, so it cannot send anything. It asks for no other permission either: no location, no camera, no microphone, no contacts and no access to your files.",
        ],
      },
      {
        title: "The Time And The Sound",
        content: [
          "To show the time, the light of the day and the moon, the app reads the date, the time and the time zone of the device. They do not leave the device.",
          "The app only plays sound. It cannot record any: it has no permission for the microphone.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: your settings (the clock, the wall, the melody, the quiet hours and the like), and a small count of visits that decides when to ask for a rating.",
          "The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Links Out Of The App",
        content: [
          "Rate Tockwood and More apps open the Amazon Appstore on your device, or its web page in a browser. What happens there is covered by Amazon's own privacy notice. Tockwood passes nothing about you along.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Tockwood is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Tockwood collects no information from anyone, including children.",
        ],
      },
      {
        title: "Changes And Contact",
        content: [
          "If a later version of Tockwood changes any of this, this page will be updated before that version is released.",
          "Questions about privacy in Tockwood can be sent through the contact form on this website.",
        ],
      },
    ],
  },
  {
    slug: "merrypane",
    name: "Merrypane",
    updated: "December 2026",
    description:
      "What Merrypane, the holiday window app for TVs, tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no internet permission.",
    intro:
      "Merrypane turns a screen into a holiday window: shadows behind a lit curtain, ghosts, Santa, snow and fireworks, chosen by the calendar. Everything is inside the app. It has no account and no servers, and it does not even ask for permission to use the internet. This page sets out what it keeps on the device.",
    sections: [
      {
        title: "What Merrypane Collects",
        content: [
          "Nothing about you. Merrypane has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it, and nothing is sold or shared.",
          "The app has no permission to use the internet, so it cannot send anything. It asks for no other permission either: no location, no camera, no microphone, no contacts and no access to your files.",
        ],
      },
      {
        title: "The Date And The Country",
        content: [
          "To show the scene that fits the day, the app reads the date and the time of the device. At the first start it looks at the country that is set on the device, only to choose the dates of Thanksgiving and of the summer fireworks. You can change that country in the app. Neither leaves the device.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: your settings, the holidays you switched on or off, the birthdays you added (a month and a day, without a name or a year), and a small count of visits that decides when to ask for a rating.",
          "The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Links Out Of The App",
        content: [
          "Rate Merrypane and More apps open the Amazon Appstore on your device, or its web page in a browser. What happens there is covered by Amazon's own privacy notice. Merrypane passes nothing about you along.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Merrypane is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Merrypane collects no information from anyone, including children. Some Halloween scenes show friendly ghosts, a witch and zombies as shadows. They can be switched off in Holidays.",
        ],
      },
      {
        title: "Changes And Contact",
        content: [
          "If a later version of Merrypane changes any of this, this page will be updated before that version is released.",
          "Questions about privacy in Merrypane can be sent through the contact form on this website.",
        ],
      },
    ],
  },
  {
    slug: "sandloom",
    name: "Sandloom",
    updated: "December 2026",
    description:
      "What Sandloom, the sand table app for TVs, tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no internet permission.",
    intro:
      "Sandloom turns a screen into a table of fine sand. A ball rolls through it and draws patterns, the time, or words you write. Everything is inside the app. It has no account and no servers, and it does not even ask for permission to use the internet. This page sets out what it keeps on the device.",
    sections: [
      {
        title: "What Sandloom Collects",
        content: [
          "Nothing about you. Sandloom has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it, and nothing is sold or shared.",
          "The app has no permission to use the internet, so it cannot send anything. It asks for no other permission either: no location, no camera, no microphone, no contacts and no access to your files.",
        ],
      },
      {
        title: "Your Words",
        content: [
          "What you write for the sand, such as a name or a greeting, is kept on the device so you can use it again. It never leaves the device. The last 12 texts are kept; an older one makes room for a new one.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: your settings, your favorite patterns, the words you wrote, and a small count of visits that decides when to ask for a rating. For the sand clock and the timer the app reads the time of the device.",
          "The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Links Out Of The App",
        content: [
          "Rate Sandloom and More apps open the Amazon Appstore on your device, or its web page in a browser. What happens there is covered by Amazon's own privacy notice. Sandloom passes nothing about you along.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Sandloom is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Sandloom collects no information from anyone, including children.",
        ],
      },
      {
        title: "Changes And Contact",
        content: [
          "If a later version of Sandloom changes any of this, this page will be updated before that version is released.",
          "Questions about privacy in Sandloom can be sent through the contact form on this website.",
        ],
      },
    ],
  },
  {
    slug: "dearlight",
    name: "Dearlight",
    updated: "December 2026",
    description:
      "What Dearlight, the family photo show app for TVs, tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no online service. Your photos stay on your device.",
    intro:
      "Dearlight makes a photo show for a family's special days: a birthday, an anniversary, a celebration of life. Your photos, words and music stay on the device that shows them. The app has no account and no servers. This page sets out what it uses, what it keeps on the device, and when it uses your home network.",
    sections: [
      {
        title: "What Dearlight Collects",
        content: [
          "Nothing about you. Dearlight has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives your photos, your words or any other data, and nothing is sold or shared.",
        ],
      },
      {
        title: "Your Photos And Music",
        content: [
          "When you want to add photos or a song from the device or from a USB drive, Android asks you whether the app may see them. The app then lists the photos and songs of the device and copies only those you choose into its own private storage. Your originals are never changed, moved or deleted.",
          "To put photos in order, the app reads the date that the camera wrote into the photo. It does not read or keep the place where a photo was taken, and that information is not copied.",
          "If you say no, the rest of the app still works, including the samples and photos from a phone.",
        ],
      },
      {
        title: "Photos From A Phone",
        content: [
          "If you open the screen From a phone, the app shows a square code and opens a small web page inside your home network. Someone in the same Wi-Fi who has the code can send photos to that screen with the camera and browser of their phone.",
          "These photos go directly from the phone to the device that runs Dearlight. They do not travel over the internet and no other company is involved. The page works only while that screen is open, and its address contains a random key that changes.",
          "Inside your home network the photos are sent without encryption, as is usual between devices at home. Please use a Wi-Fi you trust.",
        ],
      },
      {
        title: "Network Permissions",
        content: [
          "The app asks for network access only for the page described above and to find out the address of the device in your home network. It never contacts a server on the internet.",
          "The app does not use the camera, the microphone or your contacts, and it does not ask for your location.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: your shows with the copies of your photos, your words, the songs you added, your settings, and a small count that decides when to ask for a rating.",
          "The app's data is excluded from device backups. Deleting a show deletes its copies. Photos you take out of a show are removed from storage by themselves about a day later. Uninstalling the app deletes everything it kept, so please keep your own photos in a second place.",
        ],
      },
      {
        title: "Links Out Of The App",
        content: [
          "Rate Dearlight and More apps open the Amazon Appstore on your device, or its web page in a browser. What happens there is covered by Amazon's own privacy notice. Dearlight passes nothing about you along.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Dearlight is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Dearlight collects no information from anyone, including children.",
        ],
      },
      {
        title: "Changes And Contact",
        content: [
          "If a later version of Dearlight changes any of this, this page will be updated before that version is released.",
          "Questions about privacy in Dearlight can be sent through the contact form on this website.",
        ],
      },
    ],
  },
  {
    slug: "kinwall",
    name: "Kinwall",
    updated: "December 2026",
    description:
      "What Kinwall, the wall of framed family photos for TVs, tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no online service. Your photos stay on your device.",
    intro:
      "Kinwall turns a TV into a wall of framed photos. Your photos stay on the device that shows them. The app has no account and no servers. This page sets out what it uses, what it keeps on the device, and when it uses your home network.",
    sections: [
      {
        title: "What Kinwall Collects",
        content: [
          "Nothing about you. Kinwall has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives your photos or any other data, and nothing is sold or shared.",
        ],
      },
      {
        title: "Your Photos",
        content: [
          "When you want to hang your own photos, Android asks you whether the app may see them. The app then lists the photos of the device and of USB drives by folder, and shows the albums you tick. It reads them where they are: it does not copy, change, move or delete them.",
          "To put photos in order and to write the month on a small plate, the app uses the date a photo was taken. It does not read or keep the place where a photo was taken.",
          "If you say no, the rest of the app still works with the sample photos, the paintings and photos from a phone.",
        ],
      },
      {
        title: "Photos From A Phone",
        content: [
          "If you open the screen From a phone, the app shows a square code and opens a small web page inside your home network. Someone in the same Wi-Fi who has the code can send photos to that screen with the camera and browser of their phone.",
          "These photos go directly from the phone to the device that runs Kinwall and are kept there in the app's own private storage. They do not travel over the internet and no other company is involved. The page works only while that screen is open, and its address contains a random key that is new every time the app starts.",
          "Inside your home network the photos are sent without encryption, as is usual between devices at home. Please use a Wi-Fi you trust.",
        ],
      },
      {
        title: "Network Permissions",
        content: [
          "The app asks for network access only for the page described above and to find out the address of the device in your home network. It never contacts a server on the internet.",
          "The app does not use the camera, the microphone or your contacts, and it does not ask for your location.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: your walls and settings, which photos you hid or turned, the photos that came from a phone, and a small count that decides when to ask for a rating.",
          "The app's data is excluded from device backups. You can delete the photos from a phone in the app. Uninstalling the app deletes everything it kept; your photos on the device and on USB drives are not touched.",
        ],
      },
      {
        title: "Links Out Of The App",
        content: [
          "Rate Kinwall and More apps open the Amazon Appstore on your device, or its web page in a browser. What happens there is covered by Amazon's own privacy notice. Kinwall passes nothing about you along.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Kinwall is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Kinwall collects no information from anyone, including children.",
        ],
      },
      {
        title: "Changes And Contact",
        content: [
          "If a later version of Kinwall changes any of this, this page will be updated before that version is released.",
          "Questions about privacy in Kinwall can be sent through the contact form on this website.",
        ],
      },
    ],
  },
  {
    slug: "backreel",
    name: "Backreel",
    updated: "December 2026",
    description:
      "What Backreel, the camera recorder for Fire TV, Fire tablets and phones, does and does not collect. Your cameras are recorded on your own device over your home network; no video is sent to the developer.",
    intro:
      "Backreel shows the security cameras on your home network on your TV, tablet or phone, records them on that device, and lets you go back in time. There is no account and there are no servers: the video travels from your cameras to your device over your own Wi-Fi and stays there. This page sets out exactly what the app keeps, what it connects to and why.",
    sections: [
      {
        title: "What Backreel Collects",
        content: [
          "Nothing is sent to the developer. Backreel has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind.",
          "Camera video, recordings, saved clips, camera addresses and passwords are never sent to the developer or to any server on the internet.",
        ],
      },
      {
        title: "What Is Recorded",
        content: [
          "Backreel records the picture of the cameras you add, on your own device, so that you can go back in time. No sound is recorded. Recording begins when you add a camera, and it can be switched off for one camera or for all of them. Backreel never starts recording by itself when the device is switched on.",
          "While Backreel records and you open another app, the recording goes on and a notification says so. When you leave Backreel, it asks whether to keep recording or to stop.",
          "The recordings are kept in the app's own private storage or, when you choose it, in the app's folder on your USB drive. The oldest ones are deleted by the app when room is needed or when they reach the age you chose. You can delete the recordings of one camera or all of them at any time under Storage and Cameras.",
        ],
      },
      {
        title: "How Movement Is Found",
        content: [
          "To mark movement, the app compares small, gray copies of the camera pictures with each other, or the sizes of the compressed pictures, on the device. It does not recognise faces, people or number plates, and the gray copies are not kept.",
        ],
      },
      {
        title: "What Else Stays On The Device",
        content: [
          "The list What happened: the camera's name, the time and up to 3 small pictures of every movement, for at most 60 days. You can clear the list at any time.",
          "Saved clips: they stay in the app's private storage until you delete them.",
          "The cameras you add (their name, brand, IP address, port, channel and stream address), the camera login, the parts of the picture you chose, and your settings.",
          "Camera passwords are stored encrypted, on Android 6 and later with a key kept in the Android Keystore of the device. The app's data is excluded from device backups, and uninstalling the app deletes everything it kept on the device.",
        ],
      },
      {
        title: "USB Drives",
        content: [
          "Recordings and clips on a USB drive are not encrypted. Whoever has the drive can look at them. Keep the drive in a safe place, and delete the recordings under Storage before you give it away.",
        ],
      },
      {
        title: "What Backreel Connects To",
        content: [
          "Only the cameras and recorders on your own network: Backreel receives their video (RTSP), asks them for still pictures and stream details (HTTP and ONVIF) with the login you typed, and, when you choose Find my cameras, asks the devices on your Wi-Fi whether they are cameras (ONVIF discovery and a check of the video port).",
          "Backreel does not connect to the internet on its own. It does not work with cameras that send their video only to their company's servers, and never asks for an account with any camera company.",
        ],
      },
      {
        title: "Using A Phone",
        content: [
          "Optional. While you add a camera, or when you choose Send to a phone for a clip, Backreel opens a small page on your home network, shown as a QR code. The page is only reachable on your own network, needs a secret code that is new each time, and closes by itself after 10 minutes or when you leave that screen. What you type goes only to the TV, and a clip goes only from the TV to the phone that opened the page. You can switch off the page for adding cameras in Settings; everything also works with the remote alone.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet: to reach your cameras and recorders on your home network. Network state and Wi-Fi state: to know the TV's own address and whether a camera is on the same network. Wi-Fi multicast: to find ONVIF cameras when you choose Find my cameras. Foreground service and wake lock: to keep recording your cameras when another app is open. Backreel asks for no camera, microphone, contacts, location, account or phone permission.",
        ],
      },
      {
        title: "Other People In Your Recordings",
        content: [
          "You decide where your cameras look. In many places there are rules about filming streets, neighbours, visitors or employees. Please follow the rules where you live.",
        ],
      },
      {
        title: "Contact Support",
        content: [
          "If you choose Contact support, Backreel prepares an email for you to send yourself (on a TV, by a QR code you scan with your phone). It contains the device model, the Android version, the app version and the camera's brand, port, channel, video type and which check failed. It never contains the camera's address or password, or any picture. Nothing is sent unless you send that email.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Backreel and More apps open the Amazon Appstore; Privacy opens this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Backreel is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Backreel is a tool for adults who own security cameras and is not directed at children. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Backreel ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Backreel, email sufyantechsolutions@gmail.com with the subject line: Backreel Privacy.",
        ],
      },
    ],
  },
  {
    slug: "twigsnap",
    name: "Twigsnap",
    updated: "December 2026",
    description:
      "What Twigsnap, the motion camera viewer for Fire TV, Fire tablets and phones, does and does not collect. Your cameras are watched on your own device over your home network; no video or picture is sent to the developer.",
    intro:
      "Twigsnap shows the security cameras on your home network on your TV, tablet or phone and makes the one where something moves large. The looking is done on your device. There is no account and there are no servers: the video travels from your cameras to your screen over your own Wi-Fi. This page sets out exactly what the app keeps on the device, what it connects to and why.",
    sections: [
      {
        title: "What Twigsnap Collects",
        content: [
          "Nothing is sent to the developer. Twigsnap has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind.",
          "Camera video, saved pictures, camera addresses and passwords never leave your home network through Twigsnap.",
        ],
      },
      {
        title: "How Movement Is Found",
        content: [
          "While the app is open it compares small, gray copies of the camera pictures with each other on the device to see whether something changed. It does not recognise faces, people or number plates, and these small copies are not kept.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "Pictures of movement: for every movement the app saves up to 10 still pictures with the camera's name and the time, for the page What happened. They are kept in the app's own private storage for 3, 7, 14 or 30 days, as you choose in Settings, and then deleted by the app. You can delete one entry or the whole list at any time. Twigsnap does not record video or sound.",
          "Also in the app's private storage: the cameras you add (their name, brand, IP address, port, channel and stream address), the camera login, the parts of the picture you chose to watch, and your settings.",
          "Camera passwords are stored encrypted with a key kept in the Android Keystore of the device. The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "What Twigsnap Connects To",
        content: [
          "Only the cameras and recorders on your own network: Twigsnap plays their video (RTSP), asks them for still pictures and stream details (HTTP and ONVIF) with the login you typed, and, when you choose Find my cameras, asks the devices on your Wi-Fi whether they are cameras (ONVIF discovery and a check of the video port).",
          "Twigsnap does not connect to the internet on its own. It does not work with cloud-only cameras (such as Ring, Blink, Nest or Arlo) and never asks for an account with any camera company.",
        ],
      },
      {
        title: "Setting Up From A Phone",
        content: [
          "Optional. While you add a camera, Twigsnap can open a small page on your home network, shown as a QR code, so you can type the camera details on your phone. The page is only reachable on your Wi-Fi, needs a secret code that is new each time, and closes by itself after 10 minutes or when you leave the add screen. What you type goes only to the TV. You can switch this off in Settings; everything also works with the remote alone.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Internet: to reach your cameras and recorders on your home network. Network state and Wi-Fi state: to know the TV's own address and whether a camera is on the same network. Wi-Fi multicast: to find ONVIF cameras when you choose Find my cameras. Twigsnap asks for no camera, microphone, storage, contacts, location, account or phone permission.",
        ],
      },
      {
        title: "Contact Support",
        content: [
          "If you choose Contact support, Twigsnap prepares an email for you to send yourself (on a TV, by a QR code you scan with your phone). It contains the device model, the Android version, the app version and the camera's brand, port, channel, video type and which check failed. It never contains the camera's address or password, or any picture. Nothing is sent unless you send that email.",
        ],
      },
      {
        title: "Links That Leave The App",
        content: [
          "Rate Twigsnap and More apps open the Amazon Appstore; Privacy opens this page in the device's browser. They only open when you choose them.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Twigsnap is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Twigsnap is a tool for adults who own security cameras and is not directed at children. It collects nothing from anyone, child or adult.",
        ],
      },
      {
        title: "Changes",
        content: [
          "If a future version of Twigsnap ever collects anything, this page will be updated before that version is released, and the change will be described plainly here.",
        ],
      },
      {
        title: "Contact",
        content: [
          "For any privacy question about Twigsnap, email sufyantechsolutions@gmail.com with the subject line: Twigsnap Privacy.",
        ],
      },
    ],
  },
  {
    slug: "swaybeam",
    name: "Swaybeam",
    updated: "December 2026",
    description:
      "What Swaybeam, the light bar for TVs, tablets and phones, does and does not collect. It collects nothing: no account, no internet, no ads, no tracking and no notes about sessions.",
    intro:
      "Swaybeam moves a light from side to side over the screen and plays a sound on the same side. It has no account and no servers, and it asks for no permission. This page sets out what it keeps on the device and what it does not do.",
    sections: [
      {
        title: "What Swaybeam Collects",
        content: [
          "Nothing about you or your clients. Swaybeam has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from the app, and nothing is sold or shared.",
          "The app can't go online: it doesn't ask for internet access. It does not use the camera, the microphone, your contacts, your files or your location.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: your setups with the name you chose from the list, the light, speed, sound and sets of each one, a few switches, and a small count that decides when to ask for a rating.",
          "The names of the setups are picked from a list of neutral names, so no real name has to be entered anywhere.",
          "Swaybeam keeps no record of sessions: not when it was used, not for how long, and not with which setup. The numbers on the screen are gone when the app is closed.",
          "The app's data is excluded from device backups. Uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Not A Medical Device",
        content: [
          "Swaybeam is a light and a sound. It does not examine or treat anything, gives no advice about health and does not ask for or process any health data.",
        ],
      },
      {
        title: "Links Out Of The App",
        content: [
          "Rate Swaybeam and More apps open the Amazon Appstore on your device, or its web page in a browser. What happens there is covered by Amazon's own privacy notice. Swaybeam passes nothing about you along.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Swaybeam is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Swaybeam collects no information from anyone, including children.",
        ],
      },
      {
        title: "Changes And Contact",
        content: [
          "If a later version of Swaybeam changes any of this, this page will be updated before that version is released.",
          "Questions about privacy in Swaybeam can be sent through the contact form on this website.",
        ],
      },
    ],
  },
  {
    slug: "meltwick",
    name: "Meltwick",
    updated: "December 2026",
    description:
      "What Meltwick, the melting clock app for TVs, tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no internet permission.",
    intro:
      "Meltwick puts a clock on a screen that slowly melts and flows back together on the full hour: a clock of wax, of ice, of gold and seven others. Everything is inside the app. It has no account and no servers, and it does not even ask for permission to use the internet. This page sets out what it keeps on the device.",
    sections: [
      {
        title: "What Meltwick Collects",
        content: [
          "Nothing about you. Meltwick has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives any data from it, and nothing is sold or shared.",
          "The app has no permission to use the internet, so it cannot send anything. It asks for no other permission either: no location, no camera, no microphone, no contacts and no access to your files.",
        ],
      },
      {
        title: "The Time And The Sound",
        content: [
          "To show the time and the light of the day, the app reads the date, the time and the time zone of the device. They do not leave the device.",
          "The app only plays sound. It cannot record any: it has no permission for the microphone.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: your settings (the clock, the place, the timer, the quiet hours and the like), and a small count of visits that decides when to ask for a rating.",
          "The app's data is excluded from device backups, and uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Links Out Of The App",
        content: [
          "Rate Meltwick and More apps open the Amazon Appstore on your device, or its web page in a browser. What happens there is covered by Amazon's own privacy notice. Meltwick passes nothing about you along.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Meltwick is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Meltwick collects no information from anyone, including children.",
        ],
      },
      {
        title: "Changes And Contact",
        content: [
          "If a later version of Meltwick changes any of this, this page will be updated before that version is released.",
          "Questions about privacy in Meltwick can be sent through the contact form on this website.",
        ],
      },
    ],
  },
  {
    slug: "tilewander",
    name: "Tilewander",
    updated: "December 2026",
    description:
      "What Tilewander, the journey through pictures made of your photos for TVs, tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no online service. Your photos stay on your device.",
    intro:
      "Tilewander makes large pictures out of hundreds of small photos and travels through them. Your photos stay on the device that shows them. The app has no account and no servers. This page sets out what it uses, what it keeps on the device, and when it uses your home network.",
    sections: [
      {
        title: "What Tilewander Collects",
        content: [
          "Nothing about you. Tilewander has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives your photos or any other data, and nothing is sold or shared.",
        ],
      },
      {
        title: "Your Photos",
        content: [
          "When you want to use your own photos, Android asks you whether the app may see them. The app then lists the photos of the device and of USB drives by folder, and shows the albums you tick. It reads them where they are and does not change, move or delete them. So that the next start is quick, it keeps very small copies of them in its own private storage, never more than 2,400.",
          "To show the month under a photo, the app uses the date it was taken. It does not read or keep the place where a photo was taken.",
          "If you say no, the rest of the app still works with the paintings, the sample photos and photos from a phone.",
          "If you choose Keep this mosaic as a picture, the app saves that one picture in the folder Tilewander among the pictures of your device. On older Android versions it asks for the permission to save files first.",
        ],
      },
      {
        title: "Photos From A Phone",
        content: [
          "If you open the screen From a phone, the app shows a square code and opens a small web page inside your home network. Someone in the same Wi-Fi who has the code can send photos to that screen with the camera and browser of their phone.",
          "These photos go directly from the phone to the device that runs Tilewander and are kept there in the app's own private storage. They do not travel over the internet and no other company is involved. The page works only while that screen is open, and its address contains a random key that is new every time the app starts.",
          "Inside your home network the photos are sent without encryption, as is usual between devices at home. Please use a Wi-Fi you trust.",
        ],
      },
      {
        title: "Network Permissions",
        content: [
          "The app asks for network access only for the page described above and to find out the address of the device in your home network. It never contacts a server on the internet.",
          "The app does not use the camera, the microphone or your contacts, and it does not ask for your location.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: your settings, which photos you hid or marked as favorites, the photos that came from a phone, the small copies described above, and a small count that decides when to ask for a rating.",
          "The app's data is excluded from device backups. You can delete the photos from a phone in the app. Uninstalling the app deletes everything it kept; your photos on the device and on USB drives, and the mosaics you kept, are not touched.",
        ],
      },
      {
        title: "Links Out Of The App",
        content: [
          "Rate Tilewander and More apps open the Amazon Appstore on your device, or its web page in a browser. What happens there is covered by Amazon's own privacy notice. Tilewander passes nothing about you along.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Tilewander is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Tilewander collects no information from anyone, including children.",
        ],
      },
      {
        title: "Changes And Contact",
        content: [
          "If a later version of Tilewander changes any of this, this page will be updated before that version is released.",
          "Questions about privacy in Tilewander can be sent through the contact form on this website.",
        ],
      },
    ],
  },
  {
    slug: "easelwren",
    name: "Easelwren",
    updated: "December 2026",
    description:
      "What Easelwren, the painter of your photos for TVs, tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no online service. Your photos stay on your device.",
    intro:
      "Easelwren paints your photos on the screen, stroke by stroke. The painting is worked out on your own device, and your photos stay there. The app has no account and no servers. This page sets out what it uses, what it keeps on the device, and when it uses your home network.",
    sections: [
      {
        title: "What Easelwren Collects",
        content: [
          "Nothing about you. Easelwren has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives your photos or any other data, and nothing is sold or shared.",
        ],
      },
      {
        title: "Your Photos",
        content: [
          "When you want to use your own photos, Android asks you whether the app may see them. The app then lists the photos of the device and of USB drives by folder, and shows the albums you tick. It reads them where they are and does not change, move or delete them. So that the next start is quick, it keeps very small copies of them in its own private storage, never more than 2,400.",
          "To paint faces with finer strokes, the app looks for the places of faces in a photo. This happens on the device while the photo is painted; the app does not know who somebody is, and it keeps nothing about faces. To show the month below a picture, it uses the date the photo was taken. It does not read or keep the place where a photo was taken.",
          "If you say no, the rest of the app still works with the sample photos and photos from a phone.",
          "If you choose Keep this painting as a picture, the app saves that one picture in the folder Easelwren among the pictures of your device. On older Android versions it asks for the permission to save files first.",
        ],
      },
      {
        title: "Photos From A Phone",
        content: [
          "If you open the screen From a phone, the app shows a square code and opens a small web page inside your home network. Someone in the same Wi-Fi who has the code can send photos to that screen with the camera and browser of their phone.",
          "These photos go directly from the phone to the device that runs Easelwren and are kept there in the app's own private storage. They do not travel over the internet and no other company is involved. The page works only while that screen is open, and its address contains a random key that is new every time the app starts.",
          "Inside your home network the photos are sent without encryption, as is usual between devices at home. Please use a Wi-Fi you trust.",
        ],
      },
      {
        title: "Network Permissions",
        content: [
          "The app asks for network access only for the page described above and to find out the address of the device in your home network. It never contacts a server on the internet.",
          "The app does not use the camera, the microphone or your contacts, and it does not ask for your location.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: your settings, which photos you left out, the photos that came from a phone, the small copies described above, and a small count that decides when to ask for a rating.",
          "The app's data is excluded from device backups. You can delete the photos from a phone in the app. Uninstalling the app deletes everything it kept; your photos on the device and on USB drives, and the paintings you kept, are not touched.",
        ],
      },
      {
        title: "Links Out Of The App",
        content: [
          "Rate Easelwren and More apps open the Amazon Appstore on your device, or its web page in a browser. What happens there is covered by Amazon's own privacy notice. Easelwren passes nothing about you along.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Easelwren is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Easelwren collects no information from anyone, including children.",
        ],
      },
      {
        title: "Changes And Contact",
        content: [
          "If a later version of Easelwren changes any of this, this page will be updated before that version is released.",
          "Questions about privacy in Easelwren can be sent through the contact form on this website.",
        ],
      },
    ],
  },
  {
    slug: "atticreel",
    name: "Atticreel",
    updated: "December 2026",
    description:
      "What Atticreel, the player for the best moments of your home videos on TVs, tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no online service. Your videos stay on your device.",
    intro:
      "Atticreel looks through your own videos, finds the moments worth seeing and plays them one after the other. All of this happens on your own device, and your videos stay where they are. The app has no account and no servers. This page sets out what it uses, what it keeps on the device, and when it uses your home network.",
    sections: [
      {
        title: "What Atticreel Collects",
        content: [
          "Nothing about you. Atticreel has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives your videos or any other data, and nothing is sold or shared.",
        ],
      },
      {
        title: "Your Videos",
        content: [
          "When you want to use your own videos, Android asks you whether the app may see them. The app then lists the videos of the device and of USB drives by folder, and shows the albums you tick. It reads them where they are and does not change, move or delete them.",
          "To find good moments, the app looks at single pictures and at the loudness of the sound of the videos in the albums you ticked. It checks how clear a picture is, whether something moves and whether there is a face in it. This happens on the device; the app does not know who somebody is, does not understand what is said, and keeps nothing about faces or voices. What it keeps for each video is a short list of times, such as 2 minutes 10 seconds, and how good that spot is.",
          "To show the year of a video, the app uses its file name and the date it was recorded. It does not read or keep the place where a video was recorded.",
          "If you say no, the rest of the app still works with the sample movies and with videos from a phone.",
          "If you choose Keep it, the app saves that one moment as a short video of its own in the folder Atticreel among the videos of your device. On older Android versions it asks for the permission to save files first.",
        ],
      },
      {
        title: "Videos From A Phone",
        content: [
          "If you open the screen From a phone, the app shows a square code and opens a small web page inside your home network. Someone in the same Wi-Fi who has the code can send videos to that screen with the camera and browser of their phone.",
          "These videos go directly from the phone to the device that runs Atticreel and are kept there in the app's own private storage. They do not travel over the internet and no other company is involved. The page works only while that screen is open, and its address contains a random key that is new every time the app starts.",
          "Inside your home network the videos are sent without encryption, as is usual between devices at home. Please use a Wi-Fi you trust.",
        ],
      },
      {
        title: "Network Permissions",
        content: [
          "The app asks for network access only for the page described above and to find out the address of the device in your home network. It never contacts a server on the internet.",
          "The app does not use the camera, the microphone or your contacts, and it does not ask for your location.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: your settings, which videos you left out, the moments you love and the ones you never want to see again, the lists of times described above, the videos that came from a phone, and a small count that decides when to ask for a rating.",
          "The app's data is excluded from device backups. You can delete the videos from a phone in the app. Uninstalling the app deletes everything it kept; your videos on the device and on USB drives, and the moments you kept, are not touched.",
        ],
      },
      {
        title: "Links Out Of The App",
        content: [
          "Rate Atticreel and More apps open the Amazon Appstore on your device, or its web page in a browser. What happens there is covered by Amazon's own privacy notice. Atticreel passes nothing about you along.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Atticreel is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Atticreel collects no information from anyone, including children.",
        ],
      },
      {
        title: "Changes And Contact",
        content: [
          "If a later version of Atticreel changes any of this, this page will be updated before that version is released.",
          "Questions about privacy in Atticreel can be sent through the contact form on this website.",
        ],
      },
    ],
  },
  {
    slug: "supperslate",
    name: "Supperslate",
    updated: "December 2026",
    description:
      "What Supperslate, the weekly meal planner and recipe board for TVs, tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no online service. Your plans, lists and dishes stay on your device.",
    intro:
      "Supperslate shows what there is to eat this week, writes the shopping list and leads you through the recipes. All of this happens on your own device. The app has no account and no servers. This page sets out what it keeps on the device, and when it uses your home network.",
    sections: [
      {
        title: "What Supperslate Collects",
        content: [
          "Nothing about you. Supperslate has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives your plans, lists, dishes or any other data, and nothing is sold or shared.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: the dishes on your board, the shopping list and what you ticked off, the dishes you wrote yourself and their photos, your favorites, your settings, such as the number of people and what you don't eat, and a small count that decides when to ask for a rating.",
          "What you choose under What you don't eat is used for one thing only: to leave out dishes. It never leaves the device.",
          "Days that lie more than about two months back are deleted from the board by themselves. The app's data is excluded from device backups. Uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "The Page For A Phone",
        content: [
          "If you open the screen On your phone, the app shows a square code and opens a small web page inside your home network. Someone in the same Wi-Fi who has the code can read, copy and tick off the shopping list there, add something to it, and write a dish of your own, with a photo if they like.",
          "All of this goes directly between the phone and the device that runs Supperslate. It does not travel over the internet and no other company is involved. The page works only while that screen is open, and its address contains a random key that is new every time the app starts.",
          "Inside your home network the page is sent without encryption, as is usual between devices at home. Please use a Wi-Fi you trust.",
        ],
      },
      {
        title: "Sharing The List",
        content: [
          "On tablets and phones, Share the list hands the list as plain text to an app you choose, such as your messages or notes. From there on, that app's own privacy policy applies.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "The app asks for network access only for the page described above and to find out the address of the device in your home network. It never contacts a server on the internet.",
          "The app does not use the camera, the microphone or your contacts, it does not look at your photos or files, and it does not ask for your location.",
        ],
      },
      {
        title: "Links Out Of The App",
        content: [
          "Rate Supperslate and More apps open the Amazon Appstore on your device, or its web page in a browser. What happens there is covered by Amazon's own privacy notice. Supperslate passes nothing about you along.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Supperslate is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Supperslate collects no information from anyone, including children.",
        ],
      },
      {
        title: "Changes And Contact",
        content: [
          "If a later version of Supperslate changes any of this, this page will be updated before that version is released.",
          "Questions about privacy in Supperslate can be sent through the contact form on this website.",
        ],
      },
    ],
  },
  {
    slug: "stillwake",
    name: "Stillwake",
    updated: "December 2026",
    description:
      "What the Stillwake living paintings app does and does not collect. It has no internet access and asks for no permissions, so nothing can leave the device.",
    intro:
      "Stillwake brings famous paintings to life with gentle animation on Fire TV, Fire tablets and Android. Brush strokes sway, stars turn and lights flicker. It collects nothing, sends nothing and has no account, and it does not ask for a single Android permission. This page sets out exactly what the app can and cannot do.",
    sections: [
      {
        title: "What Stillwake Collects",
        content: [
          "Nothing. Stillwake has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. It never asks for a name, email, photo, voice or location.",
          "The app does not request the INTERNET permission. It has no technical ability to send anything anywhere, and it works fully offline.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "The app remembers a few settings in its own private storage: the chosen animation speed, screen brightness, whether the clock and painting title are shown, the clock format, and the sleep-timer preference.",
          "That is the complete list. There are no names, device identifiers, timestamps or usage statistics. The data is excluded from Android and Amazon backups and device transfer, other apps cannot read it, and it is deleted when the app is uninstalled.",
        ],
      },
      {
        title: "Permissions In Full",
        content: [
          "None. The app declares no Android permissions: not internet, storage, camera, microphone, contacts, location or phone. Every painting, texture and animation is bundled inside the app.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Stillwake is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Stillwake collects no information from anyone, including children.",
        ],
      },
      {
        title: "Changes And Contact",
        content: [
          "If a later version of Stillwake changes any of this, this page will be updated before that version is released.",
          "Questions about privacy in Stillwake can be sent through the contact form on this website.",
        ],
      },
    ],
  },
  {
    slug: "gleamglass",
    name: "Gleamglass",
    updated: "December 2026",
    description:
      "What Gleamglass, the kaleidoscope and patterns app for TVs, tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no internet connection. Your settings stay on your device.",
    intro:
      "Gleamglass fills a screen with slowly shifting kaleidoscope patterns. Everything is drawn by the device itself. The app has no internet permission and no servers. This page sets out what it keeps on the device and what it does not do.",
    sections: [
      {
        title: "What Gleamglass Collects",
        content: [
          "Nothing about you. Gleamglass has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives your settings or any other data, and nothing is sold or shared.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: the style, palette, speed and segment count you last chose, the sleep timer and night dimming settings, and a small count that decides when to ask for a rating.",
          "Uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Gleamglass asks for no Android permissions at all. It cannot access the internet, the camera, the microphone, your contacts, your photos, your files or your location.",
        ],
      },
      {
        title: "Links Out Of The App",
        content: [
          "Rate Gleamglass and More apps open the Amazon Appstore on your device, or its web page in a browser. What happens there is covered by Amazon's own privacy notice. Gleamglass passes nothing about you along.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Gleamglass is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Gleamglass collects no information from anyone, including children.",
        ],
      },
      {
        title: "Changes And Contact",
        content: [
          "If a later version of Gleamglass changes any of this, this page will be updated before that version is released.",
          "Questions about privacy in Gleamglass can be sent through the contact form on this website.",
        ],
      },
    ],
  },
  {
    slug: "yeartide",
    name: "Yeartide",
    updated: "December 2026",
    description:
      "What Yeartide, the seasonal art frame app for TVs, tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking and no internet connection. Your favorites and settings stay on your device.",
    intro:
      "Yeartide shows framed museum paintings that fit the season, the hour and the holidays. All paintings are inside the app. The app has no internet permission and no servers. This page sets out what it keeps on the device and what it does not do.",
    sections: [
      {
        title: "What Yeartide Collects",
        content: [
          "Nothing about you. Yeartide has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives your settings or any other data, and nothing is sold or shared.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: your favorite and hidden pictures, the frame, wall, sound, clock, brightness and timing you chose, the country whose holidays you want to see, and a small count that decides when to ask for a rating.",
          "At the first start the app suggests a country from the region set on your device. It does not use your location, and you can change the country in Settings.",
          "Uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Yeartide asks for no Android permissions at all. It cannot access the internet, the camera, the microphone, your contacts, your photos, your files or your location.",
        ],
      },
      {
        title: "Links Out Of The App",
        content: [
          "Rate Yeartide and More apps open the Amazon Appstore on your device, or its web page in a browser. What happens there is covered by Amazon's own privacy notice. Yeartide passes nothing about you along.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Yeartide is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Yeartide collects no information from anyone, including children.",
        ],
      },
      {
        title: "Changes And Contact",
        content: [
          "If a later version of Yeartide changes any of this, this page will be updated before that version is released.",
          "Questions about privacy in Yeartide can be sent through the contact form on this website.",
        ],
      },
    ],
  },
  {
    slug: "beatlantern",
    name: "Beatlantern",
    updated: "December 2026",
    description:
      "What Beatlantern, the party lights app for TVs, tablets and phones, does and does not collect. It collects nothing: no account, no ads, no tracking, no microphone and no internet connection. Your parties and settings stay on your device.",
    intro:
      "Beatlantern fills a screen with party lights that move with the beat of its own songs, or with a beat you tap. Lights and music are made by the device itself. The app has no internet permission and no servers. This page sets out what it keeps on the device and what it does not do.",
    sections: [
      {
        title: "What Beatlantern Collects",
        content: [
          "Nothing about you. Beatlantern has no accounts, no sign-in, no analytics, no advertising, no crash reporting and no tracking of any kind. The developer never receives your settings or any other data, and nothing is sold or shared.",
        ],
      },
      {
        title: "Your Own Music",
        content: [
          "Beatlantern does not listen. It has no microphone permission. When you play your own music, you show the lights the beat by pressing a button, and only the number of beats a minute is kept on the device.",
          "At its first start the app asks the device whether something else is playing at the moment, so that it does not play over it. It does not learn what is playing.",
        ],
      },
      {
        title: "What Stays On The Device",
        content: [
          "In the app's own private storage: the parties you keep and a small picture of each, the lights, colors, music, volume, brightness and timing you chose, and a small count that decides when to ask for a rating.",
          "Uninstalling the app deletes everything it kept.",
        ],
      },
      {
        title: "Permissions",
        content: [
          "Beatlantern asks for no Android permissions at all. It cannot access the internet, the camera, the microphone, your contacts, your photos, your files or your location.",
        ],
      },
      {
        title: "Links Out Of The App",
        content: [
          "Rate Beatlantern and More apps open the Amazon Appstore on your device, or its web page in a browser. What happens there is covered by Amazon's own privacy notice. Beatlantern passes nothing about you along.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Beatlantern is a paid app sold through the Amazon Appstore. Amazon handles the purchase; the app never sees any payment details. There are no in-app purchases and no subscriptions.",
        ],
      },
      {
        title: "Children",
        content: [
          "Beatlantern collects no information from anyone, including children.",
        ],
      },
      {
        title: "Changes And Contact",
        content: [
          "If a later version of Beatlantern changes any of this, this page will be updated before that version is released.",
          "Questions about privacy in Beatlantern can be sent through the contact form on this website.",
        ],
      },
    ],
  },
];

export function getPrivacyPolicy(slug: string): AppPrivacyPolicy | undefined {
  return privacyPolicies.find(p => p.slug === slug);
}
