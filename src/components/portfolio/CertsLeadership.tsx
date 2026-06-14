"use client";

import { motion } from "framer-motion";
import { Award, HeartHandshake, Megaphone } from "lucide-react";
import { SectionLabel } from "./About";

const leadership = [
  {
    icon: HeartHandshake,
    title: "Community Volunteer",
    org: "AIHFC",
    text: "Supported community-focused volunteering work through education, outreach, and on-ground assistance for local impact initiatives.",
  },
  {
    icon: Megaphone,
    title: "Marketing Team Lead",
    org: "EDC Cell",
    text: "Led event promotion and student outreach for entrepreneurship-focused initiatives, coordinating messaging, campaigns, and team execution.",
  },
];

export function CertsLeadership() {
  return (
    <section className="py-28 px-6 bg-secondary/30">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16">
        <div>
          <SectionLabel eyebrow="Certifications" title="Continuous learning" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 glass rounded-2xl p-6 hover:border-blue-accent/40 transition duration-300"
          >
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl gradient-blue flex items-center justify-center shadow-glow">
                <Award className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest font-semibold text-blue-accent">
                  NPTEL
                </div>
                <h3 className="font-display text-xl mt-1">The Joy of Computing Using Python</h3>
                <p className="text-sm text-muted-foreground mt-2">
                  Algorithmic thinking, problem solving, and Python fundamentals through real-world
                  applications.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Python", "Algorithms", "Logic Building"].map((s) => (
                    <span
                      key={s}
                      className="text-xs px-2.5 py-1 rounded-full bg-secondary border border-border"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div>
          <SectionLabel eyebrow="Leadership & Volunteering" title="Academic and community work" />
          <div className="mt-10 space-y-5">
            {leadership.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-2xl p-6 hover:border-blue-accent/40 transition duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-blue-accent/10 border border-blue-accent/20 flex items-center justify-center shrink-0">
                    <item.icon className="h-5 w-5 text-blue-accent" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest font-semibold text-blue-accent">
                      {item.org}
                    </div>
                    <h3 className="font-display text-xl mt-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
