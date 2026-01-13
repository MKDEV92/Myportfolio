import React from "react";
import { motion } from "framer-motion";
import { FiBriefcase, FiBookOpen, FiCode, FiAward } from "react-icons/fi";

const timeline = [
  {
    year: "2023 – Present",
    title: "Full-Stack Developer",
    company: "Freelance",
    description:
      "Designing and building scalable web applications using the MERN stack and Python. Collaborating with startups and individuals to deliver MVPs and production-ready solutions.",
    icon: FiBriefcase,
    type: "work",
  },
  {
    year: "2022 – 2023",
    title: "MERN Stack Mastery",
    company: "Self-Directed Learning",
    description:
      "Deep dive into MongoDB, Express, React, and Node.js. Built multiple full-stack applications with authentication, REST APIs, and deployment pipelines.",
    icon: FiCode,
    type: "learning",
  },
  {
    year: "2021 – 2022",
    title: "Python Development",
    company: "Courses & Personal Projects",
    description:
      "Learned Python fundamentals and backend development with Flask and Django. Built automation scripts, APIs, and data-driven applications.",
    icon: FiBookOpen,
    type: "learning",
  },
  {
    year: "2020 – 2021",
    title: "Web Development Foundations",
    company: "Learning Journey",
    description:
      "Started with HTML, CSS, and JavaScript. Built responsive websites and interactive interfaces, forming a strong foundation in web fundamentals.",
    icon: FiAward,
    type: "learning",
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative py-24 bg-gray-50/60 dark:bg-neutral-900/40"
    >
      <div className="section-padding">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <h2 className="text-4xl font-bold mb-4">
            Experience & Growth
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            A timeline of my journey — from learning the fundamentals to building
            real-world applications.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 h-full w-px bg-linear-to-b from-indigo-500 via-indigo-500/30 to-transparent" />

          <div className="space-y-14">
            {timeline.map((item, index) => {
              const Icon = item.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Dot */}
                  <div
                    className={`absolute left-2 md:left-1/2 md:-translate-x-1/2 top-6
                      w-4 h-4 rounded-full border-4
                      ${
                        item.type === "work"
                          ? "bg-indigo-500 border-indigo-200 dark:border-indigo-400/30"
                          : "bg-cyan-500 border-cyan-200 dark:border-cyan-400/30"
                      }`}
                  />

                  {/* Card */}
                  <div
                    className={`ml-12 md:ml-0 md:w-[46%] ${
                      isLeft ? "md:pr-8" : "md:pl-8"
                    }`}
                  >
                    <div className="glass-effect rounded-2xl p-6 md:p-7 hover:shadow-xl transition-shadow">
                      {/* Year */}
                      <span
                        className={`inline-block mb-3 text-xs font-semibold tracking-wide uppercase
                          ${
                            item.type === "work"
                              ? "text-indigo-500"
                              : "text-cyan-500"
                          }`}
                      >
                        {item.year}
                      </span>

                      {/* Title */}
                      <div className="flex items-start gap-3 mb-3">
                        <div
                          className={`p-2 rounded-lg
                            ${
                              item.type === "work"
                                ? "bg-indigo-500/10 text-indigo-500"
                                : "bg-cyan-500/10 text-cyan-500"
                            }`}
                        >
                          <Icon size={18} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold">
                            {item.title}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {item.company}
                          </p>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                        {item.description}
                      </p>

                      {/* Badge */}
                      <div
                        className={`mt-4 inline-flex items-center gap-2 text-xs font-medium
                          ${
                            item.type === "work"
                              ? "text-indigo-500"
                              : "text-cyan-500"
                          }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {item.type === "work"
                          ? "Professional Experience"
                          : "Learning & Growth"}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Current Focus */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto mt-24 glass-effect rounded-2xl p-8 md:p-10"
        >
          <h3 className="text-2xl font-bold mb-3 gradient-text">
            Current Focus
          </h3>
          <p className="text-gray-700 dark:text-gray-300 mb-5 max-w-3xl">
            Currently deepening my expertise in TypeScript, Next.js, and scalable
            backend architectures while building SaaS-ready applications and
            contributing to open-source projects.
          </p>

          <div className="flex flex-wrap gap-2">
            {["TypeScript", "Next.js", "Microservices", "AWS"].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-sm rounded-full bg-indigo-500/10 text-indigo-500 font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
