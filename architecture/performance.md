# SOP: Performance Optimization

## Purpose
Maintain 60 FPS target across device tiers.

## Device Tiers

### Desktop (High)
- Full shadows
- 2x pixel ratio
- All post-processing
- High-poly geometry

### Mobile (Medium)
- Reduced shadows
- 1.5x pixel ratio
- No post-processing
- LOD scaling 50%

### Low-End (Minimal)
- No shadows
- 1x pixel ratio
- Simplified geometry
- Reduced texture quality

## Detection
```typescript
const isMobile = window.innerWidth < 768
const isLowPerf = !window.matchMedia('(min-device-pixel-ratio: 2)').matches
```

## Techniques

### 1. Level of Detail (LOD)
```typescript
<Detailed distances={[0, 50, 100]}>
  <HighPolyModel />
  <MidPolyModel />
  <LowPolyModel />
</Detailed>
```

### 2. Texture Compression
- Use KTX2/Basis compression for textures
- Compress via `gltf-pipeline`

### 3. Geometry Instancing
```typescript
const instancedMesh = new THREE.InstancedMesh(geometry, material, count)
```

### 4. Frustum Culling
- Enabled by default in Three.js
- Ensure objects have proper bounding boxes

### 5. Animation Loop Optimization
- Use `useFrame` with delta time
- Avoid creating objects in render loop
- Cache math calculations

## Targets
- FCP: < 1.5s
- FPS: 60 (desktop), 30+ (mobile)
- Memory: < 150MB GPU
