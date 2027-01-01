# Changelog

Project: **ALI — Beyond the Screen**  
Repository: `AliShah1029384756/ali-3d-profile`

## 2026-12-22 — Phase 01 audit baseline
- Confirmed the repository uses Next.js App Router, React 19, TypeScript, Three.js, React Three Fiber, Drei, Motion, Tailwind CSS and lucide-react.
- Confirmed the current homepage contains identity, journey, skills, project, innovation and contact sections.
- Confirmed the existing hero scene is a layered icosahedron with orbital rings, stars, sparkles and basic pointer-driven rotation.
- Confirmed a client-only scene loader and CSS fallback are present.
- Confirmed a Vercel production deployment exists and reports READY.
- Recorded that the current scene is a foundation, not the planned full interactive 3D universe.
- Added the master roadmap, architecture notes and initial design-system specification.
- No unrelated repositories or websites were changed.

## Planned next
- Complete the remaining Phase 01 checks: baseline build/typecheck evidence, asset inventory, metadata/social preview review, deployment access/visibility and mobile layout risks.
- Then move to Phase 02: visual identity system.


## 2026-12-22 — Phase 01 completed
- Confirmed the production deployment for commit `4f23fddfe8c40408849ec2e7ee954c58c4101891` reached READY at the verified production domain.
- Verified Vercel's Next.js production build: compilation succeeded, lint/type validity checks ran, static page generation completed, and build outputs deployed.
- Recorded baseline route bundle report: 103 kB shared first-load JS and 1.43 kB homepage route (does not represent the entire lazy-loaded 3D scene cost).
- Audited the existing 3D scene and responsive CSS. It remains a starter scene; mobile source layout is responsive, but real-device visual and performance testing is still outstanding.
- Identified missing explicit Open Graph/Twitter preview image metadata for a later SEO/social phase.
- Phase 01 marked complete for repository/deployment baseline. Real-device QA remains in Phase 10 and social image setup in Phase 11.


## 2026-12-22 — Phase 02 visual identity implementation started
- Locked the initial semantic palette: midnight background, raised navy surfaces, electric-blue interaction accents, ice-blue highlights, readable muted text and restrained glow.
- Added reusable CSS tokens for surfaces, borders, text, shadows, radii, content widths, responsive gutters and motion durations.
- Added Space Grotesk display typography and Inter body typography through Next.js font optimization.
- Applied display typography to headings and brand/section labels, and added visible keyboard focus styling.
- Phase 02 remains in progress pending deployment verification and scene-specific lighting/material and responsive composition decisions.


## 2026-12-22 — Responsive 3D engine foundation
- Fixed the font token naming conflict and removed unused self-referential aliases.
- Added responsive camera framing based on viewport aspect ratio.
- Added three orbiting satellite elements and distinct orbital motion.
- Made the central 3D core tappable/clickable with a smooth activation pulse and material highlight.
- Added compact-viewport reductions for stars, sparkles and decorative points.
- Clamped frame delta to reduce sudden motion jumps after slow frames.
- Added interaction guidance for touch and pointer users.
- Added a designed CSS fallback for scene loading and unavailable WebGL.
- Added mobile canvas touch behavior that preserves vertical page scrolling.
- Build/deployment verification for these latest code changes is pending; do not call this release-ready yet.

- Tuned the compact 3D quality breakpoint to the scene viewport width so a narrow desktop scene column is not unnecessarily treated as a phone-sized canvas.


## 2026-12-22 — Phase 03 accessibility and deployment QA
- Confirmed the production deployment for commit dfb3f80 reached READY.
- Vercel build output confirmed successful Next.js compilation, lint/type validation and static page generation.
- Added runtime prefers-reduced-motion handling for the 3D scene; continuous core, orbit, star and sparkle motion stops when reduced motion is requested.
- Added a keyboard-focusable semantic control for activating/deactivating the central core.
- Changed the scene wrapper semantics from a static image role to an interactive group.
- Actual-device mobile testing and WebGL-disabled fallback testing remain outstanding.


## 2026-12-22 — Phase 04 digital universe foundation
- Enlarged the central icosahedral identity core and added two subtle additive atmospheric shells.
- Expanded the orbital system from three to five paths, including a partial arc for visual rhythm.
- Increased satellite scale and orbital radii for clearer depth and spatial hierarchy.
- Adjusted the identity label position to keep it within the camera composition.
- Phase 04 remains in progress pending responsive framing and mobile performance verification.


