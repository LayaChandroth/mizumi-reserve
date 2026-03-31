# Mizumi Reserve 3D Landing Page - Deployment Guide

## Build Commands

```bash
# Development
npm run dev

# Production Build
npm run build

# Preview Production Build
npm run preview
```

## Build Output
- `dist/` folder contains production-ready static assets
- Deploy `dist/` to any static hosting (Vercel, Netlify, Antigravity, etc.)

## Antigravity Deployment (Stitch MCP)

1. Connect Stitch MCP to Antigravity
2. Run `npm run build`
3. Deploy `dist/` folder via Stitch

## Environment Variables
None required for this project (frontend-only)

## Performance Targets
- FCP: < 1.5s
- 60 FPS (desktop), 30+ FPS (mobile)
- Bundle size: < 500KB gzipped

## Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
