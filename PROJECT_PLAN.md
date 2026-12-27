# ALI — Beyond the Screen
## Master Project Plan · v2.0

**Owner:** Syed Muhammad Ali Naqvi  
**Repository:** `AliShah1029384756/ali-3d-profile`  
**Production URL:** https://ali-3d-profile.vercel.app  
**Project goal:** Build a premium, mobile-first personal profile as a genuinely interactive 3D digital universe—not a conventional portfolio with a decorative sphere.

## Working rules
1. Work only in this repository. Do not modify the user's other websites or project repositories.
2. Build mobile-first and verify touch behavior before calling a feature complete.
3. Every phase has implementation, accessibility, responsive, and performance checks.
4. Use accurate, verified profile and project information. Never invent metrics, credentials, ownership, or completion status.
5. Prefer free/open-source dependencies and static hosting. No paid API or backend is required for the initial release.
6. Keep content semantic and accessible in HTML; 3D is an enhancement, not the only way to navigate.
7. Record each meaningful change in CHANGELOG.md and keep this plan aligned with actual implementation.

## Phase roadmap
| Phase | Scope | Completion evidence |
|---|---|---|
| 01. Foundation & audit | Inspect repository, deployment, dependencies, routes, assets, mobile baseline; document architecture and risks | Audit documented; baseline build/typecheck and deployment status verified |
| 02. Visual identity | Lock color, typography, spacing, materials, lighting, motion and component rules | Design tokens and visual specification documented |
| 03. 3D engine | Establish scene composition, camera, lighting, reusable objects, adaptive quality and fallback | Stable scene on mobile and desktop; reduced-motion and fallback verified |
| 04. Hero Universe | Create a clearly visible, premium interactive 3D identity centerpiece and strong hero copy/actions | Touch/pointer interactions, responsive composition and performance pass |
| 05. Navigation & journey | Accessible navigation, about identity and meaningful career/education timeline | Keyboard, touch and scroll navigation work |
| 06. Skills Universe | Interactive skill constellation with honest categories and descriptions | Skills remain understandable without 3D |
| 07. Project Universe | Curated verified projects, individual details, contribution, technology and live/source links | Every displayed claim/link checked |
| 08. AI & Innovation Lab | Present verified AI, healthcare, education and technical explorations | Clear distinction between shipped work, prototypes and experiments |
| 09. Contact experience | Professional contact paths and closing identity moment | All contact destinations tested |
| 10. Responsive engineering | Mobile-first layouts, adaptive rendering, low-end safeguards, desktop refinement | No overflow, overlap, unusable controls or avoidable jank on target devices |
| 11. QA, SEO & accessibility | Typecheck/build, interaction audit, metadata, social preview, semantic/accessibility checks | Recorded QA checklist with known limitations |
| 12. Identity & launch | Add approved real photograph, final content review and production verification | Final production URL checked after deployment |

## Current status
- Existing Next.js application and initial 3D canvas are present.
- Existing page has profile sections and a basic rotating geometric core with orbital rings.
- This is a foundation only; the full interactive 3D experience is **not complete**.
- Phase 01 Foundation & audit: **COMPLETE (repository/deployment baseline)**. GitHub source audit and production build/type-check evidence are recorded. Static mobile review is complete; real-device visual/performance QA remains scheduled for Phase 10. The social-preview image is not configured yet and is scheduled for Phase 11.
- Phase 02 Visual identity: **IN PROGRESS**. Semantic palette, spacing/layout tokens, optimized Space Grotesk / Inter typography, focus styling and initial loading/fallback visual system are implemented. Final visual review and scene lighting/motion consistency remain.
- Phase 03 3D engine: **IN PROGRESS — implementation complete, device QA pending**. Responsive camera rig, adaptive star/particle counts, orbiting satellites, tap-to-activate core feedback, reduced-motion handling, keyboard activation and fallback behavior are implemented. Real-device mobile interaction/performance and WebGL-disabled fallback testing remain.

