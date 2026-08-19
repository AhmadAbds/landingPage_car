---
description: Persist everything completed or decided this session into JOURNAL.md / CLAUDE.md
---

Before ending this session:

1. Review the full conversation and diff of changes made since the last
   `/start-session` (or since the last journal entry, if unsure).
2. Append a new dated entry to the **top** of the "entries" list in
   `JOURNAL.md` (newest-first), covering:
   - What was completed (files added/changed, sections touched).
   - Why — the reasoning or the human's request behind it.
   - Any new known limitation, TODO, or follow-up for the next session.
   - Anything that was tried and reverted or rejected, and why — so it is
     not silently retried later.
3. If anything completed this session changes a **standing rule** rather
   than a one-off event — e.g. a new required section, a changed color
   token, a new dependency, a changed environment constraint — update the
   relevant section of `CLAUDE.md` directly, not just the journal. The
   journal is a history log; `CLAUDE.md` is the current source of truth and
   must stay accurate on its own, without needing the journal to reconcile
   it.
4. Confirm nothing discussed with the human was left unwritten: if the
   chat contains a decision, a fact, or a completed task that is not yet in
   `JOURNAL.md` or `CLAUDE.md`, write it now before ending — the next
   session will have no access to this conversation, only these files.
5. Do not delete or rewrite past journal entries to "clean up" — append
   only. If something earlier turned out to be wrong, add a new entry that
   corrects it and says so explicitly, rather than editing history.
