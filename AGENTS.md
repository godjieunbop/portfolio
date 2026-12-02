# AGENTS.md — Portfolio Project Instructions

## 1. Project purpose

Build a polished personal portfolio website for a web developer with 3 years and 3 months of professional experience.

The portfolio must communicate practical engineering experience, project ownership, problem-solving ability, and measurable outcomes. It should not feel like a generic résumé template.

## 2. Product and design direction

- Overall concept: **A + D — Minimal Editorial × Creative Portfolio**.
- Use a predominantly white/off-white canvas, generous whitespace, strong typography, and deliberate asymmetry.
- Use oversized English display headings with Korean explanatory copy.
- Use a restrained accent color (blue is the initial preference); avoid adding multiple competing accent colors without approval.
- Use creative composition and subtle motion, but prioritize readability, accessibility, and performance.
- Keep the site professional and recruiter-friendly. Do not let decorative effects obscure project evidence.
- Main language: Korean. Section titles and selected display copy may be English.
- The site is a one-page portfolio with clear anchor navigation and expandable or clearly separated project details.
- Build both a responsive web experience and a print-optimized PDF experience from the same source content.

## 3. Preferred technology

Preferred stack:
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Framer Motion for purposeful interactions only

Deployment target:
- Vercel

PDF:
- Use browser print / `window.print()` with dedicated print CSS unless a concrete limitation justifies another approach.
- Ensure A4 page sizing, sensible page breaks, readable typography, and hiding web-only navigation/buttons in print mode.

Do not add a backend unless a real requirement emerges. The initial portfolio should be content-driven and mostly static.

## 4. Technology choices and compatibility

- Inspect the installed Node.js and npm versions before initializing the project.
- Check the current supported Node.js range for the selected Next.js version before installation.
- The initial environment check reported Node.js `v18.14.0` and npm `9.3.1`; this may be too old for a current Next.js release. Do not assume compatibility.
- Recommend a supported Node.js LTS version after checking the selected Next.js requirements.
- Prefer stable, mutually compatible package versions. Do not blindly install `latest` if it creates compatibility uncertainty.
- Explain significant dependency choices briefly.

## 5. Project priorities

Build and present projects in this exact order:

1. **RFEMO service renewal** — primary featured project.
2. **SenseTab web service** — new service development.
3. **Integrated API and Brand Message service** — API integration and existing platform linkage.
4. **RCS messaging service** — messaging platform extension.

The ONE integrated admin system is not one of the four primary projects in the current shortlist. Keep it available as a possible additional project or achievement section. Its reported operational result was reducing repeated work across 8+ sites from approximately 1.5–2 hours to under 20 minutes (more than 75% reduction); verify wording and scope before publication.

## 6. Known career and project facts

Use `PROJECT_CONTEXT.md` as the source of known career/project details. Do not invent:
- project dates,
- team sizes,
- individual ownership,
- production metrics,
- customer names,
- screenshots,
- URLs,
- performance results,
- or technologies not confirmed for a project.

Where information is missing, use `TODO: confirm` and ask the user rather than guessing.

The user has experience with modern web development (React, TypeScript, JavaScript, Node.js, Express.js) and legacy web service maintenance (ASP/ASP.NET, MSSQL). ASP/ASP.NET should not be presented as the main modern portfolio stack, but may be described where relevant to actual legacy projects and migration work.

## 7. Content and confidentiality rules

- Do not publish company-confidential source code, credentials, customer data, personal data, internal URLs, or proprietary system details.
- Do not use screenshots containing real customer information or private operational data.
- If real product screenshots cannot be shared, create clearly labelled conceptual/reconstructed visuals. Never imply a mockup is an actual production screenshot.
- Do not claim the user built an entire project alone unless confirmed.
- Distinguish personal contribution from team/project outcomes.
- Prefer evidence-based descriptions: context → problem → approach → contribution → result.
- Avoid vague claims such as “excellent communication” or “passionate developer” unless supported by a concrete example.

## 8. Engineering workflow

Before making changes:
1. Inspect the current repository and available scripts.
2. Read this file and `PROJECT_CONTEXT.md`, `PORTFOLIO_PLAN.md`, and `TASK_LOG.md`.
3. Summarize the intended changes before broad or destructive changes.
4. Do not delete or overwrite existing user work without explicit approval.

During implementation:
- Use reusable, appropriately sized components.
- Keep project content in structured data files where practical.
- Use semantic HTML and accessible controls.
- Ensure keyboard focus visibility and adequate color contrast.
- Respect reduced-motion preferences.
- Keep responsive behavior intentional, not merely squeezed desktop layouts.
- Avoid unnecessary dependencies and overengineering.

After implementation:
- Run lint, type-check, and production build scripts when available.
- Report exact commands and results.
- List created/modified files.
- Report unresolved issues and the next recommended step.
- Do not claim a test passed unless it was actually run.

## 9. Reporting format

After each task, respond concisely using:

### 작업 결과
- What was completed and the observed result.

### 변경 파일
- Created/modified/deleted file paths and a short description.

### 실행 및 검증
- Commands actually run and their outcomes.

### 문제 및 확인 필요 사항
- Errors, limitations, or user decisions needed.

### 다음 단계
- The single most useful next action.

Avoid dumping entire files or large code blocks unless requested. Do not make unrelated changes beyond the current task.
