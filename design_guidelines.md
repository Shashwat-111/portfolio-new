# Shashwat's Portfolio - Design Guidelines

## Design Approach
**Reference-Based**: Drawing from modern portfolio sites like Stripe's simplicity, Linear's clean typography, and Apple's device presentation while maintaining a unique, handcrafted feel.

## Core Design Principles
- **Flat, No Gradients**: Pure flat colors with soft shadows for depth
- **Smart Adorable**: Playful geometric shapes, not childish or kawaii
- **Animation-Heavy**: Scroll-triggered micro-interactions throughout
- **Device-Focused**: Real app demos inside premium device mockups
- **Clean Geometry**: Rounded corners, warm neutrals, minimal accent palette

## Typography
- **Headings**: Modern sans-serif (Inter/Outfit), semi-bold (600), large and clean
- **Body**: Same family, regular (400), generous line-height (1.6)
- **Hierarchy**: Clear size jumps (text-5xl → text-2xl → text-lg → text-base)

## Layout System
**Spacing**: Use Tailwind units of 4, 8, 12, 16, 24, 32 (p-4, m-8, gap-12, py-16, space-y-24, py-32)
**Containers**: max-w-6xl for content, full-width for visual sections
**Grid**: 1-column mobile, 2-3 columns desktop for app showcases

## Sections & Components

### Hero Section
- Full viewport height (min-h-screen) with centered content
- Animated 3D floating phone mockup (gentle floating motion)
- Floating geometric UI elements (icons, bubbles, mini cards) around phone
- Small geometric mascot characters (square robots, helper shapes)
- Headline: "Hi, I'm Shashwat — I build thoughtful mobile apps that feel good to use."
- "Play Demo" button (blurred background, prominent placement)
- Light background with subtle paper/grain texture
- Scroll-triggered fade-in animations for all floating elements

### App Showcase Sections (3 Total)
Each app gets dedicated full-width section with distinct visual identity:

**1. Trace to Sketch AI**
- Theme: Creative workspace with floating pencils, paper sheets, doodle lines
- 3D device mockup showing AR sketch demo
- Looping video/animation of sketch stroke transformation
- Clean geometric background shapes (no gradients)
- Scroll-triggered animations: elements slide in from sides

**2. Rootvestor**
- Theme: Learning/organization with notebook blocks, card UI, progress rings
- Device showing dashboard + video flow interface
- Animated checkmarks and progress indicators
- Soft geometric shapes representing chapters
- Calm, trustworthy color scheme
- Elements fade up on scroll

**3. AI Chat App**
- Theme: Communication with floating speech bubbles
- Minimal bot icon (geometric, not gimmicky)
- Chat bubbles expanding as user scrolls
- Device with smooth typing animation demo
- Fast, modern visual treatment
- Bounce effects on bubble reveals

### About Section
- Illustrated avatar/portrait (simple geometric shapes, neutral palette)
- Floating tool icons around portrait (phone, pen, cube, settings)
- Single line: "I design, prototype, and build mobile apps end-to-end with care."
- Icons gently rotate/float on scroll
- Centered layout, generous spacing (py-24)

### Skills Section
- Grid of animated skill badges (grid-cols-3 md:grid-cols-4 lg:grid-cols-6)
- Each badge: icon + minimal label underneath
- Hover effects: lift with soft shadow, subtle bounce
- Clean borders, rounded corners (rounded-2xl)
- Icons only approach, minimal text

### Contact Section
- Minimal geometric mascot character holding phone
- Clean CTA card (rounded corners, soft shadow)
- Email/links with hover animations (scale, color shift)
- Centered layout with breathing room
- Simple, inviting tone

## Animation Strategy
**Scroll Triggers**: Fade, slide, bounce effects as sections enter viewport
**Micro-interactions**: 
- Button hover: subtle lift + shadow
- Badge hover: bounce + shadow increase
- Floating elements: gentle continuous motion
- Device mockups: slight parallax on scroll
**Timing**: Smooth 300-500ms transitions, ease-out curves

## Component Library
- **Device Mockups**: 3D perspective phones with shadows, realistic proportions
- **Floating UI Elements**: Small cards, icons, bubbles with soft shadows
- **Geometric Shapes**: Circles, rounded squares, simple polygons
- **Mascot Characters**: Minimal geometric robots/helpers (non-cartoonish)
- **Video Players**: Seamless loops inside device frames
- **Badges**: Rounded rectangles with icons
- **CTA Buttons**: Blurred backgrounds when over images, solid elsewhere

## Images
**Hero**: 3D rendered floating phone mockup (PNG with transparency) centered, with surrounding floating UI elements as separate layer images
**App Showcases**: Real app screenshots/screen recordings inside device frames - 3 distinct mockup images per app
**About**: Simple illustrated avatar (geometric style, neutral colors)
**Skills**: Icon set for each skill (minimal, line-based)
**Contact**: Small mascot character illustration (geometric, holding phone)
**Background**: Subtle texture overlay (paper/grain pattern, very light opacity)

## Visual Constraints
- **No gradients anywhere**
- **No neon colors**
- **No AI-template styling**
- **No childish/girly aesthetics**
- Warm neutral palette with 2-3 accent colors
- Soft shadows only (shadow-lg, shadow-xl)
- Rounded corners throughout (rounded-2xl, rounded-3xl)