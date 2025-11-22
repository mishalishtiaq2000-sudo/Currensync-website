# Design Guidelines: World Currencies Database

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern financial platforms and data-rich applications like Stripe, Wise, and Bloomberg, combined with the accessibility of educational platforms. The design emphasizes clarity, professional credibility, and easy data discovery.

## Core Design Elements

### Typography
- **Primary Font**: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif (system fonts for performance)
- **Headings**: 
  - H1 (Hero): 42px, bold, white on gradient background
  - H2 (Section titles): 32-36px, bold
  - H3 (Card titles): 20px, semi-bold (600)
- **Body**: 16-18px, line-height 1.6-1.8
- **Small text**: 12-14px for labels and metadata

### Layout System
**Spacing Units**: Use Tailwind units of 4, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80
- Container max-width: 1200px with 20px horizontal padding
- Section padding: 50-80px vertical
- Card padding: 20px
- Grid gaps: 25-30px
- Element margins: 10-30px between related elements

### Component Library

**Navigation**
- Sticky header with gradient background
- Logo with icon (globe) on left, nav menu on right
- Navigation links with subtle hover states (light background overlay + accent color)
- 25px spacing between nav items

**Hero Section**
- Full-width gradient overlay on background image (currency/financial imagery)
- 80px vertical padding
- Centered content with max-width 700px for text
- Large hero title (42px) with supporting paragraph (18px)
- Integrated search box (600px max-width, rounded pill shape)

**Currency Cards Grid**
- Auto-fill grid: minimum 280px columns
- Card structure: Flag image (120px height) + info section
- Flag backgrounds use cover images
- Hover effect: subtle lift (-5px translateY) + enhanced shadow
- Card info: Currency name, code, and split detail row at bottom

**Country Cards Grid**
- Similar to currency cards but with 160px flag height
- Detail rows with label-value pairs
- Clean separation lines between details

**Data Tables**
- Full-width white background containers
- Header row with gradient background matching brand
- Alternating row backgrounds (white/#f8f9fa)
- Hover state: light gray background (#e9ecef)
- 15px cell padding
- Small flag images inline with country names (30x20px)

**Search & Filters**
- Rounded pill-style search input (50px border-radius)
- Button positioned absolutely inside search field
- 15px vertical, 20px horizontal padding

**Pagination**
- Centered horizontal layout
- Button-based navigation with 5px gaps
- Active state uses brand gradient background
- Hover states on inactive buttons

**Feature Cards**
- Icon-driven presentation (40px icons)
- Centered text alignment
- Minimal hover lift effect
- Grid layout: auto-fit with 250px minimum

**Statistics Cards**
- 2-column grid for stats display
- Large numbers (32px) with accent color
- Left border accent (4px solid)
- Light gray background (#f8f9fa)

**About Sections**
- 2-column split layouts (text + image/stats)
- 50px gap between columns
- Alternating background colors (white/#f8f9fa)

## Images

**Hero Background**: Use high-quality financial imagery - international currency notes, coins, or global commerce scenes from Unsplash. The image should convey trust and global connectivity. Apply gradient overlay (rgba(26, 58, 143, 0.9) to rgba(44, 90, 160, 0.9)) for text legibility.

**Currency/Country Flags**: Use actual flag images as card headers. Images should be sourced from reliable flag APIs or assets. Display at 120px height for currencies, 160px for countries, with cover background sizing.

**Mission/About Sections**: Include professional imagery of diverse teams, global maps, or abstract financial graphics to support content narrative.

## Accessibility
- Maintain WCAG AA contrast ratios
- Form inputs with clear labels
- Keyboard navigation support for all interactive elements
- Hover states visible but not distracting
- Focus states using browser defaults

## Interaction Patterns
- **Cards**: Cursor pointer, lift on hover, subtle shadow enhancement
- **Tables**: Row hover states for better scanning
- **Navigation**: Active state highlighting with background + color change
- **Search**: Button integrated into input field, changes color on hover
- **Pagination**: Clear active/inactive/disabled states
- **Minimal animations**: Only use translateY for card lifts (0.3s transition)

## Responsive Behavior
- Grid layouts collapse gracefully (auto-fill/auto-fit)
- Navigation remains sticky across viewports
- Tables may need horizontal scroll on mobile (maintain in containers)
- 2-column layouts stack to single column on smaller screens
- Maintain 20px container padding on all screen sizes

## Professional Polish
- Consistent box shadows: 0 5px 15px rgba(0,0,0,0.05) standard, 0 10px 25px rgba(0,0,0,0.1) on hover
- Smooth transitions (0.3s) on all interactive states
- Border radius: 10px for cards/sections, 50px for pill-shaped elements, 2-5px for small elements
- Clean separation using subtle borders (1px #eee or #f0f0f0)
- Ample whitespace prevents crowding