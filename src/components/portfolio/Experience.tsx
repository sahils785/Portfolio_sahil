"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { SectionLabel } from "./About";

const exp = [
  {
    company: "All India Helping Care Foundation (AIHCF)",
    role: "Social Internship Volunteer",
    period: "July 2025 (21 Days)",
    points: [
      "Completed a 21-day social internship teaching students from classes 5 to 10.",
      "Delivered structured lessons in mathematics, basic science, and digital literacy.",
      "Fostered student engagement through interactive, hands-on learning activities.",
      "Contributed to community development programs and educational outreach initiatives.",
    ],
  },
  {
    company: "AGNIRVA · ISRO",
    role: "Engineering Intern",
    period: "2025",
    points: [
      "Gained key exposure to advanced aerospace engineering systems and controls.",
      "Worked on simulated models of technical systems across hardware domains.",
      "Collaborated with multidisciplinary teams on hardware-software interfaces.",
    ],
  },
  {
    company: "Prodigy Infotech",
    role: "Software Developer Intern",
    period: "Nov 2024 — Dec 2024",
    points: [
      "Developed modular software components using programming best practices.",
      "Coded and tested problem-solving features end-to-end.",
      "Utilized Git for version control and collaborative software development.",
    ],
  },
  {
    company: "EDC Cell · SRMIST Trichy",
    role: "Marketing Lead",
    period: "2024 — Present",
    points: [
      "Leading outreach and marketing campaigns for university startup events.",
      "Coordinating multi-channel communications to boost student entrepreneurship.",
      "Refining communication, management, and team leadership competencies.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-28 px-6 bg-secondary/30">
      <div className="mx-auto max-w-7xl">
        <SectionLabel eyebrow="Experience" title="Work & Internships" />
        <div className="mt-14 relative pl-8 sm:pl-12">
          {/* timeline vertical bar */}
          <div className="absolute left-3 sm:left-5 top-2 bottom-2 w-px bg-border" />

          <div className="space-y-10">
            {exp.map((e, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative"
              >
                {/* timeline node icon */}
                <div className="absolute -left-8 sm:-left-12 top-1 h-7 w-7 rounded-full gradient-blue flex items-center justify-center shadow-glow ring-4 ring-background">
                  <Briefcase className="h-3.5 w-3.5 text-primary-foreground" />
                </div>

                {/* timeline card */}
                <div className="glass rounded-2xl p-6 hover:border-blue-accent/40 transition-all duration-300">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold">{e.company}</h3>
                    <span className="text-xs uppercase tracking-widest font-semibold text-blue-accent">
                      {e.period}
                    </span>
                  </div>
                  <div className="text-sm text-foreground/80 font-semibold mt-1">{e.role}</div>
                  <ul className="mt-4 space-y-2">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm text-muted-foreground">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-accent shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
