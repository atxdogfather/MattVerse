# Design Guidelines for Matt's Personal Website

## Design Approach
**Reference-Based Approach**: Drawing inspiration from professional portfolio sites like Notion, Linear, and modern developer portfolios. This project requires a balance of professional credibility with modern web aesthetics.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Dark Mode: Deep navy background (220 15% 8%) with crisp white text (0 0% 98%)
- Light Mode: Clean white background (0 0% 100%) with charcoal text (220 15% 15%)
- Brand Accent: Professional blue (220 90% 56%) for links and CTAs

**Supporting Colors:**
- Success: Emerald (142 76% 36%) for positive status indicators
- Warning: Amber (38 92% 50%) for pending items
- Neutral: Cool gray scale (220 14% 96% to 220 43% 11%)

### B. Typography
**Primary Font Stack:**
- Headings: Inter (Google Fonts) - weights 400, 500, 600, 700
- Body: Inter - weights 400, 500
- Code/Technical: JetBrains Mono - weight 400

**Scale:**
- H1: text-4xl (2.25rem) font-bold
- H2: text-2xl (1.5rem) font-semibold  
- H3: text-xl (1.25rem) font-medium
- Body: text-base (1rem) font-normal
- Small: text-sm (0.875rem)

### C. Layout System
**Spacing Primitives:** Consistent use of Tailwind units 2, 4, 6, 8, 12, 16, 24
- Component padding: p-4, p-6, p-8
- Section margins: mb-8, mb-12, mb-16
- Card spacing: gap-6, gap-8
- Container max-width: max-w-6xl

### D. Component Library

**Navigation:**
- Clean horizontal nav with subtle background blur
- Mobile hamburger menu with smooth slide-out drawer
- Breadcrumb navigation for deep content

**Cards & Containers:**
- Subtle border with rounded corners (rounded-lg)
- Soft shadow (shadow-sm) with hover elevation (shadow-md)
- Portfolio project cards with image, title, and brief description

**Forms:**
- Consistent input styling with focus states
- Form validation with inline error messages
- Admin dashboard forms for content management

**Data Display:**
- Clean table layouts for job tracking
- Timeline component for work history
- Tag system for skills and categories

**Interactive Elements:**
- Primary buttons with solid fills
- Secondary buttons with outline styling
- Chat interface with message bubbles

### E. Content Areas

**Resume Section:**
- Professional layout showcasing experience chronologically
- Downloadable PDF functionality
- Skills visualization with progress indicators

**Portfolio Grid:**
- Company logos with hover effects revealing project details
- Case study cards linking to detailed project pages
- Achievement highlights with metrics

**Blog/Content Management:**
- Clean article layouts with proper typography hierarchy
- Markdown rendering support
- Content categorization and tagging

**Job Tracker Dashboard:**
- Status-based color coding for applications
- Calendar integration for interview scheduling
- Notes and follow-up reminders

**Chat Interface:**
- Clean chat bubble design
- Typing indicators and message status
- Knowledge source attribution

## Images
- **Hero Image:** None - focus on clean typography and professional presentation
- **Portfolio Images:** Company logos (Digital Turbine, Samsung, etc.) - small, consistent sizing
- **Profile Photo:** Professional headshot in header/about section
- **Project Screenshots:** Thumbnail gallery format with lightbox expansion

## Accessibility & Performance
- High contrast ratios in both light and dark modes
- Keyboard navigation support throughout
- Semantic HTML structure
- Optimized image loading with lazy loading
- Responsive breakpoints: mobile (sm), tablet (md), desktop (lg, xl)