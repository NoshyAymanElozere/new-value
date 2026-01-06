'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Phone, ArrowDown, Wrench, Shield, Clock, CheckCircle } from 'lucide-react';
import Autoplay from 'embla-carousel-autoplay';
import { useRef } from 'react';

const heroImages = [
  {
    id: 1,
    src: '/images/banner/bgmain.jpg',
    alt: 'Valeo Technical - AC Maintenance',
  },
  {
    id: 2,
    src: '/images/banner/2.jpg',
    alt: 'Professional AC repair',
  },
  {
    id: 3,
    src: '/images/banner/3.jpg',
    alt: 'Service team',
  },
  {
    id: 4,
    src: '/images/banner/4.jpg',
    alt: 'Chiller maintenance',
  },
  {
    id: 5,
    src: '/images/banner/5.jpg',
    alt: 'Technical work',
  },
];

const features = [
  { icon: Wrench, key: 'expertise' },
  { icon: Shield, key: 'quality' },
  { icon: Clock, key: 'fast' },
  { icon: CheckCircle, key: 'certified' },
];

export function HeroSection() {
  const t = useTranslations('hero');
  const plugin = useRef(Autoplay({ delay: 4000, stopOnInteraction: false }));

  const handleWhatsApp = () => {
    window.open('https://wa.me/96550441350', '_blank');
  };

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-16 md:pt-0">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/banner/bgmain.jpg"
          alt="Valeo Technical Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#001f3f]/95 via-[#001f3f]/85 to-[#001f3f]/70 dark:from-gray-950/95 dark:via-gray-950/85 dark:to-gray-950/70" />
        {/* Animated pattern overlay */}
        <motion.div 
          className="absolute inset-0 opacity-5"
          animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
          style={{
            backgroundImage: `url('/images/banner/pattern.webp')`,
            backgroundSize: '200px',
          }}
        />
      </div>
        
      {/* Animated Decorative circles */}
      <motion.div
        className="absolute -top-20 -right-20 w-64 md:w-96 h-64 md:h-96 bg-[#0074D9]/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-0 left-1/4 w-48 md:w-72 h-48 md:h-72 bg-[#FF851B]/20 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="container mx-auto px-4 relative z-10 py-8 md:py-0">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white space-y-4 md:space-y-6 text-center lg:text-right"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, type: 'spring' }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-white/20"
            >
              <motion.span 
                className="w-2 h-2 bg-[#FF851B] rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
              <span className="text-xs md:text-sm">منذ 2007 في الكويت</span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
            >
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                {t('title')}
              </motion.span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-lg sm:text-xl md:text-2xl text-[#0074D9]"
            >
              {t('subtitle')}
            </motion.p>

            {/* Slogan */}
            <motion.blockquote
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="border-r-4 border-[#FF851B] pr-4 text-gray-300 italic text-base md:text-lg mx-auto lg:mx-0 max-w-md lg:max-w-none"
            >
              &ldquo;{t('slogan')}&rdquo;
            </motion.blockquote>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 justify-center lg:justify-start"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={handleWhatsApp}
                  size="lg"
                  className="w-full sm:w-auto bg-[#FF851B] hover:bg-[#FF851B]/90 text-white text-base md:text-lg px-6 md:px-8 py-5 md:py-6 gap-2 shadow-lg shadow-[#FF851B]/30"
                >
                  <Phone className="h-5 w-5" />
                  {t('cta')}
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={scrollToAbout}
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 text-base md:text-lg px-6 md:px-8 py-5 md:py-6 gap-2"
                >
                  {t('learnMore')}
                  <ArrowDown className="h-5 w-5" />
                </Button>
              </motion.div>
            </motion.div>

            {/* Quick Stats - Mobile Optimized */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 pt-6 md:pt-8"
            >
              {[
                { value: '18+', label: 'سنوات خبرة', color: 'text-[#FF851B]' },
                { value: '500+', label: 'عميل راضٍ', color: 'text-[#0074D9]' },
                { value: '24/7', label: 'خدمة طوارئ', color: 'text-[#FF851B]' },
                { value: '100%', label: 'جودة مضمونة', color: 'text-[#0074D9]' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.1 + index * 0.1 }}
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                  className="text-center p-3 md:p-4 bg-white/5 rounded-lg backdrop-blur-sm border border-white/10 transition-all cursor-default"
                >
                  <div className={`text-2xl md:text-3xl font-bold ${stat.color}`}>{stat.value}</div>
                  <div className="text-xs md:text-sm text-gray-300">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image Carousel - Now visible on all screens */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 lg:mt-0"
          >
            <div className="relative">
              {/* Decorative frame */}
              <motion.div 
                className="absolute -inset-3 md:-inset-4 bg-gradient-to-r from-[#0074D9] to-[#FF851B] rounded-2xl opacity-30 blur-xl"
                animate={{ opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              
              <Carousel
                plugins={[plugin.current]}
                className="relative rounded-xl md:rounded-2xl overflow-hidden shadow-2xl border-2 md:border-4 border-white/10"
              >
                <CarouselContent>
                  {heroImages.map((image, index) => (
                    <CarouselItem key={image.id}>
                      <motion.div 
                        className="aspect-[16/10] md:aspect-[4/3] relative"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.2 }}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#001f3f]/60 to-transparent" />
                      </motion.div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-2 md:left-4 bg-white/20 border-white/30 text-white hover:bg-white/40 h-8 w-8 md:h-10 md:w-10" />
                <CarouselNext className="right-2 md:right-4 bg-white/20 border-white/30 text-white hover:bg-white/40 h-8 w-8 md:h-10 md:w-10" />
              </Carousel>

              {/* Floating badge - Hidden on small mobile */}
              <motion.div
                className="hidden sm:block absolute -bottom-4 md:-bottom-6 -left-4 md:-left-6 bg-white dark:bg-gray-800 p-3 md:p-4 rounded-xl shadow-2xl"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="flex items-center gap-2 md:gap-3">
                  <div className="bg-gradient-to-br from-[#0074D9] to-[#001f3f] p-2 md:p-3 rounded-lg">
                    <CheckCircle className="h-4 w-4 md:h-6 md:w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-[#001f3f] dark:text-white text-sm md:text-base">معتمدون لدى</p>
                    <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300">الجهاز المركزي للمناقصات</p>
                  </div>
                </div>
              </motion.div>

              {/* Second floating badge */}
              <motion.div
                className="absolute -top-3 md:-top-4 -right-3 md:-right-4 bg-[#FF851B] text-white px-3 md:px-4 py-1.5 md:py-2 rounded-full shadow-lg text-sm md:text-base"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="font-bold">منذ 2007</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="h-6 w-6 md:h-8 md:w-8 text-white/50" />
      </motion.div>
    </section>
  );
}
