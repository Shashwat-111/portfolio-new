# Shashwat's Portfolio Website

## Overview
A highly visual, animation-rich portfolio website for Shashwat, a Mobile App Developer. The site features modern design with scroll-triggered animations, device mockups, and a clean geometric aesthetic.

## Tech Stack
- **Frontend**: React with TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Express.js (minimal API for contact form)
- **Styling**: Shadcn UI components, custom design tokens
- **Animations**: Framer Motion for scroll-triggered effects and micro-interactions

## Project Structure
```
client/
├── src/
│   ├── components/
│   │   ├── animation-wrapper.tsx   # Reusable animation components
│   │   ├── device-mockup.tsx       # Phone mockups and geometric shapes
│   │   ├── header.tsx              # Navigation header with theme toggle
│   │   ├── hero-section.tsx        # Hero section with floating phone
│   │   ├── app-showcase.tsx        # App showcase sections (3 apps)
│   │   ├── about-section.tsx       # About me section with avatar
│   │   ├── skills-section.tsx      # Skills grid with badges
│   │   ├── contact-section.tsx     # Contact form and social links
│   │   └── theme-provider.tsx      # Dark/light mode toggle
│   ├── pages/
│   │   └── home.tsx                # Main portfolio page
│   └── App.tsx                     # App entry point with routing
server/
├── routes.ts                       # API routes (contact form)
└── storage.ts                      # In-memory storage for contact submissions
shared/
└── schema.ts                       # TypeScript types and Zod schemas
```

## Features
1. **Hero Section**: Floating 3D phone mockup with animated UI elements
2. **App Showcases**: Three featured apps (Trace to Sketch AI, Rootvestor, AI Chat)
3. **About Section**: Illustrated avatar with floating tool icons
4. **Skills Section**: Animated skill badges with hover effects
5. **Contact Form**: Functional form with backend API
6. **Dark/Light Mode**: Theme toggle with smooth transitions
7. **Smooth Scrolling**: Navigation links with smooth scroll behavior

## Design Principles
- No gradients (flat colors only)
- Warm neutral color palette with subtle accents
- Soft shadows for depth
- Rounded corners throughout
- Micro-animations on scroll and hover
- Clean, geometric aesthetic

## Running the Project
```bash
npm run dev
```
The app runs on port 5000 with Vite dev server for frontend and Express for backend.

## API Endpoints
- `POST /api/contact` - Submit contact form
- `GET /api/health` - Health check endpoint
