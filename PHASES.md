# Larpit: phase checklists

## Current development sequence (agreed 25 December 2026)

The game now has two modules. Phases 1 to 4 finish Module 1. Phase 5 is Module 2.

| Module | Story | Phases | State |
|---|---|---|---|
| 1. Cricket morning | Lalit is late for cricket and lies to Sam | 1 to 4 | Playable, device checks open |
| 2. The Girlfriend module | The same evening, Lalit forgot his date with Ria | 5 | Playable locally; deployment on hold at the team's request |

These phases are the current work plan. The historical hackathon checklist below remains for project background. Work on one phase at a time, keep diffs minimal, run `npm run build` and check the changed gameplay, record results in `CHANGES.md` and `STATUS.md`, then wait for the user to say **next** before starting the following phase. Do not push, deploy or publish without a request.

### Phase 1: Fix jersey / clothing order bug — done

- In `src/tasks/room.js`, track bat, shoes, keys and jersey with a Set so collection is independent of order and duplicate grabs do not increase progress.
- After the jersey is taken, restore room movement. Advance only when all four distinct items are collected, with a one-shot transition guard.
- Check jersey first, duplicate grabs and other pickup orders; confirm the next scene starts once. `npm run build` passed. Play-checked on 25 December with jersey first and jersey last.

**Move on when:** The four-item scene can be completed with jersey first and in other orders without freezing. The user must say **next** before Phase 2 work starts.

### Phase 2: Add gamepad / controller support — done, physical controller check pending

- Add lightweight Gamepad API polling through the existing input handlers. Keep keyboard and mouse behavior.
- Map left stick with about 0.15 deadzone and D-pad to movement, lane changes and navigation. Map A/Cross to the scene's primary action and B/Circle to back, pause or crouch as appropriate.
- Handle connection and disconnection, and keep runner controls intact. Check a standard/XInput pad in room and runner scenes, plus keyboard and mouse regression.

Module 2 checked on 25 December with a simulated controller only: Ria's call and replies, shirt, iron, perfume, flowers, run, cobbler and ending card. No code change was needed.

**Move on when:** Controller movement and actions work in the relevant scenes without changing keyboard and mouse controls, the build passes, and the user says **next**.

### Phase 3: Add haptics / vibration — done, real device check pending

- Add a small helper for guarded `navigator.vibrate(...)` and `gamepad.vibrationActuator.playEffect('dual-rumble', ...)` calls.
- Use light pulses for pickup, jersey equip, lane switch and jump; stronger pulses for hits; a short pulse for scene transitions.
- Check supported devices and unsupported browsers. Unsupported APIs must fail silently without console errors.

**Move on when:** The triggers work where supported, unsupported devices stay error-free, the build passes, and the user says **next**.

### Phase 4: Add mobile virtual joystick — implemented, device check pending

- Show a bottom-left Pointer Events joystick only for touch/mobile navigation scenes; use `touch-action: none`. Replace the mobile arrow buttons there, while keeping desktop controls.
- Add a bottom-right grab/action button where needed. Keep the runner's existing swipe controls where they fit better.
- Check navigation and action on a touch phone, runner swipes, and desktop keyboard/mouse. Confirm the joystick does not appear on desktop or laptops.

Build and source checks passed on 25 December. Browser control was unavailable, so touch phone and desktop play checks remain open.

**Done when:** Mobile navigation works without page scrolling or desktop control changes, and the build passes.

## Module 2: the Girlfriend module

### Phase 5: The date with Ria — playable locally, live deployment on hold

Its own phase plan is in [GF module 2.md](<GF module 2.md>).

**Story.** After the match, Lalit and Sam are back at the Chai Club. Ria calls: their date is at 7:30 and he forgot. He has half an hour to get ready, buy flowers and reach the cafe. His sole comes off on the way, so he is always a little late. Whether she is still waiting depends on how well he did everything else.

**How to reach it.** Finish Module 1 with any ending except Late, then choose "That evening… ›".

| Step | What the player does | Most points |
|---|---|---|
| 1. Ria's call | Pick a reply. She says what she wants: navy shirt, sunflowers, no red roses | 10 |
| 2. Get ready | Run freely around the room: wash the face (5), comb the hair (5), search for the navy shirt (5). Iron and perfume are below | 15 |
| | Iron 12 creases without standing still | 10 |
| | Hold and release the perfume in the green | 10 |
| 3. Bouquet | Build it by hand: six stems into the paper, then wind the ribbon. Sunflowers are right, red roses and plastic lose points | 15 |
| 4. Story for Sam | The wallet is in his other trousers. Get ₹500 without mentioning the date | 10 |
| 5. The market | Walk anywhere through the crowd and keep the flowers safe. Space makes people step aside. The sole comes off at the end | 10 |
| 6. Fix the shoe | Hammer five nails when the needle is in the green | 10 |
| 7. Find Ria | Ask at the tables of The Late Latte until the menu comes down and it is her. The barista has a clue | 10 |

