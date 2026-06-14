"use client";

import { motion } from "framer-motion";
import { Code2, Globe, Cpu, Wrench } from "lucide-react";
import { SectionLabel } from "./About";

const groups = [
  {
    icon: Code2,
    title: "Programming",
    items: [
      { name: "Java", level: 90 },
      { name: "Python", level: 80 },
      { name: "JavaScript", level: 80 },
    ],
  },
  {
    icon: Globe,
    title: "Web Development",
    items: [
      { name: "React", level: 85 },
      { name: "CSS", level: 85 },
      { name: "HTML", level: 90 },
    ],
  },
  {
    icon: Cpu,
    title: "Electrical Engineering",
    items: [
      { name: "MATLAB", level: 88 },
      { name: "Simulink", level: 85 },
      { name: "Power Electronics", level: 80 },
      { name: "Renewable Energy Systems", level: 85 },
    ],
  },
  {
    icon: Wrench,
    title: "Tools & Platforms",
    items: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 90 },
      { name: "VS Code", level: 90 },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionLabel eyebrow="Skills" title="Technical Capabilities" />
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {groups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-6 hover:border-blue-accent/40 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-xl gradient-blue flex items-center justify-center shadow-glow">
                  <g.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-bold">{g.title}</h3>
              </div>
              <div className="space-y-4">
                {g.items.map((it) => (
                  <div key={it.name}>
                    <div className="flex justify-between text-xs mb-1.5 font-medium">
                      <span className="text-foreground/90">{it.name}</span>
                      <span className="text-muted-foreground">{it.level}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${it.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="h-full gradient-blue rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
