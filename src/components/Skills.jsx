import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaHtml5, FaCss3Alt, FaReact, FaNodeJs, 
  FaGitAlt, FaFigma, FaBootstrap, FaJsSquare,
  FaDatabase, FaFire, FaCloud
} from 'react-icons/fa';
import { SiTailwindcss, SiMongodb, SiFirebase } from 'react-icons/si';

const Skills = () => {
  const skills = [
    { 
      name: 'HTML5', 
      icon: <FaHtml5 />, 
      level: 95, 
      color: '#e34f26',
      description: 'Semantic HTML, Accessibility'
    },
    { 
      name: 'CSS3', 
      icon: <FaCss3Alt />, 
      level: 92, 
      color: '#264de4',
      description: 'Flexbox, Grid, Animations'
    },
    { 
      name: 'Tailwind CSS', 
      icon: <SiTailwindcss />, 
      level: 90, 
      color: '#06b6d4',
      description: 'Utility-first CSS, Responsive'
    },
    { 
      name: 'JavaScript', 
      icon: <FaJsSquare />, 
      level: 88, 
      color: '#f7df1e',
      description: 'ES6+, Async/Await, DOM'
    },
    { 
      name: 'React.js', 
      icon: <FaReact />, 
      level: 85, 
      color: '#61dafb',
      description: 'Hooks, Context, Router'
    },
    { 
      name: 'Node.js', 
      icon: <FaNodeJs />, 
      level: 75, 
      color: '#68a063',
      description: 'Express, REST APIs'
    },
    { 
      name: 'MongoDB', 
      icon: <SiMongodb />, 
      level: 72, 
      color: '#4ea94b',
      description: 'NoSQL, Mongoose, Aggregation'
    },
    { 
      name: 'Firebase', 
      icon: <SiFirebase />, 
      level: 70, 
      color: '#ffca28',
      description: 'Auth, Firestore, Hosting'
    },
    { 
      name: 'Bootstrap', 
      icon: <FaBootstrap />, 
      level: 88, 
      color: '#7952b3',
      description: 'Grid, Components, Themes'
    },
    { 
      name: 'Git/GitHub', 
      icon: <FaGitAlt />, 
      level: 85, 
      color: '#f1502f',
      description: 'Version Control, Collaboration'
    },
    { 
      name: 'Figma', 
      icon: <FaFigma />, 
      level: 75, 
      color: '#a259ff',
      description: 'UI/UX Design, Prototyping'
    },
    { 
      name: 'Database', 
      icon: <FaDatabase />, 
      level: 70, 
      color: '#4479a1',
      description: 'SQL, Schema Design'
    },
  ];

  return (
    <section id="skills" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto mt-3 sm:mt-4"></div>
          <p className="text-gray-400 mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base px-4">
            Technologies and tools I work with to build amazing digital experiences.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.03 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="glass p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all group"
            >
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <span 
                  className="text-2xl sm:text-3xl md:text-4xl transition-transform group-hover:scale-110 duration-300" 
                  style={{ color: skill.color }}
                >
                  {skill.icon}
                </span>
                <div className="flex-1">
                  <span className="text-white font-semibold text-sm sm:text-base">{skill.name}</span>
                  <p className="text-gray-500 text-[10px] sm:text-xs hidden sm:block">{skill.description}</p>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="relative h-1.5 sm:h-2 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="h-full rounded-full transition-all"
                  style={{ 
                    background: `linear-gradient(to right, ${skill.color}, ${skill.color}dd)`,
                    boxShadow: `0 0 20px ${skill.color}40`
                  }}
                />
              </div>
              <div className="flex justify-between text-[10px] sm:text-xs text-gray-400 mt-1">
                <span>Proficiency</span>
                <span className="font-bold" style={{ color: skill.color }}>{skill.level}%</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skill Categories */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16"
        >
          <h3 className="text-xl sm:text-2xl font-bold text-center mb-6 sm:mb-8">
            Skill <span className="gradient-text">Categories</span>
          </h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {[
              { name: 'Frontend', icon: '🎨', skills: 'React, Tailwind, HTML, CSS' },
              { name: 'Backend', icon: '⚙️', skills: 'Node.js, Express, REST APIs' },
              { name: 'Database', icon: '🗄️', skills: 'MongoDB, Firebase, SQL' },
              { name: 'Tools', icon: '🛠️', skills: 'Git, Figma, Bootstrap' },
            ].map((category, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -3 }}
                className="glass p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all text-center"
              >
                <div className="text-2xl sm:text-3xl md:text-4xl mb-2">{category.icon}</div>
                <h4 className="text-white font-semibold text-sm sm:text-base">{category.name}</h4>
                <p className="text-gray-400 text-[10px] sm:text-xs mt-1">{category.skills}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;