**Rules** (all in `DATE` in `src/data.js`)

- 100 points at most. Lose 1 for each minute after 7:30, 15 at most.
- 60 or more: **Date Saved**, Ria is still there. Below 60: **Table for Two. Not You.**, Kabir came on time. If every flower fell out in the market: **Empty Bouquet. Full Slap.**, whatever the points say.
- One game minute is 5 seconds. The cobbler takes 6 minutes, or longer for a fast player, so nobody arrives before 7:31.
- A points badge replaces Sam's suspicion. Ria writes in three missions: no answer in 6 seconds costs 3 points. Sam does not write.
- Out of time: the mission restarts with the same clock and points, or the player skips it, loses 1 minute and gets no points for it.

**Files.** `src/date.js` (order of play, films, endings), `src/cafe.js` (the cafe and its guests), `src/tasks/ready.js`, `flowers.js`, `market.js`, `cobbler.js` and `find.js`.

**Test shortcuts.** `?date=1` whole evening, `2` getting ready, `3` flowers, `4` the market, `5` the cafe, `?date=win`, `?date=lose` or `?date=slap` for an ending.

**Checked on 25 December, automated player in Chrome**

- [x] Whole evening, good player on 1280x720 in Hinglish, and bad player on 390x780 in English: both endings
- [x] Time runs out, try again, skip, pause, "Try the date again"
- [x] Module 1 leads into the evening, and its Run task still works
- [x] All four missions, Ria's call and the ending card with a simulated controller
- [x] `npm run build` passes, no page errors

**Still open**

- [x] Voices for the new lines generated in both languages. Listening and evening play check remain open; the voice lines and speakers are in `src/lines.js` and `scripts/voices.mjs`.
- [ ] A real person plays it. Is 60 points fair? Did they remember the sunflowers?
- [ ] A real touch phone and a real controller

**Move on when:** Two people finish the evening without help, at least one of them sees each ending, and the user says **next**.

## Historical hackathon phases

Deadline: 6:00 PM IST, 22 December 2026. Submit at 5:30 PM. Do not start a phase until the one before it is clear, except Phase 5, which runs beside Phase 4 once Prompt 5 is done.

Current state of each phase: STATUS.md. The look is fully 3D, made in code, so Phase 4 no longer needs model files.

Files go in public/models/ and public/audio/. Never paste an AI key in chat or code.

## Phase 1: playable base

Time: Done | Prompts: None

### Inputs you give

- [ ] Play the game once, start to end
- [ ] Tell the team what was confusing or boring, and your arrival time

### Clear before you start

- [ ] The story, the six tasks and the four endings are agreed

### Output

- [ ] A rough game that runs on your laptop
- [ ] Box Lalit, Sam's phone, written lies, the truth option, four endings

### Test

- [ ] Already tested by an automated player: all four endings, and a phone-size screen
- [ ] Still to test: a real person plays it without help

**Move on when:** One of you has reached an ending, and the team agrees on the story.

## Phase 2: go live

Time: 1:55 to 2:15 | Prompts: 1

### Inputs you give

- [ ] New, empty, public GitHub repo
- [ ] Vercel account, signed in with GitHub
- [ ] Domain code from Discord (can come later)

### Clear before you start

- [ ] The game runs with npm run dev
- [ ] Everyone is registered on Devpost and in the Discord, 3 people at most
- [ ] You know whose GitHub and Vercel accounts you are using

### Output

- [ ] A public link anyone can open
- [ ] A public repo with your first commit
- [ ] README.md and /api/health

### Test

- [ ] Open the link in a private window and on a phone
- [ ] Play up to task 2 on the live link
- [ ] /api/health shows ok: true
- [ ] The repo has no keys, no node_modules folder, and opens when you are signed out

**Move on when:** The live link plays the same as your laptop, and a new push updates it.

## Phase 3: AI Sam

Time: 2:15 to 3:00 | Prompts: 2, 3

### Inputs you give

