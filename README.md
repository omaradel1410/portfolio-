# Omar Hegazy Portfolio

Angular 17 standalone portfolio - bilingual (EN/AR) with dark design system.

## Setup
```bash
npm install
ng serve
```

## Build
```bash
ng build
```

## Structure
- `src/app/core/services/` - TranslationService (signals-based EN/AR toggle) & PortfolioDataService (skills, projects, experience, education, stats)
- `src/app/shared/` - Navbar (glassmorphism, mobile menu, lang toggle) & Footer
- `src/app/sections/` - hero, about, stats, skills, projects, experience, education, contact

## Features
- Angular 17 standalone components (no NgModules)
- SCSS design system with CSS variables
- EN/AR bilingual via TranslationService (Angular signals)
- RTL/LTR auto-switch on lang toggle
- IntersectionObserver scroll reveal on all sections
- Typewriter effect on Hero
- Animated counters on Stats (IntersectionObserver trigger)
- Project detail modal
- Reactive contact form with validation
- Sticky glassmorphism navbar with mobile menu
- Scroll progress bar
