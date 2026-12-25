# Status

Update this file after every prompt. Newest entry first.

## Now
- Ria now wears an indigo kurta with a teal dupatta and uses Isha's Suhani voice for all 17 lines per language. Build and manifest checks passed. Checked the cafe ending and inspected standing and seated renders. In-game listening is pending.
- Ria's 34 clips have been retuned using Babe.mp3 as a reference. All 20 cafe lines now have recordings in both languages, with a separate voice for each guest. Build and guest audio checks passed. In-game listening is pending.
- The team's list of 26 December is done (Phases 7 to 12 in `GF module 2.md`): use objects from every side, stronger vibration, new Ria, falling flowers and a slap, The Late Latte, Find Ria.
- Waiting for a real PlayStation controller and Android phone check.
- The team's update list of 25 December is done (Phase 6 in `GF module 2.md`). Next: a person listens to Ria and tries a real Android phone and controller.
- GF module Phase 5 is on hold: the team said not to deploy to heuris.live now. `README.md` covers the evening and `CREDITS.md` is current. The live site still serves an older build, so live laptop/phone play checks remain open.
- The team reports GF module Phase 4 done; the two player results have not yet been supplied for the playtest table.
- `GF module 2.md` is the phase plan for the Girlfriend module. Phases 1 and 2 are done. Phase 3 audio is generated in both languages; listening and evening play checks remain open.
- Module 2, the Girlfriend module (Phase 5 in `PHASES.md`), is playable from start to end. No person has played it yet.
- Current development sequence: Phases 1–3 are done. Phase 4 joystick code is implemented; live touch and desktop play checks remain open because browser control was unavailable. Details are in `PHASES.md` and `CHANGES.md`.
- Playable from start to end on localhost, fully in 3D. Open /progress.html for pictures and shortcuts.
- Next step: a person plays it once, then the AI key, then go live (Prompt 1).
- Waiting for the team: which GitHub repo to use, a Vercel account, the AI key, nothing for sound.

## Done
- Phase 1: playable base.
- Phase 3: typed lies, claims memory, contradiction display, ending roast, written backup. Tested only with no key.
- Phase 4: 3D people, vehicles, places, animated scenes, four different endings.
- Phase 5: sound effects, mute button, 112 spoken lines in Hinglish and in English (Sarvam, male voices), four music loops, street noise.
- Opening film, bathroom dash, auto booking, ride and traffic films. Full-screen game with a phone that pops up.
- New Brush, Room with wardrobe, longer Road and Run. Coloured timer. Camera can be turned by dragging (Room, Road, Run, Photo).

## Not tested
- Module 2 by a real person, on a touch phone or with a physical controller. Its new voices have not been listened to or checked in the evening gameplay.
- Phase 4 joystick on a real touch phone, runner swipe regression, and desktop visibility after this change.
- How the vibrations feel on a real phone or controller. Only the calls were checked. iPhones do not support web vibration.
- A real controller in the hand (only a simulated standard one in Chrome), LB/RB camera turning, and whether sound starts when the very first press is on the controller.
- Real AI replies: the five test lies in Prompt 2, and speed under 3 seconds.
- Nobody has listened to the voices, music or volume yet. Files were only checked for length, loudness and errors.
- A real phone, Firefox and Safari. Only a 390x780 window in Chrome was checked.
- lalit.glb with a real file. FBX is not supported.

## Known problems
- Probably too easy. Tune src/data.js after real people play. The target for a fair liar is 10:50 to 10:58.

