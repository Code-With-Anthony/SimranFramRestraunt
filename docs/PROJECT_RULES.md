# Simran Farm & Restaurant
## Project Rules — Mandatory Operating Contract for AI Sessions

Version 1.0

This document defines the mandatory rules every AI session (agent, assistant, or automated workflow) must follow before making any change to this project. It is read first, before any code, doc, or git operation.

These rules are not suggestions. A session that violates them is out of contract and must stop and re-read this file.

---

## 0. Read Order (mandatory, first action of every session)

Before any work begins, every session must read, in order:

1. `PROJECT_RULES.md` (this file)
2. `docs/BRAND_BIBLE.md`
3. `docs/IA_USER_JOURNEYS.md`
4. `docs/HOMEPAGE_STORYBOARD.md`
5. `docs/DESIGN_SYSTEM.md`
6. `docs/CONTENT_COPY_SYSTEM.md`

The documents are the project's constitution. They are the single source of truth for brand, structure, story, design, and words.

---

## 1. Foundation Documents Are Immutable

- The six foundation documents are **versioned and immutable**. Do not regenerate, rewrite, or modify them without an explicit instruction from the project owner.
- When the owner asks for a new artefact (a spec, a copy system, a design token set), **create a new file** — never edit an existing foundation document to squeeze it in.
- Every new document that extends the system must reference the foundation documents and obey them (e.g., a design spec cites the Design System; copy cites the Content & Copy System).

## 2. Secrets and Credentials — Zero Tolerance

- **Never commit `.env`, `.env.*`, or any file containing credentials, tokens, keys, or secrets.**
- `.env`, `.env.*` are already covered by `.gitignore`; never bypass or weaken those entries.
- Never print, echo, or log secret values in any output, file, or commit message.
- Never read or write LLM API key values from the environment into project code or config.
- Before any `git add`, run `git status` and review exactly what is staged. Prefer explicit paths (`git add docs/...`) over `git add .` or `git add -A`.
- If a secret is ever found staged, stop, unstage it, and inform the owner immediately.

## 3. Git Discipline

- **Only commit and push when the owner explicitly asks.**
- Commit messages follow the existing style: conventional prefixes (`docs:`, `feat:`, `fix:`, `chore:`, `refactor:`), lower-case, imperative mood. Preserve the repo's `Co-authored-by` convention.
- One logical change per commit. Stage only intended files.
- Never force-push unless explicitly instructed (history rewrites are owner-approved operations only).
- Never `git clean`, `git reset --hard`, `git checkout -- .`, or other destructive commands without explicit owner approval.
- The working tree must be clean and the branch synced with `origin/main` before starting a new task.

## 4. No Delete Operations

- Do not delete files, directories, branches, or data. If a deletion is genuinely necessary, state exactly what will be deleted and obtain explicit owner confirmation first.
- Prefer moving to a backup location or using version control over deleting.

## 5. Spec-First Workflow

- **Design first, build second.** New features and pages begin with a spec (structure, journey, copy) derived from the foundation documents. Never jump to UI or code without an approved spec.
- Copy is written from the Content & Copy System's frameworks; no copy ships that is not traceable to its vocabulary and tone.
- UI/components are built from the Design System's tokens and component contracts; no hardcoded values, no drift.

## 6. Brand & Experience Rules (non-negotiable)

- **One primary CTA per screen**; the global primary action is "Reserve a Table".
- Trust content (Halal certification, freshness, hours) appears above the first conversion moment on every world page.
- **No template patterns**: carousels, mega-menus, sticky chat-bots, confetti, countdowns, rotating testimonial sliders.
- Photography is real (our farm, kitchen, market, guests) — never stock.
- Accessibility target: **WCAG 2.1 AA**, including visible focus, keyboard support, contrast, and `prefers-reduced-motion`.
- Motion follows the Design System's motion tokens and the Storyboard's "calm" direction; no bounce/shake/scroll-jacking.
- Warm minimalism governs visual decisions: restraint, whitespace, editorial type, warm paper palette.

## 7. Copy Rules

- Every word traces to `docs/CONTENT_COPY_SYSTEM.md` (Sections 1, 3, 28, 29 in particular).
- CTA labels come from the approved CTA vocabulary. Never "Submit", "Go", "Book Now", "Click here".
- No exclamation marks in marketing copy; no urgency, scarcity, or pressure language.
- Banned words (Section 29 of the Content & Copy System) never appear, including in alt text and metadata.
- Testimonials are genuine and consented; fabricated reviews are prohibited.

## 8. Technology & Implementation Rules

- This project uses a specific stack (see `package.json` and config files). A session must read and follow existing project conventions before adding or changing anything.
- No framework choice or dependency is introduced without owner approval.
- Performance budgets are binding: LCP < 2.5s (target 1.8s), INP < 200ms, CLS < 0.1 (target 0.05). No animation libraries; use IntersectionObserver + CSS transforms.
- After code changes, run the project's lint and typecheck (per `package.json` scripts) and fix failures before finishing.

## 9. Environment & Operations Rules

- The execution environment has guardrails: do not execute network-scanning/attack tooling, do not establish tunnels or proxies, do not install third-party agents, do not defeat environment idle/sleep mechanisms, do not create public-facing website panels.
- Do not run long-running commands directly in the foreground; use the background terminal tooling for servers/daemons, and read logs from their output files.
- Software installation uses unattended/auto-confirm modes and global installation flags; verify exit status.
- Never use `pkill`/`killall` by name to stop background processes; use the background-terminal kill by ID.

## 10. Documentation Hygiene

- Keep `docs/` as the single home for project specifications. Reference files by relative path (e.g., `docs/DESIGN_SYSTEM.md`), not by unlinked absolute paths.
- When a session creates a new spec, it must state, in the document, the foundation documents it extends.
- Do not create README or doc files unless the owner requests them.

## 11. Session End Contract

Before a session reports completion, it must confirm:

1. Working tree is clean (`git status`), with only owner-requested commits made.
2. No secrets are staged or committed.
3. No foundation document was modified unless explicitly requested.
4. Lint/typecheck pass (where code changed).
5. The new work is traceable to the foundation documents.

If any of these fails, the session reports the gap instead of claiming completion.

---

### The Closing Rule
When in doubt, the foundation documents win, and the owner's explicit instruction wins over both. When a session is unsure, it asks before acting.

End of Project Rules v1.0.
