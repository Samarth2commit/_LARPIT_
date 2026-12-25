# GF module 2: the evening with Ria

The phase plan for the Girlfriend module. Rules, points and files: Phase 5 in [PHASES.md](PHASES.md). Do one phase at a time, and wait for **next** before starting another.

| Phase | Goal | State |
|---|---|---|
| 1 | The whole evening is playable | Done |
| 2 | Ria texts during the missions | Done, real phone and controller check pending |
| 3 | Voices | Audio generated in both languages; listening and evening play check pending |
| 4 | Real players and fair numbers | Team reports done; results not yet recorded here |
| 5 | Go live | On hold: the team said not to deploy to heuris.live now |

## Phase 1: the whole evening is playable

- [x] Films, Ria's call, four missions, Sam's money call, points, two endings
- [x] Hinglish and English, desktop and phone size, simulated controller

## Phase 2: Ria texts during the missions

After her first call Ria was silent until the cafe. Now she writes three times, and he has to answer while his hands are busy.

| Mission | Ria | Lalit |
|---|---|---|
| Get ready | Shirt mil gayi? Navy wali! | Haan haan, pehen li! |
| The run | Main nikal gayi. Tum kahan ho? | Raste mein hoon! |
| Fix the shoe | Main cafe mein hoon. Akeli. | Bas 5 minutes! |

- Answer with R, X on a controller, or a tap, within 6 seconds. The game never stops.
- No answer costs 3 points (`DATE.ignore` in `src/data.js`), shown on the ending card.
- The bouquet has no message: it is short, and remembering the sunflowers is the test.
- Finishing a mission before answering costs nothing.
- Restarting a mission also gives back the points lost in it.
- Fixed on the way: the ending card took one point too many for being late.

Checked on 25 December with an automated player in Chrome:

- [x] Get ready (390x780) and the run (1280x720): answer with R, answer with a tap, ignore, restart
- [x] Fix the shoe (390x780): message shown and ignored, both losses on the ending card
- [x] Sam's pop-up in Module 1: answer and ignore work as before
- [x] `npm run build` passes, no page errors
- [ ] Answering with X on a controller, and a tap on a real phone

**Move on when:** answering, ignoring and restarting all work on desktop and phone size, Sam's pop-ups in Module 1 are unchanged, and the user says **next**.

## Phase 3: voices

- [x] All 50 silent lines are in `src/lines.js`
- [x] Speakers in `scripts/voices.mjs`: Ria is priya, Kabir is aditya, the cobbler is anand. Chosen by name only, nobody has heard them
- [x] `node scripts/voices.mjs --check` lists the lines that are still silent. It needs no key
- [x] Input: `SARVAM_API_KEY=...` in local `.env` (never in chat or Git). Sarvam credit used for 100 clips, 50 in each language
- [x] Run `node --env-file=.env scripts/voices.mjs`, then the check again: 162 of 162 lines voiced in each language, 0 failures
- [x] Add the three new speakers to `CREDITS.md`
- [x] All 100 new files are readable mono 24 kHz MP3s; `npm run build` passes
- [ ] Play the evening again: the films follow the length of the voices
- [ ] Listen to every line in both languages

**Move on when:** no line in the evening is silent, and two voices never overlap. Until then the captions carry the story.

## Phase 4: real players and fair numbers

- [ ] Two people play without help, one on a touch phone. Try a real controller
- [ ] Note their points, arrival time, flowers, and where they got stuck
- [ ] Tune only `DATE` and `DATE_TASKS` in `src/data.js`

| Player | Device | Points | Arrival | Flowers | Ending | Stuck or confused at |
|---|---|---:|---|---|---|---|
| 1 |  |  |  |  |  |  |
| 2 |  |  |  |  |  |  |

Baseline before player feedback: 100 points available, 60 needed for Date Saved; task limits are 80, 25, 55 and 35 seconds. Build passed. No numbers have been tuned yet.

**Move on when:** a careful player usually gets Date Saved, and a careless one usually does not.

## Phase 5: go live

- [x] Merged into `main` and pushed to GitHub on 25 December (Phases 1 and 2)
- [ ] heuris.live shows the new version
- [ ] Play the evening once on the live site, on a laptop and a phone
- [x] Add the evening to `README.md` and check `CREDITS.md`

On 25 December, heuris.live returned HTTP 200, but its JavaScript did not contain the date module and a new voice clip returned HTTP 404. The team said not to deploy to heuris.live now. The team reports Phase 4 finished; its two player results have not been supplied for the table above.

**Done when:** the live site plays the same as localhost.
