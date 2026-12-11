# Platform of Things: CAK3D_Creations

The 3D interactive portfolio of ꧁ᙅᗣҜӠᙃ꧂ (CAK3D), built with Three.js. Walk through different worlds to see the apps, ESP32 and RF builds, 3D worlds, Discord bots, DayZ servers, the garage, the trail and the music.

- Site: [real-cak3d.github.io](https://real-cak3d.github.io/)
- App hub (all builds): [cak3dcreations.vercel.app](https://cak3dcreations.vercel.app)
- Live: [real-cak3d.github.io/platform-of-things](https://real-cak3d.github.io/platform-of-things/)
- GitHub: [github.com/real-CAK3D](https://github.com/real-CAK3D)
- Discord: [discord.gg/mahQZmTZxJ](https://discord.gg/mahQZmTZxJ)

Forked from [rexchoppers/platform-of-things](https://github.com/rexchoppers/platform-of-things) (MIT) by Rexchoppers. See [Credits](#credits).

## Overview

Platform of Things is a first-person exploration experience where each section of a traditional portfolio is represented as a unique world with its own atmosphere, decorations, and interactive elements.

### Worlds

| World | Name | Section | Description |
|-------|------|---------|-------------|
| Home | Hearth | Welcome | Central hub with portals to all other worlds |
| Story | Chronicle | My Story | A cinema-style space showcasing CAK3D's story: bots, servers, the app hub, RF builds, 3D worlds, garage, trail, music |
| Skills | Grove | Skills | Languages, platforms, services, hardware and tools displayed as flower beds with aurora effects |
| Education | Haven | Education & Experience | Stage with education and years of experience |
| Articles | Inkwell | Featured Projects | Library whose shelves open CAK3DBot, ZBot, the Sullivan Connect app and the DayZ servers |
| Projects | Workshop | Apps | Ten shelves that open CAK3D's live apps (Flocked Up, Flying Flocks, CAK3Dmap, Shelf & Stock, ...) and the app hub |

## Features

- First-person controls with WASD movement and mouse look
- Portal-based navigation between worlds
- Interactive elements (hologram terminal, bookshelves, credits sign)
- Dynamic atmospheric effects (fireflies, aurora, floating text constellations)
- Companion dog that follows you around
- Ambient music and environmental decorations

## Controls

| Key | Action |
|-----|--------|
| W / Arrow Up | Move forward |
| S / Arrow Down | Move backward |
| A / Arrow Left | Strafe left |
| D / Arrow Right | Strafe right |
| Space | Jump |
| Shift | Sprint |
| E | Interact |
| Mouse | Look around |

## Tech Stack

- **Three.js** - 3D graphics library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/real-CAK3D/platform-of-things.git

# Navigate to the project directory
cd platform-of-things

# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev
```

The site will be available at `http://localhost:5173`

### Build

```bash
# Build for production
npm run build

# Preview the production build
npm run preview
```

## Project Structure

```
src/
├── assets/          # Images, logos, and media files
├── config/          # Planet configurations + cak3d.ts (all of CAK3D's content)
├── core/            # Core game logic (PlayerController)
├── environment/     # Terrain, Skybox
├── objects/         # 3D objects (Portal, Terminal, Decorations, Dog)
├── systems/         # Game systems (PlanetManager)
├── ui/              # UI management
├── Game.ts          # Main game class
├── main.ts          # Entry point
└── style.css        # Styles
```

## Editing the content

Everything personal (links, story slides, skills, experience, project shelves) lives in `src/config/cak3d.ts`.

## Live

Visit [real-cak3d.github.io](https://real-cak3d.github.io/)

## Credits

Original Platform of Things by [Rexchoppers](https://github.com/rexchoppers/platform-of-things), MIT licensed. See [CREDITS.md](CREDITS.md) for full attribution of third-party assets, logos, and libraries used in this project.

## License

MIT License - see [LICENSE](LICENSE) for details. The original copyright notice must stay in LICENSE.

