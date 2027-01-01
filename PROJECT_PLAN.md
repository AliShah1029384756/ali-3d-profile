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
- Phase 01 Foundation & audit: **COMPLETE (repository/deployment baseline)**. GitHub source audit and production build/type-check evidence are recorded. Static mobile review is complete; real-device visual/performance QA remains scheduled for Phase 10. SEO/social preview routes and metadata are implemented and verified on the isolated preview; external indexing and social cache refresh are not verified.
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


## 2026-12-30 — implementation continuation
- Created the isolated working branch `fix/profile-accuracy-and-motion-prep`; production `main` remains untouched.
- Corrected the Atlas Honda internship entry on the working branch: Atlas Honda Pakistan, Digital Marketing Intern, 27 June–7 August 2026, Head Office on MacLeod Road, Lahore; added the documented Power BI, Microsoft Fabric, data modelling and DAX exposure.
- Added a reusable Motion for React scroll-reveal component and applied staggered reveals to journey, skills, projects and innovation items.
- Added a staggered hero entrance and restrained hover/press feedback for cards, navigation and actions.
- Reduced-motion preferences are respected by the reveal component and CSS motion rules. A no-JavaScript fallback keeps reveal content visible.
- This is the first animation layer, not the final animation pass. Remaining: validate the preview build, inspect real device behavior, tune timing and visual hierarchy, and add only further motion that improves navigation or feedback.
- Page transitions are intentionally not part of the first pass because this is a single-page anchored experience; meaningful section reveals and micro-interactions are more useful and less disruptive.
- Preview deployment for the working branch has been created; its latest status at this update is QUEUED. No production deployment or merge has been made.


## 2026-12-30 — public content reconciliation decisions
- Replaced the generic / unverified homepage project selection with six projects described in the current public CV: AutiSmart, ClinicOS, SchoolIEP, EduConnect, MERN E-Commerce Platform, and Multiplayer Chess Game.
- AutiSmart is described as an assistive healthcare project and explicitly not a diagnostic tool. No unsupported model-performance, clinical-validation, or outcome claims are added.
- VisionSpeak and SmartAttend-AI are not featured until their repository mapping, project status, and individual contribution are verified.
- Updated the homepage skills taxonomy to distinguish full-stack engineering, backend/API work, AI integration/orchestration, BI exposure, systems/programming, and CS education.
- Teaching / computer-lab role is shown from August 2022 — PRESENT. Hostel Warden & Student Mentor is shown separately as August 2022–August 2026.
- The school name is “Al-Bi’that Boys School & College”; hostel experience is listed separately as “Bethat Trust Student Hostel.”
- Project cards currently remain non-linked summaries; repository URLs and public visibility must be checked before adding project-specific links.


## 2026-12-30 — accessibility and card affordance polish
- Added a keyboard-visible skip-to-content link and a focusable main-content target.
- Removed the decorative outbound-arrow affordance from project cards because the cards do not yet have verified project-specific destinations; replaced it with a clear non-interactive project label.
- The current working-branch preview reached READY and returned HTTP 200. The latest accessibility polish is committed after that preview and requires a fresh preview build before it can be considered verified.
- Production remains unchanged. Real-device testing, approved portrait, social preview artwork, project link verification and final content sign-off remain launch gates.


## 2026-12-31 — project discovery and disclosure
- Converted the six selected project summaries into native expandable disclosures so visitors can scan the project grid first and open individual overviews on demand.
- Kept all six descriptions grounded in the current public CV-backed project summaries; no new technologies, metrics, repository links, or completion claims were introduced.
- Added keyboard-visible focus treatment and a 44px minimum disclosure target, with reduced-motion handling for the indicator.
- Latest preview build reached READY; homepage, metadata, robots, sitemap and both social image routes were checked successfully. Project-specific links remain withheld until verified.


## 2026-12-31 — SEO/social preview implementation
- Added `robots.ts` and `sitemap.ts` for the canonical production domain; sitemap currently lists the single-page homepage only.
- Added generated 1200×630 Open Graph and Twitter/X preview images using Next.js `ImageResponse` route conventions.
- The first preview build exposed a Satori layout requirement: the name row contained text plus a child span without an explicit flex layout. Added `display: flex` and baseline alignment to both generated-image routes.
- Latest preview build is queued for verification. Do not mark SEO/social QA complete until deployment reaches READY and `/robots.txt`, `/sitemap.xml`, and both generated image routes are checked.
- Production `main` remains untouched. Real-device mobile testing and final accessibility/performance QA remain outstanding.


