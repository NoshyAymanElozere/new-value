'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  MapPin,
  Phone,
  Globe,
  Instagram,
  MessageCircle,
  Mail,
  Clock,
  Send,
} from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, 'الاسم مطلوب'),
  email: z.string().email('البريد الإلكتروني غير صحيح'),
  phone: z.string().min(8, 'رقم الهاتف غير صحيح'),
  service: z.string().min(1, 'اختر نوع الخدمة'),
  message: z.string().min(10, 'الرسالة يجب أن تكون 10 أحرف على الأقل'),
});

type FormData = z.infer<typeof formSchema>;

const contactInfo = [
  {
    icon: MapPin,
    labelKey: 'address',
    href: 'https://maps.google.com/?q=Kuwait+Sharq+Ahmed+Al-Jaber+Street',
    isExternal: true,
  },
  {
    icon: Phone,
    labelKey: 'phone',
    href: 'tel:+96550441350',
    isExternal: false,
  },
  {
    icon: Globe,
    labelKey: 'website',
    href: 'https://valeokw.com',
    isExternal: true,
  },
  {
    icon: Instagram,
    labelKey: 'instagram',
    href: 'https://instagram.com/valeokw',
    isExternal: true,
  },
];

const services = [
  'صيانة تكييف سبليت',
  'تكييف مركزي',
  'صيانة تشيلرات',
  'تنقية الهواء',
  'عقود صيانة',
  'خدمات طوارئ',
];

export function ContactSection() {
  const t = useTranslations('contact');
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      service: '',
      message: '',
    },
  });

  const onSubmit = (data: FormData) => {
    // Construct WhatsApp message
    const message = `
مرحباً، أنا ${data.name}
أرغب في الاستفسار عن: ${data.service}

${data.message}

للتواصل:
📧 ${data.email}
📱 ${data.phone}
    `.trim();
    
    const whatsappUrl = `https://wa.me/96550441350?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/96550441350', '_blank');
  };

  return (
    <section id="contact" className="py-12 md:py-20 bg-gradient-to-b from-[#001f3f]/5 to-white dark:from-gray-950 dark:to-gray-900">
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

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="border-2 border-[#0074D9]/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-[#001f3f]">
                  <Mail className="h-6 w-6 text-[#0074D9]" />
                  أرسل لنا رسالة
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t('form.name')}</FormLabel>
                            <FormControl>
                              <Input placeholder="أحمد محمد" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t('form.email')}</FormLabel>
                            <FormControl>
                              <Input placeholder="email@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t('form.phone')}</FormLabel>
                            <FormControl>
                              <Input placeholder="+965 XXXXXXXX" dir="ltr" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="service"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t('form.service')}</FormLabel>
                            <FormControl>
                              <select
                                {...field}
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                <option value="">{t('form.selectService')}</option>
                                {services.map((service) => (
                                  <option key={service} value={service}>
                                    {service}
                                  </option>
                                ))}
                              </select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('form.message')}</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="اكتب رسالتك هنا..."
                              className="min-h-[120px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      className="w-full bg-[#0074D9] hover:bg-[#0074D9]/90 text-white gap-2"
                      size="lg"
                    >
                      <Send className="h-5 w-5" />
                      {t('form.submit')}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Contact Info Cards - 2 columns */}
            <div className="grid grid-cols-2 gap-4">
              {contactInfo.map((info) => (
                <Card
                  key={info.labelKey}
                  className="hover:shadow-lg transition-all duration-300 border-2 border-transparent hover:border-[#0074D9]/30 hover:-translate-y-1"
                >
                  <CardContent className="p-4">
                    <a
                      href={info.href}
                      target={info.isExternal ? '_blank' : undefined}
                      rel={info.isExternal ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-4 group"
                    >
                      <div className="p-3 bg-[#0074D9]/10 rounded-xl group-hover:bg-[#0074D9] group-hover:scale-110 transition-all duration-300">
                        <info.icon className="h-6 w-6 text-[#0074D9] group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">{t(`${info.labelKey}.label`)}</p>
                        <p className="font-semibold text-[#001f3f] group-hover:text-[#0074D9] transition-colors text-sm">
                          {t(`${info.labelKey}.value`)}
                        </p>
                      </div>
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* WhatsApp & Map Side by Side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* WhatsApp CTA */}
              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-none hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6 flex flex-col justify-between h-full">
                  <div className="mb-4">
                    <h4 className="text-xl font-bold mb-2">تواصل سريع عبر واتساب</h4>
                    <p className="text-white/80 text-sm">نحن متاحون على مدار الساعة</p>
                  </div>
                  <Button
                    onClick={handleWhatsApp}
                    className="bg-white text-green-600 hover:bg-white/90 w-full gap-2 font-bold"
                    size="lg"
                  >
                    <img src="/images/banner/icon/icons8-whatsapp.gif" alt="WhatsApp" className="h-6 w-6" />
                    واتساب
                  </Button>
                </CardContent>
              </Card>

              {/* Map */}
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-0 h-full">
                  <div className="h-full min-h-[200px] bg-gradient-to-br from-[#0074D9]/5 to-[#FF851B]/5 flex items-center justify-center relative">
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-4 left-4 w-16 h-16 border-2 border-[#0074D9] rounded-full animate-ping" />
                    </div>
                    <div className="text-center z-10">
                      <div className="w-16 h-16 mx-auto mb-3 bg-[#0074D9] rounded-full flex items-center justify-center shadow-lg">
                        <MapPin className="h-8 w-8 text-white" />
                      </div>
                      <p className="font-bold text-[#001f3f]">خريطة الموقع</p>
                      <p className="text-sm text-gray-500">برج الصراف - شرق - الكويت</p>
                      <a 
                        href="https://maps.google.com/?q=Kuwait+Sharq+Ahmed+Al-Jaber+Street+Al-Sarraf+Tower"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-3 text-[#0074D9] hover:text-[#FF851B] text-sm font-medium transition-colors"
                      >
                        افتح في خرائط جوجل ←
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* QR Code - More artistic */}
            <Card className="text-center bg-gradient-to-br from-[#001f3f] to-[#0074D9] text-white overflow-hidden relative">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white rounded-full" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#FF851B] rounded-full" />
              </div>
              <CardContent className="p-6 relative z-10">
                <div className="flex items-center justify-center gap-6">
                  <div className="bg-white p-3 rounded-xl shadow-lg">
                    <img src="/images/wa.png" alt="QR Code" className="w-24 h-24 object-contain" />
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg mb-1">امسح للتواصل السريع</p>
                    <p className="text-white/70 text-sm">أو اتصل مباشرة</p>
                    <p className="text-[#FF851B] font-bold text-xl mt-2" dir="ltr">+965 50441350</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