## 2026-12-22 — Phase 04 point-field optimization
- Replaced individually rendered decorative point meshes with one InstancedMesh.
- Preserved deterministic positions, per-point scale and the alternating ice-blue/electric-blue palette.
- Kept the compact viewport's lower point count.
- This is a source-level rendering optimization; actual device frame-rate impact still requires real-phone testing.


## 2026-12-30 — Profile accuracy and first motion pass
- Corrected the internship entry to Atlas Honda Pakistan (not Atlas Honda Cars), with the verified role, dates and Lahore head-office location.
- Added documented Power BI, Microsoft Fabric, data modelling and DAX exposure to the internship description.
- Added a reusable accessible scroll-reveal component using the existing Motion dependency.
- Applied staggered reveals to timeline, skills, project and innovation items.
- Added a restrained staggered hero entrance and interaction feedback for cards, navigation and buttons.
- Preserved reduced-motion behavior and a no-JavaScript visible-content fallback.
- Work is isolated on `fix/profile-accuracy-and-motion-prep`; production `main` was not modified.
- Preview deployment was queued for validation; no production release was made.


## 2026-12-30 — Public profile content reconciliation
- Replaced the starter project list with six public-CV-backed project summaries: AutiSmart, ClinicOS, SchoolIEP, EduConnect, MERN E-Commerce Platform, and Multiplayer Chess Game.
- Added an explicit non-diagnostic statement to the AutiSmart summary.
- Deferred VisionSpeak and SmartAttend-AI from the featured grid until repository mapping and status are verified.
- Refined the skills taxonomy to distinguish engineering, backend/API, AI orchestration, BI exposure, systems/programming, and education.
- Split school / computer-lab work and hostel-warden work into separate timeline entries; avoided assuming an unverified end date for the school role.
- Kept project-specific links out until repository visibility and destinations are verified.


## 2026-12-30 — keyboard navigation and project-card clarity
- Added a skip-to-content link for keyboard and assistive-technology users.
- Removed a misleading arrow icon from static project cards; cards are clearly presented as selected project summaries until verified detail destinations are available.
- Committed the changes to the isolated working branch. A new preview build is required for validation.


## 2026-12-31 — expandable project summaries
- Added native `<details>` disclosures to the six featured project cards, reducing always-visible text density while preserving access to each project overview.
- Styled the disclosure summary as a clear, keyboard-accessible control with a visible focus state and reduced-motion-aware indicator.
- Used only existing verified descriptions; no new project claims or links were added.


## 2026-12-31 — SEO/social preview build repair
- Added crawler directives and a canonical single-page sitemap through Next.js metadata routes.
- Added branded 1200×630 Open Graph and Twitter/X image routes.
- Diagnosed the first preview build failure from Vercel build logs: Satori rejected a text-plus-span name container without explicit flex display.
- Corrected the name container in both image routes with explicit flex layout and baseline alignment.
- A fresh preview deployment is queued; route and image verification is pending. Production was not changed.


## 2026-12-31 — Canonical metadata and SEO route verification
- Added an explicit canonical URL and Open Graph URL pointing to the production domain `https://ali-3d-profile.vercel.app`.
- Latest preview commit `927560b648eb64cc9292ff15a47d7414f3ff1c43` reached Vercel READY.
- Verified homepage HTTP 200; HTML includes the canonical link, matching Open Graph URL, branded Open Graph image and Twitter/X large-image metadata.
- Verified `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, and `/twitter-image` all return HTTP 200. Both social image routes serve PNG output.
- Search indexing and third-party social cache refresh are not verified by these route checks.
- All changes remain on `fix/profile-accuracy-and-motion-prep`; production `main` was not changed.


## 2026-12-31 — Reduced-motion rendering and profile accuracy
- Configured the 3D Canvas to use demand-based rendering when reduced motion is enabled, avoiding an unnecessary continuous render loop for the static scene.
- Added legacy Safari support for motion-preference change subscriptions via `addListener/removeListener` fallback.
- Commit `37b5aa7` reached Vercel READY; verified preview homepage HTTP 200 and canonical URL metadata.
- Corrected the teaching institution spelling to `Al-Bi’that Boys School & College` in commit `d122002`; its deployment is still being verified.
- Physical device, screen-reader, and WebGL-disabled testing remain outstanding. No production deployment or merge was performed.


## 2026-12-31 — final source and preview audit
- Verified the latest feature-branch deployment for commit `55f566a19ea6c75f40f613d3255f616336398216` reached READY. The preview homepage returned HTTP 200 and served the corrected `Al-Bi’that Boys School & College` timeline entry.
- Rechecked homepage canonical/Open Graph metadata and the `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, and `/twitter-image` routes; all returned HTTP 200. Preview uses a `noindex` response header, as expected.
- Re-reviewed the scene, fallback, mobile navigation and responsive stylesheet source. No additional code change was justified without a browser/device visual regression pass. CSS selector consolidation remains a cleanup opportunity because the stylesheet has layered phase-specific overrides.
- Confirmed the working branch is 49 commits ahead of `main`, 0 behind. No pull request merge or production deployment was made.
- Release gates still open: physical mobile/touch/performance testing, keyboard and screen-reader walkthrough, WebGL-disabled fallback testing, and live reduced-motion activation verification. Search indexing and social-platform cache refresh are not implied by endpoint checks.


