import React from "react"; 
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiPython,
  SiTailwindcss,
  SiExpress,
} from "react-icons/si";

const Projects = () => {
  const projects = [
    {
      title: "E learning platform",
      description:
        "A full-featured task management app with real-time updates, team collaboration, and analytics.",
      technologies: ["React", "Node.js", "MongoDB", "Socket.io", "Tailwind CSS"],
      github: "https://github.com/Alxdeveloper/Elimu-system",
      demo: "https://elimu-system-nknm.vercel.app/",
      featured: true,
    },
    {
      title: "E-Commerce API",
      description:
        "RESTful API with authentication, product management, shopping cart, and Stripe integration.",
      technologies: ["Node.js", "Express", "MongoDB", "JWT", "Stripe"],
      github: "https://github.com/Alxdeveloper/ecommerce",
      demo: "https://ecommfront-blond.vercel.app/",
      featured: true,
    },
    // ...rest of your projects
  ];

  const techIcons = {
    React: <SiReact className="text-cyan-500" />,
    "Node.js": <SiNodedotjs className="text-green-600" />,
    MongoDB: <SiMongodb className="text-green-500" />,
    Python: <SiPython className="text-blue-500" />,
    "Tailwind CSS": <SiTailwindcss className="text-teal-500" />,
    Express: <SiExpress className="text-gray-600 dark:text-gray-400" />,
    "Socket.io": <FiExternalLink />,
    JWT: <FiExternalLink />,
    Stripe: <FiExternalLink />,
  };

  const getTechIcon = (tech) => techIcons[tech] || <FiExternalLink />;

  return (
    <section id="projects" className="py-24">
      <div className="section-padding">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Projects</h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Selected projects demonstrating full-stack development skills and
              modern web applications.
            </p>
          </div>

          {/* Featured Projects */}
          <div className="grid md:grid-cols-2 gap-10 mb-16">
            {projects
              .filter((p) => p.featured)
              .map((project, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="bg-white/20 dark:bg-dark-200 glass-effect rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all card-hover"
                >
                  <div className="h-48 bg-linear-to-r from-primary-500/20 to-cyan-500/20 flex items-center justify-center">
                    <div className="text-4xl font-bold gradient-text">
                      {project.title.split(" ").map((w) => w[0]).join("")}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech, j) => (
                        <span
                          key={j}
                          className="flex items-center gap-1 px-3 py-1 bg-linear-to-r from-primary-100 to-cyan-100 dark:from-primary-900/30 dark:to-cyan-900/30 rounded-full text-sm font-medium"
                        >
                          {getTechIcon(tech)}
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-4">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary flex items-center gap-2"
                      >
                        <FiGithub />
                        Code
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary flex items-center gap-2"
                      >
                        <FiExternalLink />
                        Live Demo
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
          </div>

          {/* Other Projects */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects
              .filter((p) => !p.featured)
              .map((project, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-effect rounded-xl p-5 hover:shadow-xl transition-all"
                >
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, j) => (
                      <span
                        key={j}
                        className="px-2 py-1 bg-gray-100 dark:bg-dark-100 rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 dark:bg-dark-100 rounded text-xs">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-500 hover:text-primary-500"
                    >
                      <FiGithub />
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-500 hover:text-primary-500"
                    >
                      <FiExternalLink />
                    </a>
                  </div>
                </motion.div>
              ))}
          </div>

          {/* GitHub CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-16 flex flex-col md:flex-row justify-center gap-4"
          >
            <a
              href="https://github.com/Alxdeveloper"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2"
            >
              <FiGithub />
              View My Projects
            </a>
            <a
              href="https://github.com/Alxdeveloper"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2"
            >
              <FiGithub />
              Projects
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
