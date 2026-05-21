# Ampere.sh — 18s Playful Remotion Ad

## Quick Start

```bash
npm install
npm start          # Preview in browser
npm run build      # Render to out/video.mp4
```

## Structure

| File | Purpose |
|------|---------|
| `src/index.tsx` | Entry point |
| `src/Root.tsx` | Composition definition |
| `src/Video.tsx` | Scene sequencer |
| `src/scenes.tsx` | 6 warm playful scenes |
| `src/components.tsx` | Reusable: FriendlyCard, BouncyReveal, Sparkle, StatusDot, etc. |
| `src/constants.ts` | Warm colors, fonts, timing |

## Scenes (18s @ 30fps)

| Scene | Time | Content |
|-------|------|---------|
| 1 | 0:00–0:03 | "Still setting up servers… manually?" + confused wobble + floating cards |
| 2 | 0:03–0:06 | "Deploy AI Agents in 60 Seconds." + sparkles + green underline |
| 3 | 0:06–0:09 | White status card + bouncing green dot + "Always Online" |
| 4 | 0:09–0:13 | Pastel app chips (Gmail, Slack, GitHub, Telegram) with curved SVG lines |
| 5 | 0:13–0:16 | "Stop" wobbles away sadly → "Start Building" bounces in happily |
| 6 | 0:16–0:18 | Logo bounce + "With Ampere.sh" + warm gradient CTA |

## Key Differences from Dark Version

- **Warm palette**: #FDFCF8 background, soft pastels, charcoal text
- **Bouncy springs**: `damping: 10-12, stiffness: 120-140` for overshoot
- **Confused wobble**: "servers… manually?" shakes like a puzzled character
- **Sparkles**: Star pops around "60 Seconds"
- **Curved lines**: SVG quadratic bezier connections between chips and center node
- **Pastel chips**: Soft pink, peach, yellow, green backgrounds
- **Warm gradient CTA**: Purple-to-peach button

## Colors

- Background: #FDFCF8
- Cards: #FFFFFF with soft shadows
- Text: #2E2E2E
- Purple: #936CEB
- Green: #22C55E
- Peach: #FB923C
- Yellow: #FBBF24
