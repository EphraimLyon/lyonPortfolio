"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Ensemble Learning",
    description:
      "Fake News Detection and Non-communicable Disease Prediction for Supervised Learning",
    tags: ["Next.js", "Node.js", "Kafka", "PyTorch", "Kubernetes"],
    category: "Full-Stack + ML",
    links: { live: "#", github: "github.com/EphraimLyon" },
  },
  {
    title: "Employee Management System",
    description:
      "Developed a full Employee management system, frontend, backend and the deployment",
    tags: ["React", "TypeScript", "Prisma", "PostgreSQL", "Product"],
    category: "Product + Frontend",
    links: { live: "#", github: "github.com/EphraimLyon" },
  },
  {
    title: "Device Manager",
    description:
      "Developed and deployed a low-scale Device selling Application",
    tags: ["FastAPI", "Docker", "K8s", "MLOps", "Cloudflare"],
    category: "Backend + DevOps + ML",
    links: { live: "#", github: "github.com/EphraimLyon" },
  },
  {
    title: "Design System & Component Library",
    description:
      "Accessible, themeable component library adopted across 5 products. Includes documentation site, visual regression tests, and Figma tokens sync.",
    tags: ["React", "Storybook", "Tailwind", "a11y", "CI"],
    category: "Frontend + DevOps",
    links: { live: "#", github: "github.com/EphraimLyon" },
  },
];

export function Projects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Selected Projects
          </h2>
          <div className="mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
          <p className="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
            A few recent projects that showcase the breadth of my work across
            frontend, backend, infrastructure, product, and machine learning.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass card-hover group flex flex-col rounded-2xl p-6"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  {project.category}
                </span>
                <div className="flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                  <a
                    href={project.links.github}
                    className="rounded-full p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
                    aria-label="GitHub"
                  >
                    <Github size={16} />
                  </a>
                  <a
                    href={project.links.live}
                    className="rounded-full p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
                    aria-label="Live demo"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>

              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