## Phase 04 current progress
- Expanded the central identity core and added two subtle additive atmospheric shells for a stronger luminous silhouette.
- Added two additional orbital paths, including a partial arc, and refined the orbital system into five distinct layers.
- Increased satellite scale and orbital radii to improve depth and spatial readability.
- Repositioned the identity label to preserve the composition's lower safe area.
- [x] Converted the decorative point field from dozens of individual meshes to one instanced mesh, preserving per-point position, scale and color while reducing draw-call overhead.
- Remaining: validate camera framing on portrait/landscape/desktop, refine background atmosphere and interaction feel, and verify mobile performance after deployment.

## Phase 03 current progress
- Added aspect-ratio-aware camera distance for portrait, compact and wide viewports.
- Added three orbiting satellite objects and independent orbital motion.
- Added a tap/click activation state for the central core with smooth scale and material feedback.
- Reduced stars, sparkles and decorative points on compact viewports.
- Clamped frame delta to reduce motion jumps after frame drops.
- Added clear touch/pointer interaction guidance and a styled CSS fallback.
- [x] Latest production deployment reached READY; Next.js compilation, lint/type validation and static page generation completed.
- [x] Added live prefers-reduced-motion handling that stops scene motion while preserving core activation.
- [x] Added a keyboard-focusable activation control for the 3D core and changed the wrapper from an image role to an interactive group.
- Remaining: manually verify the live experience on a real mobile device, test WebGL-disabled fallback and tune performance on an actual low-end phone.

## Phase 02 current progress
- Implemented semantic color, surface, border, text, glow, shadow, radius, layout, gutter and motion CSS tokens in `src/app/globals.css`.
- Added optimized display typography (Space Grotesk) and body typography (Inter) through `next/font`.
- Added consistent heading font assignment and visible keyboard focus styling.
- Remaining: verify the production build/font delivery, finalize scene lighting/material rules, refine responsive hero composition, and validate reduced-motion/touch interactions.

## Phase 01 audit results
- Repository: public GitHub repo, default branch `main`; Vercel project linked to this repo.
- Stack confirmed from `package.json`: Next.js 15.5.31 at build, React 19, TypeScript, Three.js, React Three Fiber, Drei, Motion, Tailwind CSS and lucide-react.
- Production build: Vercel build completed successfully for commit `4f23fddfe8c40408849ec2e7ee954c58c4101891`; Next.js compiled successfully, lint/type validity checks ran, static pages generated, and deployment reached READY.
- Build output: homepage first-load shared JS reported as 103 kB; homepage route 1.43 kB (Next.js route report, not total 3D payload measurement).
- Current scene: layered icosahedron, wireframe shells, three orbital rings, 520 stars, 34 sparkles, 48 decorative points, two point lights and basic pointer-driven rotation. It is visually a starter scene, not yet the intended interactive 3D universe.
- Mobile source review: responsive breakpoints and one-column hero exist; scene height is reduced on mobile and skill/project grids stack. No real-device touch/performance test has been run yet.
- Metadata review: title, description, canonical metadata base, Open Graph text and Twitter card text exist; no explicit Open Graph/Twitter image is configured. Dedicated social preview and icon audit remain in Phase 11.
- Known build warning: npm reports an unknown `cache-dir` environment config warning; build itself succeeds. Reassess if it becomes actionable.
- No changes were made to other repositories.

## Definition of done
A phase is complete only when its planned sub-points are implemented, checked on mobile and desktop where applicable, basic accessibility is considered, and the result is recorded here and in CHANGELOG.md.


## Implementation reconciliation — 27 December 2026

The original 12-phase roadmap is retained as the planning baseline. The following implementation and release facts supersede older status statements where they differ:

