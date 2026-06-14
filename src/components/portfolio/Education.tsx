"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "./About";

const items = [
  {
    school: "SRM Institute of Science & Technology, Trichy",
    degree: "B.Tech in Electrical & Electronics Engineering",
    period: "2023 — 2027 (Expected)",
    score: "CGPA: 8.5 / 10",
    notes:
      "Key Coursework: Power Electronics, Electrical Machines, Circuit Theory, Renewable Energy Systems, OOP in Java, Python, Web Development.",
  },
  {
    school: "St. Aloysius Orphanage & Day School",
    degree: "Class XII — ISC",
    period: "Completed",
    score: "73.5%",
    notes: "Science stream with focus on Physics, Chemistry, Mathematics, and Computer Science.",
  },
  {
    school: "St. Aloysius Orphanage & Day School",
    degree: "Class X — ICSE",
    period: "Completed",
    score: "85.4%",
    notes: "Broad scientific and computer application foundations.",
  },
];

export function Education() {
  return (
    <section id="education" className="py-28 px-6 bg-secondary/30">
      <div className="mx-auto max-w-7xl">
        <SectionLabel eyebrow="Education" title="Academic Foundations" />
        <div className="mt-16 relative">
          {/* timeline line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-accent via-border to-transparent" />

          <div className="space-y-12">
            {items.map((it, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative sm:grid sm:grid-cols-2 sm:gap-12 ${i % 2 === 0 ? "" : "sm:[&>*:first-child]:order-2"}`}
              >
                {/* timeline node */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-6 h-4 w-4 rounded-full bg-blue-accent shadow-glow ring-4 ring-background" />

                {/* timeline content */}
                <div
                  className={`pl-12 sm:pl-0 ${i % 2 === 0 ? "sm:text-right sm:pr-12" : "sm:pl-12"}`}
                >
                  <div className="text-xs uppercase tracking-widest font-semibold text-blue-accent">
                    {it.period}
                  </div>
                  <h3 className="font-display text-2xl font-bold mt-2">{it.school}</h3>
                  <div className="text-sm text-muted-foreground mt-1">{it.degree}</div>
                  <div className="inline-block mt-3 px-3 py-1 rounded-full bg-blue-accent/10 text-blue-accent text-xs font-semibold">
                    {it.score}
                  </div>
                </div>

                {/* notes card */}
                <div
                  className={`pl-12 sm:pl-0 mt-2 sm:mt-0 ${i % 2 === 0 ? "sm:pl-12" : "sm:text-right sm:pr-12"}`}
                >
                  <p className="text-sm text-muted-foreground leading-relaxed pt-2 sm:pt-8">
                    {it.notes}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
