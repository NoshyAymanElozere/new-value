# 🌬️ Valeo Technical - شركة فاليو التقنية

موقع إلكتروني حديث ومتجاوب لشركة فاليو التقنية الكويتية المتخصصة في صيانة وإصلاح أجهزة التكييف والتبريد وتنقية الهواء.

A modern, responsive website for Valeo Technical, a Kuwaiti company specializing in AC maintenance, repair, and air purification services.

![Valeo Technical](https://valeokw.com)

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui
- **Animations:** Framer Motion
- **Carousel:** Embla Carousel
- **i18n:** next-intl (Arabic RTL / English LTR)
- **Forms:** React Hook Form + Zod validation
- **Icons:** Lucide React

## ✨ Features

- 🌐 **Bilingual Support** - Arabic (RTL, default) and English (LTR)
- 📱 **Fully Responsive** - Mobile-first design
- ⚡ **Fast Loading** - Optimized with Next.js Image and SSG
- 🎨 **Modern Design** - Professional UI with Valeo brand colors
- 🔍 **SEO Optimized** - Meta tags, structured data, sitemap
- 🎠 **Carousels Everywhere** - Hero, gallery, clients, team
- 📝 **Contact Form** - With WhatsApp integration
- 🔝 **Floating Buttons** - WhatsApp, phone, scroll-to-top

## 🎨 Brand Colors

- **Navy Blue (Primary):** `#001f3f`
- **Blue:** `#0074D9`
- **Orange (Accent):** `#FF851B`
- **White:** `#ffffff`

## 📁 Project Structure

```
valeo-technical/
├── public/
│   ├── images/           # Hero, gallery, team, client images
│   ├── icons/            # PWA icons
│   ├── manifest.json     # PWA manifest
│   └── robots.txt        # SEO robots file
├── src/
│   ├── app/
│   │   ├── [locale]/     # Locale-specific pages
│   │   ├── layout.tsx    # Root layout with SEO
│   │   ├── page.tsx      # Main page
│   │   └── sitemap.ts    # Dynamic sitemap
│   ├── components/
│   │   ├── sections/     # Page sections (Hero, About, etc.)
│   │   ├── ui/           # shadcn/ui components
│   │   ├── navbar.tsx    # Navigation bar
│   │   ├── footer.tsx    # Footer
│   │   └── floating-buttons.tsx
│   ├── i18n/
│   │   ├── messages/     # ar.json, en.json
│   │   ├── config.ts     # Locale configuration
│   │   └── request.ts    # next-intl setup
│   └── lib/
│       └── utils.ts      # Utility functions
└── package.json
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-repo/valeo-technical.git
cd valeo-technical

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the website.

### Production Build

```bash
npm run build
npm start
```

## 📸 Adding Images

Replace placeholder images in the following directories:

1. **Hero Section:** `/public/images/hero/`
   - `technician-working.jpg` - Technician working on AC unit
   - `team-photo.jpg` - Team photo in uniform
   - `service-vehicle.jpg` - Service vehicles

2. **Gallery:** `/public/images/gallery/`
   - Work photos, team photos, meetings, vehicles

3. **Team:** `/public/images/team/`
   - Individual team member photos

4. **Clients:** `/public/images/clients/`
   - Client logos (KOC, Ministry of Health, etc.)

## 🌍 Internationalization

The website supports:
- **Arabic (ar)** - Default, RTL direction
- **English (en)** - LTR direction

Translation files are in `/src/i18n/messages/`

## 📱 Contact Information

- **Phone:** +965 50441350
- **Address:** Kuwait - Sharq - Ahmed Al-Jaber Street - Al-Sarraf Tower - Floor 9 - Office A
- **Instagram:** @valeokw
- **Website:** valeokw.com

## 📄 License

© 2024 Valeo Technical Company. All rights reserved.

---

Built with ❤️ for Valeo Technical - شركة فاليو التقنية

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
