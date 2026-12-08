# STATE.md Format

`STATE.md` lives at `./lessons/STATE.md`. It is the cross-session continuity log for the teaching workspace: what is active right now, what has been verified against the real environment/codebase, what the curriculum plan is, and what happened in prior sessions.

## Template

```md
# Learning State — {Course / Topic}

> **Resume Protocol (for any new session):** Read this file alongside `lessons/MISSION.md`, `lessons/NOTES.md`, and the latest file in `lessons/learning-records/` before continuing. Update this file whenever a lesson is completed, a new question/clarification arises, or the plan changes.

## Current State of Learning

- **Active Lesson**: `lessons/000N-<slug>.html` (*{Title}*)
- **Status**: {Delivered YYYY-MM-DD; awaiting quiz results and hands-on output — or Completed}
- **Next ZPD Target**: `000{N+1}` — {topic and any prior concepts to re-check for retention}
- **Learning Records**:
  - `lessons/learning-records/0001-<slug>.md`

## Verified Findings

{Concrete facts checked against the repository, docs, or tools so future sessions do not guess or re-discover them. Include pinned versions/revisions, dry-run outcomes, open notes for upcoming lessons, and environment notes such as a local static server or harmless CLI warnings.}

## Curriculum Plan

| # | Topic | Status | File |
| :- | :---- | :----- | :--- |
| 0001 | {Topic} | Done (score: X/Y) | `lessons/0001-<slug>.html` |
| 0002 | {Topic} | Delivered, awaiting results | `lessons/0002-<slug>.html` |
| 0003 | {Topic} | Planned | — |

## Questions Asked & Decisions Recorded

1. **{Topic/Preference}**: {Concrete decision recorded so future sessions respect it.}

## Workspace Artifacts

- `lessons/MISSION.md`, `lessons/RESOURCES.md`, `lessons/NOTES.md`, `lessons/STATE.md`
- `lessons/assets/style.css`, `lessons/assets/quiz.js`{, `lessons/assets/highlight.js`}
- `lessons/reference/glossary.html`
- `lessons/learning-records/...`
- `lessons/0001-<slug>.html`

## Session Log

- **YYYY-MM-DD (Session N)**:
  - {Key actions taken, dry-runs verified, lessons authored, decisions made.}
  - **Pending next**: {Exact next action for the next session.}
```

## Rules

- **Read first on every returning session.** Follow the resume protocol before proposing or authoring the next lesson.
- **Update continuously.** Update `STATE.md` when a lesson is delivered, when quiz/hands-on results arrive, when a dry-run uncovers a quirk, or when the curriculum shifts.
- **Separate evidence from self-report.** Record actual quiz scores and observed hands-on results; if the learner only gave a general impression, mark it as self-reported so the next lesson re-checks retention.
- **Keep findings factual.** Only put things you actually inspected or ran under `## Verified Findings`; note anything left unchecked as an open note for the relevant future lesson.
