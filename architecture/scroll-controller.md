# SOP: Scroll Controller

## Purpose
Sync scroll position with 3D scene state using Lenis smooth scroll + GSAP ScrollTrigger.

## Inputs
- Native scroll events from Lenis
- Window resize events

## Outputs
- `scrollProgress`: 0-1 normalized
- `currentChapter`: 0-6 index
- Smooth camera interpolation

## Logic

### 1. Lenis Configuration
```typescript
new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
})
```

### 2. Scroll → Progress Mapping
```typescript
lenis.on('scroll', ({ progress }) => {
  setScrollProgress(progress)
  const chapter = getChapterAtProgress(progress)
  setCurrentChapter(chapterIndex)
})
```

### 3. Chapter Detection
Each chapter has `scrollRange: [start, end]` in normalized 0-1 space.
```
Hero: [0, 0.15]
Lakes: [0.15, 0.28]
Clubhouse: [0.28, 0.42]
Residences: [0.42, 0.58]
Amenities: [0.58, 0.72]
Masterplan: [0.72, 0.85]
Contact: [0.85, 1]
```

## Edge Cases
- Rapid scrolling → Lenis smooths automatically
- Touch devices → Lenis handles natively
- Page reload mid-scroll → restore position from URL hash or session