## 2026-12-31 — Correct ongoing hostel warden and mentoring timeline
- Corrected the Journey entry for “Hostel Warden & Student Mentor” at Bethat Trust Student Hostel from the incorrect August 2026 end date to **AUG 2022 — PRESENT**.
- Clarified in the role description that hostel operations, student welfare, discipline and academic guidance continue.
- Committed to `fix/profile-accuracy-and-motion-prep` as `d64efd2ba07b098a5a5f15d98b215cdd6e92e85f`; preview verification is pending.
- Production `main` remains untouched.


## 2026-12-31 — Batch 01: mobile clarity and touch comfort
- Refined the mobile hero layout, 3D scene width, title scaling and supporting text measure.
- Allowed hero metadata to wrap naturally on narrow screens.
- Increased mobile menu and navigation link touch targets.
- Improved the mobile scene instruction label's legibility.
- Recorded remaining real-device and measured-contrast checks as pending; no visual QA claim is made.


## 2026-12-31 — Batch 02: accessibility foundations
- Raised contrast for secondary text and small interface labels.
- Standardized focus-visible outlines across links, buttons and disclosure controls.
- Exposed the 3D scene's interaction instructions to assistive technology and associated them with the scene group.
- Preserved the keyboard-operable core activation control with its pressed state.
- Recorded formal contrast, screen-reader and device testing as outstanding; no WCAG conformance claim is made.


## 2026-12-31 — Batch 03: 3D rendering efficiency
- Added IntersectionObserver-based scene visibility tracking.
- Paused continuous 3D animation while the scene is outside the viewport, using demand rendering until it returns.
- Kept reduced-motion rendering in demand mode and retained a safe fallback for browsers without IntersectionObserver.
- Lowered the maximum canvas DPR from 1.35 to 1.25 to reduce high-density rendering work.
- Device-level performance and battery impact remain to be measured; no FPS or battery claims are made.


## 2026-12-31 — Batch 04: content discovery and navigation
- Routed the hero's primary call to action directly to the selected-project section.
- Added the Focus / Innovation section to both desktop and mobile navigation.
- Clarified what the selected-project cards contain and removed copy that made the section sound like unfinished placeholder content.
- Kept all six project summaries and avoided unverified repository/live-demo links or unsupported outcome claims.
- Preview and device-level visual QA remain pending.


## 2026-12-31 — Batch 05: final source and deployment QA
- Reconciled desktop and mobile navigation with all six homepage section anchors.
- Rechecked scene instructions, semantic keyboard control, reduced-motion handling, visibility-aware rendering, and the fallback path at source level.
- GitHub comparison confirms the feature branch is 70 commits ahead of `main` and 0 behind; production remains untouched.
- The latest available preview is READY and its homepage, robots, sitemap, Open Graph image, and Twitter image routes return HTTP 200. Its deployed commit is `b4c7a181`, which predates the later ongoing-hostel-role correction `d64efd2`; a fresh preview for the branch head is still required.
- Physical mobile, screen-reader, WebGL-disabled, reduced-motion interaction, search-indexing and social-cache checks remain outstanding. This is not a release approval.


## 2027-01-01 — Batch 06: project credibility and visual presentation
- Added verified case-study, sample-preview and repository destinations across the six featured projects where available.
- Added source-backed technology tags and clear maturity labels for academic projects, prototypes and sample-data previews.
- Corrected E-Commerce Storefront wording to avoid claiming a fully transactional backend that is not present in the inspected source.
- Preserved AutiSmart's non-diagnostic disclaimer and explicit team-project attribution.
- Refined project cards with a richer blue surface treatment, status labels, stack chips and keyboard-focusable action links.
- Updated homepage content and project-card styling on the isolated feature branch; preview deployment and browser/device QA are pending.


