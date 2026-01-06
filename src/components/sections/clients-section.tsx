'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';
import { Award, Shield, Building, CheckCircle2 } from 'lucide-react';
import Autoplay from 'embla-carousel-autoplay';
import { useRef } from 'react';

const clients = [
  { id: 1, name: 'أعيان العقارية', nameEn: 'Ayan Real Estate', logo: '/images/banner/mempar/Ayan.jpg' },
  { id: 2, name: 'شركة المستشار المتحدة', nameEn: 'United Consulting', logo: '/images/banner/mempar/mostshar.jpg' },
  { id: 3, name: 'الجهاز المركزي للمناقصات', nameEn: 'Central Tenders', logo: '/images/banner/mempar/monaksat.jpg' },
  { id: 4, name: 'الصندوق الوطني', nameEn: 'National Fund', logo: '/images/banner/mempar/sandok.jpg' },
  { id: 5, name: 'شركة الوفرة', nameEn: 'Wafra Company', logo: '/images/banner/mempar/wafra.jpg' },
  { id: 6, name: 'المقاولات العامة', nameEn: 'General Contracting', logo: '/images/banner/mempar/genral.jpg' },
  { id: 7, name: 'الجمعية التعاونية', nameEn: 'Cooperative Society', logo: '/images/banner/mempar/gma3ya.jpg' },
  { id: 8, name: 'أركان', nameEn: 'Arkan', logo: '/images/banner/mempar/Arkan.jpg' },
  { id: 9, name: 'الصرافة', nameEn: 'Al Sarafa', logo: '/images/banner/mempar/alsrafa.jpg' },
];

const certifications = [
  {
    id: 1,
    title: 'الصندوق الوطني لرعاية المشروعات',
    titleEn: 'National Fund for SME Development',
    icon: Award,
  },
  {
    id: 2,
    title: 'الجهاز المركزي للمناقصات العامة',
    titleEn: 'Central Agency for Public Tenders',
    icon: Shield,
  },
  {
    id: 3,
    title: 'شركة نفط الكويت KOC',
    titleEn: 'Kuwait Oil Company',
    icon: Building,
  },
  {
    id: 4,
    title: 'وزارة الصحة',
    titleEn: 'Ministry of Health',
    icon: CheckCircle2,
  },
];

export function ClientsSection() {
  const t = useTranslations('clients');
  const plugin = useRef(Autoplay({ delay: 2500, stopOnInteraction: false }));

  return (
    <section id="clients" className="py-20 bg-gradient-to-b from-white to-[#001f3f]/5">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#001f3f] mb-4">
            {t('title')}
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-[#0074D9] to-[#FF851B] mx-auto rounded-full mb-6" />
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Clients Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <Carousel
            plugins={[plugin.current]}
            opts={{ align: 'start', loop: true }}
            className="w-full max-w-6xl mx-auto"
          >
            <CarouselContent className="-ml-4">
              {clients.map((client) => (
                <CarouselItem key={client.id} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/5">
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="h-40 flex items-center justify-center hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-[#0074D9]/30 bg-white group overflow-hidden">
                      <CardContent className="text-center p-4 w-full">
                        <div className="relative h-20 w-full mb-3 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
                          <Image
                            src={client.logo}
                            alt={client.name}
                            fill
                            className="object-contain p-2 transition-transform duration-300 group-hover:scale-110"
                          />
                        </div>
                        <p className="font-semibold text-[#001f3f] text-sm truncate">
                          {client.name}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12 bg-[#001f3f] text-white hover:bg-[#0074D9]" />
            <CarouselNext className="hidden md:flex -right-12 bg-[#001f3f] text-white hover:bg-[#0074D9]" />
          </Carousel>
        </motion.div>

        {/* Accreditation Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-16"
        >
          <Card className="bg-gradient-to-br from-[#001f3f] to-[#0074D9] text-white border-none">
            <CardContent className="p-8 text-center">
              <Award className="h-12 w-12 mx-auto mb-4 text-[#FF851B]" />
              <p className="text-lg leading-relaxed">
                {t('accreditation')}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-[#001f3f] text-center mb-8">
            اعتماداتنا الرسمية
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full text-center hover:shadow-lg transition-all duration-300 border-2 border-transparent hover:border-[#FF851B]/30">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#0074D9]/10 to-[#FF851B]/10 rounded-2xl flex items-center justify-center">
                      <cert.icon className="h-8 w-8 text-[#0074D9]" />
                    </div>
                    <h4 className="font-bold text-[#001f3f] mb-2">
                      {cert.title}
                    </h4>
                    <Badge variant="secondary" className="bg-[#0074D9]/10 text-[#0074D9]">
                      معتمد
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
