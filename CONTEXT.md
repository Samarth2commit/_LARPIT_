# Larpit: project context

## What it is
Larpit is a 6 to 8 minute 3D browser game for the Larpathon hackathon (deadline 6:00 PM IST, 22 Dec 2026). Lalit wakes at 10:30 for a 10:30 cricket session. The player gets him ready and to the ground before 11:00 while answering his friend Sam, who gets more suspicious with every bad lie. The real problem: we are always late, and we lie about it. The lesson: one honest message often costs less than defending a lie.

## Judging
Working product 40%, AI use 30%, speed and scope 20%, demo clarity 10%.

## Story order
Chai club, the evening before > asleep, Sam calls, "on the way", trips off the bed > LARPIT title > bathroom dash > 1 Brush > 2 Room hunt > 3 Shoes > 4 Cross the road > bus leaves, books an auto on his phone, auto ride > 5 Photo proof > traffic fills up > 6 Run > ending at the ground > one over of cricket (not after the Late ending).

## Rules (all in RULES in src/data.js)
- Clock: 360 real seconds = 10:30 to 11:00. One game minute = 12 seconds.
- Suspicion: 0 to 100.
- Perfect lie (k: 'p'): suspicion -10.
- Risky lie ('r'): suspicion +20, next task 15% shorter.
- Critical lie ('c'): suspicion +25, lose 1 game minute, next task 25% shorter, player chooses again.
- Truth ('t', once): lose 2 game minutes, suspicion 0, no messages for 2 tasks. G.known becomes true.
- Suspicion 100: caught. Lose 3 game minutes, suspicion 0, G.known and G.caught become true.
- Task countdown runs out: the mission restarts, with the clock and suspicion as they were when it began. The player can also choose "Skip it, go anyway": lose 1 game minute, set G.evidence[taskId], carry on.
- Pause: P, Esc or the button. G.paused stops the clock, films, waits and sound. For a delay in game code use later() from src/state.js, never setTimeout.
- Language: Hinglish or English. The code uses the first text of a line as its name; tr() in src/lang.js gives what the player reads. Every new line needs an entry in EN or HI.
- One pop-up message per task (not in Brush), one more at suspicion 40 and one more at 70. The game keeps running. Not answering in 6 seconds costs 5 suspicion.
- The clock pauses during films and while Sam or Lalit is speaking in the chat.
- Task timer and clock colours: green = time left, yellow = hurry, red = late (lightFor and setNeed in src/state.js).
- Endings: master, honest, caught, late.

## Tech
Vite, plain JavaScript modules, three.js 0.188, and @anthropic-ai/sdk on the server only. No framework, no TypeScript. Run with: npm run dev. Build with: npm run build. Hosting: Vercel, with server functions in api/.

## Files
- index.html: page structure
- src/data.js: every number, reply, message, fact and ending
- src/state.js: G (game state), clock, suspicion, HUD
- src/phone.js: chat, reply buttons, typed lies, playBeat(beat), roast(ending)
- src/input.js: keyboard and on-screen buttons
- src/gamepad.js: controller. Sends the same key events as the keyboard. A task can return free, cursor or slide to change how the controller acts
- src/glyphs.js: which controller it is (Xbox, PlayStation, Nintendo, Steam…) and what is written on its buttons. tr() swaps Space, R and the arrows for them
- src/haptics.js: buzz(kind), one short vibration. rumble(0 to 1), a running motor: call it every frame
- src/audio.js: sfx(name), speak(text), music(name), ambience(level), mute button
- src/lang.js: all text in both languages. src/controls.js: the picture of the keys for each mission
- src/lines.js: every spoken line. src/voices.json and src/voices-en.json: made by scripts/voices.mjs, do not edit
- src/bedroom.js: Lalit's room, its walls and moving parts, and the shirts in the wardrobe
- src/booking.js: the auto booking app on the phone
- src/stage.js: renderer, lights, camera, shapes, bake, particles, picking
- src/people.js: person(), lalit, the crowd, movements (CLIPS), Sam's portraits, optional GLB loader
- src/props.js: vehicles, street, chai club, bathroom, auto cabin, obstacles, cricket ground
- src/scenes.js: openClub, chaiNight, wakeUp, logo, toBathroom, busLeaves, autoComes, trafficJam, arrive, cricket, and the pictures behind the phone
- src/tasks/*.js: brush, room, shoes, road, photo, run
- src/date.js: Module 2, the evening with Ria: order of play, films, endings. Its tasks: ready, flowers, market (as dash), cobbler and find
- src/cafe.js: The Late Latte: street front, room, tables, guests. Call see() every frame after the camera is placed: it hides the wall the camera stands behind
- src/glam.js: the detailed face, hair and dress of Ria and some guests
- src/reach.js: which thing he stands next to, measured to its edge
- src/main.js: game loop, playTask, order of play
- api/sam.js, api/roast.js, api/health.js: server functions. lib/claude.js: the AI call and limits
- vite.config.js: serves api/ on localhost
- progress.html: progress page with pictures, localhost only

## Contracts to keep
- The game is fully 3D. Tasks draw in the three.js scene and use HTML only for text, bars and buttons.
- A task is: export default function (ctx) { return { update(dt) {}, destroy() {} } }. Call ctx.done() to win. Ignore input when ctx.blocked is true. Put HTML in ctx.layer.
- Start every place with newWorld(). It clears the old one and resets Lalit. lalit.wear('pyjama' or 'kit') changes his clothes. Hide him with lalit.root.visible = false when he is not in the shot.
- Build still scenery inside still(() => {...}). Mark anything that moves with live(group()).
- Lalit is controlled only by lalit.play(name, speed), lalit.face(mood), lalit.root.position and lalit.root.rotation. He is 1.75 units tall, feet at y = 0, facing +Z.
- The code decides time and suspicion, never the AI.
- Add ?task=1 to ?task=6, or ?ending=master, honest, caught or late, to jump ahead. Module 2: ?date=1 to ?date=5, win, lose or slap. G.date is null in Module 1 and holds the clock and points in Module 2. G.date.left = flowers still in the bouquet, G.date.table = Ria's table, G.date.here = inside the cafe, clock stopped.

## Rules for the AI assistant
1. Read the files you will change before editing. Make the smallest change that works.
2. Keep the game playable after every change. If an asset or the AI is missing, fall back to what exists now.
3. Never put API keys in code, chat, or any file that is committed.
4. No new libraries unless the prompt names them.
5. Must work with keyboard and touch, at 1280x720 and 390x780.
6. Use only art, sound and models we made or that are free to use. List them in CREDITS.md.
7. When finished: run npm run build, play the changed part, and tell me what you tested and what you could not.
