"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sun, Code2 } from "lucide-react";
import { SectionLabel } from "./About";

const projects = [
  {
    icon: Sun,
    title: "Solar Powered BLDC Drive for Water Pumping System",
    desc: "Designed and simulated a highly energy-efficient solar water pumping system. It leverages Brushless DC (BLDC) motor technology to deliver clean, sustainable irrigation solutions for off-grid agricultural regions.",
    tags: ["MATLAB", "Simulink", "Power Electronics", "Renewable Energy", "BLDC Motor"],
    highlights: [
      "Simulated the complete solar PV-fed BLDC drive system using MATLAB/Simulink.",
      "Optimized solar power generation using MPPT algorithm controls.",
      "Focused on cost-effective and energy-efficient irrigation solutions.",
    ],
  },
  {
    icon: Code2,
    title: "Java Problem Solving & OOP Projects",
    desc: "Developed a repository of Java programs implementing core object-oriented programming (OOP) concepts, data structures, and algorithmic solutions to crack complex coding problems.",
    tags: ["Java", "OOP", "Algorithms", "Data Structures", "Git"],
    highlights: [
      "Built modular code architectures applying inheritance, polymorphism, and encapsulation.",
      "Resolved coding challenges utilizing efficient search and sort algorithms.",
      "Maintained clean programming design patterns for reusable modules.",
    ],
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionLabel eyebrow="Projects" title="Engineering & Software Work" />
        <div className="mt-14 grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative glass rounded-3xl p-8 overflow-hidden hover:border-blue-accent/40 transition duration-300 shadow-card"
            >
              <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-blue-accent/5 blur-3xl group-hover:bg-blue-accent/15 transition duration-300" />
              <div className="relative">
                <div className="flex items-start justify-between">
                  <div className="h-14 w-14 rounded-2xl gradient-blue flex items-center justify-center shadow-glow">
                    <p.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-blue-accent group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
                <h3 className="font-display text-2xl font-bold mt-6 leading-snug">{p.title}</h3>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs rounded-full bg-secondary text-foreground/80 border border-border font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-border space-y-2">
                  {p.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-accent" /> {h}
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
