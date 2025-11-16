# Design Guidelines: Romantic Birthday Website for Roshni

## Design Approach
**Reference-Based Approach** - Drawing inspiration from romantic, playful digital experiences like dating apps (Tinder/Bumble card interactions), celebration microsites, and interactive gift websites. Focus on emotional impact, warmth, and delightful interactions.

## Core Design Principles
1. **Romantic & Warm**: Soft, inviting aesthetics that feel personal and heartfelt
2. **Playful Interactions**: Smooth animations and satisfying micro-interactions
3. **Celebration-Focused**: Every element should feel like a gift being unwrapped
4. **Mobile-First**: Perfect experience on phone where she'll likely view it first

## Typography
- **Primary Font**: 'Playfair Display' (romantic serif for headings and "Happy Birthday Roshni")
- **Secondary Font**: 'Poppins' (clean sans-serif for body text, descriptions)
- **Heading Sizes**: 
  - Hero: text-5xl md:text-7xl (large, celebratory)
  - Section Titles: text-3xl md:text-4xl
  - Card Titles: text-xl md:text-2xl
  - Body: text-base md:text-lg

## Layout System
**Spacing Units**: Tailwind units of 4, 6, 8, 12, 16, 20 for consistent rhythm
- Section padding: py-16 md:py-20
- Card spacing: gap-6 md:gap-8
- Inner content: p-6 md:p-8
- Generous breathing room between elements

## Page Structure

### 1. Landing/Hero Section
- Full viewport height welcome (min-h-screen)
- Centered romantic hero image (soft-focused couple photo, romantic sunset, or heart-themed imagery)
- Overlay with semi-transparent gradient for text readability
- Large "Happy Birthday Roshni" typography with subtle text-shadow
- Short love message tagline below (italic, elegant)
- Gentle floating/pulsing animation on decorative hearts
- Scroll indicator at bottom

### 2. Love Letter Section
- Max-width prose container (max-w-3xl)
- Heartfelt message in elegant typography
- Soft background card with subtle shadow
- Decorative flourishes (heart icons, subtle patterns)
- Personal, intimate tone

### 3. Mini Games Section
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Each game in rounded card with hover lift effect
- Game options: Memory Card Matching (heart-themed cards), Love Trivia Quiz, Tic-Tac-Toe with hearts/kisses
- Playful icons for each game type
- Smooth transitions between game states

### 4. Date Plan Selection
- Featured section with romantic heading
- Three cards in responsive grid (grid-cols-1 md:grid-cols-3)
- **Card Design**:
  - Elevated with shadow-lg and hover:shadow-2xl
  - Rounded corners (rounded-2xl)
  - Image or icon at top
  - Title in bold, larger text
  - Description in softer, smaller text
  - Date badge/pill at bottom
  - Subtle border or glow on hover
  - "Choose This Date" button per card
- Cards should feel like choosing a romantic adventure

### 5. Heart Balloon Overflow Page
- Clean, open canvas (min-h-screen)
- Large "Click Me!" button centered initially
- Hearts spawn from click position, float upward with random drift
- Hearts vary in size, opacity, and rotation
- Accumulate with each click (exponential joy!)
- Smooth CSS animations for floating effect
- Hearts overflow viewport, creating magical abundance

## Component Library

### Buttons
- Primary: Rounded-full with generous padding (px-8 py-3)
- Romantic gradient or solid with soft shadow
- Hover: Slight scale transform, deeper shadow
- Blurred background (backdrop-blur-sm) when on images

### Cards
- Rounded-2xl with shadow-md
- Padding: p-6 md:p-8
- White/light background with subtle transparency
- Hover: transform scale-105, shadow-lg transition

### Navigation
- Sticky header with backdrop-blur
- Smooth scroll navigation to sections
- Minimal, elegant design

### Hearts/Decorative Elements
- SVG hearts in various sizes
- Floating animations (subtle movement)
- Used as accents throughout pages

## Animations
**Strategic Use Only**:
- Hero hearts: gentle float/pulse (2-3 second loop)
- Card hovers: subtle lift and shadow increase
- Heart balloon spawns: scale-in + float-up animation
- Page transitions: smooth fade-ins
- Button interactions: scale + shadow feedback

## Images
**Hero Section**: Large romantic image (couple silhouette, sunset hearts, romantic landscape)
**Date Cards**: Representative images for each date type (movie popcorn/blanket, elegant restaurant, coastal scenery)
**Game Icons**: Playful illustrations for each game type

## Responsive Behavior
- Mobile: Single column, full-width cards, larger touch targets
- Tablet: 2-column date cards
- Desktop: 3-column date cards, generous whitespace
- All interactions touch-friendly with minimum 44px tap targets

## Special Interactions
- Date card selection: Visual confirmation (border glow, checkmark, subtle animation)
- Game completion: Celebratory animation (confetti, hearts)
- Heart balloon clicks: Satisfying spawn with sound-like visual feedback
- Smooth scroll between sections

**Implementation Note**: Prioritize smoothness and romantic feel over complexity. Every interaction should feel like unwrapping a gift.