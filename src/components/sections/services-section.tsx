'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  ArrowLeft,
  Phone,
} from 'lucide-react';
import Autoplay from 'embla-carousel-autoplay';
import { useRef } from 'react';

const services = [
  {
    key: 'split',
    icon: '/images/banner/icon/AirConditioner.png',
    color: '#0074D9',
  },
  {
    key: 'central',
    icon: '/images/banner/icon/AirConditioner2.png',
    color: '#001f3f',
  },
  {
    key: 'chillers',
    icon: '/images/banner/icon/AirPurifier.png',
    color: '#0074D9',
  },
  {
    key: 'airPurification',
    icon: '/images/banner/icon/AirPurifier2.png',
    color: '#FF851B',
  },
  {
    key: 'contracts',
    icon: '/images/banner/icon/PreventiveMaintenance.png',
    color: '#001f3f',
  },
  {
    key: 'emergency',
    icon: '/images/banner/icon/ambulance.png',
    color: '#FF851B',
  },
];

const beforeAfterImages = [
  { id: 1, image: '/images/banner/6.jpg', type: 'تكييف مركزي' },
  { id: 2, image: '/images/banner/7.jpg', type: 'تشيلر صناعي' },
  { id: 3, image: '/images/banner/9.jpg', type: 'وحدة سبليت' },
  { id: 4, image: '/images/banner/10.jpg', type: 'صيانة دورية' },
  { id: 5, image: '/images/banner/11.jpg', type: 'أعمال فنية' },
];

export function ServicesSection() {
  const t = useTranslations('services');
  const plugin = useRef(Autoplay({ delay: 4000, stopOnInteraction: false }));

  const handleWhatsApp = () => {
    window.open('https://wa.me/96550441350', '_blank');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="services" className="py-12 md:py-20 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#001f3f] dark:text-white mb-4">
            {t('title')}
          </h2>
          <motion.div 
            className="h-1 w-20 md:w-24 bg-gradient-to-r from-[#0074D9] to-[#FF851B] mx-auto rounded-full mb-4 md:mb-6"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
          />
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto px-4">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {services.map((service) => (
            <motion.div key={service.key} variants={itemVariants}>
              <Card className="h-full group hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#0074D9]/30 overflow-hidden hover:-translate-y-2">
                <div
                  className="h-2 w-full"
                  style={{ backgroundColor: service.color }}
                />
                <CardHeader>
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform p-3"
                    style={{ backgroundColor: `${service.color}10` }}
                  >
                    <Image
                      src={service.icon}
                      alt={t(`${service.key}.title`)}
                      width={56}
                      height={56}
                      className="object-contain"
                    />
                  </div>
                  <CardTitle className="text-xl text-[#001f3f]">
                    {t(`${service.key}.title`)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {t(`${service.key}.description`)}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Work Gallery Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-[#001f3f] text-center mb-8">
            نتائج أعمالنا
          </h3>

          <Carousel
            plugins={[plugin.current]}
            opts={{ align: 'start', loop: true }}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {beforeAfterImages.map((item) => (
                <CarouselItem key={item.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="overflow-hidden group cursor-pointer border-2 hover:border-[#0074D9] transition-all duration-300">
                      <CardContent className="p-0 relative">
                        <div className="relative aspect-[4/3] overflow-hidden">
                          <Image
                            src={item.image}
                            alt={item.type}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          {/* Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-[#001f3f]/90 via-[#001f3f]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          
                          {/* Label */}
                          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                            <span className="inline-block bg-[#FF851B] text-white text-sm font-bold px-3 py-1 rounded-full">
                              {item.type}
                            </span>
                          </div>
                        </div>
                        
                        {/* Top badge */}
                        <div className="absolute top-3 right-3">
                          <span className="bg-[#0074D9] text-white text-xs px-2 py-1 rounded-full shadow-lg">
                            ✓ منجز
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12 bg-[#001f3f] text-white hover:bg-[#0074D9]" />
            <CarouselNext className="hidden md:flex -right-12 bg-[#001f3f] text-white hover:bg-[#0074D9]" /></Carousel>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="bg-gradient-to-r from-[#001f3f] to-[#0074D9] text-white border-none inline-block">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">
                هل تحتاج إلى خدمة صيانة؟
              </h3>
              <p className="text-white/80 mb-6">
                تواصل معنا الآن للحصول على خدمة سريعة واحترافية
              </p>
              <Button
                onClick={handleWhatsApp}
                size="lg"
                className="bg-[#FF851B] hover:bg-[#FF851B]/90 text-white gap-2"
              >
                <Phone className="h-5 w-5" />
                اطلب خدمة الآن
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
