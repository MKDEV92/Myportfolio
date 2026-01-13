import React from "react";
import { motion } from "framer-motion";
import { FiHeart, FiCoffee, FiArrowUpRight } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-neutral-950 text-gray-300">
      {/* Gradient Glow */}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-indigo-500/10 via-cyan-500/5 to-transparent" />

      <div className="section-padding pt-16 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          {/* Top Section */}
          <div className="grid gap-10 md:grid-cols-4 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-linear-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">DM</span>
                </div>
                <span className="text-xl font-semibold text-white">
                  Denis Murangiri
                </span>
              </div>
              <p className="text-sm leading-relaxed text-gray-400">
                Full-Stack Web Developer crafting scalable, high-performance
                applications using MERN stack and Python.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
                Navigation
              </h3>
              <ul className="space-y-2 text-sm">
                {["Home", "About", "Skills", "Projects", "Experience", "Contact"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href={`#${item.toLowerCase()}`}
                        className="text-gray-400 hover:text-white transition"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Tech Stack */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
                Tech Stack
              </h3>
              <ul className="space-y-2 text-sm text-gray-400">
                {[
                  "React & Vite",
                  "Node & Express",
                  "MongoDB",
                  "Python",
                  "Tailwind CSS",
                  "REST APIs",
                ].map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
                Connect
              </h3>
              <div className="flex gap-4">
                {[
                  { icon: FaGithub, href: "https://github.com/denismurangiri" },
                  {
                    icon: FaLinkedin,
                    href: "https://linkedin.com/in/denismurangiri",
                  },
                  { icon: FaTwitter, href: "https://twitter.com/denismurangiri" },
                ].map(({ icon: Icon, href }, index) => (
                  <motion.a
                    key={index}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.05 }}
                    className="w-11 h-11 rounded-xl bg-white/5 backdrop-blur-md border border-white/10
                               flex items-center justify-center text-gray-400
                               hover:text-white hover:bg-linear-to-br hover:from-indigo-500 hover:to-cyan-500
                               transition-all"
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-linear-to-r from-transparent via-white/10 to-transparent mb-8" />

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
            <p className="text-gray-400">
              © {currentYear} Denis Murangiri. All rights reserved.
            </p>

            <div className="flex items-center gap-6 text-gray-400">
              <span className="flex items-center gap-2">
                <FiHeart className="text-red-400" /> Built with passion
              </span>
              <span className="flex items-center gap-2">
                <FiCoffee className="text-amber-400" /> Fueled by coffee
              </span>
            </div>

            <a
              href="#home"
              className="inline-flex items-center gap-1 text-indigo-400 hover:text-indigo-300 transition"
            >
              Back to top <FiArrowUpRight />
            </a>
          </div>

          {/* Attribution */}
          <p className="mt-8 text-center text-xs text-gray-500">
            Designed & developed with modern web technologies · Deployed on
            Vercel & Render
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
