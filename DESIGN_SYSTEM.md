# Design System — ALI: Beyond the Screen

## Experience direction
Premium hybrid 3D portfolio: an unmistakably visible interactive digital universe paired with restrained, readable editorial content. Futuristic, but not cluttered or excessively neon.

## Identity
- Public name: **Syed Muhammad Ali Naqvi**
- Brand label: **ALI — Beyond the Screen**
- Public professional headline: **Full-Stack Software Engineer | AI Integration | CS Educator**
- Supporting idea: meaningful digital experiences across software engineering, AI, healthcare and education.
- Website copy: English.

## Initial visual tokens
| Token | Value | Use |
|---|---|---|
| Midnight | `#050914` | Main background |
| Electric blue | `#54A8FF` | Accent and interactive emphasis |
| Ice blue | `#C8E6FF` | Bright text and highlights |
| Muted text | `#8B9BB4` | Supporting copy |
| Fine border | `rgba(143,190,255,0.16)` | Dividers and surfaces |

These are the current starting values, not a final locked palette. Phase 02 may refine them.

## Visual principles
1. 3D must be visually prominent in the hero, not a tiny decorative object.
2. Use depth, scale, orbital motion, layered materials and controlled blue lighting to create a clear focal point.
3. Keep content sections calm and legible so the 3D centerpiece remains special.
4. Use glass/material effects selectively; avoid generic card grids and excessive glowing borders.
5. Keep typography responsive, high contrast and readable on narrow mobile screens.
6. Use real project imagery and accurate descriptions only after verification.

## Interaction principles
- Touch and pointer interaction should feel deliberate and predictable.
- Essential actions must have visible tap targets and keyboard focus states.
- Scrolling and conventional anchor navigation must remain available alongside 3D navigation.
- No hover-only content or controls.
- Motion should support orientation and feedback, not compete with reading.
- Honor `prefers-reduced-motion`.

## Responsive priorities
- Design and test mobile layouts first.
- Adapt scene complexity and canvas resolution to device capability.
- Prevent horizontal overflow, overlapping text/scene elements and controls hidden behind the canvas.
- Preserve a useful DOM fallback when WebGL is unavailable.

## Photography
No temporary/generated face is to be presented as the user's real portrait. Add the user's approved real photograph only in Phase 12.


## Detailed interaction and layout specification (Phase 02)
### Layout system
- Content container: maximum width 1180–1240 px for primary editorial layouts.
- Mobile side gutters: 18–22 px; tablet gutters: 24–32 px; desktop gutters: 32–48 px.
- Mobile-first breakpoints: compact 380 px, mobile 720 px, tablet 980 px, wide desktop 1280 px. Treat these as layout guidance, not rigid device categories.
- Hero: desktop two-column composition with copy and a dominant 3D scene; mobile becomes a deliberate vertical composition with the 3D scene as a major visual focal point, never squeezed into a tiny decoration.
- Content sections use varied editorial compositions, timelines, constellations and project case-study layouts rather than repeating generic cards.
### Typography
- Primary direction: clean geometric sans-serif with a strong display face for headings and highly legible body copy.
- Name and hero title: responsive, tight tracking, controlled line breaks; full public name must remain readable on narrow phones.
- Body: comfortable line-height (approximately 1.65–1.85); metadata uses restrained uppercase tracking.
- Avoid relying on Arial as the final visual identity; select and self-host or use an optimized open font in implementation after confirming licensing and loading behavior.
### 3D composition
- Main identity object must be large enough to read as the hero's focal point.
- Use layered geometry, a clear silhouette, material contrast, controlled emissive lighting and orbital depth.
- Use a coherent set of orbital paths with distinct speeds/planes, not arbitrary decorative rings.
- Particles should provide scale and atmosphere, not visual noise; adaptive count and DPR are required.
- Camera composition must keep the central object and any labels inside the safe viewport on both portrait and landscape layouts.
### Motion language
- Idle movement: slow, continuous and calm.
- Pointer/touch response: subtle parallax and object orientation; do not require dragging to understand the page.
- Transitions: short and purposeful; avoid constant competing animations.
- Reduced-motion mode: static or near-static scene with all content and actions preserved.
### Surface and lighting
- Deep navy base, restrained blue gradients, ice-blue highlights.
- Glass surfaces only where they improve hierarchy or focus; avoid applying blur to every panel.
- Use rim/key/fill lighting to separate the central object from the background.
- Keep contrast high enough for readable text and visible interactive states.
### Accessibility and input
- Keyboard focus states must be visible.
- Touch targets should generally be at least 44 × 44 CSS px.
- No hover-only content.
- 3D canvas must not obscure navigation or intercept scrolling/taps intended for DOM controls.
- Keep a semantic DOM representation of all essential profile content.
### Phase 02 completion checklist
- [x] Final palette and semantic color tokens approved in code/docs.
- [x] Display/body typography selected (Space Grotesk + Inter via next/font optimization).
- [x] Spacing, container and responsive rules documented; implementation refinement remains.
- [ ] 3D material, lighting and depth language finalized.
- [ ] Motion timing and reduced-motion behavior finalized.
- [ ] Hero composition rules specified for mobile portrait, mobile landscape and desktop.
- [ ] Accessibility and touch interaction rules documented.


## Scene-specific visual decisions
- Core material: cool metallic blue with controlled emissive light and a subtle translucent quality.
- Geometry: layered icosahedral structure with a bright wireframe shell and a smaller inner wireframe.
- Orbital system: three rings with different radii, planes, opacity and angular speeds; three small satellites provide depth cues.
- Lighting: cool key light, restrained blue fill and a soft cyan rim source.
- Interaction: pointer movement gently changes core orientation; tap/click activates a smooth pulse and brighter material state.
- Loading fallback: a CSS-rendered geometric core with orbital ellipses, so the hero still has a designed focal point before WebGL is ready or when it is unavailable.
- Mobile adaptation: camera pulls back on narrow portrait ratios; stars, sparkles and decorative points reduce on compact viewports.


## Phase 04 — Digital universe construction
- The identity core should read as a luminous engineered object, not a flat glowing sphere.
- Atmospheric shells use very low-opacity additive blue light to create depth without obscuring the core.
- Five orbital layers use varied radii, orientations and restrained opacity; one partial arc adds a deliberate visual break.
- Satellite objects are slightly larger and spaced across the orbital system to make depth legible at hero scale.
- Keep the name label inside the camera's lower safe area; avoid letting orbital geometry compete with hero copy.
- Mobile quality remains adaptive, and reduced-motion mode must retain a static, understandable composition.
