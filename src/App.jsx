import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';  // ← এই লাইন যোগ করুন
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import Background from './components/Background';
import { motion, useScroll, useSpring } from 'framer-motion';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    document.title = 'Shuvo | World-Class Developer';
  }, []);

  return (
    <div className="relative">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 z-50"
        style={{ scaleX, transformOrigin: '0%' }}
      />

      <Background />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />  {/* ← এই লাইন যোগ করুন */}
      <Testimonials />
      <Contact />
      <Footer />
      <FloatingCTA />
    </div>
  );
}

export default App;