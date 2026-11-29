"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Cloud,
  LayoutDashboard,
  Brain,
  Database,
  Container,
  GitBranch,
  Zap,
  BarChart3,
  Users,
  Target,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Code2,
    color: "from-blue-500 to-cyan-400",
    skills: [
      "React / Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "React Query / Zustand",
      "Accessibility (a11y)",
      "Performance Optimization",
      "Design Systems",
    ],
  },
  {
    title: "Backend",
    icon: Server,
    color: "from-emerald-500 to-teal-400",
    skills: [
      "Node.js / Express",
      "Python / FastAPI",
      "PostgreSQL / Redis",
      "GraphQL / REST",
      "Prisma / Drizzle",
      "Authentication & AuthZ",
      "Event-driven Architecture",
      "API Design",
    ],
  },
  {
    title: "DevOps",
    icon: Cloud,
    color: "from-orange-500 to-amber-400",
    skills: [
      "Docker & Kubernetes",
      "CI/CD (GitHub Actions)",
      "AWS / Vercel / Cloudflare",
      "Terraform / IaC",
      "Observability (OpenTelemetry)",
      "Linux & Shell Scripting",
      "CDN & Edge Computing",
      "Security Best Practices",
    ],
  },
  {
    title: "Product Management",
    icon: LayoutDashboard,
    color: "from-violet-500 to-purple-400",
    skills: [
      "Product Discovery",
      "User Research & Interviews",
      "Roadmapping & Prioritization",
      "Agile / Scrum / Kanban",
      "Metrics & OKRs",
      "Stakeholder Management",
      "PRDs & Spec Writing",
      "Go-to-Market Strategy",
    ],
  },
  {
    title: "Machine Learning",
    icon: Brain,
    color: "from-rose-500 to-pink-400",
    skills: [
      "Python / PyTorch / scikit-learn",
      "Feature Engineering",
      "Model Training & Evaluation",
      "MLOps & Model Serving",
      "LLMs & RAG Pipelines",
      "Computer Vision basics",
      "Data Pipelines",
      "Experiment Tracking",
    ],
  },
];

const techIcons = [
  { icon: Database, label: "Databases" },
  { icon: Container, label: "Containers" },
  { icon: GitBranch, label: "Git & CI" },
  { icon: Zap, label: "Performance" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Users, label: "Collaboration" },
  { icon: Target, label: "Impact" },
];

export function Skills() {
  return (
    <section id="skills" className="px-6 py-24 bg-zinc-50/50 dark:bg-zinc-900/30">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Skills & Expertise
          </h2>
          <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
          <p className="mx-auto mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
            End-to-end ownership across the product lifecycle — from strategy
            and design to infrastructure and intelligence.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="glass card-hover group rounded-2xl p-6"
            >
              <div
                className={`mb-4 inline-flex rounded-xl bg-gradient-to-br ${cat.color} p-3 text-white shadow-lg`}
              >
                <cat.icon size={22} />
              </div>
              <h3 className="text-lg font-semibold">{cat.title}</h3>
              <ul className="mt-4 space-y-2">
                {cat.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500/60" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom tech strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6"
        >
          {techIcons.map((t) => (
            <div
              key={t.label}
              className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400"
            >
              <t.icon size={16} className="text-indigo-500" />
              {t.label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
