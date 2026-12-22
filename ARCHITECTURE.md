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

## Current 3D scene
- Canvas camera currently uses a fixed perspective setup.
- Main object is a layered icosahedron with wireframe shell.
- Three orbital torus meshes, a small set of orbit points, stars and sparkles provide depth.
- Pointer position influences core rotation.
- Canvas uses a constrained device-pixel-ratio range and low-power GPU preference.
- A DOM/CSS fallback exists for scene loading or unsupported WebGL.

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
