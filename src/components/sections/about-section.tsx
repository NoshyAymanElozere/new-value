'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Eye, Heart, Target, Users, CheckCircle, Award } from 'lucide-react';
import Autoplay from 'embla-carousel-autoplay';
import { useRef } from 'react';

const teamMembers = [
  { id: 1, name: 'صباح مبارك العنزي', role: 'ceo', image: '/images/banner/Team/1.jpg' },
  { id: 2, name: 'بندر العبدان', role: 'executiveDirector', image: '/images/banner/Team/2.jpg' },
  { id: 3, name: 'قتيبة السلمان', role: 'deputyManager', image: '/images/banner/Team/3.jpg' },
  { id: 4, name: 'قدوس', role: 'chillersHead', image: '/images/banner/Team/4.jpg' },
  { id: 5, name: 'خيري رسلان', role: 'financeManager', image: '/images/banner/Team/5.jpg' },
  { id: 6, name: 'أميش', role: 'operationsHead', image: '/images/banner/Team/6.jpg' },
  { id: 7, name: 'محمد أحمد', role: 'technicalLead', image: '/images/banner/Team/7.jpg' },
  { id: 8, name: 'سعيد الفهد', role: 'seniorTechnician', image: '/images/banner/Team/8.jpg' },
];

const values = [
  { key: 'readiness', icon: Target },
  { key: 'quality', icon: Award },
  { key: 'commitment', icon: CheckCircle },
  { key: 'satisfaction', icon: Heart },
];

export function AboutSection() {
  const t = useTranslations('about');
  const plugin = useRef(Autoplay({ delay: 4000, stopOnInteraction: false }));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" className="py-12 md:py-20 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950">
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

        {/* Main Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-16"
        >
          <Card className="border-none shadow-lg bg-gradient-to-br from-[#001f3f] to-[#0074D9] text-white">
            <CardContent className="p-8">
              <p className="text-lg leading-relaxed">
                {t('description')}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Vision & Values Accordion */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-8 mb-16"
        >
          {/* Vision Card */}
          <motion.div variants={itemVariants}>
            <Card className="h-full border-2 border-[#0074D9]/20 hover:border-[#0074D9]/50 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-[#001f3f]">
                  <div className="p-2 bg-[#0074D9]/10 rounded-lg">
                    <Eye className="h-6 w-6 text-[#0074D9]" />
                  </div>
                  {t('vision.title')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  {t('vision.text')}
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Values Card */}
          <motion.div variants={itemVariants}>
            <Card className="h-full border-2 border-[#FF851B]/20 hover:border-[#FF851B]/50 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-[#001f3f]">
                  <div className="p-2 bg-[#FF851B]/10 rounded-lg">
                    <Heart className="h-6 w-6 text-[#FF851B]" />
                  </div>
                  {t('values.title')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {values.map((value, index) => (
                    <AccordionItem key={value.key} value={value.key}>
                      <AccordionTrigger className="text-right hover:text-[#0074D9]">
                        <div className="flex items-center gap-3">
                          <value.icon className="h-5 w-5 text-[#FF851B]" />
                          <span>{t(`values.${value.key}`)}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-600">
                        {t(`values.${value.key}`)}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Performance Commitment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <Card className="bg-gradient-to-r from-[#FF851B]/10 to-[#0074D9]/10 border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-[#001f3f] text-2xl">
                <Target className="h-8 w-8 text-[#FF851B]" />
                {t('performance.title')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 text-lg leading-relaxed">
                {t('performance.text')}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-[#001f3f] text-center mb-8">
            <Users className="inline-block h-8 w-8 mr-3 text-[#0074D9]" />
            {t('team.title')}
          </h3>

          <Carousel
            plugins={[plugin.current]}
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent className="-ml-4">
              {teamMembers.map((member) => (
                <CarouselItem key={member.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="text-center hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-[#0074D9]/30 overflow-hidden group">
                      <CardContent className="p-0">
                        {/* Image Container */}
                        <div className="relative h-64 overflow-hidden">
                          <Image
                            src={member.image}
                            alt={member.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#001f3f] via-transparent to-transparent" />
                        </div>
                        
                        {/* Info */}
                        <div className="p-6 bg-white relative -mt-12 mx-4 rounded-t-2xl shadow-lg">
                          <h4 className="text-lg font-bold text-[#001f3f] mb-1">
                            {member.name}
                          </h4>
                          <p className="text-[#0074D9] font-medium">
                            {t(`team.${member.role}`)}
                          </p>
                        </div>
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
      </div>
    </section>
  );
}
