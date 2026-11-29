"use client";

import { motion } from "framer-motion";

const experiences = [
    {
    role: "Full-Stack Engineer, ML Practitioner & Product Lead",
    company: "Lyeph Enterprise",
    period: "2022 - Present",
    description:
      "Lead a cross-functional team building an AI-assisted developer platform. Own product strategy, frontend architecture (Next.js), backend services, and ML ranking models. Grew active users 4× in 18 months.",
    highlights: [
      "Shipped core product from 0 → 1 and scaled to production",
      "Introduced MLOps practices and reduced model iteration time by 60%",
      "Established design system and engineering standards",
      "I have been practising with BLOCKCHAIN TECHNOLOGY, and MACHINE LEARNING in different ways"
    ],
  },
  {
    role: "Full-Stack Engineer & Product Lead",
    company: "TSBi",
    period: "2024",
    description:
      "Lead a cross-functional team building an AI-assisted developer platform. Own product strategy, frontend architecture (Next.js), backend services, and ML ranking models. Grew active users 4× in 18 months.",
    highlights: [
      "Shipped core product from 0 → 1 and scaled to production",
      "Introduced MLOps practices and reduced model iteration time by 60%",
      "Established design system and engineering standards",
    ],
  },
  {
    role: "Software Engineer",
    company: "Boost",
    period: "2018",
    description:
      "Built Movie Rental Application. Designed APIs, set up CI/CD, and collaborated closely with product and design. Mentored junior engineers.",
    highlights: [
      "Led migration to TypeScript and React Query across the frontend",
      "Implemented observability stack (metrics, tracing, alerting)",
      "Owned several high-impact features end-to-end",
    ],
  },
  {
    role: "Software Engineer",
    company: "Upperlink Digital",
    period: "2021 - 2022",
    description:
      "Backend and data pipelines for a B2B analytics product. Worked with Python, PostgreSQL, and early ML prototypes for customer churn prediction.",
    highlights: [
      "I wrote a Banking Enterprise Integration code with a group of developers",
      "API developmet and implementation",
      "CI/CD pipeline",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="px-6 py-24 bg-zinc-50/50 dark:bg-zinc-900/30">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Experience
          </h2>
          <div className="mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
        </motion.div>

        <div className="mt-12 space-y-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass card-hover relative rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold">{exp.role}</h3>
                  <p className="mt-0.5 font-medium text-indigo-600 dark:text-indigo-400">
                    {exp.company}
                  </p>
                </div>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">
                  {exp.period}
                </span>
              </div>
              <p className="mt-4 text-zinc-600 dark:text-zinc-400">
                {exp.description}
              </p>
              <ul className="mt-4 space-y-2">
                {exp.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    {h}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
