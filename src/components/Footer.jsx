import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-3xl font-bold gradient-text">Shuvo.</div>
          
          <div className="flex gap-6 flex-wrap justify-center">
            {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-400 hover:text-white text-sm transition-colors hover:scale-105 transform"
              >
                {item}
              </a>
            ))}
          </div>

          <p className="text-gray-500 text-sm flex items-center gap-1">
            Made with <FaHeart className="text-red-500 animate-pulse" /> by 
            <span className="gradient-text font-semibold">Ahmmed Hanifur Rayhan Shuvo</span>
            <span className="hidden sm:inline text-gray-600"> | {currentYear}</span>
          </p>
        </div>
        
        <div className="text-center text-gray-600 text-xs mt-6">
          Built with React.js, Vite, Tailwind CSS & Framer Motion
        </div>
      </div>
    </footer>
  );
};

export default Footer;