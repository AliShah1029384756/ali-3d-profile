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


## 2026-12-23 — Mobile navigation refinement
- Replaced the browser-default disclosure menu with a dedicated accessible mobile navigation component.
- Added a clear menu/close icon, an explicit expanded state, and 44px minimum touch target.
- Navigation now closes after selecting a destination, when tapping outside the menu, and when pressing Escape.
- Escape returns keyboard focus to the menu toggle; desktop navigation remains unchanged.
- Mobile visual QA on a physical device is still required before production release.


## 2026-12-23 — Phase 07 visual excellence
- Refined section-heading rhythm and improved the visual consistency of skill, project, and innovation surfaces.
- Added restrained icon containers and subtle card-top highlights without making informational project cards appear clickable.
- Corrected tablet layouts to use two-column grids between 721px and 980px, while preserving the single-column mobile layout and three-column wide-screen layout.
- Removed desktop stagger offsets at tablet widths to prevent uneven card alignment.
- Kept reduced-motion preferences respected; hover elevation is enabled only when motion is not reduced.
- Physical-device visual review and user screenshot confirmation remain outstanding.


## 2026-12-23 — Phase 08 3D experience 2.0
- Added responsive renderer pixel-ratio caps: compact/mobile viewports use a maximum DPR of 1.1, while wider layouts retain the 1.35 cap.
- The quality cap updates when the viewport crosses the mobile breakpoint or is resized.
- Kept the existing lightweight renderer settings, touch-friendly page scrolling, reduced-motion behavior, and CSS fallback.
- This is a conservative mobile GPU/memory optimization; no real-device frame-rate claim is made without physical testing.


## 2026-12-23 — Phase 08 compact-scene geometry optimization
- Added a compact-scene geometry profile for narrow scene viewports.
- Reduced satellite sphere segments and orbital ring segment counts on compact layouts while preserving the same orbital design, colors, and interaction.
- Reduced the central core's highest-detail icosahedron subdivision by one level on compact layouts.
- Wider layouts retain the original geometry detail; reduced-motion behavior remains unchanged.
- This reduces geometry complexity in the mobile scene; actual GPU frame-time and battery impact still require physical-device testing.


## 2026-12-23 — Phase 09 journey storytelling
- Reframed the journey introduction around the three verified themes represented in the profile: learning, teaching, and professional experience.
- Improved the milestone timeline hierarchy with clearer numbered markers, connected progression, and restrained content surfaces.
- Tuned spacing and typography for narrow screens while keeping the existing factual dates, roles, and descriptions unchanged.
- No new employers, qualifications, responsibilities, or achievements were added.
- Responsive visual review on a physical phone remains outstanding.


## 2026-12-23 — Phase 10 project showcase
- Reworked the project section introduction to frame the collection as a curated set of learning, assistive-technology, and interactive experiments.
- Elevated Spanish Seekho as the featured build, highlighting its verified 183 lessons across A1–C2 and Roman Urdu, Urdu, and English support.
- Gave the featured project a wider desktop layout and a more prominent visual hierarchy; it returns to a single-column full-width presentation on mobile.
- Distinguished the remaining entries as a project index without implying that every project card is clickable or publicly released.
- Kept project descriptions factual and retained the public GitHub profile link as the verified repository destination.
- Physical-device responsive and visual QA remains outstanding.


## 2026-12-23 — Phase 11 micro-interactions
- Added restrained hover and keyboard-focus feedback to desktop navigation, including a subtle animated underline.
- Added tactile pressed states for primary and secondary calls to action and the mobile navigation toggle.
- Improved the mobile menu toggle's visible hover/focus treatment while retaining its 44px touch target.
- Added clear pressed feedback to mobile navigation links and subtle transitions to journey milestones.
- Explicitly disabled the new transitions and smooth scrolling when reduced motion is requested.
- Kept project cards informational rather than presenting them as interactive links; no new animation dependency or service was introduced.
- Physical-device interaction and accessibility review remains outstanding.


## 2026-12-23 — Phase 12 professional credibility
- Replaced generic hero metadata with three verifiable background anchors: FAST-NUCES BS Computer Science (2022–2026), ongoing teaching and hostel service at Al-Bi’that (2022–present), and the 2026 Atlas Honda digital marketing internship.
- Updated the internship timeline to show the confirmed dates, 27 June–7 August 2026, and accurately describe the motorcycle-related work with the Lahore head-office team.
- Kept academic grades, GPA, and unearned certifications out of the public profile.
- Refined the background snapshot typography and wrapping so the longer evidence labels remain readable in the mobile three-column layout.
- Existing LinkedIn and GitHub destinations and Person structured-data links remain the verified public profile references.
- Physical-device review of the updated hero metadata remains outstanding.


