# Portfolio Website Specification

## Overview

A modern, single-page portfolio website for Tom Lord, a Senior Full-Stack Software Engineer. The site features a clean, minimalist design with smooth scrolling navigation between sections.

## Tech Stack

### Core Dependencies
- **React** (v19.1.0) - UI framework
- **Vite** (v7.0.4) - Build tool and dev server
- **Tailwind CSS** (v3.x) - Utility-first CSS framework for styling
- **Lucide React** or **Heroicons** - Icon library for UI icons
- **@formspree/react** (v3.0.0) - Contact form handling

### Design Inspiration
The design follows the **Vercel Design System** aesthetic - clean, minimal, with subtle animations and excellent typography. The color palette and spacing rhythm are inspired by Vercel's approach to modern web design.

### Fonts
- **Geist Sans** - Primary font for body text and headings (loaded from CDN: `https://cdn.jsdelivr.net/npm/geist@1.0.0/dist/fonts/geist-sans/style.css`)
- **Roboto** - Secondary font (weights: 300, 400, 500, 700) used for specific text elements like project responsibilities
  - Google Fonts: `https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap`

## Design System

### Color Scheme

#### Brand Colors
- **Primary Gradient**: Linear gradient from `#0070F3` (Vercel blue) to `#00DFD8` (cyan)
  - Tailwind: `bg-gradient-to-r from-[#0070F3] to-[#00DFD8]`
  - Used for: Name in hero, "Open to remote work" badge
- **Success Green**: `#10b981` (Tailwind green-500)
  - Tailwind: `bg-green-500`, `text-green-500`, `border-green-500`
  - Used for: Highlighted skill badges, "Current" project badge, primary CTA button

#### Dark/Light Theme Colors
- **Dark Mode (Default)**:
  - Background: `#000000` (black) / `#111111` (near-black for cards)
  - Text: `#ffffff` (white) / `#a1a1aa` (zinc-400 for secondary text)
  - Border: `#27272a` (zinc-800)
  - Navbar: `rgba(0, 0, 0, 0.8)` with `backdrop-blur-lg`

- **Light Mode**:
  - Background: `#ffffff` (white) / `#fafafa` (gray-50 for cards)
  - Text: `#18181b` (zinc-900) / `#71717a` (zinc-500 for secondary text)
  - Border: `#e4e4e7` (zinc-200)
  - Navbar: `rgba(255, 255, 255, 0.8)` with `backdrop-blur-lg`

#### Theme Support
The site supports both dark and light themes using Tailwind's `dark:` modifier and React state management:
- Uses `class` strategy for theme switching (add/remove `dark` class on root element)
- Theme toggle button switches between dark and light modes
- All colors use Tailwind's semantic color system for easy theme switching

### Layout Principles

1. **Full-Height Sections**: Every section uses `h-screen` (height: 100vh) to create full-screen scrollable pages

2. **Floating Navbar**: Fixed position navbar (`fixed top-0`) that floats above content with semi-transparent background and backdrop blur (`backdrop-blur-lg`)

3. **Centered Content**: All sections use flexbox centering (`flex items-center justify-center`) for vertical and horizontal alignment

4. **Maximum Widths**: Content containers have defined max-widths for optimal reading:
   - Hero content: `max-w-2xl` (700px)
   - Skills grid: `max-w-6xl` (1200px)
   - Projects grid: `max-w-7xl` (1400px)
   - Contact form: `max-w-xl` (600px)
   - Hobbies card: `max-w-3xl` (800px)

5. **Responsive Grid System**: Uses Tailwind's grid system with responsive breakpoints:
   - Mobile (default): Full width (col-span-12 or w-full)
   - Tablet (md:): Half width (md:col-span-6 or md:w-1/2)
   - Desktop (lg:): Quarter/third width (lg:col-span-3 or lg:w-1/4)
   - Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)

