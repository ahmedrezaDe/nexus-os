# Nexus OS

**A portfolio you walk through instead of scroll through.**

Nexus OS is an explorable, game-style world that runs in the browser. You move a character through a retro CRT-styled base, inspect terminals, talk to a broken robot, and unlock new districts with short cinematic transitions. Each district tells part of a story about how its builder thinks and what they have shipped.

> Status: early prototype. The world, districts and transitions work; movement bounds and some interactions are still rough.

![Nexus OS: the Founder Garage district](docs/screenshot.png)

---

## Features

- **Four districts.** Founder Garage, Command Launch Bay, Knowledge Archive and Engineering Workshop, each with its own objects to discover.
- **Discovery progress.** A HUD ledger tracks what you have indexed in each district (for example `REGISTRY INDEX: [0/3]`).
- **Cinematic transitions.** GSAP-driven "Data Conduit" and "Fabrication Link" sequences play between districts.
- **State-machine driven.** World state (walking, focusing on an object, progress) lives in an XState machine, so interactions stay predictable.
- **Data-driven content.** Terminals, NPC dialogue and objects are plain TypeScript files under `src/data/`, so you can reskin the world with your own story without touching the engine.
- **Typewriter dialogue** and a companion daemon, Nex, that comments as you explore.

## Controls

| Key | Action |
| --- | --- |
| `W` `A` `S` `D` | Move |
| `E` | Interact with the nearest object |

## Quickstart

Needs Node.js 20 or newer.

```bash
git clone https://github.com/ahmedrezaDe/nexus-os.git
cd nexus-os
npm ci
npm run dev
```

Open http://localhost:3000.

For a production build:

```bash
npm run build
npm start
```

## Make it yours

| To change | Edit |
| --- | --- |
| Districts and what counts as discovered | `src/data/districtRegistry.ts` |
| Objects placed in each district | `src/data/*Objects.ts` |
| Terminal text | `src/data/terminals/` |
| NPC dialogue | `src/data/dialogue.ts`, `src/data/npc/` |
| District order and transitions | `src/app/page.tsx` |

## Project layout

```text
src/
  app/           Next.js entry, global CRT styles, district router
  world/         The four districts
  entities/      Player, interactable objects, Nex companion
  systems/       Movement, camera, typewriter dialogue
  state/         XState world machine
  ui/            HUD, dialogue box, notifications, cinematics
  data/          All story content (objects, terminals, dialogue)
```

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| State | XState 5 with `@xstate/react` |
| Animation | GSAP |
| Styling | Tailwind CSS 3, custom CRT shader styles |

## How it was built

Designed and specified by Ahmed Reza. Much of the code was written with AI coding assistants, then reviewed, run and tested by the author.

## License

No license has been chosen yet, so all rights are reserved by the author for now. Open an issue if you would like to reuse it.
