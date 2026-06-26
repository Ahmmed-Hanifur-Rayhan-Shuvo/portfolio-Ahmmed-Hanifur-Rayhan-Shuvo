import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaReact, FaNodeJs, FaHtml5, FaCss3, FaJs } from 'react-icons/fa';

const Projects = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const projects = [
    {
      title: 'Portfolio Landing Page',
      desc: 'World-class responsive portfolio with advanced animations and interactive 3D elements.',
      tech: ['React.js', 'Tailwind', 'Framer Motion'],
      icons: [<FaReact key="react" />, <FaHtml5 key="html" />, <FaCss3 key="css" />],
      github: '#',
      live: '#',
      image: '🚀',
      category: 'Web Design',
    },
    {
      title: 'WasteWise 2026',
      desc: 'Smart city waste management system with role-based portals and real-time analytics.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Auth'],
      icons: [<FaHtml5 key="html2" />, <FaCss3 key="css2" />, <FaJs key="js" />],
      github: '#',
      live: '#',
      image: '♻️',
      category: 'Full Stack',
    },
    {
      title: 'GRID//STUDIO',
      desc: 'Premium industrial streetwear e-commerce platform with seamless UX and modern design.',
      tech: ['React.js', 'Node.js', 'MongoDB'],
      icons: [<FaReact key="react2" />, <FaNodeJs key="node" />, <FaJs key="js2" />],
      github: '#',
      live: '#',
      image: '👕',
      category: 'E-Commerce',
    },
    {
      title: 'Positivus',
      desc: 'Creative digital agency landing page with immersive animations and strong brand identity.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      icons: [<FaHtml5 key="html3" />, <FaCss3 key="css3" />, <FaJs key="js3" />],
      github: '#',
      live: '#',
      image: '🎨',
      category: 'UI/UX',
    },
  ];

  return (
    <section id="projects" className="py-12 sm:py-16 md:py-20 lg:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto mt-3 sm:mt-4"></div>
          <p className="text-gray-400 mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base px-4">
            Each project is built with precision, passion, and pixel-perfect attention to detail.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative"
            >
              <motion.div
                animate={{
                  scale: hoveredIndex === index ? 1.02 : 1,
                }}
                transition={{ duration: 0.3 }}
                className="glass p-4 sm:p-5 md:p-6 lg:p-8 rounded-xl sm:rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all"
              >
                {/* Category Badge */}
                <div className="text-[10px] sm:text-xs text-purple-400 mb-2 sm:mb-3">{project.category}</div>

                {/* Icon */}
                <div className="text-3xl sm:text-4xl md:text-5xl mb-2 sm:mb-3 md:mb-4">{project.image}</div>

                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1 sm:mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-3 sm:mb-4 text-xs sm:text-sm">{project.desc}</p>

                {/* Tech Icons */}
                <div className="flex gap-2 sm:gap-3 mb-3 sm:mb-4 text-base sm:text-lg md:text-xl">
                  {project.icons.map((icon, i) => (
                    <span key={i} className="text-gray-400 hover:text-purple-400 transition-colors">
                      {icon}
                    </span>
                  ))}
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-2 py-0.5 sm:px-3 sm:py-1 bg-purple-500/10 text-purple-400 rounded-full text-[8px] sm:text-xs">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 sm:gap-4">
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <FaGithub size={18} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <FaExternalLinkAlt size={16} />
                  </motion.a>
                </div>

                {/* Hover Glow Effect */}
                {hoveredIndex === index && (
                  <motion.div
                    layoutId="projectGlow"
                    className="absolute inset-0 rounded-xl sm:rounded-2xl pointer-events-none"
                    style={{
                      background: 'radial-gradient(circle at 50% 50%, rgba(168,85,247,0.08), transparent 70%)',
                    }}
                  />
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;