# Shabih's Aincrad — Portfolio

An immersive, gamified portfolio styled after **Sword Art Online**. Tap **Link Start** to play the intro video, dive into Aincrad, and open quest panels for each project. Earn XP by opening project dossiers; your progress persists in the browser.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide React**.

## Quick start

```bash
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production:

```bash
npm run build
npm start
```

Deploy on [Vercel](https://vercel.com) by importing the `portfolio` folder.

## Flow

`SaoApp.tsx` is a 3-phase state machine:

1. **Link Start** — `LinkStart.tsx` shows *Shabih's Aincrad* and waits for tap / Enter.
2. **Intro video** — `VideoIntro.tsx` plays `public/link-start.mp4`, then fades into the world.
3. **Aincrad** — `World.tsx` renders the floating castle scene, player HUD (Lv. 21, XP bar), SAO menu, and draggable project panels.

## Media assets

All project media lives under `public/` in per-project folders. Paths with spaces are handled by `lib/assets.ts`.

| Folder | Contents |
|--------|----------|
| `sunoaid/` | Dashboard + complaint flow screenshots |
| `driveraid/` | Demo video + ML telemetry charts |
| `gymapp/` | Demo video, wireframes, app screens |
| `gaussian blur/` | Filter GUI, stats, tester |
| `Astar mazer/` | Start, gameplay, win, leaderboard |
| `signature cluster tool/` | Demo video + correlation matrices |
| Root | `link-start.mp4`, `shabih.jpeg`, `The First Town.mp3` |

## Configuration

Edit `lib/site.ts` for name, level, floor, and contact links:

- GitHub: [github.com/shabihidk](https://github.com/shabihidk)
- LinkedIn, email, profile photo path

Edit `lib/projects.ts` for project copy and GitHub links. Quest XP tiers live in `lib/game.ts`.

## Structure

```
app/                 layout, globals.css, page.tsx
components/
  SaoApp.tsx         phase machine
  sao/
    LinkStart.tsx    title screen
    VideoIntro.tsx   intro clip
    World.tsx        scene + panels + quests
    SaoMenu.tsx      cascading SAO menu
    SaoPanel.tsx     draggable project window
    PlayerHud.tsx    photo, Lv. 21, XP bar
    registry.tsx     project + archive panel map
    projects/        themed panel bodies per project
    media/           ProjectImage, ProjectVideo
lib/
  site.ts            branding + contact
  projects.ts        featured + archive data
  assets.ts          public media paths
  game.ts            quest XP metadata
```

## Project panel themes

Each featured project has its own visual personality inside the shared SAO shell:

- **SunoAid** — friendly campus-help blues
- **DriverAid** — cockpit telemetry / amber dashboard
- **GIKI Gym App** — phone mock + energetic green
- **Parallel Image Filters** — technical grid-paper lab
- **8086 Assembly Game** — retro DOS terminal
- **A*Mazer** — playful arcade tabs

Archive **Signature Cluster Tool** opens a dossier panel from the menu with demo video and matrix screenshots.
