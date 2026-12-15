/**
 * Everything about CAK3D shown in the worlds lives here.
 * Sources: https://real-cak3d.github.io (README.md / index.html) and the
 * curated CAK3D data used by the CAK3D PC site. Edit this file to update
 * links, projects or experience without touching the 3D code.
 */

export const GITHUB = 'https://github.com/real-CAK3D';

/** App hub: every build has its own page at app.html?id=<slug> */
export const HUB = 'https://cak3dcreations.vercel.app';
const hub = (slug: string) => `${HUB}/app.html?id=${slug}`;

export const owner = {
  name: 'CAK3D',
  displayName: '꧁ᙅᗣҜӠᙃ꧂',
  brand: 'CAK3D_Creations',
  tagline: 'Apps · ESP32 & RF builds · 3D worlds · Discord bots · DayZ servers · Mechanic · Music',
};

export const links = {
  site: 'https://real-cak3d.github.io/',
  github: GITHUB,
  hub: HUB,
  flasher: `${HUB}/flash.html`,
  discord: 'https://discord.gg/mahQZmTZxJ',
  cak3dBotDiscord: 'https://discord.gg/6NFd2cx9KU',
  zBotDiscord: 'http://www.discord.gg/8J5F9KjkS6',
  nitrado: 'https://server.nitrado.net/eng/donations/donate2/5301837/0',
  credits: 'https://github.com/real-CAK3D/platform-of-things/blob/master/CREDITS.md',
};

export interface ShelfLink {
  name: string;
  count: number;
  color: number;
  url: string;
}

/** Inkwell bookshelves: the headline bots, servers and shop app */
export const featuredShelves: ShelfLink[] = [
  { name: 'CAK3DBot', count: 12, color: 0x50c878, url: links.cak3dBotDiscord },
  { name: 'ZBot', count: 9, color: 0x4a90d9, url: links.zBotDiscord },
  { name: 'Sullivan Connect', count: 11, color: 0xcd853f, url: hub('sullivan-connect-app') },
  { name: 'DayZ Servers', count: 8, color: 0x9966cc, url: links.nitrado },
];

/**
 * Workshop shelves: live apps and hub pages (never source repos).
 * Ten are placed, five per side; keep "All Builds" last.
 */
export const workshopShelves: ShelfLink[] = [
  { name: 'Flocked Up', count: 10, color: 0xe0503c, url: links.flasher },
  { name: 'Flying Flocks', count: 9, color: 0x5bd16a, url: hub('flying-flocks') },
  { name: 'CAK3Dmap', count: 12, color: 0x4a90d9, url: 'https://cak3dmap.vercel.app' },
  { name: 'Hu-Motian', count: 7, color: 0x9966cc, url: 'https://hu-motian.vercel.app' },
  { name: 'Shelf & Stock', count: 11, color: 0xc9a070, url: 'https://shelfandstock.vercel.app' },
  { name: 'Arachnotes', count: 8, color: 0x7ac943, url: 'https://arachnotes-web.vercel.app' },
  { name: 'ZeeT Chat', count: 9, color: 0x3fb8c8, url: 'https://zeetchat.vercel.app' },
  { name: 'CAK3Dhole', count: 6, color: 0x8a5cf6, url: 'https://cak3dhole.vercel.app' },
  { name: 'Tiny Truck', count: 8, color: 0xe07a24, url: 'https://cak3d-truck.vercel.app' },
  { name: 'All Builds', count: 14, color: 0xd4af37, url: HUB },
];

/** Grove flower beds (seven: rows of two, the last one centered and wider) */
export const skillBeds: { category: string; skills: string[] }[] = [
  {
    category: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'Python', 'HTML/CSS', 'C++', 'C', 'Kotlin', 'Shell/Bash', 'PowerShell', 'SQL', 'Java', 'GLSL'],
  },
  { category: 'Platforms', skills: ['Web / PWA', 'Android', 'Windows', 'macOS', 'Linux', 'Raspberry Pi', 'ESP32', 'Discord'] },
  { category: 'Services', skills: ['Vercel', 'GitHub Pages', 'GH Releases', 'Supabase', 'Tailscale', 'Nitrado', 'MongoDB', 'Heroku'] },
  {
    category: 'Hardware',
    skills: ['GMK Tec NUC', 'Raspberry Pi', 'Flipper Zero', 'T-Embed CC1101', 'ESP32 boards', 'CYD', 'MacBook'],
  },
  { category: 'Game Dev', skills: ['Unity', 'Unreal Engine', 'DayZ Editor', 'Three.js', 'Blender'] },
  { category: 'Creative', skills: ['RC-505', 'GIMP', 'CAD', 'Projection Mapping', 'OpenAL', 'IFTTT'] },
  {
    category: 'Tools',
    skills: [
      'Node.js', 'NPM', 'Discord.js', 'React', 'Vite', 'Electron', 'Arduino', 'ESP-IDF', 'PlatformIO',
      'Git', 'GitHub', 'GitHub Actions', 'VS Code', 'Claude Code',
    ],
  },
];

