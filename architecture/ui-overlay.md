# SOP: UI Overlay

## Purpose
Render glassmorphism UI layer above 3D scene synchronized with scroll state.

## Inputs
- `currentChapter`: 0-6
- `chapter.title`, `chapter.subtitle`

## Components

### 1. Navigation
- Fixed position, top center
- Glass background
- Logo + 4 nav links

### 2. Chapter Info (bottom-left)
- Badge: "0X / 07"
- Title: 48px, weight 300
- Subtitle: 16px, muted

### 3. Features List (right side)
- 4 feature bullets
- Gold arrow prefix

### 4. Contact Form (bottom-right)
- Name, Email, Phone inputs
- Configuration select (3 options)
- Consent checkbox
- Submit button with loading state

### 5. Footer
- Copyright + RERA number

## Styling
```css
.glass {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 16px;
}
```

## Mobile Behavior
- Hide features list
- Stack form below chapter info
- Reduce typography scale