## 2026-12-31 — SEO and social preview verification
- Latest isolated preview commit `927560b648eb64cc9292ff15a47d7414f3ff1c43` reached Vercel READY.
- Verified homepage HTTP 200 and confirmed canonical link and Open Graph URL both resolve to `https://ali-3d-profile.vercel.app`.
- Verified `/robots.txt` and `/sitemap.xml` return HTTP 200; sitemap contains the canonical homepage URL.
- Verified generated `/opengraph-image` and `/twitter-image` routes return HTTP 200 PNG images (1200×630 metadata declared).
- SEO/social preview implementation and preview-route checks are complete for this branch. This does not imply search-engine indexing or external social-platform cache refresh.
- Production `main` remains untouched.


## 2026-12-31 — 3D motion and profile accuracy pass
- Reduced-motion mode now uses the React Three Fiber demand frameloop instead of a continuously running render loop; normal-motion mode retains the animated loop.
- Added a legacy Safari `MediaQueryList.addListener/removeListener` fallback for reduced-motion preference subscriptions.
- Preview deployment for commit `37b5aa7cc0687c789da52895167ffddcf73e09eb` reached READY; homepage returned HTTP 200 and canonical metadata remained correct.
- Corrected the school name in the education/teaching timeline to `Al-Bi’that Boys School & College` in commit `d122002e503762c6d3e8bf7738138df892990862`; its preview build is pending verification.
- Source review does not replace physical mobile, assistive technology, or WebGL-disabled device testing. Production `main` remains untouched.


