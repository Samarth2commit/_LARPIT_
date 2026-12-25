<div align="center">

<img src="docs/images/cover.jpg" alt="Larpit title screen: Get ready. Get there. Keep your lies straight." width="720">

# Larpit

**Get ready. Get there. Keep your lies straight.**

A 3D browser comedy about being late, and about remembering what you said to hide it.

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE) ![three.js](https://img.shields.io/badge/three.js-0.188-black?logo=threedotjs) ![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white) ![Claude](https://img.shields.io/badge/AI-Claude%20Haiku%205.5-D97757) ![Languages](https://img.shields.io/badge/Play%20in-Hinglish%20%7C%20English-2E8B57)

[Overview](#overview) · [Screenshots](#screenshots) · [Getting started](#getting-started) · [How to play](#how-to-play) · [The evening with Ria](#the-evening-with-ria) · [AI mode](#ai-mode) · [Architecture](#architecture) · [License](#license)

</div>

<div align="center">

**Larpit is live. [Play it at heuris.live](https://heuris.live)**

</div>

<!-- PLACEHOLDER: when it is ready, add the demo video link here:
**[Watch the demo](VIDEO_URL)**
-->

---

## Overview

It is 10:30. Cricket practice started at 10:30. Lalit has just fallen out of bed, and his friend Sam is already at the ground, calling. That evening, he remembers a date with Ria at the last possible moment.

You play Lalit. You have until 11:00 to finish six short missions and reach the ground, while giving Sam excuses that agree with one another. Sam remembers what you claim, and becomes more suspicious with every weak answer.

### The problem

People who run late often send "on the way" from bed. They then have to remember that excuse, defend it, and invent the next one. Larpit turns this familiar habit into a game in which you can practise your excuses and see what each one costs.

### The twist

A skilled liar can win. However, telling the truth once costs only two game minutes, clears Sam's suspicion and quietens the phone. One honest message is often the faster route.

### Features

- **Two stories:** six cricket missions and four missions on the evening date
- **Three ways to bluff:** choose an excuse, type your own, or send a staged photo
- **A friend who remembers:** typed replies are checked against your earlier claims when AI mode is on
- **Six endings:** four for cricket and two for the date
- **Two languages:** text and voices in Hinglish and English
- **Player support:** key guide, pause menu, mission restart, mobile joystick and standard gamepad controls
- **Original 3D world:** characters, vehicles and places are built in code

## Screenshots

### Talking to Sam

<p align="center">
  <img src="docs/images/sam-chat.jpg" alt="Lalit on the phone in his room while the player types an excuse to Sam" width="800">
</p>

### The missions

| 1. Brush | 2. Find your kit |
|:---:|:---:|
| <img src="docs/images/mission-1-brush.jpg" alt="Lalit brushing his teeth" width="400"> | <img src="docs/images/mission-2-kit.jpg" alt="Searching a wardrobe for blue jersey number 5" width="400"> |
| **3. Clean and lace** | **4. Cross the road** |
| <img src="docs/images/mission-3-shoes.jpg" alt="Lacing a clean shoe in number order" width="400"> | <img src="docs/images/mission-4-road.jpg" alt="Lalit crossing a road with buses, autos and a cow" width="400"> |
| **5. Fake the photo** | **6. Run** |
| <img src="docs/images/mission-5-photo.jpg" alt="Framing the cricket ground in a photo" width="400"> | <img src="docs/images/mission-6-run.jpg" alt="Lalit running along a busy street" width="400"> |

### Along the way

| Booking an auto | Reaching the ground |
|:---:|:---:|
| <img src="docs/images/book-an-auto.jpg" alt="Choosing an auto in a ride booking app" width="400"> | <img src="docs/images/ending-six.jpg" alt="Lalit celebrating a six" width="400"> |

<!-- PLACEHOLDER: to add a screenshot, save it in docs/images/ and copy this line:
<p align="center"><img src="docs/images/FILE_NAME.jpg" alt="DESCRIPTION" width="800"></p>
-->

## Getting started

### Requirements

- [Node.js](https://nodejs.org) 20.19 or later in version 20, or 22.12 and above
- A modern desktop browser with WebGL. Google Chrome is recommended

### Installation

```bash
git clone https://github.com/Samarth2commit/LARPIT-PART-2.git
cd LARPIT-PART-2
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

### Enable AI mode (optional)

Create a file named `.env.local` in the project folder and add a key from the Claude Console:

```
ANTHROPIC_API_KEY=your-key
```

Restart the development server afterwards. Never commit this file. Without a key the game remains fully playable, using written replies.

### Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the game and its local API |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Serve the production build, without the AI functions |

### Deployment

The project is structured for [Vercel](https://vercel.com). Import the repository, add `ANTHROPIC_API_KEY` as an environment variable if AI mode is required, and deploy. Files in `api/` run as server functions.

## How to play

Choose Hinglish or English on the first screen. Answer Sam when he calls, and finish each mission before its ring runs from green to red.

| Mission | Goal | Controls |
|---|---|---|
| 1. Brush | Brush, then rinse | Hold `Space` and release in the green, then `←` `→` in turn, then `Space` three times |
| 2. Find your kit | Find your things and blue jersey number 5 | Arrow keys, `WASD` or click to move, `Space` to search |
| 3. Clean and lace | Remove the mud and lace the shoe | Rub with the mouse, then click 1 to 6 |
| 4. Cross the road | Reach the bus stop safely | Arrow keys or `WASD` |
| 5. Fake the photo | Frame the ground and keep the hostel out | Drag or `←` `→` to aim, `Space` to send |
| 6. Run | Reach the ground | Hold `→` to sprint, `Space` to jump, `↓` to slide, `C` for the camera |

Press `P` to pause, change language or restart a mission. If a mission's time runs out, you can try it again.

### Scoring

Each reply to Sam receives a verdict:

| Verdict | Sam's suspicion (0 to 100) | Additional cost |
|---|:---:|---|
| Believable | -10 | None |
| Risky | +20 | Next mission is 15% shorter |
| Contradiction | +25 | 1 game minute, and the next mission is 25% shorter |
| Truth | Reset to 0 | 2 game minutes, once |

At 100, Sam catches you, which costs three game minutes. One game minute equals 12 real seconds. All values are kept in [`src/data.js`](src/data.js).

### Endings

| Ending | Outcome |
|---|---|
| **Master Larper** | You arrive on time and your story holds |
| **Honestly Late** | You tell the truth and still get to bat |
| **Caught, But Here** | You arrive, but Sam knows |
| **Umpire Lalit** | You miss the start and carry the water |

### The evening with Ria

After a cricket ending other than **Umpire Lalit**, choose **That evening…** to play the date. You can also start there with `?date=1` on the game URL. Ria wants Lalit in a navy shirt and likes sunflowers, but he has forgotten their 7:30 date.

Roam the room to wash, comb your hair, find the shirt, iron it and use perfume; build a bouquet by hand; get it through the crowded market; then repair a loose shoe sole. Every bump in the market drops a flower. At The Late Latte, everyone hides behind a menu: go from table to table until you find Ria, or ask the barista for a clue. Arrive with an empty bouquet and she slaps you, whatever your points. Ria texts during three missions. Answer within six seconds with `R`, the left face button on a controller (`X` on Xbox, `□` on PlayStation), or a tap, or lose three points. The date has 100 points available: 60 or more saves it, while arriving late costs one point per game minute, up to 15. Both the text and the generated voices are available in Hinglish and English.

## AI mode

When a key is configured, Claude Haiku 5.5 plays Sam in two places:

1. **Judging typed excuses.** Claude receives the reply, Sam's question, up to 12 earlier claims with their times, and the facts Sam knows. It returns a verdict, Sam's reply, any contradiction and a follow-up question in a fixed JSON format.
2. **Writing the ending.** Claude writes two short lines that tease the player about the stories they told.

The design follows three rules:

- **The AI judges, and the game scores.** Claude selects a verdict. Game code sets every penalty.
- **The key stays on the server.** The browser only contacts the project's own API, which also limits how often it can be called.
- **The game never waits for long.** If a verdict takes more than three seconds or fails, a written reply is used.

## Architecture

```mermaid
flowchart LR
    P[Player] --> G[Browser game<br/>three.js]
    G -->|typed excuse and claims| A[Server functions<br/>api/]
    A -->|structured request| C[Claude Haiku 5.5]
    C -->|verdict and reply| A
    A --> G
    G -.->|slow, offline or no key| B[Written replies]
    V[Sarvam AI voices<br/>made in advance] --> G
```

### Technology

| Area | Technology |
|---|---|
| 3D graphics | three.js |
| Language and build | JavaScript, HTML, CSS, Vite |
| Live AI | Claude Haiku 5.5 through the Anthropic SDK |
| Voices | Sarvam AI Bulbul v3, 162 lines in each language, saved as MP3 files |
| Sound effects | Web Audio API |

Claude Code was used to help write the software. No free or open-weight AI models are used.

### Project structure

```
LarpIt/
├── api/            Server functions for Sam's verdicts and the ending lines
├── lib/            Shared Claude client, input checks and request limits
├── src/
│   ├── tasks/      The six missions
│   ├── data.js     Rules, excuses, scoring and endings
│   ├── lang.js     Hinglish and English text
│   └── main.js     Game start and story order
├── public/audio/   Music and voices
├── scripts/        Voice generation
└── docs/           Images
```

## Quality checks

The missions are fixed and are not generated by AI. Game code checks each result, such as the jersey chosen, the lace order and the contents of the photo.

Scripted key presses and mouse input in Chrome reached all four cricket endings and both date endings. Pausing, restarting, running out of time and playing without an AI key were also tested. The new date voices have not yet been checked during a full playthrough.

### Known limitations

- Live Claude replies have not yet been tested with a real key.
- Without a key, typed excuses are not compared with earlier claims.
- Firefox, Safari and physical phones have not been tested.
- The difficulty has not been tuned with a wide group of players and may be too easy.

## Documentation

| Document | Contents |
|---|---|
| [OVERVIEW.md](OVERVIEW.md) | Story, characters and design |
| [IMPLEMENTATION.md](IMPLEMENTATION.md) | Technical details |
| [GF module 2.md](<GF module 2.md>) | Evening module phases and playtest notes |
| [CREDITS.md](CREDITS.md) | Sources and licences |

## Credits

- Music by Kevin MacLeod ([incompetech.com](https://incompetech.com)), shortened and edited, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- Character voices generated with [Sarvam AI](https://www.sarvam.ai)

See [CREDITS.md](CREDITS.md) for the full list.

## License

The source code is released under the [GNU General Public License v3.0](LICENSE). You may use, study, share and modify it. If you distribute a modified version, you must provide its source code under the same licence.

The music and voice files are not covered by the GPL. They remain under the terms listed in [CREDITS.md](CREDITS.md).
