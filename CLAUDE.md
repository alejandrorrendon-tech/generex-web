# Web Design Project — House Rules

This project follows **Emil Kowalski's design engineering philosophy** (animations.dev). The goal is impeccable UI/UX — taste over flash, speed over delight.

## Tech stack (target)
- **Runtime:** Bun (preferred) or Node 22+
- **Framework:** Next.js 15 (App Router, RSC)
- **Styling:** Tailwind CSS v4
- **Animation:** Motion (formerly Framer Motion) v12 — `import { motion } from "motion/react"`
- **Components:** shadcn/ui + components pulled from 21st.dev via Magic MCP
- **Language:** TypeScript, strict

## Animation rules (Emil Kowalski)

### The frequency test — does this animation deserve to exist?
- **100+ times/day** (keyboard shortcuts): **No animation.** Repetition makes it feel slow.
- **Tens of times/day** (hovers): drastically reduce or remove
- **Occasional** (modals, drawers): standard animation OK
- **Rare** (onboarding): can add delight

Every animation must answer "why does this animate?" — spatial consistency, state indication, explanation, feedback, or preventing jarring change. "Looks cool" is not an answer.

### Easing — never `ease-in` on UI
| Situation | Easing |
|---|---|
| Entering/exiting | `ease-out` |
| Moving/morphing on-screen | `ease-in-out` |
| Hover, color change | `ease` |
| Constant motion | `linear` |
| Default | `ease-out` |

Custom curves to keep in `globals.css`:
```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
```

### Duration — under 300ms or it's broken
| Element | ms |
|---|---|
| Button press feedback | 100–160 |
| Tooltips/small popovers | 125–200 |
| Dropdowns/selects | 150–250 |
| Modals/drawers | 200–500 |
| Marketing/hero | Can exceed 300 |

Exit faster than enter (e.g. 300ms in, 200ms out).

### Hard rules
- **Never** `transform: scale(0)` for entry — use `scale(0.95) + opacity: 0`. Real objects don't vanish.
- **Never** `transition: all` — name the property: `transition: transform 200ms ease-out`.
- **Never** animate keyboard-initiated actions.
- **Only** animate `transform` and `opacity` (GPU). Avoid width/height/padding/margin.
- **Popovers** scale from trigger: `transform-origin: var(--radix-popover-content-transform-origin)`. Modals stay centered.
- **Hover effects** behind `@media (hover: hover) and (pointer: fine)`.
- **Stagger** lists with 30–80ms between items, never block interaction.
- **Springs** for gestures/interruptible motion. Apple-ish config: `{ type: "spring", duration: 0.5, bounce: 0.2 }`. Keep bounce 0.1–0.3.

### Motion / Framer Motion caveat
`<motion.div animate={{ x: 100 }} />` runs on **main thread** (not GPU-accelerated). For perf, use full transform strings:
```tsx
<motion.div animate={{ transform: "translateX(100px)" }} />
```
CSS animations beat JS under load — use CSS for predetermined motion, Motion for dynamic/interruptible.

### Reduced motion
```css
@media (prefers-reduced-motion: reduce) {
  /* Keep opacity/color. Remove transforms. */
}
```

## Review checklist
- [ ] No `transition: all`
- [ ] No `ease-in` on UI
- [ ] No `scale(0)` entries
- [ ] No animations on keyboard actions
- [ ] Durations < 300ms (except marketing)
- [ ] Hover gated by `(hover: hover)`
- [ ] Popovers scale from trigger
- [ ] Exit faster than enter
- [ ] Lists staggered 30–80ms
- [ ] Only `transform` + `opacity` for perf-critical motion

## When in doubt
Speed > delight. Taste = trained instinct from studying great work. If you can't justify *why* something animates, delete the animation.