- The `polish/phase-01-professional-foundation` branch is 47 commits ahead of `main`, with no commits behind the merge base. It contains the visual, responsive, 3D, navigation, SEO, social-preview, professional-content and scroll-reveal work recorded in `CHANGELOG.md`.
- The Vercel preview build for commit `700757c` reached **READY**. Next.js compilation, lint/type validity checks, and static page generation (7/7) succeeded. Homepage, `/cv`, `/robots.txt`, and `/sitemap.xml` returned HTTP 200; the compiled CV stylesheet contains the A4 print rules; baseline security headers were confirmed. Manual device/accessibility/performance checks remain open. Production remains on `main` and has not been changed by this work.
- Draft PR #1 integrates the existing branch into `main`; it remains unmerged pending review and release checks.
- A generated 1200×630 Open Graph image, Person structured data, canonical metadata, `robots.txt` and `sitemap.xml` are present on the preview branch. This supersedes the earlier note that the social-preview image was not configured.
- Phase 15 updates the public presentation layer from the canonical, verified profile and repository records. It corrects the Atlas Honda employer, makes project attribution explicit, adds direct case-study/repository/demo/CV links, and distinguishes independent products, prototypes, simulated previews and student-owned work.
- The previous Spanish Seekho “183 lessons” statement was removed because the current canonical source record does not support that exact count. The page now uses the verified A1–C2 pathway description without implying official CEFR accreditation.
- SmartAttend AI is student-built and is shown only in the teaching/mentorship context. It is not presented as Ali's personal project.
- ClinicOS and SchoolIEP are academic prototypes; their browser previews are sample-data simulations and must not be described as connected backend deployments.
- VisionSpeak's browser preview is illustrative and does not run the original YOLO inference or Windows speech engine.

## Phase 15 — Evidence-first content and visitor paths

**Implemented on preview branch; deployment verification pending.**

- [x] Correct the internship employer and motorcycle-business context.
- [x] Prioritize three engineering case studies: AutiSmart, ClinicOS and SchoolIEP.
- [x] Add direct public case-study, repository and clearly labelled preview links.
- [x] Separate independent live products (Spanish Seekho and Arcade Lab) from academic engineering prototypes.
- [x] Label VisionSpeak as a personal desktop prototype with an illustrative browser preview.
- [x] Move student-built SmartAttend AI into mentorship context with explicit student ownership.
- [x] Link to the current CV webpage; keep the stale PDF download unlinked.
- [x] Add Products and Teaching destinations to desktop/mobile navigation.
- [x] Document content and attribution rules in README and CHANGELOG.
- [x] Confirm Vercel preview build and TypeScript/lint validity checks after the latest commits.
- [ ] Verify all linked destinations from the deployed preview.
- [ ] Complete mobile physical-device review, keyboard/screen-reader review, WebGL-disabled fallback, reduced-motion, cross-browser and performance checks.
- [ ] Update the acceptance report with actual test evidence before merging/releasing.

## Current release gates

A READY Vercel deployment confirms the platform build completed; it does not establish WCAG conformance, real-device performance, browser compatibility or production readiness. Do not merge/promote to production until the latest content batch has a successful preview build, all public links are checked, and the remaining manual QA limitations are explicitly accepted or resolved.


### CV artifact freshness gate — 27 December 2026

- The legacy portfolio repository contains a public CV HTML page and a separate PDF artifact.
- The PDF metadata identifies it as generated on 27 August 2026, before the 26 December correction to the Atlas Honda employer/business context.
- The 3D profile now uses its own verified `/cv` route with a browser Print / Save as PDF action; it does not advertise the older PDF as current.
- [ ] Refresh the downloadable PDF from the verified current CV content and verify the resulting file before adding a direct download link.


## Phase 16 — Print-ready CV route

**Implemented on preview branch; build passed, print QA pending.**

- [x] Create a dedicated CV route within the primary 3D portfolio.
- [x] Populate it from the verified professional profile and current project records.
- [x] Preserve team/student attribution and prototype/demo limitations.
- [x] Add a browser print action and A4 print stylesheet.
- [x] Add a keyboard skip-to-content link on the main portfolio page.
- [x] Link hero and contact CV actions to the new route.
- [x] Add the CV route to the sitemap.
- [x] Verify typecheck and production build on the latest branch head (Next.js build completed; lint/type validation passed; 13/13 static pages generated).
- [ ] Inspect rendered CV on mobile and desktop.
- [ ] Test browser print/save-to-PDF output and page breaks.


## Phase 18 — Positioning and CV typography refinement

