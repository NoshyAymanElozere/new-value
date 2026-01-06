import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server';
import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { FloatingButtons } from '@/components/floating-buttons';
import { localeDirection, type Locale } from '@/i18n/config';
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://valeokw.com'),
  title: {
    default: 'شركة فاليو التقنية | صيانة وإصلاح التكييف في الكويت',
    template: '%s | شركة فاليو التقنية',
  },
  description: 'شركة فاليو التقنية - المتخصصون في صيانة وإصلاح أجهزة التكييف والتبريد وتنقية الهواء في الكويت منذ 2007. خدمات احترافية، عقود صيانة، خدمات طوارئ سريعة.',
  keywords: [
    'صيانة تكييف الكويت',
    'إصلاح مكيفات الكويت',
    'عقود صيانة تكييف',
    'صيانة تشيلرات',
    'تنقية الهواء',
    'AC maintenance Kuwait',
    'air conditioner repair Kuwait',
    'chiller maintenance',
    'فاليو التقنية',
    'Valeo Technical',
  ],
  authors: [{ name: 'Valeo Technical Company' }],
  creator: 'Valeo Technical Company',
  publisher: 'Valeo Technical Company',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'ar_KW',
    alternateLocale: 'en_US',
    url: 'https://valeokw.com',
    siteName: 'Valeo Technical Company',
    title: 'شركة فاليو التقنية | صيانة وإصلاح التكييف في الكويت',
    description: 'المتخصصون في صيانة وإصلاح أجهزة التكييف والتبريد وتنقية الهواء في الكويت منذ 2007',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Valeo Technical Company',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'شركة فاليو التقنية | صيانة التكييف في الكويت',
    description: 'المتخصصون في صيانة وإصلاح أجهزة التكييف والتبريد وتنقية الهواء في الكويت',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
  alternates: {
    canonical: 'https://valeokw.com',
    languages: {
      'ar': 'https://valeokw.com/ar',
      'en': 'https://valeokw.com/en',
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale() as Locale;
  const messages = await getMessages();
  const direction = localeDirection[locale];

  // JSON-LD structured data for LocalBusiness
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://valeokw.com',
    name: 'Valeo Technical Company - شركة فاليو التقنية',
    alternateName: 'فاليو التقنية',
    description: 'شركة كويتية متخصصة في صيانة وإصلاح أجهزة التكييف والتبريد وتنقية الهواء منذ 2007',
    url: 'https://valeokw.com',
    telephone: '+965-50441350',
    email: 'info@valeokw.com',
    foundingDate: '2007',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Ahmed Al-Jaber Street, Al-Sarraf Tower, Floor 9, Office A',
      addressLocality: 'Sharq',
      addressRegion: 'Kuwait City',
      addressCountry: 'KW',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '29.3759',
      longitude: '47.9774',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
      opens: '08:00',
      closes: '18:00',
    },
    sameAs: [
      'https://instagram.com/valeokw',
    ],
    priceRange: '$$',
    serviceType: [
      'AC Maintenance',
      'Air Conditioning Repair',
      'Chiller Maintenance',
      'Air Purification',
      'Emergency AC Services',
    ],
    areaServed: {
      '@type': 'Country',
      name: 'Kuwait',
    },
    parentOrganization: {
      '@type': 'Organization',
      name: 'Castillo International for General Trading & Contracting',
    },
  };

  return (
    <html lang={locale} dir={direction} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#001f3f" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          <NextIntlClientProvider messages={messages}>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <FloatingButtons />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
