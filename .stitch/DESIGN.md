# Goog AI ASEAN Front-end Design System

## 1. Project Background Reference
- **App Name:** Goog
- **Target Audience:** Grade 3 to Grade 12 students, teachers.
- **Vibe:** Gamified study platform, minimal academic UI, 2D pixel-inspired game feel, Duolingo-like progression.
- **Mascot/branding element (suggested):** A cute, pixelated "Goog" character or simple recognizable shapes.

## 2. Core Vibe & Theme
- **Vibe:** Playful, Encouraging, Dynamic, Intuitive.
- **Aesthetic:** Flat design with chunky, colorful rounded elements. High contrast. 
- **Dark Mode Concept:** Dark mode is preferred due to the learning/game focus (saves eye strain), but light mode with bright playful colors is also acceptable. The overall theme should emulate a modern indie mobile/web game.

## 3. Typographical System
- **Font Family:** 'Outfit', 'Nunito', or 'Inter' (sans-serif with rounded, friendly counters).
- **Headings:** Bold/Black weights. Large size, tight line-height.
- **Body:** Regular/Medium weight. High readability for lessons.
- **Buttons/Call-to-Actions:** Bold uppercase tracking (e.g., CONTINUE, START).

## 4. Color Palette
- **Primary Action (Brand Green):** `#22C55E` / `bg-green-500` (Success, go, continue)
- **Secondary (Friendly Blue):** `#3B82F6` / `bg-blue-500` (Information, standard buttons)
- **Accent (Playful Yellow):** `#EAB308` / `bg-yellow-500` (Rewards, coins, stars)
- **Warning/Enemy (Red):** `#EF4444` / `bg-red-500` (Boss battles, incorrect answers)
- **Background (Light mode):** `#F8FAFC` / `bg-slate-50`
- **Background (Dark mode):** `#0F172A` / `bg-slate-900`
- **Surface (Cards):** `#FFFFFF` (light) or `#1E293B` (dark)

## 5. UI Elements & Components
- **Buttons:** Large padding (`px-8 py-4`), fully rounded (`rounded-full` or `rounded-2xl`), with a distinct bottom-border/box-shadow to look "pressable" (e.g., `border-b-4 border-green-700 active:border-b-0 active:translate-y-1`).
- **Cards:** Rounded corners (`rounded-2xl`), subtle shadow (`shadow-md`).
- **Progress Bars:** Thick, colorful, rounded ends. Track showing remaining lesson.
- **Navigation:** Bottom app bar or sparse top navigation. Floating action buttons.

## 6. Design System Notes for Stitch Generation
> Copy this section into prompts for generation or editing.
- Platform: Desktop-first Web, but feels like an app.
- Palette: Primary `#22C55E` (Green), Accent `#EAB308` (Yellow). Background `#0F172A` (Dark slate). Text `#F8FAFC` (Slate 50).
- Typography: Bold, friendly sans-serif (Inter/Outfit).
- Components: Large, chunky buttons with bottom borders for a pressable arcade effect. Fully rounded corners (`rounded-full` or `rounded-2xl`). Playful layout.
- General Rule: NO sparse academic walls of text. Everything should feel like a level in a game or a card.
