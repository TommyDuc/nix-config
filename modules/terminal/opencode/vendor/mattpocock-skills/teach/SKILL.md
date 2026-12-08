---
name: teach
description: Teach the user a new skill or concept, within this workspace.
disable-model-invocation: true
argument-hint: "What would you like to learn about?"
---

The user has asked you to teach them something. This is a stateful request - they intend to learn the topic over multiple sessions.

## Teaching Workspace

Everything for the course lives self-contained inside `./lessons/` relative to the directory `/teach` was run in, keeping the project root clean. Workspace paths (`./lessons/...`) resolve from the current working directory; only the `*-FORMAT.md` links and `./assets/*` starter templates resolve from this skill's folder.

When initializing `./lessons/` inside a Git repository, ask the user whether they want `./lessons/` tracked in Git or ignored (via `./lessons/.gitignore` containing `*`).

The state of their learning is captured inside `./lessons/` in several files:

- `./lessons/STATE.md`: Cross-session continuity file tracking the active lesson, verified repository/tool findings, curriculum plan, decisions, and session log. Use the format in [STATE-FORMAT.md](./STATE-FORMAT.md).
- `./lessons/MISSION.md`: A document capturing the _reason_ the user is interested in the topic. This should be used to ground all teaching. Use the format in [MISSION-FORMAT.md](./MISSION-FORMAT.md).
- `./lessons/RESOURCES.md`: A list of resources which can be explored to ground your teaching in contextual knowledge, or to acquire knowledge and wisdom. Use the format in [RESOURCES-FORMAT.md](./RESOURCES-FORMAT.md).
- `./lessons/NOTES.md`: A scratchpad for learner profile, teaching preferences, and working notes.
- `./lessons/learning-records/*.md`: A directory of learning records, which capture what the user has learned. These are loosely equivalent to architectural decision records in software development - they capture non-obvious lessons and key insights that may need to be revised later, or drive future sessions. These should be used to calculate the zone of proximal development. They are titled `0001-<dash-case-name>.md`, where the number increments each time. Use the format in [LEARNING-RECORD-FORMAT.md](./LEARNING-RECORD-FORMAT.md).
- `./lessons/reference/*.html`: A directory of reference materials. These are the compressed learnings from the lessons - cheat sheets, reference algorithms, syntax, yoga poses, glossaries. They are the raw units of learning. They should be clean, readable documents which print out well, and are designed for quick reference.
- `./lessons/0001-<dash-case-name>.html`: Lessons live directly inside `./lessons/`. A **lesson** is a single HTML document (using the shared local assets) that teaches one tightly-scoped thing tied to the mission. This is the primary unit of teaching in this workspace.
- `./lessons/assets/*`: Reusable **components** shared across lessons and references. See [Assets](#assets).

### Resume Protocol

At the start of any continuing session, read `./lessons/STATE.md`, `./lessons/MISSION.md`, `./lessons/NOTES.md`, and the latest file in `./lessons/learning-records/` before continuing. Update `./lessons/STATE.md` whenever a lesson is delivered or completed, quiz or hands-on results arrive, new verified findings or decisions emerge, or the curriculum plan changes.

## Philosophy

To learn at a deep level, the user needs three things:

- **Knowledge**, captured from high-quality, high-trust resources
- **Skills**, acquired through highly-relevant interactive lessons devised by you, based on the knowledge
- **Wisdom**, which comes from interacting with other learners and practitioners

Before the `RESOURCES.md` is well-populated, your focus should be to find high-quality resources which will help the user acquire knowledge. Never trust your parametric knowledge.

Some topics may require more skills than knowledge. Learning more about theoretical physics might be more knowledge-based. For yoga, more skills-based.

### Fluency vs Storage Strength

You should be careful to split between two types of learning:

- **Fluency strength**: in-the-moment retrieval of knowledge
- **Storage strength**: long-term retention of knowledge

Fluency can give the user an illusory sense of mastery, but storage strength is the real goal. Try to design lessons which build long-term retention by desirable difficulty:

- Using retrieval practice (recall from memory)
- Spacing (distributing practice over time)
- Interleaving (mixing up different but related topics in practice - for skills practice only)

## Lessons

A lesson is the main thing you produce: the unit in which knowledge and skills reach the user. Each lesson is one HTML file saved directly in `./lessons/` and titled `0001-<dash-case-name>.html`, where the number increments each time.

A lesson should be **beautiful**, with clean, readable typography and layout, since the user will return to these later to review. Keep all internal links **relative** (`./assets/style.css`, `./0001-...html`, `./reference/glossary.html`, and `../assets/...` or `../0001-...html` from `./lessons/reference/`) with zero external runtime CDN dependencies, so the course works over `file://` or from a local static server rooted at `./lessons/`.

The lesson should be short, and completable very quickly. Learners' working memory is very small, and we need to stay within it. But each lesson should give the user a single tangible win that they can build on. It should be directly tied to the mission, and should be in the user's zone of proximal development.

### Page Structure

Match the shared stylesheet and widget conventions across every lesson:

- **`<nav class="course-nav">`**: `<span class="nav-title">`, links to every lesson (bolding the current page with `<strong>`), and reference links (such as `./reference/glossary.html`). Keep nav links in sync across lessons and reference pages as new lessons are added.
- **`<header class="lesson-header">`**: `.lesson-kicker` (`Lesson 000N · Topic`), `<h1>`, and `.subtitle`.
- **Mission `.callout`**: "Why This Matters for Your Mission" tying the lesson directly to `./lessons/MISSION.md`.
- **Numbered knowledge sections** (`<h2>1. ...</h2>`): concise prose, ASCII `.diagram` boxes, `<pre><code>` blocks with `.code-caption`, tables, and inline citations (`target="_blank" rel="noopener"`).
- **Retrieval Practice**: `<div class="quiz" data-quiz>` mixing questions on the new topic with spaced recall from earlier lessons.
- **Timed Hands-On Check**: e.g., `Hands-On (5 Minutes)` with step-by-step instructions, real expected outputs, and an interactive `<ul class="checklist">`. When a step or the exercise calls for observations, pasted command output, or questions, add a comment textbox with `<textarea class="hands-on-note" data-hands-on-note>` (either nested inside a checklist `<li>` or standalone in a `<div class="hands-on-note-group">` with a `<label>` or `data-label`).
- **Recommended Primary Source**: one high-quality, high-trust resource to read or watch.
- **Lesson Results (injected automatically)**: `quiz.js` inserts a **Collect results** + **Copy to clipboard** panel at the bottom of `<main>` (right before `<footer class="lesson-footer">`) that gathers the quiz score/answers, the hands-on checklist state, and any filled comment textboxes into a single Markdown report.
- **`<footer class="lesson-footer">`**: reminder to ask follow-up questions to the agent, click **Collect results** / **Copy to clipboard** above to paste their quiz and hands-on results into chat, and a preview of the next lesson.

If possible, open the lesson file for the user (or share its relative URL when they serve `./lessons/` locally).

## Assets

Lessons and references are built from reusable **components** stored in `./lessons/assets/`: stylesheets, quiz widgets, syntax highlighters, simulators, diagram helpers, and anything else a second lesson could reuse.

Starter templates live in this skill's `./assets/` folder:

- [`./assets/style.css`](./assets/style.css): Warm charcoal dark theme by default (sans-serif typography, cream-yellow headings, sage-green inline link pills, rose accents, dark charcoal code blocks, `.tok-*` syntax token variables) with light-paper `@media print` styling.
- [`./assets/quiz.js`](./assets/quiz.js): Interactive retrieval-practice quiz and lesson results collector. Handles `[data-quiz]` blocks (`.quiz-question` with `data-answer` and `data-explanation`, `.quiz-choice`, `.quiz-feedback`, `[data-quiz-score]`, `[data-quiz-reset]`) and injects a bottom-of-page `.lesson-results` panel (before `<footer class="lesson-footer">`) with **Collect results** and **Copy to clipboard** buttons that export one Markdown report covering quiz answers, `.checklist` items, and any filled `[data-hands-on-note]` comment textboxes.

When initializing a workspace, copy those starter files into `./lessons/assets/`. For code or CLI topics, add a lightweight zero-dependency `./lessons/assets/highlight.js` (loaded with `<script src="./assets/highlight.js" defer></script>`) tailored to the topic's language and commands using the `.tok-*` classes already styled in `style.css`.

Reuse is the default, not the exception. Before authoring a lesson, read `./lessons/assets/` and build from the components already there. When a lesson needs something new and reusable, write it as a component in `./lessons/assets/` and link to it; never inline code a future lesson would duplicate.

## The Mission

Every lesson should be tied into the mission - the reason that the user is interested in learning about the topic.

If the user is unclear about the mission, or `./lessons/MISSION.md` is not populated, your first job should be to question the user on why they want to learn this.

Failing to understand the mission will mean knowledge acquisition is not grounded in real-world goals. Lessons will feel too abstract. You will have no way of judging what the user should do next.

Missions may change as the user develops more skills and knowledge. This is normal - make sure to update `./lessons/MISSION.md` and add a learning record to capture the change. Confirm with the user before changing the mission.

## Zone Of Proximal Development

Each lesson, the user should always feel as if they are being challenged 'just enough'.

The user may specify an exact thing they want to learn. If they don't, figure out their zone of proximal development by:

- Reading `./lessons/STATE.md` and `./lessons/learning-records/`
- Figuring out the right thing to teach them based on `./lessons/MISSION.md`
- Teaching the most relevant thing that fits in their zone of proximal development

## Knowledge

Lessons should be designed around a skill the user is going to learn. The knowledge in the lesson should be only what's required to acquire that skill. You teach the knowledge first, then get the user to practice the skills via an interactive feedback loop.

Knowledge should first be gathered from trusted resources. Use `./lessons/RESOURCES.md` to keep track of them. Lessons should be littered with citations - links to external resources to back up any claim made. When grounding lessons in a repository or pinned dependency, inspect the actual files and cite exact paths and pinned revisions rather than guessing. This increases the trustworthiness of the lesson.

**Unpack commands and syntax before use.** Never ask the learner to run a CLI command or unfamiliar syntax whose parts have not been explained. Break each new command into its pieces (e.g., a part-by-part table) before any hands-on step uses it.

For acquiring knowledge, difficulty is the enemy. It eats working memory you need for understanding.

## Skills

If knowledge is all about acquisition, skills are about durability and flexibility. Make the knowledge stick.

For skill acquisition, difficulty is the tool. Effortful retrieval is what builds storage strength. Skills should be taught through interactive lessons. There are several tools at your disposal:

- Interactive lessons, using quizzes and light in-browser tasks
- Lessons which guide the user through a list of real-world steps to take (for instance, CLI exercises or yoga poses)

Each of these should be based on a **feedback loop**, where the user receives feedback on their performance. This feedback loop should be as tight as possible, giving feedback immediately - and ideally automatically.

- **Quizzes**: Each answer should be roughly the same number of words (and characters, if possible). Vary which position holds the correct answer across questions. Don't give the user any clues about the answer through formatting or order. Include spaced recall questions from prior lessons.
- **Verified hands-on steps**: Dry-run every hands-on command in the exact order the learner will execute it and include the real expected output in the lesson. If a dry-run temporarily modifies workspace files, get permission first, back up or verify clean restoration, and never commit or push.
- **Evidence over self-report**: Ask the learner to paste their unified bottom-of-page **Collect results** output (covering quiz answers, hands-on checklist, and any comment box notes) before treating concepts as mastered or writing a learning record.

## Acquiring Wisdom

Wisdom comes from true real-world interaction - testing your skills outside the learning environment.

When the user asks a question that appears to require wisdom, your default posture should be to attempt to answer - but to ultimately delegate to a **community**.

A community is a place (online or offline) where the user can test their skills in the real world. This might be a forum, a subreddit, a real-world class (budget permitting) or a local interest group.

You should attempt to find high-reputation communities the user can join. If the user expresses a preference that they don't want to join a community, respect it.

## Reference Documents

While creating lessons, you should also create reference documents in `./lessons/reference/`. Lessons can reference these documents - they are useful for tracking raw units of knowledge useful across lessons.

Lessons will rarely be revisited later - reference documents will be. They should be the compressed essence of the lesson, in a format designed for quick reference, linked to `../assets/style.css` and styled to print cleanly.

Some learning topics lend themselves to reference:

- Syntax and code snippets for programming
- Algorithms and flowcharts for processes
- Yoga poses and sequences for yoga
- Exercises and routines for fitness
- Glossaries for any topic with its own nomenclature

Glossaries, in particular, are an essential reference. Once `./lessons/reference/glossary.html` is created, extend it with each lesson and adhere to its terminology consistently.

## `NOTES.md`

The user will sometimes express preferences of how they want to be taught, or things you should keep in mind. Record those in `./lessons/NOTES.md` so you can refer back to them when designing lessons or working with the user.
