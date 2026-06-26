import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaDownload, FaEnvelope, FaWhatsapp, FaCode, FaAward, FaUsers } from 'react-icons/fa';

const Hero = () => {
  const roles = ['Front-End Developer', 'React.js Specialist', 'UI/UX Designer', 'Problem Solver'];
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[index];
    const speed = isDeleting ? 30 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setText(currentRole.substring(0, text.length + 1));
        if (text.length === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setText(currentRole.substring(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, index, roles]);

  // CV Download Function
  const downloadCV = () => {
    // CV ফাইলের লিংক
    const cvUrl = '/cv.pdf';
    
    // অ্যাঙ্কর এলিমেন্ট তৈরি করুন
    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = 'Ahmmed_Hanifur_Rayhan_Shuvo_CV.pdf'; // ডাউনলোড ফাইলের নাম
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-16 sm:pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
          
          {/* Left Content - Full Width on Mobile */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 text-center lg:text-left order-2 lg:order-1"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 glass rounded-full text-xs sm:text-sm text-purple-400 mb-4 sm:mb-6"
            >
              🚀 Available for Freelance Work
            </motion.div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
              <span className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl block">Hi, I'm</span>
              <span className="gradient-text text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl block mt-1">Ahmmed Hanifur</span>
              <span className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl block mt-1">Rayhan Shuvo</span>
            </h1>

            <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-300 mt-3 sm:mt-4 h-10 sm:h-12 md:h-14 flex items-center justify-center lg:justify-start">
              <span className="border-r-2 border-purple-500 pr-2">{text}</span>
              <span className="animate-pulse text-purple-500">|</span>
            </div>

            <p className="text-gray-400 mt-4 sm:mt-6 max-w-lg text-sm sm:text-base md:text-lg leading-relaxed mx-auto lg:mx-0">
              Building <span className="text-purple-400">world-class</span> web applications 
              with <span className="text-pink-400">cutting-edge</span> technologies.
            </p>

            {/* Stats - Grid Layout Mobile */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-6 sm:mt-8 max-w-md mx-auto lg:mx-0">
              {[
                { value: '50+', label: 'Projects', icon: <FaCode /> },
                { value: '10+', label: 'Clients', icon: <FaUsers /> },
                { value: '5+', label: 'Awards', icon: <FaAward /> },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="glass p-2 sm:p-3 md:p-4 rounded-lg sm:rounded-xl text-center"
                >
                  <div className="text-base sm:text-xl md:text-2xl text-purple-400 mb-0.5 sm:mb-1">{stat.icon}</div>
                  <div className="text-base sm:text-xl md:text-2xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-gray-400 text-[10px] sm:text-xs md:text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Buttons - Stack on Mobile */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8 items-center lg:items-start">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white text-sm sm:text-base transition-all text-center"
              >
                Hire Me Now 🚀
              </motion.a>

              {/* Download CV Button - Updated */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={downloadCV}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 glass rounded-full font-semibold text-white text-sm sm:text-base transition-all flex items-center justify-center gap-2 hover:border-purple-500/50"
              >
                <FaDownload className="text-sm" /> Download CV
              </motion.button>
            </div>

            {/* Social Links - Responsive */}
            <div className="flex gap-3 sm:gap-4 mt-6 sm:mt-8 justify-center lg:justify-start">
              {[
                { icon: <FaGithub />, link: 'https://github.com/AhmmedHanifur', label: 'GitHub' },
                { icon: <FaLinkedin />, link: 'https://linkedin.com/in/ahmmed-hanifur-rayhan-shuv', label: 'LinkedIn' },
                { icon: <FaWhatsapp />, link: 'https://wa.me/8801305860822', label: 'WhatsApp' },
                { icon: <FaEnvelope />, link: 'mailto:ahmmedhanifurrayhan@gmail.com', label: 'Email' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 sm:w-12 sm:h-12 glass rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:glow-purple transition-all text-sm sm:text-base"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right - Profile Image - Centered on Mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="w-full lg:w-1/2 flex justify-center order-1 lg:order-2"
          >
            <div className="relative">
              {/* Animated Rings - Hidden on small screens */}
              <div className="absolute inset-0 rounded-full border-2 sm:border-4 border-purple-500/20 animate-spin-slow hidden sm:block"></div>
              <div className="absolute inset-[-15px] sm:inset-[-30px] rounded-full border-2 sm:border-4 border-pink-500/20 animate-spin-slow -reverse hidden sm:block"></div>
              
              {/* Profile Image */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-full overflow-hidden glass p-1 sm:p-2"
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-purple-600 to-pink-600">
                  <img
                    src="/profile.jpg"
                    alt="Shuvo"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>

              {/* Floating Badges - Responsive */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 glass px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 rounded-lg sm:rounded-xl text-[8px] sm:text-xs md:text-sm font-semibold text-purple-400"
              >
                ⚡ React
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 glass px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 rounded-lg sm:rounded-xl text-[8px] sm:text-xs md:text-sm font-semibold text-pink-400"
              >
                🎨 UI/UX
              </motion.div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;