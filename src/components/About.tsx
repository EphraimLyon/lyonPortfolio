"use client";

import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            About Me
          </h2>
          <div className="mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
        </motion.div>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-5 text-zinc-600 dark:text-zinc-400"
          >
            <p className="text-lg leading-relaxed">
              I&apos;m a multi-disciplinary engineer and product builder who
              thrives at the intersection of design, engineering, and
              intelligence. Over the past years I&apos;ve shipped products
              used by thousands of users — owning everything from the first
              wireframe to production infrastructure and ML models.
            </p>
            <p className="leading-relaxed">
              My strength is connecting the dots: translating product vision
              into technical architecture, building beautiful interfaces that
              feel effortless, designing robust APIs and systems, and applying
              machine learning where it creates real leverage.
            </p>
            <p className="leading-relaxed">
              I care deeply about craft, developer experience, and shipping
              things that actually matter. When I&apos;m not coding you&apos;ll
              find me exploring new research papers, mentoring, or refining
              side projects.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { label: "Years Experience", value: "4+" },
              { label: "Projects Shipped", value: "20+" },
              { label: "Tech Domains", value: "5" },
              { label: "Satisfied Clients", value: "25+" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="glass card-hover rounded-2xl p-6 text-center"
              >
                <div className="text-3xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
