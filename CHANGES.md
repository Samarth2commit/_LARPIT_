# Changes

Record each completed change here with its phase, files and actual checks. The current sequence and acceptance criteria are in `PHASES.md`.

## 26 December 2026 — GF module Phases 7 to 12

- Objects work from every side (`src/reach.js`), in both rooms and the cafe.
- Vibration is stronger, tuned for PlayStation, in all of Module 1, and on every call and message.
- Ria has a new face, hair, dress and a breathier voice (`src/glam.js`, `scripts/voices.mjs`).
- Each bump in the market drops a flower. No flowers left leads to a third ending, the slap.
- "Cafe 7:30" is now The Late Latte (`src/cafe.js`), an enclosed cafe with 13 tables. The old `cafe()` in `props.js` is gone.
- New mission Find Ria (`src/tasks/find.js`), 10 points. Shirt 10 to 5, shoe 15 to 10, total still 100.
- 20 new lines have captions in both languages but no recording: there is no Sarvam key on this computer.
- Checked: see the 26 December entry in `STATUS.md`. Not checked: a real controller or phone, and nobody has listened to the voices.

## 25 December 2026 — The team's update list for the evening

- Fixed the bat in Lalit's hand during Ria's call. He now holds a phone and stays seated.
- New films: auto ride, rushing into the hostel and his room, leaving home.
- `src/tasks/ready.js` is now free roaming, with new face wash and hair games. `src/tasks/flowers.js` is now bouquet building. `src/tasks/market.js` replaces the evening runner; `src/tasks/run.js` serves Module 1 only.
- `src/haptics.js`: longer pulses on phones, and `rumble()` for vehicles, iron and perfume. `src/glyphs.js`: controller brand and button symbols.
- Ria has a new look and a warmer voice, made with FFmpeg from the existing clips: 34 new files. The voice script needs its key only for lines that were never recorded.
- Points still add up to 100: iron and market 10 each, face wash and hair 5 each. The evening clock is 240 seconds, 8 per game minute.

## 25 December 2026 — Development documentation

- Added `CHANGES.md` and updated `PHASES.md` with the four agreed development phases, checks and wait-for-**next** gates. Updated `STATUS.md` to point agents to this sequence.
- Checked: `npm run build` and `git diff --check` passed. No gameplay code changed in this documentation update; interactive play was not rerun.

## 25 December 2026 — Development Phase 1: jersey collection order

- Changed `src/tasks/room.js`: distinct bat, shoes, keys and jersey pickups are tracked in a Set; duplicate pickups do not increase progress. Taking the jersey returns to room movement, and completion is guarded to fire once after all four pickups.
- Updated `STATUS.md` with the result. Commit: `bac4bcf` (`Fix order-independent room item collection`).
- Checked: `npm run build`, `node --check src/tasks/room.js`, and `git diff --check` passed.
- Not checked: interactive jersey-first and other pickup orders. Browser control host and Windows native pipe were unavailable. This still needs an in-game check.

## 25 December 2026 — Development Phase 2: controller support

- Added `src/gamepad.js`: polls standard/XInput pads each frame and sends the same key events as the keyboard. `src/main.js` calls it; `src/input.js` lets the stick feed `axis()`.
- Left stick (0.15 deadzone for walking, aiming and the pointer; 0.5 for single steps such as lane changes, so the stick springing back is not a step) and D-pad move. A = Space or choose, B = pause, back or skip film (slide in the run), X = answer Sam, Y = run camera, LB/RB = turn room camera, Start = pause.
- Menus, cards, booking and Sam's replies: D-pad or stick moves the highlight, A chooses. Typed lies still need a keyboard. The shoes task gets a pointer moved by the stick. Unplugging the controller in use pauses the game.
- Small flags in `room.js`, `photo.js`, `run.js`, `shoes.js`; help text in `controls.js` and `lang.js`; focus outline and pointer in `style.css`.
- Checked: `npm run build`; simulated controller in headless Chrome finished all six tasks; keyboard and mouse still work. This also covered the missing Phase 1 play check: the room was finished with jersey first and jersey last, moving on once.
- Not checked: a physical controller, LB/RB, sound when the first press is on the controller, Firefox and Safari.

## 25 December 2026 — Development Phase 3: vibration

- Added `src/haptics.js`: `buzz(kind)` vibrates the controller in use, otherwise the phone. Unsupported devices are ignored silently.
- Light: road step, jump, slide. Medium: pickup and chai. Longer: jersey. Strong: traffic, people, obstacles, puddles and undone laces. Short: mission won and start of a film.
- Triggers in `room.js`, `road.js`, `run.js`, `main.js`, `scenes.js`. `gamepad.js` now tells which controller is in use.
- Checked: `npm run build`; every scene replayed with a simulated controller and the calls counted (room: 3 pickups and 1 jersey; run: 17 jumps and slides, one strong pulse per hit). Missing, rejecting and throwing APIs gave no console errors.
- Not checked: how it feels on a real phone or controller.

