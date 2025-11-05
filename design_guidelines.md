# KMB Nexus Design Guidelines

## Design Approach
**Selected Approach**: Network/Connection-focused Tech aesthetic with glowing effects
- Primary inspiration: Network diagrams, node graphs, connection visualizations
- Visual identity: Connected nodes (circles) with lines, representing "Nexus" (connections/links)
- Color scheme: Deep navy blue (#1a2332, #0f172a) and bright cyan (#38BDF8, #60A5FA) with glow effects
- Design philosophy: Professional, tech-forward, emphasizing interconnectedness and dynamic relationships

## Core Design Elements

### Typography
- **Headings**: 
  - H1: 5xl on mobile, 7xl on desktop, bold weight, tight tracking
  - H2: 3xl, bold weight
  - H3: 2xl, bold weight
- **Body Text**: 
  - Large body: xl to 2xl for taglines and important statements
  - Standard body: lg for descriptions and content
  - All text uses semibold to bold weights for clarity
- **Font Family**: System default (can integrate Inter or similar modern sans-serif)

### Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 20
- Section vertical spacing: py-8 to py-12 for sections, mt-12 to mt-20 between major sections
- Card padding: p-6 to p-8
- Component gaps: space-x-8 for navigation, gap-8 for grids
- Container constraints: max-w-2xl for text content, max-w-3xl for mission, max-w-4xl for services grid

### Component Library

**Navigation Header**:
- Horizontal layout with logo left, navigation right
- Navigation links in horizontal list with generous spacing (space-x-8)
- Text-lg, font-semibold for nav items
- Padding: px-12 py-8

**Hero Section**:
- Centered layout, flex-grow to fill viewport intelligently
- Logo displayed prominently at top of hero content
- Large heading with animated entry
- Subtitle/tagline below with offset animation timing
- No background image - relies on gradient background for visual interest
- Vertical spacing: mt-12 mb-12 for content grouping

**Logo Design**:
- Connected circles motif (large outer circle, smaller satellite circles connected with lines)
- Represents networking/connections theme
- Size: 68x68px standard
- Animated entrance with opacity and y-axis movement
- Incorporates brand name "KMB" and "NEXUS" as text elements within SVG

**Mission/Info Cards**:
- White background cards with rounded-xl corners
- Shadow-lg for depth
- Padding: p-8
- Width: Full width up to max-w-3xl
- Animated entrance from bottom (y: 40)

**Service Cards Grid**:
- 3-column grid on desktop (md:grid-cols-3), single column on mobile
- Cards with light background (blue-50 or similar light tint)
- Rounded-lg corners, shadow-lg
- Padding: p-6
- Each card contains:
  - Icon/graphic at top (54x54px, using connected circles theme)
  - Service title in bold, text-lg
  - Description text centered below
- Hover interaction: subtle scale (1.08) with spring physics
- Grid gap: gap-8

**Contact Form**:
- Contained in card with light background (blue-100)
- Rounded-xl, shadow-lg, p-8
- Max-width: max-w-md
- Form fields: border, rounded, p-2
- Vertical spacing: space-y-4 between fields
- Button: Prominent with hover scale interaction

**Footer**:
- Simple, centered text
- Light background tint (blue-50)
- Padding: py-8
- Font-semibold for text
- Minimal, clean design

### Visual Treatment

**Background**:
- Gradient from blue-100 through white to blue-300
- Direction: top-left to bottom-right (from-blue-100 via-white to-blue-300)
- Full viewport coverage (min-h-screen)

**Shadows**: Consistently use shadow-lg for elevated cards and components

**Border Radius**:
- Large components: rounded-xl
- Medium components: rounded-lg
- Small elements: rounded

**Interactive States**:
- Hover scale: 1.04 to 1.08 depending on element size
- Tap scale: 0.98 for pressed state
- Spring physics: stiffness: 400, damping: 10 for natural feel

### Animations

**Entry Animations** (using Framer Motion):
- Logo: Fade in with downward float (opacity 0→1, y: -20→0, 1.4s duration)
- Hero title: Scale and fade (opacity 0→1, scale 0.85→1, 1.1s duration)
- Hero tagline: Slide from left with fade (opacity 0→1, x: -80→0, 0.7s delay)
- Section content: Fade and rise from bottom (opacity 0→1, y: 30-60→0)
- All use easeOut timing, once per view

**Interaction Animations**:
- Card hover: Scale 1.08 with spring physics
- Button hover: Scale 1.04
- Button tap: Scale 0.98
- All interactive elements have smooth transitions

### Responsive Behavior
- Mobile-first approach
- Navigation: Remains horizontal (consider hamburger menu for production)
- Typography scales: text-5xl → text-7xl, text-xl → text-2xl
- Grids: 1 column mobile → 3 columns desktop (grid-cols-1 md:grid-cols-3)
- Padding adjustments: px-4 on mobile, px-12 on desktop

### Brand Identity Elements
- Connected circles motif throughout (logo, service icons)
- Theme: Networking, connections, nexus points
- Professional yet approachable tone
- Clean, modern aesthetic with subtle sophistication
- Emphasis on relationships and interconnectedness

### Images
**No hero image** - The design relies on gradient background and animated logo for visual impact. This maintains focus on the brand identity and message without competing imagery.