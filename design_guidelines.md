# CTF Security Challenge - Design Guidelines

## Design Approach
**System Selected:** Material Design principles with security/technical aesthetic  
**Rationale:** Clean, professional appearance that maintains focus on educational content while appearing credible as a security challenge. Straightforward patterns that are easy to implement and explain.

## Typography System
- **Headings:** Single sans-serif font (Roboto or Inter via Google Fonts)
  - Page Titles: text-4xl font-bold
  - Section Headings: text-2xl font-semibold
  - Subheadings: text-lg font-medium
- **Body Text:** text-base with leading-relaxed for readability
- **Code/Technical:** Use monospace font (JetBrains Mono or Fira Code) for any code snippets, flags, or technical references with font-mono class

## Layout System
**Spacing Primitives:** Use Tailwind units of 4, 6, 8, and 12 consistently
- Section padding: py-12 or py-16
- Component spacing: gap-6 or gap-8
- Form field spacing: space-y-4
- Button padding: px-6 py-3

**Container Strategy:**
- Center all content with max-w-md for login form, max-w-2xl for instruction pages
- Use mx-auto for horizontal centering
- Consistent px-4 for mobile edge spacing

## Page-Specific Layouts

### 1. Challenge Instructions Page
**Structure:**
- Centered single-column layout (max-w-2xl)
- Header with challenge title and difficulty badge
- Numbered objective list explaining the task
- "Start Challenge" CTA button at bottom
- Small hint section (collapsed/expandable if desired)

**Content Elements:**
- Challenge icon/badge at top (use Font Awesome lock or shield icon)
- Clear numbered steps (1, 2, 3) with generous spacing between
- Inline code formatting for technical terms using rounded badge style

### 2. Login Page
**Structure:**
- Vertically and horizontally centered form (max-w-md)
- Clean card-style container with subtle border
- Logo/challenge identifier at top
- Form fields stack vertically with space-y-4
- Single primary action button (full width)

**Form Components:**
- Input fields: Full width, consistent height (h-12), rounded corners (rounded-lg), border
- Labels: Above inputs, text-sm font-medium
- Login button: Full width, h-12, rounded-lg
- "Forgot password?" or similar link below (non-functional, just for realism)

### 3. Success/Flag Page
**Structure:**
- Centered congratulations message (max-w-xl)
- Large success icon (Font Awesome check-circle, size-16 or similar)
- Flag display in prominent monospace box
- Explanation section below
- "Try Another Challenge" or "Back to Menu" button

**Flag Display:**
- Monospace text in bordered box with rounded corners
- Slightly larger text (text-xl)
- Copy button adjacent to flag text
- Background treatment to make flag stand out visually

## Component Library

### Navigation (if multi-page)
- Simple top bar with challenge name on left
- Height: h-16
- Horizontal padding: px-6

### Buttons
**Primary CTA:**
- Height: h-12
- Padding: px-8
- Rounded: rounded-lg
- Font: text-base font-semibold
- Full width on mobile, auto width on desktop
- Transition: Standard hover states (built-in)

**Secondary/Text Buttons:**
- Minimal padding: px-4 py-2
- Underline on hover
- Text: text-sm

### Cards/Containers
- Border radius: rounded-xl
- Subtle border: border
- Padding: p-8 on desktop, p-6 on mobile
- Shadow: Minimal (shadow-sm or shadow-md)

### Form Inputs
- Height: h-12
- Border radius: rounded-lg
- Padding: px-4
- Border: Standard 1px border
- Focus state: Ring treatment (ring-2)
- Placeholder text: opacity-50

### Badges/Pills
- Small rounded badges for "Difficulty: Easy" or vulnerability type
- Padding: px-3 py-1
- Text: text-xs font-medium uppercase tracking-wide
- Rounded: rounded-full

### Icons
**Library:** Font Awesome (CDN)
**Usage:**
- Lock icon (fa-lock) for login page header
- Shield icon (fa-shield-alt) for security theme
- Check-circle (fa-check-circle) for success page
- Code icon (fa-code) for technical elements
- Size: Typically w-6 h-6 for inline, w-12 h-12 for feature icons

## Responsive Behavior
- **Mobile First:** All pages single column, full width forms
- **Desktop (md:):** Forms remain centered with max-width, more generous padding
- Breakpoint usage: Primarily sm: and md:, keep simple

## Images
**No large hero image required** - This is a functional tool

**Small Decorative Elements:**
- Optional: Abstract security/lock illustration on instructions page (small, 200-300px width, centered)
- Optional: Badge/trophy graphic on success page
- Keep minimal - focus is on functionality

## Content Density
- **Breathable spacing:** Don't cram content, use py-6 to py-8 between distinct sections
- **Form fields:** One field per row, adequate space-y-4 between
- **Text blocks:** max-w-prose for paragraphs, leading-relaxed
- **Instructions:** Break into clear numbered steps with space-y-3

## Accessibility
- Proper label/input associations
- Sufficient contrast ratios for all text
- Focus indicators on all interactive elements
- Semantic HTML structure (main, section, article)

## Animations
**Minimal Usage Only:**
- Simple fade-in on page load (optional)
- Form validation feedback (shake on error)
- Success checkmark animation (scale or fade)
- No scroll animations, no complex transitions

## Professional Polish
- Consistent spacing rhythm throughout all pages
- Aligned elements (all form elements, buttons should align)
- Proper visual hierarchy (clear title → content → action flow)
- Clean, uncluttered layouts that appear professional for academic presentation