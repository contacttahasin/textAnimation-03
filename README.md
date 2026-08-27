# Stroke Text Animation

SVG stroke-drawing text animation built with Next.js (App Router), Tailwind CSS v4, and GSAP.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Usage

```tsx
import StrokeText from '@/components/StrokeText';

<StrokeText
  text="Draw Attention"
  strokeColor="#A78BFA"
  fillColor="#F8FAFC"
  strokeWidth={1.4}
  drawDuration={1.6}
  fillDelay={0.2}
  stagger={0.05}
  ease="power2.out"
  trigger="mount"
  fillMode="wipe"
  fontSize={128}
  fontWeight={800}
  letterSpacing={-4}
  reverse={false}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `'Draw Attention'` | Text to animate. |
| `strokeColor` | `string` | `'#A78BFA'` | Outline color. |
| `fillColor` | `string` | `'#F8FAFC'` | Fill color. |
| `strokeWidth` | `number` | `1.4` | Outline thickness. |
| `drawDuration` | `number` | `1.6` | Seconds for the stroke draw. |
| `fillDelay` | `number` | `0.2` | Delay between draw and fill. |
| `stagger` | `number` | `0.05` | Per-character stagger. |
| `ease` | `string` | `'power2.out'` | GSAP ease for the draw. |
| `trigger` | `'mount' \| 'hover' \| 'scroll' \| 'loop'` | `'mount'` | What starts the animation. |
| `fillMode` | `'wipe' \| 'fade' \| 'none'` | `'wipe'` | How the fill appears. |
| `fontSize` | `number` | `128` | Font size in px. |
| `fontWeight` | `number \| string` | `800` | Font weight. |
| `letterSpacing` | `number` | `-4` | Letter spacing in px. |
| `reverse` | `boolean` | `false` | Stagger from the last character. |
| `className` | `string` | `''` | Extra classes on the wrapper. |
| `style` | `CSSProperties` | `{}` | Inline styles on the wrapper. |

`trigger="scroll"` uses the GSAP ScrollTrigger plugin. The component respects `prefers-reduced-motion` by rendering the final state without animating.

## Tech

- Next.js 16 (App Router, Turbopack)
- Tailwind CSS v4
- GSAP 3 + ScrollTrigger
- TypeScript