### Spacing System
Uses Tailwind's spacing scale (1 unit = 0.25rem = 4px):
- Section padding: `p-6` (24px)
- Navbar height: `h-[88px]` (88px custom value)
- Navbar horizontal padding: `px-21` or `px-[84px]` (84px)
- Scroll margin top for sections: `scroll-mt-[88px]` (88px, to account for fixed navbar)
- Gap between navigation items: `gap-6` (24px)
- Gap between buttons: `gap-3` (12px)
- Gap between grid items: `gap-4` (16px for skills), `gap-8` (32px for projects)

## Page Structure

### Meta Information
- **Title**: "Tom Lord - Senior Full-Stack Software Engineer"
- **Description**: "Tom Lord - Senior Full-Stack Software Engineer specializing in Kotlin/Java & React"
- **Language**: English (`lang="en"`)

### Favicons
The site includes a complete set of favicons:
- `/favicon.ico`
- `/favicon-16x16.png`
- `/favicon-32x32.png`
- `/android-chrome-192x192.png`
- `/android-chrome-512x512.png`
- `/apple-touch-icon.png` (180x180)

## Navigation Bar

### Structure
Fixed position navbar at the top of the page with:

**Left Side:**
- Circular profile image (72px x 72px, `/tl-pp.webp`) - uses `rounded-full w-[72px] h-[72px]`
- Name "tom lord" in Geist Sans font, bold, 24px font size - uses `text-2xl font-bold`

**Right Side (Desktop Navigation):**
- Link: "Home" → scrolls to hero section
- Link: "Skills" → scrolls to skills section
- Link: "Projects" → scrolls to projects section
- Link: "Personal" → scrolls to personal section
- Link: "Contact" → scrolls to contact section
- Theme toggle button (Sun icon for dark mode, Moon icon for light mode)

### Styling (Tailwind Classes)
- Height: `h-[88px]`
- Padding: `px-[84px]` (horizontal only)
- Position: `fixed top-0 left-0 right-0 z-[1000]`
- Background: Semi-transparent with blur effect
  - Dark: `bg-black/80 dark:bg-black/80`
  - Light: `bg-white/80`
- Backdrop filter: `backdrop-blur-lg`
- Border bottom: `border-b border-zinc-800 dark:border-zinc-800` (dark) / `border-zinc-200` (light)
- Link styling:
  - Color: `text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white`
  - Font size: `text-sm` (14px)
  - Transition: `transition-colors duration-200`

### Navigation Behavior
- Smooth scroll to sections on click
- Prevents default anchor behavior
- All sections have `scroll-margin-top: 88px` to account for fixed navbar

## Images Used

### Profile/Brand Images
- `/tl-pp.webp` - Profile picture in navbar (72x72px, circular)

### Project/Company Logos
- `/erni.png` - ERNI company logo
- `/azeti.png` - Azeti company logo
- `/netcetera.jpg` - Netcetera company logo
- `/propertybase.png` - Propertybase company logo

All project images are displayed in a 120px height container with white background (`#ffffff`) and `object-fit: cover`.

## Section-by-Section Content

### 1. Hero Section

**Section ID**: `hero`

**Layout**: `h-screen flex items-center justify-center` with `max-w-2xl` container

**Content:**

**Main Heading** (h1, Tailwind: `text-5xl font-bold leading-tight`):
```
Hi, I'm Tom Lord
```
*Note: "Tom Lord" has the primary gradient applied*
- Gradient styling: `bg-gradient-to-r from-[#0070F3] to-[#00DFD8] bg-clip-text text-transparent`

**Subheading** (h2, Tailwind: `text-xl font-normal opacity-80`):
```
A full-stack software engineer with 10 years of experience building business applications for various industries using Java (Spring) and TypeScript (React).
```

**Location Text** (paragraph, Tailwind: `text-base opacity-70`):
```
I am currently based in Valencia, Spain, and open to new remote-work opportunities.
```

**Call-to-Action Buttons:**
1. **Primary Button** (green CTA with ArrowRight icon):
   - Text: "Find Out More"
   - Action: Scrolls to projects section
   - Styling: `bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors`
   - Icon: ArrowRight (positioned on right)