## 2027-01-01 — Batch 07: professional contact experience
- Reworked contact content to make relevant professional conversation areas immediately clear.
- Added a responsive premium contact panel with subtle orbital accents and compact topic chips.
- Retained only verified LinkedIn and GitHub contact destinations; did not invent an email address or response-time commitment.
- Updated project plan and changelog on the isolated feature branch. Preview deployment and visual verification pending.


## 2027-01-01 — Batch 08: hero hierarchy and responsive 3D balance
- Improved hero type hierarchy and constrained text measure for cleaner reading.
- Added subtle orbital framing and refined scene glow to complement the existing 3D canvas.
- Reduced the mobile 3D scene footprint and tuned responsive spacing, CTAs, and metadata for narrow screens.
- Preserved reduced-motion support and existing content. Deployment/visual QA pending; production remains untouched.


## 2027-01-01 — Batch 09: 3D identity narrative
- Added explanatory copy around the 3D centerpiece to connect it to the portfolio's build/learn/teach identity and professional focus.
- Added accessible live feedback for core activation and refined the scene's supporting captions for mobile and desktop.
- Preserved existing canvas controls and reduced-motion behavior. Manual assistive-technology/device QA remains pending; production untouched.


## 2027-01-01 — Batch 10: coordinated 3D activation response
- Connected core activation to the surrounding atmosphere and orbital paths with a restrained coordinated light response.
- Reused the existing activation state; no new dependency or continuous animation behavior was added. Reduced-motion handling remains intact.
- Real-device and assistive-technology verification remains pending; production untouched.


## 2027-01-01 — Batch 11: scene depth and camera framing
- Added a soft directional key light and slightly balanced ambient lighting to give the 3D core clearer facets and depth.
- Tuned responsive camera distances for portrait, compact and wide aspect ratios to keep the orbital system more consistently framed.
- No shadows or new dependencies added; reduced-motion and interaction paths remain unchanged. Real-device visual QA pending; production untouched.


## 2027-01-01 — Batch 12: resilient 3D fallback
- Polished the static fallback core and backdrop, and explicitly kept the WebGL canvas transparent so the fallback remains visible during loading or when WebGL is unavailable.
- Kept the existing accessible activation control and explanatory text unchanged.
- Reduced-motion fallback remains static. Browser-level WebGL-disabled and slow-loading checks are still pending; production untouched.


## 2027-01-01 — Batch 13: 3D interaction feedback
- Added grab/pointer cursor feedback for the interactive core and stronger keyboard focus styling for the accessible activation control.
- Scene instructions gain a restrained focus cue when keyboard users reach the control. Existing tap/click activation and live status announcements remain in place.
- No production changes. Touch-device and screen-reader verification remain pending.


## 2027-01-01 — Batch 14: visual continuity
- Added restrained blue transition details between hero, identity and selected projects.
- Harmonized the 3D scene surface and project-card styling with the existing blue visual system; retained responsive and reduced-motion behavior.
- CSS-only refinement. Production untouched; final visual QA pending.


## 2027-01-01 — Batch 15: typography rhythm
- Refined section labels, headings, intro paragraphs and project-card text hierarchy for more consistent scanning and readability.
- Added mobile-specific type adjustments; no content changes. Physical-device visual review remains pending.


## 2027-01-01 — Batch 16: navigation polish
- Improved desktop nav link feedback and mobile menu open/focus/hover presentation.
- Added safe viewport-constrained scrolling for the mobile menu and clearer anchor landing offsets.
- Preserved native details semantics and existing Escape/link close behavior. Production untouched; physical device QA pending.


## 2027-01-01 — Batch 17: contact and footer finish
- Refined contact panel styling and label readability without inventing contact information.
- Added an accessible footer Back to top link and improved small-screen footer wrapping.
- Preserved the existing brand sign-off and dynamic year. Production untouched; device QA pending.


## 2027-01-01 — Batch 18: source-level technical QA
- Static checks passed for duplicate/missing in-page anchors and key mobile navigation behaviors.
- Confirmed scene visibility optimization and reduced-motion code paths remain present.
- Feature branch comparison: 114 ahead / 0 behind `main`; no merge or production release.
- Latest Vercel preview was still BUILDING during inspection. No local build/typecheck or real-device/browser QA is claimed; those checks remain pending.
