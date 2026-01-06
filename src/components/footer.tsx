'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { Phone, Mail, MapPin, Instagram, Globe, Clock } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export function Footer() {
  const t = useTranslations();
  const locale = useLocale();

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: '#home', label: t('nav.home') },
    { href: '#about', label: t('nav.about') },
    { href: '#services', label: t('nav.services') },
    { href: '#gallery', label: t('nav.gallery') },
    { href: '#clients', label: t('nav.clients') },
    { href: '#contact', label: t('nav.contact') },
  ];

  return (
    <footer className="bg-[#001f3f] dark:bg-gray-950 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {/* Company Info */}
          <div className="space-y-4 text-center sm:text-right">
            <div>
              <h3 className="text-xl md:text-2xl font-bold">
                <span className="text-[#0074D9]">Valeo</span> Technical
              </h3>
              <div className="h-1 w-20 bg-gradient-to-r from-[#0074D9] to-[#FF851B] rounded-full mt-2 mx-auto sm:mx-0" />
            </div>
            <p className="text-gray-300 text-sm">
              {t('footer.tagline')}
            </p>
            <p className="text-[#FF851B] text-sm font-medium">
              {t('footer.established')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 text-center sm:text-right">
            <h4 className="text-lg font-semibold text-[#0074D9]">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-[#FF851B] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#0074D9] text-center sm:text-right">
              {t('footer.contactInfo')}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-300 text-sm">
                <MapPin className="h-5 w-5 text-[#FF851B] flex-shrink-0 mt-0.5" />
                <span>{t('contact.address.value')}</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300 text-sm">
                <Phone className="h-5 w-5 text-[#FF851B] flex-shrink-0" />
                <a
                  href="tel:+96550441350"
                  className="hover:text-[#FF851B] transition-colors"
                  dir="ltr"
                >
                  +965 50441350
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-300 text-sm">
                <Globe className="h-5 w-5 text-[#FF851B] flex-shrink-0" />
                <a
                  href="https://valeokw.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF851B] transition-colors"
                >
                  valeokw.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-300 text-sm">
                <Instagram className="h-5 w-5 text-[#FF851B] flex-shrink-0" />
                <a
                  href="https://instagram.com/valeokw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF851B] transition-colors"
                >
                  @valeokw
                </a>
              </li>
            </ul>
          </div>

          {/* QR Code & Social */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#0074D9]">
              {t('footer.followUs')}
            </h4>
            {/* QR Code Placeholder */}
            <div className="bg-white p-3 rounded-lg w-32 h-32 flex items-center justify-center">
              <div className="text-center text-[#001f3f]">
                <Phone className="h-8 w-8 mx-auto mb-1" />
                <span className="text-xs font-medium">QR Code</span>
              </div>
            </div>
            <div className="flex gap-3">
              <a
                href="https://wa.me/96550441350"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 p-2 rounded-full transition-colors"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
              <a
                href="https://instagram.com/valeokw"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 p-2 rounded-full transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <Separator className="bg-[#0074D9]/30" />
      <div className="container mx-auto px-4 py-4">
        <p className="text-center text-gray-400 text-sm">
          © {currentYear} {t('footer.company')}. {t('footer.rights')}.
        </p>
      </div>
    </footer>
  );
}
