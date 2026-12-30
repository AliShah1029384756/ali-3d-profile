# Architecture

## Current application
- Framework: Next.js App Router (15.x)
- Language: TypeScript with strict mode enabled
- UI: React 19
- 3D: Three.js, React Three Fiber, and Drei
- Motion: Motion library
- Styling: Tailwind CSS is configured; the current main visual layer is authored in `src/app/globals.css`
- Icons: lucide-react
- Hosting: Vercel, connected to GitHub repository `AliShah1029384756/ali-3d-profile`

## Current route and component flow
```
src/app/layout.tsx
  └── src/app/page.tsx
        ├── Header / responsive navigation
        ├── Hero
        │     └── src/components/scene/SceneLoader.tsx
        │           ├── SceneFallback.tsx
        │           └── DigitalScene.tsx (client-only dynamic scene)
        ├── Identity
        ├── Journey
        ├── Skills
        ├── Projects
        ├── Innovation
        ├── Contact
        └── Footer
```

## Current 3D scene (engine foundation)
- A dedicated camera rig adapts camera distance to portrait, compact and wide aspect ratios.
- The identity core combines a physical-material icosahedron, wireframe shells and three independently rotating orbital rings.
- Three orbiting satellites add depth and motion.
- Pointer position smoothly influences core orientation; tapping/clicking the core toggles a gentle activation pulse and material highlight.
- Background star, sparkle and decorative-point counts reduce on compact viewports.
- Frame delta is clamped for stable motion after frame drops; renderer DPR is capped and low-power preference is retained.
- Scene code is dynamically loaded on the client; a styled DOM/CSS fallback is available while loading or when WebGL is unavailable.
- Mobile canvas uses vertical page-scroll touch behavior while allowing horizontal pointer interaction.
- The scene subscribes to the operating-system reduced-motion preference and stops continuous motion when requested.
- A visually hidden-until-focused semantic button exposes core activation to keyboard and assistive-technology users; the scene wrapper is an interactive group rather than a static image.

## Target architecture principles
1. Keep the 3D experience isolated into reusable client components under `src/components/scene/`.
2. Keep meaningful copy, navigation, headings, links and project information in semantic DOM components.
3. Keep scene state local to the scene; avoid unnecessary global state or backend dependencies.
4. Use adaptive quality tiers (device capability and viewport aware) for particle counts, DPR, effects and animation cost.
5. Respect reduced-motion preferences and provide a readable non-WebGL fallback.
6. Make all essential navigation and actions usable by touch and keyboard; never rely on hover alone.
7. Lazy-load expensive scene code and avoid blocking the page's core content on WebGL.
8. Avoid adding libraries unless a clear need and performance cost are justified.

## Constraints
- Initial release is a static/public profile; no authentication, database, or paid API.
- Mobile is the primary experience and primary QA target.
- The real profile photograph is intentionally deferred to the final identity phase.
- Other repositories and deployed websites are outside this project's scope.


## Phase 04 scene composition
- The central core is surrounded by two low-opacity additive atmospheric shells.
- Five orbital paths create depth through varied radii and planes, including a partial arc.
- Three satellites sit on distinct orbital radii; all continuous orbital motion is disabled when reduced motion is requested.
- Keep scene geometry in the client-only React Three Fiber canvas; semantic activation remains in the DOM via SceneLoader.


## Phase 04 rendering optimization
- Decorative identity-field points are rendered through a single Three.js InstancedMesh rather than one mesh per point.
- Per-instance transforms and colors are populated from a memoized deterministic point layout; compact viewports keep the reduced point count.
- This reduces individual draw submissions for the decorative point field without changing the semantic DOM or interaction model.


## Motion layer (initial implementation)
- `src/components/Reveal.tsx` provides a reusable client-side scroll-reveal wrapper using the already-installed Motion for React package.
- The page applies restrained staggered reveals to journey, skills, projects and innovation content.
- The hero uses CSS entrance motion; card, navigation and action feedback remains CSS-based to avoid unnecessary JavaScript.
- Reduced-motion preferences disable the motion layer, and a `noscript` fallback keeps animated content visible without JavaScript.
- This layer is intentionally additive: all content remains semantic DOM and the 3D scene continues to manage its own animation lifecycle.
