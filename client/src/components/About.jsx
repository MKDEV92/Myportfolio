import React from "react";
import { motion } from "framer-motion";
import { FiUser, FiTarget, FiHeart } from "react-icons/fi";

const aboutPoints = [
  {
    icon: FiUser,
    title: "Who I Am",
    description:
      "A full-stack web developer with strong experience in the MERN stack and Python, focused on building scalable, user-centric applications.",
  },
  {
    icon: FiTarget,
    title: "My Mission",
    description:
      "To craft reliable digital products that balance performance, clean architecture, and great user experience.",
  },
  {
    icon: FiHeart,
    title: "What Drives Me",
    description:
      "A passion for problem-solving, continuous learning, and collaborating on meaningful projects that create real impact.",
  },
];

const About = () => {
  return (
    <section id="about" className="relative py-24">
      <div className="section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">About Me</h2>
            <p className="text-gray-600 dark:text-gray-300">
              A closer look at my background, mindset, and approach to building
              modern web applications.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-14 items-start">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-10"
            >
              {/* Avatar Card */}
              <div className="relative w-fit mx-auto">
                <div className="w-64 h-64 rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                  {/* Placeholder avatar */}
                  <div className="w-full h-full bg-linear-to-br from-indigo-500 to-cyan-500 flex items-center justify-center">
                    <span className="text-white text-6xl font-bold">DM</span>
                  </div>
                </div>

                {/* Experience Badge */}
                <div className="absolute -bottom-5 -right-5 glass-effect rounded-xl px-4 py-3 text-center">
                  <p className="text-2xl font-bold gradient-text">2+</p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    Years Experience
                  </p>
                </div>
              </div>

              {/* Quick Facts */}
              <div className="glass-effect rounded-2xl p-6">
                <h3 className="text-lg font-semibold mb-4">Quick Facts</h3>
                <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
                  {[
                    "Based in Nairobi, Kenya",
                    "MERN Stack Specialist",
                    "Python Backend Developer",
                    "Interested in SaaS & startups",
                    "Always learning new technologies",
                  ].map((fact) => (
                    <li key={fact} className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-indigo-500" />
                      {fact}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Right Column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-10"
            >
              {/* Bio */}
              <div>
                <h3 className="text-2xl font-bold mb-4 gradient-text">
                  Hello, I’m Denis
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                  I’m a full-stack web developer with hands-on experience building
                  modern web applications using React, Node.js, MongoDB, and
                  Python. I enjoy turning complex problems into simple, elegant
                  solutions.
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  I care deeply about clean code, scalability, and best practices.
                  From designing intuitive interfaces to building secure backend
                  APIs, I enjoy working across the entire development lifecycle.
                </p>
              </div>

              {/* About Cards */}
              <div className="grid gap-6">
                {aboutPoints.map((point, index) => {
                  const Icon = point.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="glass-effect rounded-2xl p-6 hover:shadow-xl transition-shadow"
                    >
                      <div className="flex gap-4">
                        <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-500">
                          <Icon size={18} />
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">
                            {point.title}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            {point.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Current Focus */}
              <div className="glass-effect rounded-2xl p-6">
                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                    Currently focused:
                  </span>{" "}
                  Building scalable MERN applications, improving backend
                  architecture, and expanding my expertise in Python-based
                  services and modern web tooling.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
