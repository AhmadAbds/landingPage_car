---
description: Load project memory (CLAUDE.md + JOURNAL.md) before starting work
---

Before doing anything else this session:

1. Read `CLAUDE.md` in full. It defines the project scope, the required 8
   sections + footer, the design system (colors/type/motion), image/video
   sourcing rules, environment constraints, and the three working personas
   (Senior Frontend Developer, C2C Tester, Judge) that govern every change.
2. Read `JOURNAL.md` in full, starting from the newest (top) entry, to learn
   what was already built, what decisions were made and why, and what was
   left as a known limitation or follow-up.
3. Skim the current file tree (`src/components`, `src/data`, `src/hooks`)
   to confirm the codebase actually matches what the journal claims before
   trusting it blindly — if something has clearly changed outside of a
   recorded session, note the discrepancy back into `JOURNAL.md`.
4. Only after 1–3, summarize back to the human in one short paragraph: the
   current state of the project and the most recent open follow-up(s) from
   the journal, then ask what they want to work on — do not re-propose or
   redo work already marked complete in the journal.

Do not start writing or editing code before this context has been loaded.
