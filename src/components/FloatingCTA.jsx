import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaEnvelope, FaPhone, FaTimes } from 'react-icons/fa';

const FloatingCTA = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0 }}
            className="flex flex-col gap-2 sm:gap-3 mb-3 sm:mb-4"
          >
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="https://wa.me/8801305860822"
              target="_blank"
              className="w-12 h-12 sm:w-14 sm:h-14 bg-green-500 rounded-full flex items-center justify-center text-white text-lg sm:text-2xl shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_40px_rgba(34,197,94,0.5)] transition-all"
            >
              <FaWhatsapp />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.1 }}
              href="mailto:ahmmedhanifurrayhan@gmail.com"
              className="w-12 h-12 sm:w-14 sm:h-14 bg-purple-600 rounded-full flex items-center justify-center text-white text-base sm:text-xl shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_40px_rgba(168,85,247,0.5)] transition-all"
            >
              <FaEnvelope />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.1 }}
              href="tel:+8801305860822"
              className="w-12 h-12 sm:w-14 sm:h-14 bg-pink-600 rounded-full flex items-center justify-center text-white text-base sm:text-xl shadow-[0_0_20px_rgba(236,72,153,0.3)] hover:shadow-[0_0_40px_rgba(236,72,153,0.5)] transition-all"
            >
              <FaPhone />
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-xl sm:text-2xl shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:shadow-[0_0_50px_rgba(168,85,247,0.6)] transition-all"
      >
        {isOpen ? <FaTimes /> : '💬'}
      </motion.button>
    </div>
  );
};

export default FloatingCTA;