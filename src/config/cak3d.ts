/**
 * Everything about CAK3D shown in the worlds lives here.
 * Sources: https://real-cak3d.github.io (README.md / index.html) and the
 * curated CAK3D data used by the CAK3D PC site. Edit this file to update
 * links, projects or experience without touching the 3D code.
 */

export const GITHUB = 'https://github.com/real-CAK3D';
const gh = (repo: string) => `${GITHUB}/${repo}`;

export const owner = {
  name: 'CAK3D',
  displayName: '꧁ᙅᗣҜӠᙃ꧂',
  brand: 'CAK3D_Creations',
  tagline: 'Discord bots · DayZ servers · Mechanic · Music',
};

export const links = {
  site: 'https://real-cak3d.github.io/',
  github: GITHUB,
  repos: `${GITHUB}?tab=repositories`,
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

/** Inkwell bookshelves: the headline projects from real-cak3d.github.io */
export const featuredShelves: ShelfLink[] = [
  { name: 'CAK3DBot', count: 12, color: 0x50c878, url: gh('CAK3DBot') },
  { name: 'ZBot', count: 9, color: 0x4a90d9, url: links.zBotDiscord },
  { name: 'Sullivan Connect', count: 11, color: 0xcd853f, url: gh('SullivanConnect-App') },
  { name: 'DayZ Servers', count: 8, color: 0x9966cc, url: links.nitrado },
];

/** Workshop shelves: apps and sites on GitHub / Vercel */
export const workshopShelves: ShelfLink[] = [
  { name: 'Tiny Truck', count: 8, color: 0xe07a24, url: 'https://cak3d-truck.vercel.app' },
  { name: 'CAK3D Crawler', count: 10, color: 0x5bd16a, url: 'https://cak3d-crawler.vercel.app' },
  { name: 'Home Inventory', count: 7, color: 0x4a90d9, url: 'https://home-inventory-37.vercel.app' },
  { name: 'NewsStand', count: 12, color: 0xc9a070, url: gh('NewsStand') },
  { name: 'Map-Pi', count: 6, color: 0x9966cc, url: 'https://map-pi-zeta.vercel.app' },
  { name: 'All Repos', count: 14, color: 0xd4af37, url: links.repos },
];

/** Grove flower beds */
export const skillBeds: { category: string; skills: string[] }[] = [
  { category: 'Languages', skills: ['JavaScript', 'TypeScript', 'Python', 'Kotlin', 'C', 'C++'] },
  { category: 'Bots', skills: ['Node.js', 'Discord.js', 'NPM'] },
  { category: 'Dev Tools', skills: ['VS Code', 'Git', 'GitHub'] },
  { category: 'Deploy', skills: ['GitHub Actions', 'Heroku'] },
  { category: 'Data', skills: ['MongoDB'] },
  { category: 'Game Dev', skills: ['Unity', 'Unreal', 'DayZ Editor'] },
  { category: 'Creative', skills: ['GIMP', 'CAD', 'RC-505', 'Projection Mapping', 'OpenAL', 'IFTTT'] },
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
  { title: 'Programming', years: '3 years', text: 'JavaScript, Node.js, NPM, Discord.js, Git, GitHub Actions, MongoDB, Heroku.' },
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
    text: 'Self taught and fueled by a relentless curiosity and a DIY ethos. Find more at real-cak3d.github.io.',
  },
];
