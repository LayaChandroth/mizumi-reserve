# SOP: Scene Setup

## Purpose
Initialize Three.js scene with proper lighting, environment, and performance settings.

## Inputs
- None (scene initializes on mount)

## Outputs
- Three.js Scene with lighting rig
- Camera at default hero position [0, 30, 50]

## Logic

### 1. Scene Configuration
```typescript
<Canvas
  camera={{ position: [0, 30, 50], fov: 50 }}
  dpr={[1, 2]}  // Cap pixel ratio at 2x
  gl={{ antialias: true, alpha: true }}
>
```

### 2. Lighting Rig
- Ambient: intensity 0.4
- Directional (key): position [50, 50, 50], intensity 1
- Directional (fill): position [-30, 30, -30], intensity 0.3
- Point light (accent): position [0, 20, 0], color #c9a227, intensity 0.5

### 3. Performance Flags
- Check `isMobile` → reduce shadow quality
- Check `isLowPerf` → disable post-processing

## Edge Cases
- WebGL not supported → show fallback image
- Canvas resize → Three.js handles automatically via R3F
