import React from "react";
import { motion } from "framer-motion";
import {
  FiChevronDown,
  FiCode,
  FiDatabase,
  FiServer,
} from "react-icons/fi";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-linear-to-br from-indigo-500/10 via-cyan-500/5 to-transparent dark:from-indigo-500/10 dark:via-cyan-500/5" />

      {/* Soft glow orbs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -right-24 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />

      <div className="section-padding relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass-effect"
          >
            <FiCode className="text-indigo-500" />
            <span className="text-sm font-medium">
              Full-Stack Web Developer
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-6"
          >
            <span className="block text-gray-900 dark:text-white">
              Hi, I’m
            </span>
            <span className="gradient-text">Denis Murangiri</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-3xl mx-auto text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-12"
          >
            I design and build modern, scalable web applications using{" "}
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">
              MERN Stack
            </span>{" "}
            and{" "}
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">
              Python
            </span>
            . Focused on clean code, performance, and great user experience.
          </motion.p>

          {/* Tech Pillars */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center gap-8 mb-12"
          >
            {[
              { icon: FiCode, label: "Frontend" },
              { icon: FiServer, label: "Backend" },
              { icon: FiDatabase, label: "Database" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2"
              >
                <div className="p-4 rounded-2xl glass-effect hover:scale-105 transition-transform">
                  <Icon size={26} className="text-indigo-500" />
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-20"
          >
            <a href="#projects" className="btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn-secondary">
              Contact Me
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-gray-500 dark:text-gray-400"
      >
        <span className="text-xs tracking-wide uppercase mb-1">
          Scroll
        </span>
        <FiChevronDown size={22} />
      </motion.a>
    </section>
  );
};

export default Hero;
