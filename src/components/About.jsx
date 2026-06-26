import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaLaptopCode, FaMobile, FaServer, FaRocket, FaHeart } from 'react-icons/fa';

const About = () => {
  const features = [
    { icon: <FaCode />, title: 'Clean Code', desc: 'Write maintainable and efficient code' },
    { icon: <FaLaptopCode />, title: 'Responsive Design', desc: 'Mobile-first approach for all devices' },
    { icon: <FaMobile />, title: 'UI/UX Design', desc: 'User-centered design with smooth interactions' },
    { icon: <FaServer />, title: 'Full Stack', desc: 'MERN Stack development expertise' },
    { icon: <FaRocket />, title: 'Fast Performance', desc: 'Optimized for speed and SEO' },
    { icon: <FaHeart />, title: 'Passionate', desc: 'Love what I do, and it shows in my work' },
  ];

  return (
    <section id="about" className="py-24 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto mt-4"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="glass p-8 rounded-2xl border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-4">Who I Am</h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                A dedicated <span className="text-purple-400">Front-End Developer</span> with a strong 
                foundation in building responsive, scalable, and user-friendly web applications. 
                Passionate about transforming ideas into functional and visually appealing digital solutions.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Currently a <span className="text-purple-400">3rd year CSE student</span> at 
                North Western University, Khulna, seeking opportunities to contribute skills 
                and grow in a professional environment.
              </p>
              
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="glass p-3 rounded-xl text-center">
                  <div className="text-2xl font-bold gradient-text">50+</div>
                  <div className="text-gray-400 text-sm">Projects</div>
                </div>
                <div className="glass p-3 rounded-xl text-center">
                  <div className="text-2xl font-bold gradient-text">10+</div>
                  <div className="text-gray-400 text-sm">Happy Clients</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass p-4 rounded-xl border border-white/10 hover:border-purple-500/50 transition-all text-center"
              >
                <div className="text-3xl text-purple-400 mb-2">{feature.icon}</div>
                <h4 className="text-white font-semibold text-sm">{feature.title}</h4>
                <p className="text-gray-400 text-xs mt-1">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;