## Log
| Time | Who | What changed | Tested |
|---|---|---|---|
| 26 Dec | Codex | Removed Ria's low pitch and bass effect, regenerated her 34 clips, added speaker-only generation | Build; 17 Ria mappings changed per language, other mappings unchanged; FFprobe checked all 34 clips; one clip served at HTTP 200. Browser playback and the supplied video could not be inspected |
| 26 Dec | Claude | Phases 7 to 12 of the Girlfriend module: see the top entry in `CHANGES.md` | Automated Chrome. Find Ria with keyboard, simulated PlayStation controller, mouse and touch; three endings at 1280x720 and 390x780; empty bouquet to slap; retry, pause, skip; start of all six Module 1 missions; `npm run build` |
| 25 Dec | Claude | The team's update list for the evening: see the top entry in `CHANGES.md` | Automated Chrome with real key, mouse and touch events. Getting ready, bouquet and market at 1280x720 and 390x780; flowers to the ending on a simulated controller; both endings; restart, time-out and skip; touch joystick; Module 1 Room start and Run. No page errors except the AI roast, which needs its key. Not tested: real phone, real controller, how the vibration feels, how Ria's voice sounds |
| 25 Dec | Codex | Recorded the team's request to hold deployment to heuris.live | No deployment or push performed |
| 25 Dec | Codex | GF module Phase 5: updated README for the evening; checked credits and live site | `npm run build` and voice manifest check passed. heuris.live returned 200 but served an older script; new voice asset returned 404. Live laptop/phone play not possible yet |
| 25 Dec | Codex | GF module Phase 4 playtest table and baseline audit; no game code changed | `npm run build` passed; real player reports and device check pending |
| 25 Dec | Codex | GF module Phase 3: generated 100 new Sarvam voice clips, added speaker credits and generator preflight checks | `--check`: 162/162 lines in each language, 0 failures. All new clips are mono 24 kHz MP3s; build passed. Listening and evening play check pending because browser control was unavailable |
| 25 Dec | Claude | GF module Phases 1 and 2 pushed to `main`. Phase 3 prepared: 50 lines, three speakers, `--check` in scripts/voices.mjs | `--check` runs without a key; every line spoken in the evening is in the list; `npm run build` passed. No audio made |
| 25 Dec | Claude | GF module Phase 2: Ria texts in three missions, answer or lose 3 points. Late points now match the clock | Automated player in Chrome: answer, tap, ignore, restart, ending card, Sam's pop-up. `npm run build` passed. X on a controller not tried |
| 25 Dec | Claude | Phase 2 check for Module 2: controller. No code change needed | Simulated controller in headless Chrome, in three parts: Ria's call, all four missions, ending card. No page errors. Sam's money call was not reached with the controller |
| 25 Dec | Claude | Phase 5: Module 2, the evening with Ria. Fixed: arriving before 7:30, Kabir hidden, points badge under the pause button, cut-off flower label, wrong cab, wrong key guide | Automated player in Chrome with real key and mouse events: both endings, 1280x720 and 390x780, both languages, timeout, retry, skip, pause. Module 1 Brush and Room start, Run finished. `npm run build` passed |
| 25 Dec | Codex | Phase 4: mobile joystick for Room and Road, action button for Room | Build, syntax and diff checks passed. Browser play check unavailable: browser access host and Windows native pipe did not connect |
| 25 Dec | Claude | Phase 3: vibration for controller and phone (src/haptics.js) | Simulated controller in headless Chrome: all scenes replayed and the vibration calls counted. Unsupported, rejecting and throwing APIs: no console errors |
| 25 Dec | Claude | Phase 2: controller support (src/gamepad.js), with menus, phone and a pointer for the shoes | Simulated controller in headless Chrome: all six tasks finished, booking and films, pause, unplug. Room finished with jersey first and jersey last. Keyboard and mouse checked with and without a controller. No page errors |
| 25 Dec | Codex | Documented the current four-phase development sequence in PHASES.md and created CHANGES.md | `npm run build` and `git diff --check` passed; no gameplay code changed or replayed |
| 25 Dec | Codex | Room pickups tracked by Set; jersey returns to room movement; one-shot completion | `npm run build` passed. Browser play check unavailable: browser control host and Windows native pipe did not connect |
| 22 Dec, 5:02 PM | Claude | English mode: two chat messages that were still in Hinglish, and one voice clip. 80 second demo video in demo/ (not in Git) | Checked all English text for Hinglish words. Video: length, loudness, pictures, speech recognition. Nobody has listened to it |
| 22 Dec, 4:30 PM | Claude | Hinglish or English (text and voices), pause, mission restart, key guide for new players, new bathroom with a real door, cricket film | Real mouse and keys in three overlapping parts (opening, brush, phone reply and Room start in English; Room to booking in Hinglish; bus to the Master ending in English), pause in a task, film, phone and pop-up, restart, Late ending restart. Phone layout only looked at. English voices not listened to |
| 22 Dec, afternoon | Claude | Full 3D rebuild, AI Sam, scenes, sound, docs | Automated: each task won with keyboard or mouse, all four endings, 1280x720 and 390x780 |
| 22 Dec, 3:34 PM | Claude | README, IMPLEMENTATION, PHASES and progress page brought up to date | Real mouse and keys, no shortcuts inside tasks, in three overlapping parts: opening to Room, Room (mouse only) to booking, bus to the Master ending with "Online" refused then cash |
| 22 Dec, 3:20 PM | Claude | Opening film, voices, music, pop-up phone, new Brush, Room, Road, Run, booking, traffic, coloured timer | Real key presses: Brush, Room, Road, Photo, Run. All four endings. 1280x720 and 390x780 |
| 1:25 PM | Claude | Phase 1 finished | Four endings, small screen |
