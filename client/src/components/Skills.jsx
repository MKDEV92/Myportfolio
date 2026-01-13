import React from 'react';
import { motion } from 'framer-motion';
import { 
  SiMongodb, SiExpress, SiReact, SiNodedotjs, 
  SiPython, SiJavascript, SiGit, SiGithub,
  SiTailwindcss, SiPostman, SiVercel, SiRender
} from 'react-icons/si';
import { FiDatabase, FiServer, FiCode } from 'react-icons/fi';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <FiCode />,
      skills: [
        { name: 'React.js', level: 90, icon: <SiReact />, color: 'text-cyan-500' },
        { name: 'JavaScript (ES6+)', level: 85, icon: <SiJavascript />, color: 'text-yellow-500' },
        { name: 'Tailwind CSS', level: 95, icon: <SiTailwindcss />, color: 'text-teal-500' },
        { name: 'Responsive Design', level: 90, icon: <FiCode />, color: 'text-green-500' },
      ]
    },
    {
      title: 'Backend Development',
      icon: <FiServer />,
      skills: [
        { name: 'Node.js', level: 85, icon: <SiNodedotjs />, color: 'text-green-600' },
        { name: 'Express.js', level: 80, icon: <SiExpress />, color: 'text-gray-800 dark:text-gray-300' },
        { name: 'Python', level: 75, icon: <SiPython />, color: 'text-blue-500' },
        { name: 'REST APIs', level: 85, icon: <FiServer />, color: 'text-purple-500' },
      ]
    },
    {
      title: 'Database & Tools',
      icon: <FiDatabase />,
      skills: [
        { name: 'MongoDB', level: 80, icon: <SiMongodb />, color: 'text-green-500' },
        { name: 'Git & GitHub', level: 85, icon: <SiGithub />, color: 'text-gray-800 dark:text-gray-300' },
        { name: 'Postman', level: 80, icon: <SiPostman />, color: 'text-orange-500' },
        { name: 'Vercel/Render', level: 85, icon: <SiVercel />, color: 'text-black dark:text-white' },
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50/50 dark:bg-dark-100/30">
      <div className="section-padding">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Technical Skills</h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Technologies and tools I work with to bring ideas to life
            </p>
          </div>

          {/* MERN Stack Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-effect rounded-2xl p-8 mb-12"
          >
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0 md:w-1/2">
                <h3 className="text-2xl font-bold mb-4 gradient-text">MERN Stack Specialist</h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Proficient in building full-stack applications using MongoDB, Express.js, 
                  React, and Node.js. From database design to frontend implementation, 
                  I handle the entire development lifecycle.
                </p>
              </div>
              <div className="flex space-x-6">
                {[
                  { icon: <SiMongodb size={40} />, color: 'text-green-500', label: 'MongoDB' },
                  { icon: <SiExpress size={40} />, color: 'text-gray-800 dark:text-gray-300', label: 'Express' },
                  { icon: <SiReact size={40} />, color: 'text-cyan-500', label: 'React' },
                  { icon: <SiNodedotjs size={40} />, color: 'text-green-600', label: 'Node.js' },
                ].map((tech, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="flex flex-col items-center"
                  >
                    <div className={`p-4 rounded-xl bg-white dark:bg-dark-100 shadow-lg ${tech.color}`}>
                      {tech.icon}
                    </div>
                    <span className="mt-2 text-sm font-medium">{tech.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Skill Categories */}
          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.2 }}
                className="glass-effect rounded-xl p-6 card-hover"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-2 rounded-lg bg-primary-500/10 text-primary-500">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>

                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className={skill.color}>{skill.icon}</span>
                          <span className="font-medium">{skill.name}</span>
                        </div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 bg-gray-200 dark:bg-dark-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: skillIndex * 0.1 }}
                          className="h-full bg-linear-to-r from-primary-500 to-primary-600 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Skills */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <h4 className="text-xl font-semibold mb-6">Also experienced with</h4>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                'TypeScript', 'Redux', 'Next.js', 'Firebase', 'Docker',
                'Jest', 'GraphQL', 'Linux', 'AWS Basics', 'CI/CD'
              ].map((skill, index) => (
                <motion.span
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 glass-effect rounded-full text-sm font-medium"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;