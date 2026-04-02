Build me a jaw-dropping, award-worthy school discovery platform called "SchoolFinder" 
for parents relocating across Indian states. This is NOT a generic school listing site — 
it's a premium, cinematic experience that makes finding the right school feel as 
effortless and delightful as browsing Netflix or booking on Airbnb.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎨 VISUAL IDENTITY & AESTHETIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Theme: "Dark Luxury meets Indian Warmth"
- Deep midnight navy (#0A0F1E) as the primary background
- Glowing electric blue (#3B82F6) as the primary accent
- Warm saffron/gold (#F59E0B) as the secondary accent — nod to Indian culture
- Crisp white (#FFFFFF) for typography
- Glassmorphism cards with backdrop-filter: blur(20px) and 
  border: 1px solid rgba(255,255,255,0.08)
- Subtle animated grain texture overlay on the hero (CSS noise filter)
- NO white backgrounds except inside cards

Typography:
- Display headings: "Clash Display" or "Syne" (bold, editorial)
- Body: "Satoshi" or "General Sans" (clean, modern)
- Accent numbers/stats: "DM Serif Display" (personality)
- Import from Google Fonts or Fontshare

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🌐 PAGE 1 — HERO / HOME
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NAVBAR:
- Floating glass navbar (not full-width-bg), centered pill shape
- Logo: "🏫 SchoolFinder" with the "Finder" in gradient text 
  (blue → gold linear-gradient)
- Nav links with animated underline that slides in on hover
- A glowing "Find Schools →" CTA button (box-shadow: 0 0 20px #3B82F6)
- Language selector as a globe icon that opens a dropdown with 
  Indian languages: English, Tamil, Hindi, Telugu, Kannada, Malayalam
- On scroll: navbar compresses and gets a stronger blur backdrop

HERO SECTION (full viewport height):
- Animated gradient mesh background that MOVES slowly 
  (CSS @keyframes shifting radial gradients in navy, deep purple, dark teal)
- Particle system: 80 tiny floating dots/stars using canvas or CSS, 
  representing school locations on a "map"
- Large headline split into two lines with a GSAP/CSS stagger reveal 
  on page load:
  Line 1: "Find Your Child's" (white, display font)
  Line 2: "Perfect School" (gradient: blue → gold, display font, 72px)
- Subheadline fades up 0.4s after: "Multilingual school discovery for 
  families relocating across India — verified, visual, effortless."
- Search bar: 
  * Pill-shaped, glassmorphism style (dark with blur)
  * Search icon on left
  * Input: placeholder cycles through "Try 'CBSE schools in Chennai'..." 
    "Try 'Schools with hostel in Bangalore'..." (typewriter effect)
  * Right side: animated "Search" button that pulses softly
  * Below input: quick filter chips that GLOW on hover: 
    [CBSE] [ICSE] [State Board] [IB] [Government] [With Hostel]
- Floating 3D school illustration or Lottie animation on the right 
  (alternatively: a floating card carousel preview of 3 school cards 
  rotating in 3D perspective)
- Scroll indicator: animated down-arrow with "Scroll to explore" text

STATS RIBBON (below hero, full bleed):
- Dark section: background: rgba(255,255,255,0.03)
- 4 animated counters that count up when they enter viewport:
  * "500+" Schools  |  "25+" Cities  |  "8" Languages  |  "10,000+" Families
- Each number in large gradient text, label in muted white

FEATURED SCHOOLS (bento grid layout):
- Section title with a thin gold underline decoration
- NOT a normal grid — use a BENTO GRID:
  * One large card (2-column span) for the featured school
  * Two smaller cards on the right
  * Cards are glassmorphism, dark, with a school emoji/image placeholder 
    as a blurred gradient background
  * Each card has: School name, board badge, rating stars, city, 
    fees tag, "View →" button
  * On hover: card lifts (translateY(-8px)), a soft glow appears 
    around border (box-shadow with accent color)
  * Add a subtle shimmer/shine animation that sweeps across on hover

HOW IT WORKS (alternating scroll sections):
- 4 steps, each in its own full-width section with alternating text/visual layout
- Left text, right animated illustration (use CSS drawings or SVG)
- Each step number is huge (10rem) and rendered in outline/ghost text 
  behind the content
- Scroll-triggered entrance animations (Intersection Observer)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🗂 PAGE 2 — SCHOOL DIRECTORY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Layout: Split-screen — sticky sidebar left (320px), scrollable list right

SIDEBAR (sticky, glass):
- Title "Refine Search" with a sparkle emoji
- Filter groups with smooth accordion expand/collapse
- Checkboxes replaced with custom-styled pill toggles that GLOW 
  in accent blue when selected
- Range slider for fees (custom styled, dual handle)
- Distance slider: "within X km of me"
- "Reset Filters" button at bottom

SEARCH BAR (top of list area):
- Animated search input with live result count update
- Sort dropdown: Relevance / Rating / Fees Low-High / Nearest
- Toggle: Grid View / List View (animated icon transition)

SCHOOL CARDS (List View):
- Dark glassmorphism card, full width
- Left: school thumbnail (gradient placeholder with school initial letter, 
  large and stylized, colored by board type — blue for CBSE, green for 
  ICSE, orange for State Board)
- Content area: Name (large), location with a custom map pin icon, 
  board badge (colored pill), star rating with actual yellow stars, 
  tag row for facilities
- Right: Fee in large accent-colored text, "View Details →" primary button,
  "Compare" ghost button, heart/bookmark icon
- Hover: entire left thumbnail area shifts to a subtle animated gradient

SCHOOL CARDS (Grid View):
- 3-column grid of compact cards
- Card front shows school info, back on hover flips to show 
  "Quick Stats" (CSS 3D flip animation)

EMPTY STATE:
- If no results: animated illustration with text 
  "No schools found. Try adjusting your filters."

COMPARE BAR:
- Fixed bottom bar that slides up when 2+ schools are selected
- Shows selected school thumbnails as circles, "Compare Now →" button
- Compare page shows a full side-by-side table with green/red 
  indicators for better/worse values

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🏫 PAGE 3 — SCHOOL DETAIL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

HERO BANNER:
- Full-bleed dark banner with school initial as a massive blurred 
  background watermark (opacity 0.06)
- School name in 40px display font
- Row of pill badges: board, founded year, type, gender
- Star rating with review count, clickable
- Action buttons row: [Contact School] [Apply Now →] [📍 Directions] 
  [🔖 Save] [Share ↗]
- Sticky sub-navigation that appears on scroll (Overview / Facilities / 
  Fees / Hostel / Admission / Location)

STICKY TABS (on scroll, replace top navbar position):
- Smooth scroll to section
- Active tab has animated indicator that slides

OVERVIEW TAB:
- 2-column layout: main content left, quick-info panel right (sticky)
- "About" section with expandable "Read More"
- Key stats: 4 animated metric cards (Students, Teachers, Pass Rate, 
  Since Year)
- Principal's message: blockquote with large quote marks

FACILITIES TAB:
- Icon grid: each facility is a glowing pill/card
- Categories: Academic / Sports / Residential / Infrastructure
- Toggle between categories with smooth fade animation

FEE STRUCTURE TAB:
- Styled data table with alternating dark rows
- Toggle: Annual / Term / Monthly view
- Highlight total column in gold
- Small note about additional charges

GALLERY:
- Masonry grid of placeholder image blocks (colorful gradient placeholders)
- Lightbox on click

REVIEWS SECTION:
- Review cards with avatar (initials), rating, date, text
- Star breakdown bar chart (5★ 4★ 3★ etc.)
- "Write a Review" button

QUICK INFO SIDEBAR (sticky):
- Dark card with all key details
- Large phone number with click-to-call
- WhatsApp button (green)
- Email button
- "Apply Now" CTA — full width, glowing primary button

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🗺 PAGE 4 — TRANSPORT & LOCATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LAYOUT: Map takes 60% width, panel takes 40%

MAP AREA:
- Embed a real Leaflet.js or Google Maps-style map (use Leaflet + 
  OpenStreetMap for free)
- Custom dark tile layer (CartoDB Dark Matter theme)
- Custom SVG school marker pin in brand blue
- Animated ripple effect on school marker (CSS pulse)
- Nearby landmark markers (hospital, market, bus stop) in different colors
- Draw route line from user location to school when distance is calculated
- School bus route paths shown as dashed colored lines on map

RIGHT PANEL:
- "Your Location" input at top with geolocation auto-detect button (🎯)
- Distance result: huge animated number reveal
- Time estimates: By Car / By Bus / Walking — 3 cards with icons
- Transport Routes section: collapsible route items with icons
- School Bus routes with timing table
- Public transport: Metro, MTC Bus — with stop names

NEARBY SCHOOLS:
- Horizontal scroll row at bottom of map section
- Mini cards showing nearby schools with distance

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 PAGE 5 — ADMISSION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

HERO: 
- Countdown timer to application deadline (days/hours/minutes/seconds, 
  animated flip-clock style or just clean animated digits)

TIMELINE:
- Horizontal step tracker with animated progress line
- Active step pulses with a glow ring
- Each step: icon, label, date, status badge (Completed/Current/Upcoming)
- On mobile: collapses to vertical timeline

PROCESS STEPS:
- Each step is a dark card with a huge step number (ghost text behind)
- Icon, title, description, and a expandable "Learn More" accordion
- Steps connect with an animated dotted line

ELIGIBILITY:
- Age requirements as an interactive age range selector 
  ("My child is ___ years old" → instantly shows eligible grades)
- Document checklist with animated checkboxes
- Academic requirements in a clean accordion

DOCUMENT UPLOAD SECTION (visual):
- Show each required document as a card with icon
- "How to get this" expandable tooltip for each
- Download sample forms where applicable

APPLICATION FORM PREVIEW:
- Show a glassmorphism mock form with fields
- "Start Application" button that glows and pulses

CTA BANNER:
- Full-bleed gradient banner (blue → purple → dark)
- Large text: "Don't miss the Feb 28 deadline"
- Animated countdown below
- Two buttons: [Apply Online Now] [Download Form PDF]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
⚙️ GLOBAL INTERACTIONS & ANIMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Page transitions: Fade + slight upward slide between pages (CSS transitions)
Scroll animations: All sections fade+slide up into view using 
  Intersection Observer API
Micro-interactions: 
  - Button hover: slight scale(1.02) + glow intensifies
  - Card hover: translateY(-6px) + shadow deepens
  - Input focus: border glows in accent color
  - Toggle switches animate smoothly
  - Loading states: skeleton screens (not spinners)
Custom scrollbar: thin, accent-colored custom scrollbar
Cursor: on desktop, add a custom cursor glow effect (a blurred dot 
  that follows the mouse with slight lag)
Toast notifications: bottom-right, dark glass style, with icon

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📱 RESPONSIVE DESIGN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Mobile-first. Every component must work beautifully at:
- 375px (iPhone SE)
- 768px (tablet)
- 1280px (laptop)
- 1920px (desktop)

Mobile-specific:
- Navbar collapses to hamburger → full-screen overlay menu with 
  backdrop blur
- Bento grid becomes single column
- Sidebar becomes a bottom sheet with pull-up handle
- Map becomes full screen with a collapsible bottom panel
- Timeline becomes vertical
- Tabs become horizontal scrollable chips
- Compare bar stacks vertically

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🏗 TECH STACK (single HTML file approach)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Pure HTML + CSS + Vanilla JS (or React if in a framework env)
- Leaflet.js for the map (CDN)
- Google Fonts / Fontshare for typography
- CSS custom properties for all design tokens
- No framework dependencies — must run standalone
- All page navigation via JS show/hide with CSS transitions
- CSS Grid + Flexbox for all layouts
- CSS @keyframes for all animations
- Intersection Observer for scroll animations
- No external UI libraries

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
♿ QUALITY REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- WCAG AA contrast ratios on all text
- Focus states on all interactive elements
- ARIA labels on icon-only buttons
- Semantic HTML throughout (nav, main, section, article, aside, footer)
- Google Lighthouse score targets: Performance >85, 
  Accessibility >90, Best Practices >90, SEO >90
- All images have alt text
- Form inputs have associated labels

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎯 THE VIBE CHECK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Think: Linear.app meets Airbnb meets a premium Indian EdTech startup.
Dark, confident, alive. Not corporate. Not boring. 
Every pixel should feel INTENTIONAL.
This site should make a parent feel like they're in good hands — 
that relocating is not scary, it's exciting.

Build it. Make it legendary.