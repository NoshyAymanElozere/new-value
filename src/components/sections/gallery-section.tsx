'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Wrench, Users, Car, MessageSquare, Maximize2, Image as ImageIcon } from 'lucide-react';
import Autoplay from 'embla-carousel-autoplay';
import { useRef } from 'react';

const galleryCategories = [
  { key: 'all', icon: ImageIcon },
  { key: 'work', icon: Wrench },
  { key: 'team', icon: Users },
];

const galleryImages = [
  { id: 1, category: 'work', src: '/images/banner/2.jpg', title: 'صيانة وحدة تكييف مركزي', description: 'فريق العمل أثناء صيانة وحدة تبريد كبيرة' },
  { id: 2, category: 'work', src: '/images/banner/3.jpg', title: 'إصلاح تشيلر', description: 'أعمال الإصلاح والصيانة للتشيلرات الصناعية' },
  { id: 3, category: 'work', src: '/images/banner/4.jpg', title: 'تنظيف المكثفات', description: 'تنظيف وصيانة المكثفات الخارجية' },
  { id: 4, category: 'work', src: '/images/banner/5.jpg', title: 'تركيب مكيفات', description: 'تركيب وحدات تكييف جديدة' },
  { id: 5, category: 'work', src: '/images/banner/6.jpg', title: 'صيانة دورية', description: 'أعمال الصيانة الدورية الاحترافية' },
  { id: 6, category: 'work', src: '/images/banner/7.jpg', title: 'خدمات فنية', description: 'خدمات فنية متخصصة' },
  { id: 7, category: 'work', src: '/images/banner/9.jpg', title: 'صيانة سبليت', description: 'صيانة أجهزة التكييف السبليت' },
  { id: 8, category: 'work', src: '/images/banner/10.jpg', title: 'فحص وحدة خارجية', description: 'فحص شامل للوحدات الخارجية' },
  { id: 9, category: 'team', src: '/images/banner/Team/1.jpg', title: 'فريق الصيانة', description: 'فريق الفنيين المتخصصين' },
  { id: 10, category: 'team', src: '/images/banner/Team/2.jpg', title: 'فريق العمل', description: 'الفريق جاهز للعمل' },
  { id: 11, category: 'team', src: '/images/banner/Team/3.jpg', title: 'فنيون محترفون', description: 'فريق من المحترفين' },
  { id: 12, category: 'team', src: '/images/banner/Team/4.jpg', title: 'صورة جماعية', description: 'الفريق الكامل' },
];

export function GallerySection() {
  const t = useTranslations('gallery');
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);
  const plugin = useRef(Autoplay({ delay: 3000, stopOnInteraction: true }));

  const filteredImages = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#001f3f] mb-4">
            {t('title')}
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-[#0074D9] to-[#FF851B] mx-auto rounded-full mb-6" />
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
            <TabsList className="flex flex-wrap justify-center gap-2 bg-transparent h-auto p-0">
              {galleryCategories.map((cat) => (
                <TabsTrigger
                  key={cat.key}
                  value={cat.key}
                  className="data-[state=active]:bg-[#0074D9] data-[state=active]:text-white px-6 py-3 rounded-full border-2 border-[#0074D9]/20 data-[state=active]:border-[#0074D9] transition-all"
                >
                  <cat.icon className="h-4 w-4 mr-2" />
                  {t(`categories.${cat.key}`)}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </motion.div>

        {/* Main Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <Carousel
            plugins={[plugin.current]}
            opts={{ align: 'start', loop: true }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {filteredImages.map((image) => (
                <CarouselItem key={image.id} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Card className="cursor-pointer group overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-[#0074D9]">
                        <CardContent className="p-0 relative">
                          <div className="aspect-[4/3] relative overflow-hidden">
                            <Image
                              src={image.src}
                              alt={image.title}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                          </div>
                          {/* Overlay on hover */}
                          <div className="absolute inset-0 bg-gradient-to-t from-[#001f3f] via-[#001f3f]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-4">
                            <div className="text-center text-white">
                              <Maximize2 className="h-8 w-8 mx-auto mb-2" />
                              <p className="font-medium">{image.title}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl bg-[#001f3f] border-[#0074D9] p-2">
                      <div className="relative aspect-video rounded-lg overflow-hidden">
                        <Image
                          src={image.src}
                          alt={image.title}
                          fill
                          className="object-contain"
                        />
                      </div>
                      <div className="text-center text-white p-4">
                        <h3 className="text-2xl font-bold mb-2">{image.title}</h3>
                        <p className="text-gray-300">{image.description}</p>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12 bg-[#0074D9] text-white hover:bg-[#001f3f]" />
            <CarouselNext className="hidden md:flex -right-12 bg-[#0074D9] text-white hover:bg-[#001f3f]" />
          </Carousel>
        </motion.div>

        {/* Grid Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {filteredImages.slice(0, 8).map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <Dialog>
                <DialogTrigger asChild>
                  <Card className="cursor-pointer group overflow-hidden hover:shadow-lg transition-all duration-300 border-2 hover:border-[#FF851B]">
                    <CardContent className="p-0 relative">
                      <div className="aspect-square relative overflow-hidden">
                        <Image
                          src={image.src}
                          alt={image.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#001f3f]/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-3">
                        <span className="text-white text-sm font-medium text-center">{image.title}</span>
                      </div>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-w-3xl bg-[#001f3f] border-[#0074D9] p-2">
                  <div className="relative aspect-video rounded-lg overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="text-center text-white p-4">
                    <h3 className="text-xl font-bold mb-2">{image.title}</h3>
                    <p className="text-gray-300">{image.description}</p>
                  </div>
                </DialogContent>
              </Dialog>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