## 2026-12-23 — Phase 13 final source and build audit
- Reviewed the homepage structure, responsive layout rules, mobile navigation behavior, 3D scene loading/fallback, keyboard focus treatment, and reduced-motion handling.
- Confirmed the mobile navigation exposes its expanded state, supports Escape and outside-pointer dismissal, and retains a 44px toggle target.
- Confirmed the 3D scene is dynamically loaded with a CSS fallback and has a visible keyboard-operable activation button.
- Reviewed canonical metadata, Open Graph/Twitter metadata, Person structured data, robots.txt, and sitemap.xml; the public profile references remain the verified GitHub and LinkedIn URLs.
- Vercel production build for Phase 12 completed successfully: Next.js compilation succeeded, type/lint validation ran, all six static pages were generated, and the deployment reached READY.
- Build output reports a 2.67 kB homepage route and 106 kB first-load JS; the 3D scene is dynamically loaded, so this route figure is not a complete measure of the scene's runtime cost.
- A Next.js edge-runtime warning remains for the generated Open Graph image route; the build completed successfully and no deployment failure was reported.
- Final physical-device checks remain open: mobile menu interaction, 3D touch activation and scrolling, small-screen text wrapping, and WhatsApp/social preview rendering. These cannot be honestly marked complete without a real-device review.
- Production remains unchanged; all phase work is confined to the dedicated preview branch.


## 2026-12-23 — Phase 14 scroll-reveal animation
- Added a small client-side IntersectionObserver controller for the hero, 3D scene, content sections, and footer.
- Added restrained fade-and-rise reveals as sections enter the viewport, with a short stagger for timeline milestones, skill cards, project cards, and innovation items.
- Kept the implementation dependency-free and one-shot: revealed elements are unobserved, avoiding continuous scroll handlers.
- Added a no-JavaScript fallback so content remains visible if the observer cannot run.
- Preserved reduced-motion preferences by skipping reveal setup for users who request reduced motion and providing CSS overrides.
- Tuned the movement distance and timing for mobile to keep the experience calm and lightweight.
- Source changes are on the dedicated preview branch; real-device motion smoothness and accessibility still require phone testing.


## 2026-12-27 — Phase 15 evidence-first content and visitor paths

- Corrected the Atlas Honda internship employer to **Atlas Honda Limited — Motorcycle Business**, with the confirmed MacLeod Road Head Office context in Lahore.
- Replaced the generic six-card project index with three selected engineering case studies: the collaborative AutiSmart team FYP, ClinicOS, and SchoolIEP. Each card now links to its public case study, source repository, and accurately labelled browser preview.
- Preserved AutiSmart team attribution and its non-clinical, non-diagnostic boundary.
- Labelled ClinicOS and SchoolIEP as academic prototypes; their browser previews are described as simulated/sample-data experiences rather than connected backend deployments.
- Removed the stale “183 lessons” Spanish Seekho claim. The product is now described by its verified A1–C2 learning pathways, with an explicit note that these are not official CEFR accreditation.
- Added Spanish Seekho and Arcade Lab as independent live products. Arcade Lab's documented 28-game collection is distinguished from the main engineering case studies.
- Presented VisionSpeak as a source-reviewed personal desktop prototype and labelled its browser preview as illustrative, not live YOLO inference.
- Removed SmartAttend AI from the personal-project list and moved it into teaching/mentorship context as a student-built project with separate ownership.
- Added a direct link to the current CV webpage, case-study/repository/product links, and Products/Teaching navigation destinations.
- Expanded the README and project-plan notes to make content attribution, preview limitations, and release gates explicit.
- Production remains unchanged. Vercel preview build and final typecheck are pending for this content batch; physical-device, accessibility and performance QA remain separate release gates.


### Phase 15 follow-up — CV artifact integrity

- Verified the existing public CV PDF in the legacy portfolio repository has PDF metadata dated 27 August 2026, before the 26 December employer correction.
- Replaced direct PDF links in the 3D profile with the current CV webpage; labels now say “View CV” rather than promising a current download.
- Added a release gate to refresh and verify the downloadable PDF before reintroducing a download CTA.


## 2026-12-27 — Phase 16 print-ready CV

- Added a dedicated `/cv` route inside the 3D portfolio, using the verified master profile and current project records.
- Included the corrected Atlas Honda Limited motorcycle-business internship, ongoing school/college teaching and hostel-w arden responsibilities, BSCS education, evidence-based technical skills, selected engineering work and independent products.
- Preserved team attribution for AutiSmart, academic-prototype boundaries for ClinicOS/SchoolIEP, CEFR accreditation caveat for Spanish Seekho, and the illustrative-preview limitation for VisionSpeak.
- Added a browser-native Print / Save as PDF action with A4 print styles; no stale PDF artifact is exposed.
- Updated hero/contact CV actions and sitemap to point to the new route.
- Typecheck, production build and rendered print-layout QA remain pending on the preview deployment.


