# Design Guidelines: AI Product Recognition System B2B Landing Page

## Design Approach
**Reference-Based Approach**: Drawing inspiration from successful B2B tech platforms like Stripe, Linear, and modern SaaS solutions that balance technological sophistication with accessibility. The design will emphasize trust, clarity, and innovation to appeal to B2B decision-makers in retail and construction sectors.

## Core Design Principles
1. **Professional Authority**: Establish credibility through clean, modern design
2. **Clarity First**: Complex AI technology explained through simple visual hierarchy
3. **Trust & Proof**: Build confidence through demonstration and social proof
4. **Action-Oriented**: Guide visitors toward lead capture decisively

## Color Palette

**Dark Mode (Primary)**
- Primary Brand: 220 85% 60% (Professional blue conveying trust and technology)
- Background Deep: 220 25% 8%
- Background Elevated: 220 20% 12%
- Text Primary: 220 15% 95%
- Text Secondary: 220 10% 70%
- Accent Success: 142 70% 55% (For ROI/benefit highlights)
- Border Subtle: 220 15% 20%

**Light Mode**
- Primary Brand: 220 90% 50%
- Background: 220 20% 98%
- Background Elevated: 0 0% 100%
- Text Primary: 220 20% 15%
- Text Secondary: 220 15% 45%
- Accent Success: 142 60% 45%

## Typography
- **Display Font**: Inter or DM Sans (700-800 weight) for headlines
- **Body Font**: Inter (400-600 weight) for content
- **Sizes**: 
  - Hero headline: text-5xl md:text-6xl lg:text-7xl
  - Section headers: text-3xl md:text-4xl lg:text-5xl
  - Subheadings: text-xl md:text-2xl
  - Body: text-base md:text-lg
  - Small print: text-sm

## Layout System
**Spacing Units**: Use Tailwind primitives of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Container: max-w-7xl with px-4 md:px-6 lg:px-8
- Section padding: py-16 md:py-20 lg:py-24
- Component spacing: gap-8 md:gap-12 lg:gap-16

## Component Library

**Navigation**
- Sticky header with backdrop blur
- Logo left, CTA button right
- Simple, clean structure (no mega menu needed)

**Hero Section** (80vh with natural flow)
- Split layout: 60/40 content-to-visual ratio
- Headline + subheadline + dual CTAs (primary "Get Early Access" + secondary "Watch Demo")
- Animated product recognition visualization or kiosk mockup image
- Trust indicator: "Trusted by 50+ B2B retailers"

**Problem/Solution Section**
- Two-column layout on desktop, stacked on mobile
- Visual comparison: "Before" (traditional checkout) vs "After" (AI recognition)
- Key pain points addressed with icons

**Benefits Section** (3-column grid on desktop)
- Icon + headline + description cards
- Focus on: Time Savings, Accuracy, Seamless Integration
- Each card with subtle hover lift effect

**How It Works** (Step-by-step)
- Horizontal step indicators with connecting lines
- Visual demonstration for each step
- Simple numbered progression (1-2-3)

**Use Cases Section** (2-column grid)
- Separate cards for Food Retail and Construction Materials
- Industry-specific imagery and benefits
- "Perfect for your industry" messaging

**Lead Capture Form** (Prominent placement)
- Clean, spacious form design with subtle border
- Fields: Email (required), Company Name, Business Type (dropdown: Food Retail/Construction Materials/Other)
- Large, compelling CTA button: "Join the Waitlist"
- Privacy reassurance text below
- Background: subtle gradient or elevated card

**Social Proof/Stats Section**
- 3-4 column metrics display
- Large numbers with context (e.g., "73% faster checkout", "99.8% accuracy")
- Optional: Testimonial cards if available

**Footer**
- Company info + contact details
- Quick links to documentation/support
- Social media icons
- Copyright and privacy links

## Images
**Hero Image**: Product visualization showing AI recognition in action on kiosk screen - either a 3D render or high-quality photograph of the interface recognizing products. Should convey technology and simplicity.

**Section Images**: 
- Problem/Solution: Side-by-side comparison images
- Use Cases: Industry-specific photography (retail checkout, construction materials display)
- How It Works: Interface screenshots or illustrated diagrams

## Animations & Interactions
- Minimal, purposeful animations only
- Subtle fade-in on scroll for sections
- Gentle hover states on cards (2px lift with shadow)
- Smooth scroll to form section from CTA clicks
- No distracting background animations

## Accessibility
- WCAG AA compliant contrast ratios
- Focus states clearly visible
- Form validation with helpful error messages
- Semantic HTML structure for screen readers

## Unique Design Elements
- **Tech Showcase Module**: Interactive visualization showing product recognition process (camera → AI → instant identification)
- **ROI Calculator Widget**: Optional interactive element estimating time/cost savings
- **Gradient Accents**: Subtle gradients on CTAs and key highlights (not purple-blue default)