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
