# Changes

Record each completed change here with its phase, files and actual checks. The current sequence and acceptance criteria are in `PHASES.md`.

## 25 December 2026 — Development documentation

- Added `CHANGES.md` and updated `PHASES.md` with the four agreed development phases, checks and wait-for-**next** gates. Updated `STATUS.md` to point agents to this sequence.
- Checked: `npm run build` and `git diff --check` passed. No gameplay code changed in this documentation update; interactive play was not rerun.

## 25 December 2026 — Development Phase 1: jersey collection order

- Changed `src/tasks/room.js`: distinct bat, shoes, keys and jersey pickups are tracked in a Set; duplicate pickups do not increase progress. Taking the jersey returns to room movement, and completion is guarded to fire once after all four pickups.
- Updated `STATUS.md` with the result. Commit: `bac4bcf` (`Fix order-independent room item collection`).
- Checked: `npm run build`, `node --check src/tasks/room.js`, and `git diff --check` passed.
- Not checked: interactive jersey-first and other pickup orders. Browser control host and Windows native pipe were unavailable. This still needs an in-game check.

Phases 2–4 have not started. Wait for the user to say **next** before each one.