2. **Secondary Button** (default with Mail icon):
   - Text: "Get In Touch"
   - Action: Scrolls to contact section
   - Styling: `bg-zinc-800 hover:bg-zinc-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors dark:bg-zinc-800 dark:hover:bg-zinc-700`
   - Icon: Mail (positioned on left)

Button container: `flex gap-3 flex-wrap` for responsive wrapping

---

### 2. Skills & Languages Section

**Section ID**: `skills`

**Section Title** (h2, Tailwind: `text-3xl font-bold text-center mb-6`):
```
Skills & Languages
```

**Layout**:
- Container: `h-screen flex flex-col items-center p-6`
- Grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl w-full`
- CSS Grid alternative: `display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));`

**Highlighted Skills** (displayed with success/green badges):
- TypeScript
- React
- Java
- Spring
- Kotlin
- Spring Boot
- Docker
- Kubernetes
- Agentic Coding
- DDD
- TDD

**Skill Categories:**

#### Frontend Technologies
**Icon**: `<Code />`

**Skills** (displayed as secondary badges, scale 0.7, except highlighted ones):
- TypeScript (highlighted)
- React (highlighted)
- Next.js
- Redux Toolkit
- NPM Workspaces
- MUI
- Jest
- React Testing Library
- AG Grid
- MSW
- Angular

#### Backend Technologies
**Icon**: `<Server />`

**Skills**:
- Java (highlighted)
- Spring (highlighted)
- Kotlin (highlighted)
- PostgreSQL
- Spring Boot (highlighted)
- Liquibase
- Apache Kafka
- Keycloak
- Spring Cloud Gateway
- Lombok

#### DevOps
**Icon**: `<Tool />`

**Skills**:
- Docker (highlighted)
- Kubernetes (highlighted)
- Gitlab CI
- Jenkins
- Travis
- Git

#### Methodology
**Icon**: `<Tool />`

**Skills**:
- Agentic Coding (highlighted)
- DDD (highlighted)
- TDD (highlighted)
- N-Layer Architectures
- Hexagonal Architectures
- Agile
- SAFe
- Scrum
- Kanban

#### Spoken Languages
**Icon**: `<Globe />`

**Skills** (displayed with flag emojis):
- 🇬🇧 British English (Native)
- 🇩🇪 German (Fluent)
- 🇪🇸 Spanish (Professional)
- 🇫🇷 French (Professional)

#### Other Info
**Icon**: `<Flag />`

**Special Badges** (custom styled, interactive with hover effects):
- **"Open to remote work"** - Gradient badge (primary gradient background, white text)
- **"📍 Valencia, Spain"** - Secondary badge with location emoji
- **"🇪🇺 EU & British citizenship"** - Secondary badge with EU flag emoji
- **Email Badge**: hey@tomlord.dev (clickable, opens mailto link)
- **LinkedIn Badge**: "LinkedIn" with icon (links to https://linkedin.com/in/tom-lord)
- **GitHub Badge**: "GitHub" with icon (links to https://github.com/tomlord90)

**Badge Styling:**
- **Highlighted badges** (green): `bg-green-500 text-white px-3 py-1 rounded-full text-xs`
- **Secondary badges** (gray): `bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full text-xs dark:bg-zinc-800`
- **Gradient badge**: `bg-gradient-to-r from-[#0070F3] to-[#00DFD8] text-white px-3 py-1 rounded-full text-xs`

**Badge Hover Effects:**
All badges in "Other Info" have hover animations:
- Tailwind: `hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-200`
- Equivalent CSS:
```css
transform: translateY(-2px);
box-shadow: 0 4px 12px rgba(0, 112, 243, 0.3);
```

**Card Styling:**
- Base card: `bg-zinc-900 border border-zinc-800 rounded-lg p-5 hover:border-zinc-700 transition-colors dark:bg-zinc-900 dark:border-zinc-800`
- Light mode: `bg-white border-zinc-200`
- Padding: `p-5` (20px)
- Title and icon: `flex items-center gap-2 mb-3` (flex row with 8px gap, 12px margin bottom)

---

### 3. Projects Section (Featured/Professional Projects)

**Section ID**: `projects`

**Section Title** (h2, Tailwind: `text-3xl font-bold text-center mb-6`):
```
Projects
```

**Layout**:
- Container: `h-screen flex flex-col items-center justify-center p-6`
- Grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl w-full`
- Responsive breakpoints:
  - Mobile (default): 1 column (full width)
  - Tablet (md:): 2 columns (half width)
  - Desktop (lg:): 4 columns (quarter width)

**Projects** (4 professional projects):

#### Project 1: ERNI
- **Company Name**: ERNI
- **Job Title**: Senior Full-Stack Software Engineer
- **Description**: Medical diagnostics platform enabling healthcare professionals to make faster, more accurate decisions.
- **Responsibilities**: Led full-stack development of critical features, architected microservices infrastructure, mentored junior developers, and collaborated with medical professionals to ensure platform reliability and compliance.
- **Image**: `/erni.png`
- **URL**: https://erni.ch
- **Technologies**: Java, React, InterSystems Caché, Docker, Kubernetes
- **Badge**: "Current" (success badge, scale 0.6) - THIS IS THE CURRENT JOB

#### Project 2: Azeti
- **Company Name**: Azeti
- **Job Title**: Full-Stack MES Engineer
- **Description**: A manufacturing execution system (MES) for the world's largest copper recycler.
- **Responsibilities**: Designed and implemented real-time data visualization dashboards, developed REST APIs for industrial IoT devices, optimized database performance, and integrated testing frameworks for quality assurance.
- **Image**: `/azeti.png`
- **URL**: https://azeti.net
- **Technologies**: Kotlin, TypeScript, Spring, React, Next.js, Spring Boot, PostgreSQL, Liquibase, Gitlab CI, Docker, Kubernetes, Redux Toolkit, MUI, AG Grid, Playwright, Jest, RTL, MSW, JUnit, Mockito

#### Project 3: Netcetera
- **Company Name**: Netcetera
- **Job Title**: Java Engineer
- **Description**: Secure payment processing solutions for major financial institutions.
- **Responsibilities**: Built secure payment gateway integrations, implemented authentication and authorization systems, developed automated testing suites, and ensured PCI DSS compliance across all components.
- **Image**: `/netcetera.jpg`
- **URL**: https://netcetera.com
- **Technologies**: Java, Spring, Spring Boot, AWS, Kibana, Logstash, Lombok, Angular, TypeScript, Selenium, Jenkins, Maven, Nexus

#### Project 4: Propertybase
- **Company Name**: Propertybase
- **Job Title**: Salesforce Engineer
- **Description**: Developing the number one real estate extension for the Salesforce platform.
- **Responsibilities**: Created custom Salesforce components and integrations, developed property management workflows, built responsive user interfaces, and maintained CI/CD pipelines for continuous deployment.
- **Image**: `/propertybase.png`
- **URL**: https://propertybase.com
- **Technologies**: Salesforce, Apex, Java, VisualForce, React

**Card Styling:**
- All project cards are clickable (entire card wrapped in `<a>` tag to company URL)
- Base card: `bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden hover:border-zinc-700 transition-all duration-200 hover:shadow-lg`
- Light mode: `bg-white border-zinc-200 hover:border-zinc-300`
- Image container: `h-[120px] bg-white flex items-center justify-center`
- Image style: `w-full h-full object-cover`
- Card content padding: `p-5` (20px)
- Company name: `text-lg font-semibold m-0` (h4, 18px)
- Job title: `text-[15px] text-zinc-400 italic mb-3` (15px, secondary color, italic, 12px margin bottom)
- Description: `text-sm text-zinc-400 leading-relaxed mb-3` (14px, line-height 1.5, 12px margin bottom)
- Responsibilities: `text-[13px] text-zinc-400 leading-relaxed mb-4 font-roboto font-light` (Roboto font, weight 300, 16px margin bottom)
- Tech badges: `text-[10px] px-2 py-1` (smaller scale, 6px gap in flex container)
- Badge container: `flex flex-wrap gap-1.5` (6px gap)
- ExternalLink icon: `w-3.5 h-3.5` (14px) displayed inline next to company name

---

### 4. Personal Projects & Hobbies Section

**Section ID**: `personal`

**Section Title** (h2, Tailwind: `text-3xl font-bold text-center mb-6`):
```
Personal Projects & Hobbies
```

**Layout**:
- Container: `h-screen flex flex-col items-center justify-center p-6 overflow-y-auto`
- Projects grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl w-full mb-6`
- Hobbies card: `max-w-3xl w-full` (800px max width)

**Personal Projects** (3 projects):

#### Project 1: padddel
- **Name**: padddel
- **Description**: A padel league manager app for organizing and tracking padel tournaments and leagues.
- **URL**: https://github.com/tomlord90
- **GitHub**: https://github.com/tomlord90
- **Technologies**: React, TypeScript, Node.js
- **Icons**: GitHub icon (14px), ExternalLink icon (14px)

#### Project 2: cartographer
- **Name**: cartographer
- **Description**: A list organiser overlay for Google Maps to help plan and visualize locations.
- **URL**: https://github.com/tomlord90
- **GitHub**: https://github.com/tomlord90
- **Technologies**: React, Google Maps API, TypeScript
- **Icons**: GitHub icon (14px), ExternalLink icon (14px)

#### Project 3: Portfolio Website
- **Name**: Portfolio Website
- **Description**: My personal portfolio website built with React, Vite, and Tailwind CSS.
- **URL**: https://github.com/tomlord90
- **GitHub**: https://github.com/tomlord90
- **Technologies**: React, Vite, Tailwind CSS
- **Icons**: GitHub icon (14px), ExternalLink icon (14px)

**Personal Projects Card Styling:**
- Base card: `bg-zinc-900 border border-zinc-800 rounded-lg p-6 hover:border-zinc-700 transition-colors`
- Light mode: `bg-white border-zinc-200`
- Cards are clickable (wrapped in `<a>` tag to GitHub)
- Project name: `text-lg font-semibold m-0 mb-2` (h4, 18px)
- Description: `text-sm text-zinc-400 leading-relaxed mb-4` (14px, line-height 1.5, 16px margin bottom)
- Tech badges: `text-[10px] px-2 py-1` (smaller scale)
- Badge container: `flex flex-wrap gap-1.5` (6px gap)
- Icons (GitHub, ExternalLink): `w-3.5 h-3.5 inline` (14px)

**Hobbies Section:**

**Card Title** (h5, with Heart icon, Tailwind: `text-lg font-semibold flex items-center gap-2 mb-3`):
```
Hobbies
```

**Hobbies List** (displayed as secondary badges):
- Padel
- Guitar
- Photography
- Chess
- Football
- Cooking
- Reading

**Hobbies Card Styling:**
- Base card: `bg-zinc-900 border border-zinc-800 rounded-lg p-5 max-w-3xl w-full`
- Light mode: `bg-white border-zinc-200`
- Heart icon: `w-5 h-5` inline with title
- Title and icon: `flex items-center gap-2 mb-3` (8px gap, 12px margin bottom)
- Badges: `text-xs px-3 py-1` (slightly larger than tech badges)
- Badge container: `flex flex-wrap gap-1.5` (6px gap)

---

### 5. Contact Section

**Section ID**: `contact`

**Section Title** (h2, Tailwind: `text-3xl font-bold text-center mb-3`):
```
Get In Touch
```

**Subtitle** (paragraph, Tailwind: `text-zinc-400 text-center mb-6 max-w-xl`):
```
I'm always open to discussing new opportunities, interesting projects, or just having a chat.
```

**Layout**:
- Container: `h-screen flex flex-col items-center justify-center p-6`
- Form card: `max-w-xl w-full`

**Contact Form Implementation:**

The contact form uses **Formspree** for form handling:
- Service: `@formspree/react` library
- Form ID: `"mpwlapag"` (this is the Formspree endpoint ID)
- Hook: `const [state, handleSubmit] = useForm("mpwlapag")`

**Form Fields:**

1. **Name Input**
   - Field name: `name`
   - Placeholder: "Your Name"
   - Required: Yes
   - Type: text
   - Tailwind styling: `w-full px-4 py-3 text-sm rounded-lg border border-zinc-800 bg-transparent text-white mb-4 focus:border-zinc-600 focus:outline-none focus:ring-1 focus:ring-zinc-600`
   - Light mode: `border-zinc-300 text-zinc-900 focus:border-zinc-400 focus:ring-zinc-400`

2. **Email Input**
   - Field name: `email`
   - Placeholder: "Your Email"
   - Required: Yes
   - Type: email
   - Tailwind styling: Same as Name input

3. **Message Textarea**
   - Field name: `message`
   - Placeholder: "Your Message"
   - Required: Yes
   - Rows: 6
   - Min-height: `min-h-[150px]`
   - Resize: `resize-y`
   - Tailwind styling: Same as other inputs

**Submit Button:**
- Text: "Send Message"
- Icon: Mail icon (left side)
- HTML type: submit
- Tailwind styling: `w-full bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed`
- Loading state: Shows loading spinner or disabled state when `state.submitting` is true

**Form States:**

**Success State** (when `state.succeeded` is true):
Displays a success message instead of the form:
```
Thank you for your message! I'll get back to you soon.
```
- Styling: `bg-green-500/10 border border-green-500 text-green-500 px-4 py-3 rounded-lg flex items-center gap-2`
- Icon: CheckCircle (green)

**Error State** (when `state.errors.length > 0`):
Displays error message above submit button:
```
Sorry, there was an error. Please try again or email me directly.
```
- Styling: `bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-lg mb-4`

**Validation:**
- Uses Formspree's ValidationError component for field-level errors
- Errors are displayed below each input field with red text: `text-red-500 text-xs mt-1`
- Fields: name, email, message

**Card Styling:**
- Base card: `bg-zinc-900 border border-zinc-800 rounded-lg p-8 max-w-xl w-full`
- Light mode: `bg-white border-zinc-200`
- Padding: `p-8` (32px)

---

## Global Styles

### Tailwind Configuration (`tailwind.config.js`)

```js
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Use class strategy for dark mode
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
      },
      colors: {
        // Custom brand colors
        vercel: {
          blue: '#0070F3',
          cyan: '#00DFD8',
        },
      },
    },
  },
  plugins: [],
}
```

### Global CSS (`src/index.css`)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Font faces loaded via CDN links in index.html */

@layer base {
  html {
    @apply scroll-smooth;
  }

  body {
    @apply m-0 p-0 bg-black text-white font-sans;
  }

  /* Smooth scroll offset for fixed navbar */
  section[id] {
    @apply scroll-mt-[88px];
  }
}

/* Custom scrollbar styling */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  @apply bg-zinc-950;
}