## 2026-12-27 — Phase 17 keyboard navigation refinement

- Added a visible-on-focus “Skip to main content” link so keyboard users can bypass the hero and interactive 3D scene.
- Preserved the existing reduced-motion behavior for the new focus treatment.
- Latest preview build and keyboard QA remain pending.


## 2026-12-27 — Preview build verification

- Vercel preview deployment for commit `edb78f8da1ab11669af350aff00a72f7c43ae43d` reached **READY**.
- Next.js 15.5.31 compiled successfully; lint/type validity checks completed; static page generation completed (7/7).
- Build output includes the homepage, the new `/cv` route, `robots.txt`, and `sitemap.xml`.
- Shared first-load JavaScript is 103 kB; homepage route report is 2.97 kB. The 3D scene is dynamically loaded, so the route report is not the full interactive-scene payload.
- Non-blocking warnings: existing npm `cache-dir` environment configuration warning and the expected Edge-runtime/static-generation warning for the generated Open Graph image route.
- Build verification does not replace visual inspection, print-output testing, real-device QA, screen-reader checks, or performance measurements.


## 2026-12-27 — Phase 18 positioning and CV typography refinement

- Sharpened the hero positioning around healthcare, EdTech, full-stack engineering, AI integration, and teaching.
- Expanded Person structured-data expertise to include healthcare technology, AI orchestration, and interactive 3D web development.
- Corrected the CV stylesheet to use the actual Next.js font variables from the global design system.
- Preview rebuild and rendered visual QA remain required.


## 2026-12-27 — Phase 19 direct contact

- Added a direct email CTA to the contact section using the address already published in the current CV.
- Kept LinkedIn, GitHub and the print-ready CV route alongside email; no third-party contact form or paid backend is introduced.


## 2026-12-27 — Phase 20 design-token correction

- Reconciled legacy `--body-face` / `--display-face` references with the actual Next.js font variables `--font-body` / `--font-display` across the global stylesheet.
- This restores the intended typography consistently across the portfolio instead of silently falling back to Arial in those components.


## 2026-12-27 — Phase 21 response security headers

- Added `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, and a restrictive `Permissions-Policy` for camera, microphone, and geolocation.
- HSTS continues to be supplied by Vercel over HTTPS. A strict CSP is intentionally deferred until the 3D/WebGL and generated metadata routes have a dedicated compatibility test.


## 2026-12-27 — Phase 21 preview verification

- Vercel preview for commit `700757c` reached **READY**; Next.js compilation, lint/type validity checks, and static generation (7/7) succeeded.
- Homepage, `/cv`, `/robots.txt`, and `/sitemap.xml` returned HTTP 200.
- Confirmed `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, and Vercel HSTS headers on the preview.
- Confirmed the compiled CV stylesheet includes `@media print` and A4 page rules.
- Ten public case-study, product, and demo destinations were fetched successfully; no URL errors were returned.
- Preview responses carry Vercel's expected `noindex` header. Production indexing is reserved for the production domain after release.
- Real-device, visual typography/layout, print-output, screen-reader, and full performance QA remain open.


## 2026-12-27 — Phase 22 branded favicon

- Added a lightweight custom SVG favicon aligned with the AN brand mark and dark-blue visual identity.
- The App Router favicon convention serves it automatically; final head/build verification remains pending.


## 2026-12-27 — Phase 23 source-backed case-study system

- Added five first-party static case-study routes: AutiSmart, Personal AI Agent, VisionSpeak, Spanish Seekho, and Arcade Lab.
- Replaced links to older external ClinicOS/SchoolIEP case-study pages with first-party case studies based on the canonical source records.
- Removed ClinicOS and SchoolIEP from the featured list because their canonical audits explicitly say individual solo/team contribution needs owner confirmation; their previews are disconnected sample-data experiences. No repository source was changed.
- Promoted Personal AI Agent and VisionSpeak into the selected engineering work list with explicit prototype/runtime/hardware QA boundaries.
- Kept Spanish Seekho and Arcade Lab as independent products with their live product and repository links.
- Updated the CV to the same verified project selection and added all five case-study routes to the sitemap.
- The previous Phase 15 project selection is superseded by this ownership/evidence-based selection.


## 2026-12-27 — Latest build and release checkpoint

- Latest branch head `6de7b01b3384bc6fdf3d028741d0907b7dfac418` reached Vercel **READY**.
- Next.js 15.5.31 compiled successfully, lint/type validation completed, and static generation completed (13/13).
- Build output includes the CV, favicon, robots, sitemap, and all five static project case-study routes.
- External preview fetches remain blocked by Vercel authentication (`login_required`); browser-based visual QA did not start because the connected automation wallet balance is insufficient.
- Production `main` remains unchanged. The PR remains draft pending visual, device, accessibility, performance, print, and final release checks.