- [ ] Your choice of AI: Claude Haiku 5.5 or Gemini 3.8 Flash
- [ ] The AI key, added in Vercel and in .env.local on your laptop
- [ ] 10 real excuses your group uses, and how Sam replies to them

### Clear before you start

- [ ] Phase 2 is live
- [ ] The AI account has credit or free quota
- [ ] Everyone understands perfect, risky, critical and truth

### Output

- [ ] Players can type any lie
- [ ] Sam remembers claims and catches contradictions
- [ ] Backup replies for when the AI fails
- [ ] A personal roast on the ending card

### Test

- [ ] The five test lies in Prompt 2 give the right verdict
- [ ] Type a lie, contradict it two tasks later: Sam quotes the first one
- [ ] Remove the key: the game still finishes and shows no error
- [ ] Replies take under 3 seconds and the clock is paused
- [ ] Typing does not move Lalit
- [ ] Search the repo and the browser's network tab: the key is not there

**Move on when:** Sam catches a contradiction on the live link, not only on your laptop.

## Phase 4: character and look

Time: 3:00 to 4:00 | Prompts: 4, 5, 6

### Inputs you give

- [ ] Lalit's model: lalit.glb, or the Mixamo FBX files
- [ ] At least idle, run, jump and fall clips
- [ ] Reference screenshots: style, room, road, ground
- [ ] Where each model came from, for CREDITS.md

### Clear before you start

- [ ] Phase 3 works and is committed
- [ ] You are allowed to use the model
- [ ] All files come from the same source and are under about 10 MB in total
- [ ] File names are lower case and match the animation guide

### Output

- [ ] Your Lalit in every scene and task
- [ ] Animated wake-up, bus, auto, traffic jam and endings
- [ ] Recognisable room, road and street

### Test

- [ ] Tasks 1, 4 and 6: he brushes, runs, jumps and falls correctly
- [ ] Feet on the floor, faces the right way, no sliding, no T-pose
- [ ] Rename the model file: the box Lalit comes back
- [ ] Every scene can be skipped
- [ ] It stays smooth, and loads quickly on mobile data

**Move on when:** A full game looks right on a laptop and a phone. At 3:20, if the model does not work, keep the box Lalit.

## Phase 5: sound

Time: 3:40 to 4:00 | Prompts: 7

### Inputs you give

- [x] Voices: done, 107 Sarvam clips in public/audio/v
- [ ] Final jokes and dialogue for src/data.js

### Clear before you start

- [ ] Whoever plays Sam agrees to be in a public game
- [ ] Prompts 3 and 5 are finished, because they change the same file

### Output

- [ ] Sound effects, Sam's voice and a mute button
- [ ] Final dialogue in your group's own words

### Test

- [ ] Sound starts after "Wake up" is pressed
- [ ] Mute works, and stays muted after Play again
- [ ] Two voices never overlap
- [ ] It works with the audio folder empty
- [ ] Someone outside your group understands every line

**Move on when:** The game is fun with sound, and still clear when muted.

## Phase 6: playtest

Time: 4:00 to 4:45 | Prompts: 8

### Inputs you give

- [ ] Four people who have not played it
- [ ] Their arrival time, ending, where they got stuck, and what made them laugh

### Clear before you start

- [ ] Phases 2 to 5 are on the live link
- [ ] All known crashes are fixed
- [ ] You agree: no new features after 4:30

### Output

- [ ] The three worst problems fixed
- [ ] Final difficulty numbers

### Test

- [ ] Watch silently. Do not explain anything
- [ ] A fair liar arrives between 10:50 and 10:58
- [ ] A bad liar who never tells the truth is usually late
- [ ] All four endings work again after the changes
- [ ] Chrome, one other browser and one phone

**Move on when:** Two people finish without help, and the final version is live by 4:45.

## Phase 7: submit

Time: 4:45 to 5:30 | Prompts: 9

### Inputs you give

- [ ] A 60 to 90 second video, uploaded and public
- [ ] Devpost details and every teammate added

### Clear before you start

- [ ] The live version is final. Nobody pushes changes now
- [ ] You know if you must join the 5:00 PM Discord demos
- [ ] You have a list of all assets and where they came from

### Output

- [ ] Devpost submission with live link, repo, video, two sentences and AI write-up
- [ ] Final README.md and CREDITS.md

### Test

- [ ] Open the game, repo and video in a private window
- [ ] The video shows a typed lie being caught, then the truth option
- [ ] The write-up only claims what the game really does
- [ ] All teammates appear on the Devpost page

**Move on when:** Devpost says submitted by 5:30 PM. Take a screenshot of it.
