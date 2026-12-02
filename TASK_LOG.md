# TASK_LOG.md — Portfolio Work Log

## Current status

**Stage:** Pre-bootstrap / environment inspection completed.

**Project directory:** `C:\Projects\portfolio`

The user created/opened this directory in Cursor. Codex inspected it and reported:
- Directory is empty.
- No `package.json`.
- No lock file.
- No Next.js configuration.
- No README.
- No `AGENTS.md` at the time of inspection.
- No Git repository.
- Node.js: `v18.14.0`.
- npm: `9.3.1`.
- No files were modified or deleted during that inspection.

## Confirmed decisions

### Design
- A + D: Minimal Editorial × Creative Portfolio.
- White/off-white background.
- Typography-led, generous whitespace.
- Bold display type and creative/asymmetric composition.
- Subtle animation.
- Professional readability remains the priority.

### Technology
- Next.js
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Vercel deployment
- Web and PDF versions to be built together.

### Language
- Korean-first.
- English section headings and selected display copy.

### Project order
1. RFEMO service renewal.
2. SenseTab new web service.
3. Integrated API and Brand Message service.
4. RCS messaging service.

### Collaboration workflow
- ChatGPT: planning, design direction, content structure, review, and task instructions.
- Cursor + Codex: inspect repository, create/edit files, run commands, debug.
- User: review results in Cursor, provide screenshots/feedback, approve decisions.
- Use project documents as shared context instead of copying full chat histories.
- Keep local Git checkpoints from the beginning.
- Do not have multiple coding agents modify the same files simultaneously.

## Immediate next steps

1. Place `AGENTS.md`, `PROJECT_CONTEXT.md`, `PORTFOLIO_PLAN.md`, and `TASK_LOG.md` in `C:\Projects\portfolio`.
2. Open/reload the folder in Cursor so Codex can read the project instructions.
3. Ask Codex to read all four documents and summarize the agreed requirements.
4. Ask Codex to check the current Next.js release's Node.js requirements and recommend a supported Node.js LTS version. Do not initialize the app until compatibility is clear.
5. Upgrade Node.js if needed, then re-check `node -v` and `npm -v`.
6. Initialize Next.js App Router + TypeScript + Tailwind CSS.
7. Initialize Git and make a baseline commit after reviewing generated files.
8. Start with the visual foundation and first-page composition.

## Current blocker / caution

Node.js `v18.14.0` is the environment version reported by Codex. It may not satisfy the requirements of a current Next.js release. Verify compatibility before installing dependencies.

## Work log entries

### Entry 0 — Project setup discussion
- Confirmed the portfolio should be a single-page personal website plus PDF.
- Confirmed GitHub is not required for initial local development or Vercel CLI deployment.
- Chose Cursor + Codex as the primary coding workflow.
- Decided to keep ChatGPT as the planning/review partner and use shared Markdown project files as the source of truth.

### Entry 1 — Cursor environment inspection
- Codex inspected `C:\Projects\portfolio`.
- Found an empty directory and no existing project or Git repository.
- Reported Node.js `v18.14.0` and npm `9.3.1`.
- No files were changed.