## 2026-12-31 — final source and preview audit
- Latest feature-branch commit `55f566a19ea6c75f40f613d3255f616336398216` reached Vercel READY; preview homepage returned HTTP 200 and includes the corrected school name and canonical metadata.
- Rechecked `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, and `/twitter-image`; all returned HTTP 200. Preview responses carry `noindex`, as expected for a preview deployment.
- Re-reviewed the responsive CSS, mobile navigation, scene loader, CSS fallback and 3D scene source. No source-level blocker was identified in this pass. Reduced-motion mode uses demand rendering; activation changes update React state and are expected to request a new frame, but this interaction still requires browser/device validation.
- The stylesheet contains layered phase-specific additions and repeated selectors. A broad CSS consolidation was deliberately deferred rather than risk a visual regression without browser-based comparison.
- GitHub comparison confirms the feature branch is 49 commits ahead of `main` and 0 commits behind. No merge or production deployment was performed.
- Outstanding release gates: real-phone layout/touch/performance check, keyboard and screen-reader walkthrough, WebGL-disabled fallback check, and visual confirmation of the reduced-motion activation interaction. Search-engine indexing and social-platform cache refresh are also external checks.


## 2026-12-31 — ongoing hostel role correction
- Corrected the public Journey timeline: “Hostel Warden & Student Mentor” at Bethat Trust Student Hostel now reads **AUG 2022 — PRESENT**, matching the ongoing Computer Science Educator role.
- Updated the description to make the continuing responsibility explicit; the previous August 2026 end date was incorrect.
- Committed on the isolated feature branch as `d64efd2ba07b098a5a5f15d98b215cdd6e92e85f`. Preview deployment and live HTML verification are pending.
- Production `main` remains untouched; no merge or release was performed.


## Batch 01 — mobile clarity pass (2026-12-31)
- Refined the mobile hero's vertical rhythm and constrained the 3D scene to a centered, readable visual region.
- Made the hero name scale more safely on narrow screens and improved line-height/readability for the supporting copy.
- Allowed the three hero metadata items to wrap instead of compressing into a crowded row.
- Increased mobile navigation and menu-link touch areas to at least 44–48px.
- Improved the contrast and legibility of the scene instruction label on mobile.
- This is a source-level responsive refinement. It is not marked device-verified: actual Android viewport, touch, contrast measurement and WebGL performance checks remain pending.


## Batch 02 — accessibility foundations (2026-12-31)
- Improved contrast for secondary copy, metadata, navigation, footer and scene instructions using a brighter muted-text token.
- Standardized visible keyboard focus treatment for links, buttons and disclosure summaries.
- Connected the visible 3D interaction instruction to its scene group with `aria-describedby`; the instruction is now available to assistive technology rather than hidden.
- Kept the semantic activation button and its pressed state for keyboard users.
- Source-level accessibility improvements only. Formal WCAG contrast measurements, screen-reader testing and keyboard testing on real devices remain pending.


## Batch 03 — 3D rendering efficiency (2026-12-31)
- Added viewport visibility tracking around the 3D scene using IntersectionObserver.
- The continuously animated WebGL render loop now runs only while the scene is near the viewport; it switches to demand rendering while off-screen.
- Preserved demand rendering for reduced-motion users and retained a safe always-visible fallback when IntersectionObserver is unavailable.
- Reduced the maximum device-pixel ratio from 1.35 to 1.25 to limit high-density fragment workload while retaining a 1.0 lower bound.
- Existing compact-viewport star, sparkle and instanced-point reductions remain in place.
- These are source-level efficiency measures. Actual battery, GPU, frame-rate and low-end-device improvements require physical-device profiling and remain unverified.


## Batch 04 — content discovery and navigation (2026-12-31)
- Updated the hero's primary action to take visitors directly to selected work.
- Added the Innovation / Focus section to desktop and mobile navigation so all major content areas are discoverable from the header.
- Replaced temporary-sounding project-section copy with a concise explanation of the curated six-project selection and disclosure interaction.
- Kept project descriptions grounded in the existing verified summaries; repository and live-demo links remain withheld until their exact destinations are checked.
- Renamed the section kicker to describe exploration areas without implying shipped products.
- Source/content review completed; link destinations and visual behavior still require preview/device QA.


## Batch 05 — final source and deployment QA (2026-12-31)
- Rechecked homepage section anchors against desktop and mobile navigation; Identity, Journey, Skills, Projects, Focus / Innovation, and Contact are present and linked consistently.
- Rechecked the scene's accessible instruction association, keyboard activation control, reduced-motion subscription, IntersectionObserver visibility handling, and off-screen demand-rendering configuration.
- Confirmed the feature branch remains isolated: 70 commits ahead of `main`, 0 behind. No merge or production deployment was performed.
- The latest available Vercel preview is READY and returns HTTP 200, with canonical metadata and crawler/social routes responding successfully. However, that deployment is for commit `b4c7a181`, not the later branch-head correction `d64efd2`; the current branch head therefore still needs a fresh preview build before preview QA can be considered current.
- Remaining release gates: current-head preview verification; real-phone layout/touch/performance check; keyboard and screen-reader walkthrough; WebGL-disabled fallback check; reduced-motion activation check; search indexing and social cache refresh.
- No physical-device, screen-reader, WebGL-disabled, or visual-regression test is claimed in this source-level pass.


## Batch 06 — project credibility and visual presentation
- Replaced unverified/placeholder-style project presentation with verified links to individual case studies, sample previews and source repositories where available.
- Added explicit project maturity labels so sample-data previews and academic prototypes are not presented as production deployments.
- Added source-backed technology tags and corrected the e-commerce entry to describe the verified storefront/authentication prototype scope rather than imply a complete transactional MERN commerce system.
- Preserved the AutiSmart clinical-safety boundary and distinguished the collaborative FAST-NUCES FYP from personal experimental work.
- Added refined project-card surfaces, status labels, technology chips and accessible action links; retained expandable overviews and reduced-motion behavior.
- Source changes committed to the isolated feature branch. Deployment/build and visual QA remain pending; production main is untouched.


## Batch 07 — professional contact experience
- Reframed the contact section around concrete professional conversation topics: software engineering, practical AI integration, healthcare and educational technology, and learning experiences.
- Added a premium editorial contact panel with restrained orbital decoration and responsive spacing, matching the existing blue 3D visual language.
- Kept verified LinkedIn and GitHub destinations. No email address or response-time promise was invented; LinkedIn is explicitly identified as the best current professional contact route.
- Reduced-motion behavior is respected. Preview deployment and visual QA remain pending; production main is untouched.


## Batch 08 — hero hierarchy and responsive 3D balance
- Refined hero typography hierarchy, copy width, and visual contrast while preserving the existing identity and calls to action.
- Added restrained orbital framing and a softer radial glow behind the 3D scene; the scene remains decorative and is not presented as a required interaction.
- Tuned mobile scene height, spacing, CTA sizing, metadata wrapping, and narrow-screen typography to reduce visual dominance while keeping the 3D element visible.
- Kept reduced-motion behavior for the new hover treatment. Preview deployment and visual verification remain pending; no production merge.


## Batch 09 — 3D identity narrative
- Added a concise explanation that the interactive core represents the connected journey across building, learning and teaching, and the portfolio's software, intelligent-technology and education focus.
- Added polite live status feedback when the core is activated, so interaction has a clear outcome beyond a visual pulse.
- Kept the keyboard activation control and pointer/touch interaction; the explanatory content remains available without interacting with the canvas.
- Source-level implementation is complete. Screen-reader, keyboard and real-device visual checks remain pending; no production merge.


## Batch 10 — coordinated 3D activation response
- Extended the existing core activation state into the surrounding orbital system: atmospheric shells and five orbital paths brighten together when the core is active.
- Kept the interaction state-driven, so reduced-motion/demand rendering remains compatible and no extra animation loop or dependency is introduced.
- The core and accessible keyboard control continue to share the same activation state. Visual balance and touch interaction still require real-device QA.


## Batch 11 — scene depth and camera framing
- Added a restrained directional key light to define the central faceted core and improve material depth without enabling shadows.
- Rebalanced ambient illumination and adjusted aspect-ratio camera distances so the orbital composition has a more consistent frame across portrait, compact and wide layouts.
- Preserved the transparent canvas, adaptive particle counts, reduced-motion behavior and existing interactions. Camera/lighting changes need visual confirmation on real devices before being called final.


## Batch 12 — resilient 3D fallback and loading presentation
- Refined the static ALI core fallback with a restrained radial backdrop, clearer edge definition and layered blue glow so it remains a deliberate visual when the WebGL scene is unavailable or still loading.
- Explicitly kept the canvas and its wrapper transparent so the fallback remains visible beneath the rendered scene.
- Preserved the existing accessible control and explanatory/status text; reduced-motion mode disables fallback movement and retains the base orientation.
- Validation remains source-level only. WebGL-disabled, slow-network and reduced-motion visual checks still need browser/device confirmation.


## Batch 13 — 3D interaction feedback
- Added an explicit grab/pointer cursor response over the central interactive core, returning to the scene's grab affordance when the pointer leaves the core.
- Strengthened the keyboard activation control's visible focus outline and added a subtle scene-instruction emphasis while that control is focused.
- Kept click/tap activation, live status announcements, pointer-influenced core movement, touch scrolling and reduced-motion behavior intact.
- This is a source-level interaction refinement; physical touch and assistive-technology walkthroughs remain pending.


## Batch 14 — visual continuity across hero, scene and projects
- Added a restrained horizontal transition line beneath the hero and a subtle section separator before the identity narrative.
- Unified the 3D scene container with the site's blue surface language while preserving its existing composition and responsive sizing.
- Refined selected-project card surfaces, borders and focus-within treatment so the first major work section feels connected to the hero without overpowering content.
- Kept changes CSS-only; no layout or content claims changed. Visual balance still needs browser/device review.


## Batch 15 — typography and reading rhythm
- Standardized section kicker spacing, heading width/line-height, intro copy rhythm, project type labels and card heading line-height.
- Added responsive mobile type sizing for section headings and supporting copy while preserving the existing display/body font pairing.
- No content or factual claims changed. Visual QA across actual devices remains outstanding.


## Batch 16 — navigation and section flow
- Refined desktop navigation hover/focus indicators and mobile menu open, focus, hover and scrolling states.
- Constrained the mobile navigation panel to the available viewport height and enabled contained scrolling for smaller screens.
- Added explicit section scroll offsets so anchored navigation lands with headings clear of the top bar.
- Existing native details menu, Escape-to-close behavior and link-close behavior retained. Device-level interaction QA remains pending.


## Batch 17 — contact and footer finish
- Refined the contact panel surface and supporting label rhythm without adding unverified contact details or response-time promises.
- Added a clear, keyboard-accessible Back to top link in the footer, using the existing home anchor.
- Improved footer wrapping and alignment for narrow screens while preserving the existing sign-off and dynamic year.
- Visual/device QA remains pending; production remains untouched.


## Batch 18 — final source-level technical QA
- Compared `fix/profile-accuracy-and-motion-prep` with `main`: branch is 114 commits ahead and 0 behind; no merge or production release performed.
- Checked page anchor integrity: no duplicate IDs and no missing targets among the hero, desktop/mobile navigation, scroll cue and footer internal links.
- Confirmed mobile navigation retains Escape-to-close and closes after selecting a destination.
- Confirmed the scene loader still includes off-screen visibility handling and the scene implementation retains reduced-motion support.
- Checked project scripts: `build` is `next build`; `typecheck` is `tsc --noEmit`. These commands were not run locally in this environment.
- Vercel preview for the latest code was still BUILDING at the time of inspection. A READY build, browser-level route checks, real-device layout, keyboard/screen-reader walkthrough, WebGL fallback and social-cache checks remain outstanding.
