import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const testimonials = [
    {
      name: 'John Doe',
      role: 'CEO, TechCorp',
      text: 'Shuvo is an exceptional developer! His attention to detail and ability to deliver high-quality work on time is remarkable.',
      rating: 5,
      image: '👨‍💼',
    },
    {
      name: 'Jane Smith',
      role: 'CTO, StartupX',
      text: 'Working with Shuvo was a game-changer for our project. His React skills and creativity brought our vision to life.',
      rating: 5,
      image: '👩‍💼',
    },
    {
      name: 'Mike Johnson',
      role: 'Product Manager, WebStudio',
      text: 'Best developer I have ever worked with. Professional, skilled, and always goes the extra mile.',
      rating: 5,
      image: '👨‍💻',
    },
  ];

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#0f0f0f] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <h2 className="section-title font-bold">
            Client <span className="gradient-text">Testimonials</span>
          </h2>
          <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto mt-3 sm:mt-4"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="glass p-4 sm:p-6 md:p-8 lg:p-12 rounded-xl sm:rounded-2xl border border-white/10 text-center"
            >
              <FaQuoteLeft className="text-2xl sm:text-3xl md:text-4xl text-purple-500/30 mx-auto mb-3 sm:mb-4 md:mb-6" />
              <div className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4">{testimonials[current].image}</div>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 mb-4 sm:mb-6 leading-relaxed px-2">
                "{testimonials[current].text}"
              </p>
              <div className="flex justify-center gap-0.5 sm:gap-1 mb-3 sm:mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-500 text-sm sm:text-base" />
                ))}
              </div>
              <h4 className="text-base sm:text-lg md:text-xl font-bold text-white">{testimonials[current].name}</h4>
              <p className="text-gray-400 text-xs sm:text-sm">{testimonials[current].role}</p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 sm:w-12 sm:h-12 glass rounded-full flex items-center justify-center text-white hover:glow-purple transition-all text-sm sm:text-base"
            >
              <FaChevronLeft />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 sm:w-12 sm:h-12 glass rounded-full flex items-center justify-center text-white hover:glow-purple transition-all text-sm sm:text-base"
            >
              <FaChevronRight />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-1.5 sm:gap-2 mt-3 sm:mt-4">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1.5 sm:h-2 rounded-full transition-all ${
                  i === current ? 'bg-purple-500 w-6 sm:w-8' : 'bg-gray-600 w-1.5 sm:w-2'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;