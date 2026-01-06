'use client';

import { useLocale } from 'next-intl';
import { Locale, localeNames } from '@/i18n/config';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';
import { motion } from 'framer-motion';

export function LanguageSwitcher() {
  const locale = useLocale() as Locale;

  const switchLocale = () => {
    const newLocale = locale === 'ar' ? 'en' : 'ar';
    
    // Set cookie with proper settings
    document.cookie = `NEXT_LOCALE=${newLocale};path=/;max-age=31536000;SameSite=Lax`;
    
    // Get current path without locale prefix
    const currentPath = window.location.pathname;
    let newPath = currentPath;
    
    // Remove existing locale prefix if present
    if (currentPath.startsWith('/ar')) {
      newPath = currentPath.replace(/^\/ar/, '') || '/';
    } else if (currentPath.startsWith('/en')) {
      newPath = currentPath.replace(/^\/en/, '') || '/';
    }
    
    // Add new locale prefix for non-default locale
    if (newLocale === 'en') {
      newPath = `/en${newPath === '/' ? '' : newPath}`;
    }
    
    // Force full page reload with new locale
    window.location.href = newPath || '/';
  };

  const targetLocale = locale === 'ar' ? 'en' : 'ar';

  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
      <Button
        variant="ghost"
        size="sm"
        onClick={switchLocale}
        className="flex items-center gap-2 text-white hover:bg-white/10 transition-all duration-300 px-3"
      >
        <Globe className="h-4 w-4" />
        <span className="font-medium">{localeNames[targetLocale]}</span>
      </Button>
    </motion.div>
  );
}
