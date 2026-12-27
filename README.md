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

The professional polish work is maintained on the `polish/phase-01-professional-foundation` preview branch. The latest verified preview build for commit `700757c` reached READY; Next.js compilation, lint/type validity checks, and static page generation (7/7) succeeded. Homepage, CV, robots and sitemap routes returned HTTP 200; baseline security headers were verified. The production branch has not been changed by this work. Physical-device and final accessibility/performance checks remain release gates.
