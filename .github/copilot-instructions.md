# Valeo Technical Website - Copilot Instructions

## Project Overview
This is a Next.js 15 website for Valeo Technical (شركة فاليو التقنية), a Kuwaiti AC maintenance company.

## Tech Stack
- Next.js 15 with App Router
- Tailwind CSS v4
- shadcn/ui components
- Framer Motion for animations
- next-intl for internationalization (Arabic/English)
- Embla Carousel for sliders
- React Hook Form + Zod for form validation

## Key Conventions

### Styling
- Use Tailwind CSS classes
- Brand colors: Navy (#001f3f), Blue (#0074D9), Orange (#FF851B), White
- Follow RTL-first design for Arabic support

### Components
- Use shadcn/ui components from `@/components/ui/`
- Create reusable components in `@/components/`
- Section components go in `@/components/sections/`

### Internationalization
- Messages are in `/src/i18n/messages/ar.json` and `/src/i18n/messages/en.json`
- Use `useTranslations()` hook for translations
- Arabic is the default locale (RTL)

### File Structure
- Pages in `/src/app/`
- Components in `/src/components/`
- i18n config in `/src/i18n/`
- Public assets in `/public/`

## Development Commands
```bash
npm run dev    # Start development server
npm run build  # Production build
npm run lint   # Run ESLint
```

## Important Notes
- Always ensure RTL compatibility for Arabic content
- Use semantic HTML for SEO
- Optimize images with Next.js Image component
- Keep animations subtle with Framer Motion