/** Haven stage screen (Education + Experience from real-cak3d.github.io) */
export const education = {
  title: 'Self Taught',
  detail: 'Coding, music, and more, learned through trial, error, and endless curiosity.',
  extra: 'Highschool Diploma',
};

export const experience = [
  { title: 'Music Production', years: '15+ years', text: 'Producing tracks with a focus on layering and live looping.' },
  { title: 'Event Promotion', years: '10+ years', text: 'Promoted and curated several music festivals.' },
  { title: 'Mechanic', years: '8 years', text: 'Fixing cars for a living, from diagnostics to full rebuilds.' },
  { title: 'Development', years: '5 years', text: 'Dabbled in Unity, Unreal Engine, and DayZ editor and server builds.' },
  { title: 'Programming', years: '3 years', text: 'JavaScript, TypeScript, Python, HTML/CSS, C++, C, Kotlin, Shell, PowerShell, SQL, Java and GLSL.' },
  { title: 'CAD', years: '3 years', text: 'Creating precise designs for mechanical and creative projects.' },
];

/** Chronicle projector slides */
export const storySlides: { title: string; text: string }[] = [
  {
    title: 'Hello, I go by CAK3D',
    text: 'Code, wrench, hike, create. Everything here is built under the CAK3D_Creations banner.',
  },
  {
    title: 'The Bots',
    text: 'I like to code, mostly whipping up custom Discord bots. CAK3DBot runs the Discord and DayZ servers, and ZBot keeps it all running as the backup.',
  },
  {
    title: 'The Servers',
    text: 'DayZ servers on Nitrado: Livonia and Sakhal are up, Chernarus is on the way. Glitch-free, immersive, realistic survival with a nice relaxing accomplished feel.',
  },
  {
    title: 'The Shop',
    text: 'Sullivan Connect: a shop companion for an auto location, with a full inventory and re-stock system plus an interactive "Team" point system.',
  },
  {
    title: 'The App Hub',
    text: 'These days I build apps. Web, Android, desktop, Pi: they all live on one hub at cak3dcreations.vercel.app, with install and flash pages for each build. Newest up there: AlarmMEing, CAK3D360 and CAK3D Build.',
  },
  {
    title: 'The RF Bench',
    text: 'ESP32 boards, a LilyGo T-Embed CC1101 and a Flipper Zero on the bench. Flocked Up, Flying Flocks, MaurCAK3D and wtBLEep are my Sub-GHz, Wi-Fi and wardrive builds, flashable right from the browser.',
  },
  {
    title: 'The Worlds',
    text: 'Three.js got me too. This place, Tiny Truck, a 3D PC, CAK3Dhole and theZen: portfolios and notes you can walk, drive and float around in.',
  },
  {
    title: 'The Garage',
    text: 'I FIX CAR FOR MONIES ! ! 8 years of fixing cars for a living, from diagnostics to full rebuilds. I drive a Subaru WRX, so I live for performance.',
  },
  {
    title: 'The Trail',
    text: 'On my free time I lightweight-overnight-hike the Appalachian Trail. Skiing, snowboarding and skateboarding when the mood strikes.',
  },
  {
    title: 'The Music',
    text: '15+ years of music production. I create my own tracks on a Boss RC-505 Loopstation and MacBook, layering beats like I layer code.',
  },
  {
    title: 'The Festivals',
    text: '10+ years of event promotion: promoting and curating music festivals, handpicking artists and crafting immersive vibes.',
  },
  {
    title: 'To be continued...',
    text: 'Self taught and fueled by a relentless curiosity and a DIY ethos. Find more at real-cak3d.github.io and cak3dcreations.vercel.app.',
  },
];
