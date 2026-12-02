# PORTFOLIO_PLAN.md — Website & PDF Plan

## 1. Portfolio objective

Create a single-page personal developer portfolio that:
- makes the user's professional identity and experience clear within seconds;
- demonstrates real project experience through case studies;
- highlights both modern full-stack development and practical legacy-system experience;
- is visually distinctive without sacrificing recruiter readability;
- can be shared as a stable public URL and exported as a polished PDF.

## 2. Confirmed creative direction

**A + D — Minimal Editorial × Creative Portfolio**

Visual principles:
- White / off-white background.
- Generous whitespace and editorial grid.
- Large, expressive English headings.
- Korean body copy and project explanations.
- Asymmetric layouts and oversized project numbers.
- Restrained blue accent initially; confirm exact color tokens during visual design.
- Subtle scroll and hover motion.
- Motion must respect `prefers-reduced-motion`.
- Clear hierarchy and strong contrast.
- Avoid excessive gradients, glassmorphism, generic dashboard cards, and decorative animation without purpose.

Language:
- Korean-first content.
- English section titles and selected hero/display copy.

## 3. Confirmed technology direction

- Next.js with App Router
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Vercel deployment
- Print CSS and browser PDF export

No backend is needed for the initial version unless a specific feature requires it.

## 4. Information architecture

One-page website with anchor navigation and well-separated sections:

### 01 — Intro / Hero
Purpose: communicate identity, role, and experience immediately.

Possible content:
- Name/wordmark: JIEUN. (working treatment; user may change it)
- English headline: “BUILDING BETTER EXPERIENCES.” (working copy; refine later)
- Korean positioning statement: “문제를 이해하고, 해결책을 구현하는 개발자” (working copy)
- 3+ years of web development experience.
- Quick links: Projects, About, Contact, PDF.

### 02 — About
- Short professional introduction.
- Career summary.
- Development approach and problem-solving strengths.
- Highlight the ability to work across new development and legacy-service improvement.

### 03 — Skills
Group skills by actual use:
- Frontend
- Backend
- Database
- Infrastructure / Tools

Do not use arbitrary percentage skill bars. Prefer concise labels or evidence-linked groupings. Avoid implying equal proficiency across every technology.

### 04 — Selected Projects
Display in this exact order:
1. RFEMO — Service Renewal
2. SenseTab — New Development
3. Integrated API & Brand Message — API Integration
4. RCS Messaging — Platform Extension

Each project case study should use:
1. Overview / context
2. Problem or requirement
3. Role and team context
4. Technical approach
5. Key implementation details
6. Result / outcome (only if verified)
7. Tech stack

Use diagrams, sanitized screenshots, or clearly labelled reconstructed visuals. Do not use unrelated stock imagery as if it were the real product.

### 05 — Experience
- EMFO Plus / 엠포플러스㈜
- 2023.03–2026.05
- 3 years 3 months
- Web development, service operations, maintenance, integration, and improvements.

### 06 — Contact
- Email and other contact information only after the user provides/confirms it.
- PDF download / print action.
- Optional résumé link if the user supplies the file.

## 5. Project-specific presentation priorities

### RFEMO — lead case study
Emphasize:
- ASP-to-React/Node.js renewal.
- Frontend/backend separation.
- Database design and common components.
- Full-stack contribution.
- KCP integration and admin functionality.
- Team of 2, subject to final role confirmation.

### SenseTab — second case study
Emphasize:
- New service development.
- First company React/Node.js project.
- Main-development role, subject to final scope confirmation.
- Database, common components, paging/search, notices/Q&A, payment, and admin.

### Integrated API & Brand Message — third case study
Emphasize:
- External API specification analysis.
- Request/response handling.
- Integration with existing messaging data/platform.
- REST API, JSON, MSSQL, stored procedures.
- Do not expose secrets, credentials, or proprietary endpoint details.

### RCS Messaging — fourth case study
Emphasize:
- Extending an existing SMS/LMS/MMS platform.
- RCS-SMS and RCS-LMS.
- JSON variable content/image payload processing.
- Message-type and resend-flag stored procedure handling.
- Do not claim RCS-MMS delivery unless confirmed.

### Optional additional achievement
ONE integrated admin system:
- Could appear as a compact “Impact” section or fifth project.
- Reported reduction from 1.5–2 hours to under 20 minutes across 8+ sites; verify measurement and wording before publication.

## 6. Responsive behavior

Design deliberately for:
- Desktop: expressive editorial composition and multi-column layouts.
- Tablet: simplify asymmetric grids while preserving hierarchy.
- Mobile: single-column reading flow, compact navigation, controlled display type, touch-friendly controls.

Do not let large desktop typography overflow on mobile.

## 7. PDF / print requirements

The PDF should be a designed A4 document, not merely a screenshot of the website.

Requirements:
- Use `@media print` and `@page { size: A4; }`.
- Hide navigation, hover-only controls, and web-only buttons.
- Use print-specific spacing and font sizes.
- Avoid splitting headings and key project blocks across pages where possible.
- Ensure links and contact details remain readable.
- Preserve colors only where useful; ensure good grayscale legibility.
- Add page-break rules and test with actual browser PDF output.
- Provide a visible “PDF 저장” / “Download PDF” action that calls `window.print()`.

Target length: approximately 6–8 A4 pages, adjusted after real content is laid out. Do not force page count if readability suffers.

## 8. Content and visual asset strategy

Preferred:
1. User-provided, approved screenshots from actual services.
2. Sanitized screenshots with all personal/customer/internal data removed.
3. Reconstructed UI diagrams or mockups clearly labelled as illustrative.

Do not fabricate actual production screenshots, client logos, metrics, or service features.

## 9. Initial implementation milestones

### Milestone 0 — Environment and project bootstrap
- Inspect Node.js/npm.
- Verify selected Next.js version's Node.js requirements.
- Upgrade Node.js if needed.
- Initialize Next.js App Router + TypeScript + Tailwind.
- Initialize local Git repository.
- Create baseline README and project instructions.
- Run the initial development server and production build.

### Milestone 1 — Visual foundation
- Define typography, spacing, color, grid, and responsive tokens.
- Build navigation and page shell.
- Implement hero and section transitions.
- Confirm visual direction before filling all content.

### Milestone 2 — Content sections
- About.
- Skills.
- Experience.
- Contact.

### Milestone 3 — Project case studies
- Build reusable project section/card/detail components.
- Add the four selected projects in the confirmed order.
- Add diagrams/screenshots only when approved and accurate.

### Milestone 4 — Interaction and accessibility
- Subtle motion and hover details.
- Anchor navigation.
- Keyboard access and visible focus.
- Reduced-motion support.
- Responsive review.

### Milestone 5 — PDF
- Print stylesheet.
- A4 layout and page-break tuning.
- Test PDF export in browser.

### Milestone 6 — Quality and deployment
- Lint, type-check, production build.
- Cross-device review.
- Deploy to Vercel.
- Verify public URL and PDF export.
- Add a custom domain later if desired.

## 10. Open decisions

Do not block project bootstrap on these, but collect before final publication:
- Exact preferred name/wordmark displayed on site.
- Email and contact details.
- Final Korean introduction and hero copy.
- Exact accent color.
- Actual service screenshots and permission to show them.
- Final résumé PDF or latest résumé content.
- Whether ONE integrated admin should be included as a fifth project or impact highlight.
- Whether a custom domain will be purchased.
