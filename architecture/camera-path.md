# SOP: Camera Path

## Purpose
Interpolate camera between chapter keyframes based on scroll position.

## Inputs
- `scrollProgress`: 0-1
- `CHAPTERS[]`: Array of chapter definitions with camera keyframes

## Outputs
- Smooth camera position transitions
- Continuous lookAt target updates

## Logic

### 1. Chapter Interpolation
```typescript
const chapter = getChapterAtProgress(scrollProgress)
const t = interpolateProgress(chapter, scrollProgress)

// t is 0-1 within current chapter's scroll range
```

### 2. Linear Interpolation (LERP)
```typescript
function lerpV3(out, start, end, t) {
  out.set(
    lerp(start.x, end.x, t),
    lerp(start.y, end.y, t),
    lerp(start.z, end.z, t)
  )
}
```

### 3. Smooth Following
```typescript
camera.position.lerp(targetPosition, 0.05)  // 5% lerp factor
currentLookAt.lerp(targetLookAt, 0.05)
camera.lookAt(currentLookAt)
```

## Camera Keyframes

| Chapter | Position | Target |
|---------|----------|--------|
| Hero | [0, 40, 60] | [0, 0, 0] |
| Lakes | [-30, 20, 40] → [30, 20, 40] | [0, 5, 0] |
| Clubhouse | [0, 10, 20] | [0, 8, 0] |
| Residences | [-20, 12, 25] → [20, 12, 25] | [0, 5, 0] |
| Amenities | [0, 15, 35] → [0, 20, 45] | [0, 0, 0] |
| Masterplan | [0, 60, 80] → [0, 90, 100] | [0, 0, 0] |
| Contact | [0, 30, 50] → [0, 25, 40] | [0, 0, 0] |

## Edge Cases
- Progress exactly on boundary → use next chapter
- No chapter found → default to last chapter