- [x] Clarify the hero around healthcare, EdTech, software engineering, AI integration, and CS education.
- [x] Align Person structured-data expertise with verified work domains.
- [x] Use the shared display/body font variables in the CV route.
- [ ] Verify the new preview build and visually inspect the CV route.


## Phase 19 — Direct contact

- [x] Add a direct email CTA using the address already published in the current CV.
- [x] Keep LinkedIn, GitHub and the print-ready CV as parallel contact paths.
- [x] Avoid adding a third-party form or paid backend.


## Phase 20 — Typography token correction

- [x] Replace stale font-variable references with the actual Next.js `--font-body` and `--font-display` variables across global styles.
- [ ] Verify the resulting font rendering in the latest preview at desktop and mobile sizes.


## Phase 21 — Response security headers

- [x] Add MIME sniffing protection.
- [x] Set a strict cross-origin referrer policy.
- [x] Prevent framing of the portfolio.
- [x] Disable camera, microphone and geolocation permissions on the portfolio origin (external demo sites are separate origins).
- [x] Verify the response headers on the latest Vercel preview.
- [ ] Evaluate a Content Security Policy only after testing Next.js, WebGL and generated metadata routes.


## Phase 22 — Branded favicon

- [x] Add a lightweight custom SVG favicon aligned with the site's AN brand mark.
- [x] Confirm the /icon.svg favicon route is included in the successful latest build output.
- [ ] Verify the generated favicon link in the deployed document head.


## Phase 23 — Source-backed case-study system and ownership reconciliation

**Implemented on preview branch; latest build passed; deployed HTTP/visual QA remains blocked by Vercel preview protection.**

- [x] Create five first-party static case-study routes: AutiSmart, Personal AI Agent, VisionSpeak, Spanish Seekho, and Arcade Lab.
- [x] Use canonical source records for role, scope, technologies, capabilities, and verification boundaries.
- [x] Replace old external ClinicOS/SchoolIEP case-study links with the new first-party case-study system.
- [x] Remove ClinicOS and SchoolIEP from featured work until their precise individual solo/team contribution is confirmed. Their source audits also show the browser previews are disconnected sample-data experiences.
- [x] Promote Personal AI Agent and VisionSpeak with explicit runtime/hardware validation boundaries.
- [x] Keep Spanish Seekho and Arcade Lab separate as independent live products.
- [x] Align the CV and sitemap with all five first-party case studies.
- [x] Verify all five case-study routes are included in the latest successful static generation output (13/13 pages).
- [ ] Verify their deployed HTTP responses, metadata, outbound links, and mobile layout on the preview.

**Attribution decision:** ClinicOS and SchoolIEP remain in the wider repository history but are not presented as featured work until the owner confirms the precise personal/team contribution. This avoids implying sole authorship or production readiness from maintainer status alone.


## Latest build and release checkpoint — 27 December 2026

- Latest branch head: `6de7b01b3384bc6fdf3d028741d0907b7dfac418`.
- Vercel preview deployment: READY.
- Next.js 15.5.31 compilation: successful.
- Lint/type validity checks: completed successfully.
- Static generation: 13/13 pages.
- Generated routes include `/`, `/cv`, `/icon.svg`, `/robots.txt`, `/sitemap.xml`, and all five `/work/*` case studies.
- Latest build output reports 103 kB shared first-load JavaScript and 3.04 kB route JS for the homepage.
- External deployed-page QA is blocked: the preview requires Vercel authentication and the external fetcher reports `login_required`. Browser automation did not start because its wallet balance is insufficient. Do not mark visual/HTTP/device checks complete.
- Current Vercel project domain inventory contains only `ali-3d-profile.vercel.app`; no custom domain is attached.
- Production `main` is unchanged. The PR remains open and draft; the two production-side commits since the merge base are an add-favicon commit and its revert. The feature branch intentionally restores the favicon.
- Next: obtain authorized preview inspection access, complete desktop/mobile/print/accessibility/performance checks, reconcile the two production-side commits in the PR merge, then release only after acceptance gates pass.