## 25 December 2026 — Development Phase 4: mobile virtual joystick

- Changed `src/input.js` and `src/style.css`: Room and Road can opt into a Pointer Events joystick. It appears on coarse-pointer viewports up to 760px wide, with `touch-action: none`; Room also has a right-side Search/Take button. The existing arrow buttons remain the desktop fallback.
- Changed `src/tasks/room.js` and `src/tasks/road.js` to use the joystick mode. Road converts analog input to whole steps. Brush and Run keep their existing touch controls.
- Checked: `npm run build`, JavaScript syntax checks, and `git diff --check` passed.
- Not checked: live touch play, runner swipe regression, and desktop visibility. Browser access host and Windows native pipe were unavailable.

## 25 December 2026 — Development Phase 5: Module 2, the Girlfriend module

- Added `src/date.js`, `src/tasks/ready.js`, `flowers.js` and `cobbler.js`: the evening date with Ria, four missions, two phone talks, points and two endings. `run.js` is shared. It starts from the Module 1 ending card or with `?date=1`.
- Supporting changes in `main.js`, `state.js`, `phone.js`, `people.js`, `props.js`, `scenes.js`, `stage.js`, `data.js`, `lang.js`, `controls.js` and `style.css`.
- Fixed while testing: a player could arrive at 7:17 and still be told he was late; Lalit stood in front of Kabir; on a phone the points badge was under the pause button and a flower label was cut off; the taxi was a dark sedan; the cobbler was called "Driver"; the key guide listed "Answer Sam".
- Checked: see Phase 5 in `PHASES.md`.
- Not checked: a real person, a touch phone, a controller, Firefox and Safari. New lines have captions but no voices.

## 25 December 2026 — Development Phase 2: controller check for Module 2

- No code change. A simulated standard controller played Ria's call, all four missions and the ending card.
- Not checked: a physical controller, and Sam's money call with the controller (same phone code as Ria's call).

## 25 December 2026 — GF module Phase 2: Ria texts during the missions

- Added `GF module 2.md`, the phase plan for the Girlfriend module.
- Ria writes during Get ready, the run and Fix the shoe, using Sam's pop-up. No answer in 6 seconds costs 3 points. Changed `data.js`, `main.js`, `state.js`, `date.js`, `controls.js` and `lang.js`.
- Fixed: being late cost one point more than the minutes shown.
- Checks and what is still open: `GF module 2.md`.

## 25 December 2026 — GF module Phase 3: voices, prepared

- Added the 50 evening lines to `src/lines.js`, three speakers and a `--check` option to `scripts/voices.mjs`.
- No audio was made: there is no Sarvam key on this computer. The evening is still silent, with captions.

## 25 December 2026 — GF module Phase 3: voices generated

- Generated 100 new MP3 clips in `public/audio/v` for the 50 evening lines in Hinglish and English; updated `src/voices.json` and `src/voices-en.json`. The check reports 162 of 162 lines voiced in each language, with 0 generation failures.
- Added Ria, Kabir and the cobbler to `CREDITS.md`. `scripts/voices.mjs` now checks for its key and FFmpeg tools before changing manifests, and keeps API error messages out of logs.
- Checked: all 100 new clips are readable mono 24 kHz MP3s, `npm run build` and `git diff --check` pass, and `.env` is ignored by Git.
- Still open: listen to every new line and play the evening to check film timing and voice overlap. Browser control was unavailable for the play check.

## 25 December 2026 — GF module Phase 4: playtest preparation

- Added a two-player results table to `GF module 2.md`. Baseline is 100 available points, 60 needed, and mission limits of 80, 25, 55 and 35 seconds.
- `npm run build` passed. No scoring numbers changed: player results, including one touch-phone run, are still needed before fair tuning can be judged.

## 25 December 2026 — GF module Phase 5: live preparation

- Updated `README.md` with the evening story, date rules, current voice count, controller support and the correct clone URL. Checked `CREDITS.md`; the new speakers are already credited.
- The team reports Phase 4 complete, but its two player results were not provided. No scoring values were changed.
- heuris.live responded with HTTP 200, but the live JavaScript did not contain the date module and a new voice file returned HTTP 404. Deployment and live laptop/phone play checks remain open.
- `npm run build`, the voice manifest check (162 of 162 in each language), and `git diff --check` passed. Browser control was unavailable, so the live game could not be played here.
- The team then asked to hold deployment to heuris.live. No deployment or push was performed.
