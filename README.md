# ALI — Beyond the Screen

An immersive, mobile-first professional digital identity for **Syed Muhammad Ali Naqvi**. The experience combines a responsive profile, evidence-led project showcase, career journey, teaching and mentorship, and a progressive-enhancement 3D scene.

## Experience

- Next.js App Router, React 19 and TypeScript
- Three.js / React Three Fiber 3D identity scene
- Responsive, content-first layout with a semantic DOM fallback when WebGL is unavailable
- Accessible mobile navigation, keyboard focus states and reduced-motion support
- Professional journey, evidence-based skills, five source-backed project case studies, independent products and teaching/mentorship
- Direct case-study, repository, product and CV links
- Canonical metadata, Person structured data, generated Open Graph image, SVG favicon, robots.txt, sitemap.xml and baseline security headers

## Project presentation rules

- **AutiSmart** is the collaborative FAST-NUCES team FYP. Ali's documented contribution is Full-Stack Development & AI Integration. It is an academic assistive prototype, not a clinically validated diagnostic or treatment system.
- **Personal AI Agent** is a personal LangGraph/Groq CLI prototype. Source capabilities are documented; runtime, dependency compatibility and security validation remain pending.
- **VisionSpeak** is a personal Windows/Streamlit computer-vision prototype. Its browser preview is illustrative; the original webcam/model/voice workflow has not received hardware QA.
- **Spanish Seekho** and **Arcade Lab** are independent live products. Spanish Seekho's A1–C2 labels describe its learning pathways and are not official CEFR accreditation.
- **ClinicOS** and **SchoolIEP** are deliberately not in the featured showcase at this stage: canonical source audits say precise individual solo/team contribution needs owner confirmation, and their browser previews are disconnected sample-data experiences. They remain in the wider repository history; no sole-authorship or production-readiness claim is made.
- Student-built work, including SmartAttend AI, appears only as teaching/mentorship evidence and is not attributed as Ali's personal authorship.

All public claims must stay aligned with the canonical records in the separate `portfolio` documentation repository. Do not invent metrics, technologies, dates, roles, project status or ownership.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Quality checks

```bash
npm run typecheck
npm run build
```

Real-device touch/performance, screen-reader, cross-browser and WebGL-disabled checks must be recorded separately; a successful build does not prove those checks.

## CV

A dedicated, verified CV page is available at `/cv`. Its **Print / Save as PDF** action uses the browser print dialog to create a fresh PDF from the current page content. The older standalone PDF is not linked because its metadata predates the latest employer correction.

## Project principles

- International usability, mobile responsiveness and accessibility are release requirements.
- Core identity and navigation remain usable without WebGL.
- Reduced-motion preferences are respected.
- No private academic grades, private repository details, student personal data or confidential information are published.
- No clinical, production-readiness, model-accuracy or business-impact claims without evidence.
- Free/open-source dependencies and the existing Vercel deployment workflow are preferred; no paid API or backend is required for this profile.

## Current release state

The professional upgrade is maintained on `polish/phase-01-professional-foundation` and tracked in [PR #1](https://github.com/AliShah1029384756/ali-3d-profile/pull/1). The latest preview head is `6de7b01b3384bc6fdf3d028741d0907b7dfac418`; its Vercel deployment reached **READY**. Next.js 15.5.31 compiled successfully, lint/type validation completed, and static generation completed (13/13). Build output lists the homepage, `/cv`, `/icon.svg`, `/robots.txt`, `/sitemap.xml`, and all five case-study paths.

The preview is protected by Vercel authentication. The external QA fetcher returned `login_required`, and browser-based visual QA could not start because the connected browser-automation wallet has insufficient balance. Therefore deployed HTTP status, metadata/head output, visual behavior, and real-device behavior are not marked verified. Source/build evidence is not a substitute for manual QA.

Production `main` remains unchanged. The branch is two commits ahead of the common base on the production side because `main` contains a favicon-add commit followed by its revert; the feature branch retains the intended favicon. The open PR is mergeable but remains draft until protected-preview QA and release gates are complete. The only domain currently attached to this Vercel project is `ali-3d-profile.vercel.app`; no custom domain is configured.

