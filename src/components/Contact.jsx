import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('✅ Thank you for your message! I will get back to you within 24 hours.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#0f0f0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <h2 className="section-title font-bold">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto mt-3 sm:mt-4"></div>
          <p className="text-gray-400 mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base px-4">
            Have a project in mind? Let's work together and build something amazing!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-6"
          >
            <div className="glass p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl border border-white/10">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">Contact Information</h3>
              
              <div className="space-y-3 sm:space-y-4">
                {[
                  { icon: <FaEnvelope />, label: 'Email', value: 'ahmmedhanifurrayhan@gmail.com', href: 'mailto:ahmmedhanifurrayhan@gmail.com' },
                  { icon: <FaPhone />, label: 'Phone', value: '+880 1305860822', href: 'tel:+8801305860822' },
                  { icon: <FaMapMarkerAlt />, label: 'Location', value: 'Shonadagna, Khulna, Bangladesh', href: '#' },
                ].map((item, index) => (
                  <motion.a
                    key={index}
                    whileHover={{ x: 5 }}
                    href={item.href}
                    className="flex items-center gap-3 sm:gap-4 glass p-3 sm:p-4 rounded-lg sm:rounded-xl border border-white/5 hover:border-purple-500/30 transition-all"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-500/10 rounded-full flex items-center justify-center text-purple-400 text-base sm:text-xl flex-shrink-0">
                      {item.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-gray-400 text-xs sm:text-sm">{item.label}</p>
                      <p className="text-white text-sm sm:text-base truncate">{item.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>

              <div className="flex gap-3 sm:gap-4 mt-4 sm:mt-6 justify-center sm:justify-start">
                {[
                  { icon: <FaGithub />, link: 'https://github.com/AhmmedHanifur', color: 'hover:text-white' },
                  { icon: <FaLinkedin />, link: 'https://linkedin.com/in/ahmmed-hanifur-rayhan-shuv', color: 'hover:text-blue-400' },
                  { icon: <FaWhatsapp />, link: 'https://wa.me/8801305860822', color: 'hover:text-green-400' },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    whileHover={{ scale: 1.15, y: -3 }}
                    href={social.link}
                    target="_blank"
                    className={`w-10 h-10 sm:w-12 sm:h-12 glass rounded-full flex items-center justify-center text-gray-400 ${social.color} transition-all text-sm sm:text-base`}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="glass p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl border border-white/10 space-y-4 sm:space-y-6">
              <div>
                <label className="text-gray-300 text-xs sm:text-sm block mb-1.5 sm:mb-2">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#1a1a1a] rounded-lg sm:rounded-xl border border-white/10 text-white text-sm sm:text-base focus:border-purple-500 focus:outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="text-gray-300 text-xs sm:text-sm block mb-1.5 sm:mb-2">Your Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#1a1a1a] rounded-lg sm:rounded-xl border border-white/10 text-white text-sm sm:text-base focus:border-purple-500 focus:outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="text-gray-300 text-xs sm:text-sm block mb-1.5 sm:mb-2">Your Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#1a1a1a] rounded-lg sm:rounded-xl border border-white/10 text-white text-sm sm:text-base focus:border-purple-500 focus:outline-none transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg sm:rounded-xl font-semibold text-white text-sm sm:text-base transition-all"
              >
                Send Message 🚀
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;