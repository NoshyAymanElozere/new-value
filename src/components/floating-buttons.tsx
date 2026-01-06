'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

export function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/96550441350', '_blank');
  };

  const openPhone = () => {
    window.location.href = 'tel:+96550441350';
  };

  return (
    <>
      {/* WhatsApp Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        className="fixed bottom-4 md:bottom-6 left-4 md:left-6 z-50"
      >
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Button
            onClick={openWhatsApp}
            size="lg"
            className="h-12 w-12 md:h-14 md:w-14 rounded-full bg-green-500 hover:bg-green-600 shadow-lg shadow-green-500/30 p-0"
          >
            <MessageCircle className="h-6 w-6 md:h-7 md:w-7" />
          </Button>
        </motion.div>
        {/* Pulse animation */}
        <motion.div
          className="absolute inset-0 rounded-full bg-green-500 -z-10"
          animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      {/* Phone Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: 'spring' }}
        className="fixed bottom-4 md:bottom-6 left-[72px] md:left-24 z-50"
      >
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Button
            onClick={openPhone}
            size="lg"
            className="h-12 w-12 md:h-14 md:w-14 rounded-full bg-[#0074D9] hover:bg-[#0074D9]/90 shadow-lg shadow-[#0074D9]/30 p-0"
          >
            <Phone className="h-6 w-6 md:h-7 md:w-7" />
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-4 md:bottom-6 right-4 md:right-6 z-50"
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Button
                onClick={scrollToTop}
                size="lg"
                className="h-12 w-12 md:h-14 md:w-14 rounded-full bg-[#001f3f] dark:bg-gray-800 hover:bg-[#001f3f]/90 shadow-lg p-0"
              >
                <ArrowUp className="h-6 w-6 md:h-7 md:w-7" />
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
