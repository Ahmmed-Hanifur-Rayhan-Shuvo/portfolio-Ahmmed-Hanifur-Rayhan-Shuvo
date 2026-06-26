import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';

const Experience = () => {
  const experiences = [
    {
      type: 'education',
      title: 'Bachelor of Computer Science & Engineering',
      institution: 'North Western University, Khulna',
      period: '2024 - Present',
      location: 'Khulna, Bangladesh',
      description: '3rd Year - Currently pursuing with focus on Programming, Data Structures, Web Development, Software Engineering, Database Systems & Networks.',
      icon: <FaGraduationCap />,
    },
    {
      type: 'experience',
      title: 'Front-End Developer',
      institution: 'Freelance / Personal Projects',
      period: '2024 - Present',
      location: 'Remote',
      description: 'Building responsive, scalable, and user-friendly web applications. Specializing in React.js, Tailwind CSS, and modern JavaScript.',
      icon: <FaBriefcase />,
    },
    {
      type: 'experience',
      title: 'Web Development Intern',
      institution: 'Self-Initiated Projects',
      period: '2024',
      location: 'Khulna, Bangladesh',
      description: 'Developed multiple projects including e-commerce platforms, waste management systems, and creative agency landing pages.',
      icon: <FaBriefcase />,
    },
  ];

  return (
    <section id="experience" className="py-24 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold">
            My <span className="gradient-text">Journey</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto mt-4"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            A timeline of my education, experience, and growth as a developer.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Center Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-600 via-pink-600 to-blue-600 rounded-full"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full border-4 border-[#0a0a0a] z-10 shadow-[0_0_30px_rgba(168,85,247,0.3)]">
                <div className="absolute inset-0 bg-purple-500 rounded-full animate-ping opacity-75"></div>
              </div>

              {/* Content */}
              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                className={`w-5/12 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}
              >
                <div className="glass p-6 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all">
                  {/* Icon & Type */}
                  <div className={`flex items-center gap-3 mb-3 ${
                    index % 2 === 0 ? 'justify-end' : 'justify-start'
                  }`}>
                    <div className="text-2xl text-purple-400">{exp.icon}</div>
                    <span className={`text-xs px-3 py-1 rounded-full ${
                      exp.type === 'education' 
                        ? 'bg-blue-500/20 text-blue-400' 
                        : 'bg-purple-500/20 text-purple-400'
                    }`}>
                      {exp.type === 'education' ? '🎓 Education' : '💼 Experience'}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                  <p className="text-purple-400 font-semibold">{exp.institution}</p>

                  <div className={`flex items-center gap-4 text-sm text-gray-400 mt-2 ${
                    index % 2 === 0 ? 'justify-end' : 'justify-start'
                  }`}>
                    <span className="flex items-center gap-1">
                      <FaCalendarAlt className="text-purple-400" /> {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaMapMarkerAlt className="text-pink-400" /> {exp.location}
                    </span>
                  </div>

                  <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>

              {/* Empty space for alignment */}
              <div className="w-5/12"></div>
            </motion.div>
          ))}
        </div>

        {/* Achievement Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {[
            { value: '3+', label: 'Years of Learning', icon: '📚' },
            { value: '10+', label: 'Projects Completed', icon: '🚀' },
            { value: '5+', label: 'Technologies Mastered', icon: '💻' },
            { value: '24/7', label: 'Available for Work', icon: '⚡' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass p-6 rounded-2xl border border-white/10 text-center hover:border-purple-500/50 transition-all"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold gradient-text">{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;