::-webkit-scrollbar-thumb {
  @apply bg-zinc-800 rounded;
}

::-webkit-scrollbar-thumb:hover {
  @apply bg-zinc-700;
}

/* Firefox scrollbar */
* {
  scrollbar-width: thin;
  scrollbar-color: theme('colors.zinc.800') theme('colors.zinc.950');
}
```

## Component Architecture

### File Structure
```
src/
├── App.jsx (main app with theme provider and routing logic)
├── main.jsx (React entry point)
├── index.css (global styles)
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Skills.jsx
│   ├── FeaturedProjects.jsx
│   ├── PersonalProjects.jsx
│   └── Contact.jsx
```

### App Component Structure
- Uses React state and context for theme management
- State: `darkMode` (default: true)
- Theme management:
  - Adds/removes `dark` class on document root element
  - Persists theme preference in localStorage
- Functions:
  - `toggleTheme()` - Switches between dark/light themes by toggling the `dark` class
  - `scrollToSection(sectionId)` - Smooth scrolls to section by ID using `element.scrollIntoView({ behavior: 'smooth' })`
- Layout: Simple container with sections (no wrapper component needed)

## Key Design Decisions

1. **Vercel Design System Aesthetic**: Clean, minimal design inspired by Vercel's approach - subtle shadows, excellent typography, and thoughtful spacing

2. **Full-Screen Sections**: Each section uses `h-screen` to create a magazine-style scrolling experience

3. **Floating Navbar**: Uses `fixed top-0` with semi-transparent background and `backdrop-blur-lg` to float elegantly above content without creating layout shifts

4. **Smooth Scrolling**: Native CSS smooth scrolling (`scroll-smooth`) with JavaScript navigation for better UX

5. **Theme Support**: Full support for dark and light themes using Tailwind's `dark:` modifier and class strategy
   - Dark mode is the default
   - Theme state managed via React and persisted in localStorage
   - All colors use semantic Tailwind classes for easy theme switching

6. **Utility-First Styling**: Tailwind CSS provides rapid development, consistent design tokens, and smaller bundle sizes compared to component libraries

7. **Mobile-First Grid**: Responsive grid system using Tailwind breakpoints
   - Mobile: Single column (default)
   - Tablet (md:): 2 columns
   - Desktop (lg:): 3-4 columns

8. **Hover Interactions**: Subtle hover effects on cards and badges for better interactivity
   - Border color transitions on cards
   - Translate and shadow animations on badges
   - All use Tailwind's transition utilities

9. **Visual Hierarchy**:
   - Large hero heading (`text-5xl`) with gradient text effect
   - Clear typography scale using Tailwind's text sizing
   - Consistent spacing rhythm using Tailwind's spacing scale (3, 4, 6, 8)

10. **Professional Photography**: Uses company logos and professional profile picture for credibility

11. **External Links**: All project cards and social badges link to external URLs with `target="_blank"`

12. **Accessibility**:
    - Semantic HTML (nav, section)
    - Alt text on images
    - Proper heading hierarchy
    - Focus states using Tailwind's focus utilities (`focus:ring`, `focus:border`)
    - Proper color contrast ratios

## Formspree Setup

To recreate the contact form functionality:

1. Sign up at https://formspree.io
2. Create a new form
3. Get your form ID (e.g., "mpwlapag")
4. Install the Formspree React package: `npm install @formspree/react`
5. Use the `useForm` hook with your form ID in the Contact component

The form automatically handles:
- Spam protection
- Email delivery
- Form state management (submitting, succeeded, errors)
- Field validation

## Build and Deployment

**Development**: `npm run dev` (starts Vite dev server)

**Production Build**: `npm run build` (builds to `dist/` directory)

**Preview**: `npm run preview` (preview production build locally)

**Deploy**: `npm run deploy` (builds and deploys to GitHub Pages using gh-pages)

### Vite Configuration
Base URL should be configured in `vite.config.js` for proper asset loading when deployed to subdirectories.

## Final Notes

This specification captures the complete state of the portfolio website. To recreate it:

1. **Set up a new Vite + React project**
   ```bash
   npm create vite@latest my-portfolio -- --template react
   cd my-portfolio
   ```

2. **Install Tailwind CSS and dependencies**
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   npm install @formspree/react lucide-react
   ```

3. **Configure Tailwind** - Copy the `tailwind.config.js` from the Global Styles section

4. **Set up global CSS** - Replace `src/index.css` with the CSS from the Global Styles section

5. **Add font CDN links** - Copy the font `<link>` tags to `index.html`:
   - Geist Sans: `https://cdn.jsdelivr.net/npm/geist@1.0.0/dist/fonts/geist-sans/style.css`
   - Roboto: `https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap`

6. **Add meta tags and favicons** - Copy all meta tags and favicon links from the Page Structure section

7. **Create components** - Build all components following the structure and Tailwind classes outlined above

8. **Set up Formspree** - Get your own form ID from formspree.io

9. **Add images** - Place all company logos and profile picture in the `public` directory

10. **Configure Vite** - Set base URL in `vite.config.js` for deployment (e.g., GitHub Pages)

The website prioritizes:
- **Vercel Design System aesthetic** - Clean, minimal, professional
- **Utility-first styling** - Tailwind for rapid development and consistency
- **Performance** - Minimal dependencies, optimized builds
- **Theme flexibility** - Easy dark/light mode switching
- **Responsive layout** - Mobile-first approach
- **Developer experience** - Easy to customize and extend
