# Findings: 3D Landing Page Project

## Tech Stack (from PRD)
- **3D Engine:** Three.js, WebGL
- **Animation:** GSAP + ScrollTrigger
- **Framework:** React Three Fiber (optional)
- **Smooth Scroll:** Lenis
- **State:** Zustand
- **Build:** Stitch MCP → Antigravity
- **Assets:** GLTF/GLB, HDRI, Basis/KTX2 textures

## Performance Targets
- 60 FPS on mid-range devices
- FCP < 1.5s
- LOD scaling for performance
- Mobile simplified view

## Key Features
1. Hero: 3D centerpiece with mouse parallax
2. Scroll-linked camera path through chapters
3. Glassmorphism UI overlay
4. Micro-interactions (magnetic buttons, custom cursor)
5. Message form with validation

## Questions/Constraints
- [x] Stitch MCP setup - Already configured with Antigravity
- [x] 3D Assets - Create own based on https://www.assetzproperty.com/biz/Mizumi-Reserve/
- [x] Form backend - Do it later
- [ ] Need to build procedural/placeholder geometry for development

## Reference Website Content
- **Project:** Assetz Mizumi Reserve - Luxury Lakeside Living
- **Key Features:**
  - 3 & 4 BHK homes
  - ~63,000+ sq.ft grand clubhouse
  - Two serene lakes
  - ~75% carpet area efficiency
  - ~77% open space
  - 30+ world-class amenities
  - Prime Kudlu location, HSR Layout connectivity

## Research Sources
- GSAP ScrollTrigger docs: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- React Three Fiber scroll tutorial: https://wawasensei.dev/tuto/react-three-fiber-tutorial-scroll-animations
- Three.js scroll camera: http://garden.bradwoods.io/notes/javascript/three-js/scroll-driven-camera-animation
- R3F + GSAP guide: https://levelup.gitconnected.com/how-to-create-super-nice-scrollbound-3d-animations-with-gsap-and-react-three-fiber-ed2cd6cdac8f
