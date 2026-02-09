# Lens Studios - Freelance Cameraman Portfolio

## Overview
A professional 3D portfolio website for a freelance cameraman/cinematographer. Features an interactive 3D camera model that responds to mouse movement, a camera shutter loading animation, and multiple portfolio sections.

## Recent Changes
- **Feb 9, 2026**: Initial build - complete 3D portfolio website with mouse-tracking camera, loading screen, hero, portfolio, about, services, contact sections

## Project Architecture
- **Frontend**: React + TypeScript + Tailwind CSS + Three.js (via React Three Fiber)
- **3D**: Custom 3D camera model built from Three.js primitives with mouse-tracking rotation
- **Animations**: Framer Motion for scroll and entrance animations
- **Server**: Express.js serving the Vite-built client
- **Styling**: Dark theme (#0a0a0a) with amber (#f59e0b) accent colors

## Key Components
- `LoadingScreen.tsx` - Camera shutter animation with progress bar
- `Camera3D.tsx` - 3D camera model with mouse-movement tracking
- `HeroSection.tsx` - Hero with 3D camera canvas and CTA
- `PortfolioSection.tsx` - Filterable project gallery
- `AboutSection.tsx` - Bio, stats, equipment
- `ServicesSection.tsx` - Service offerings with features
- `ContactSection.tsx` - Contact form and info
- `Navbar.tsx` - Responsive navigation with mobile menu
- `Footer.tsx` - Simple footer

## User Preferences
- Dark professional aesthetic
- 3D camera follows mouse movement (not scroll)
- Camera shutter loading animation
- Amber/gold accent color scheme
