# Project Constitution: Mizumi Reserve 3D Landing Page

## Project Overview
- **Name:** Assetz Mizumi Reserve 3D Landing Page
- **Type:** Immersive real estate showcase with scroll-driven 3D experience
- **Source Reference:** https://www.assetzproperty.com/biz/Mizumi-Reserve/

---

## Data Schema

### 3D Scene State
```typescript
interface SceneState {
  currentChapter: number;        // 0-6 (intro, lakes, clubhouse, homes, amenities, masterplan, contact)
  scrollProgress: number;        // 0-1 normalized
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  isLoading: boolean;
  loadProgress: number;         // 0-100
  isMobile: boolean;
  isLowPerf: boolean;
}
```

### Chapter Definitions
```typescript
interface Chapter {
  id: string;
  title: string;
  subtitle: string;
  cameraStart: { position: [x,y,z], target: [x,y,z] };
  cameraEnd: { position: [x,y,z], target: [x,y,z] };
  scrollRange: [number, number]; // 0-1 normalized
  content: ContentBlock[];
}
```

### Contact Form Payload
```typescript
interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  configuration: '3BHK-T1' | '3BHK-T2' | '4BHK';
  consent: boolean;
}
```

### Assets Required
```typescript
interface AssetManifest {
  models: {
    clubhouse: string;        // GLTF path
    residence: string;        // GLTF path
    lake: string;             // GLTF path
    landscape: string;        // GLTF path
  };
  environment: {
    hdri: string;             // HDRI path for lighting
  };
  textures: {
    water: string;            // Water normal/displacement
    grass: string;            // Ground texture
  };
}
```

---

## Behavioral Rules

### Performance
- Target 60 FPS; degrade gracefully on mobile/low-end
- LOD scaling: Full quality desktop, 50% mobile, 25% low-end
- Lazy load chapters beyond current viewport
- FCP target: < 1.5s with loading animation

### Scroll Behavior
- Smooth scroll via Lenis
- Camera interpolates between chapter keyframes
- Content fades in/out based on scroll position
- Snap points at chapter boundaries (optional)

### UI/UX
- Glassmorphism cards: `backdrop-filter: blur(12px)`, 80% opacity white
- Magnetic buttons with 10px attraction radius
- Custom cursor: 12px circle, lerp follow
- Mobile: Simplified geometry, no post-processing

### Form
- Real-time validation
- Loading spinner during submission
- Success/error state animations
- Backend integration deferred (Phase TBD)

---

## Architecture (3-Layer)

### Layer 1: SOPs (architecture/)
- `scene-setup.md` - Three.js initialization
- `scroll-controller.md` - GSAP/Lenis integration
- `camera-path.md` - Chapter-based camera animation
- `ui-overlay.md` - Glassmorphism components
- `performance.md` - LOD and optimization

### Layer 2: Navigation (hooks/useScrollScene.ts)
- Syncs scroll position ↔ scene state
- Routes loading/content logic
- Manages chapter transitions

### Layer 3: Tools (tools/, src/)
- Atomic, testable scripts
- React Three Fiber components
- Zustand state store

---

## Content Chapters

1. **Hero** - Aerial view of lakes, camera descends
2. **Lakes** - Pan across waterfront
3. **Clubhouse** - ~63,000 sq.ft centerpiece
4. **Residences** - 3 & 4 BHK home details
5. **Amenities** - 30+ world-class features
6. **Master Plan** - Full community view
7. **Contact** - Form section, camera pulls back

---

## Success Metrics
- FCP < 1.5s
- 60 FPS on mid-range desktop
- Form validation complete
- Responsive down to 375px width
