"use client";

import { motion } from "framer-motion";
import { Award, Users, Heart } from "lucide-react";
import { SectionLabel } from "./About";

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
          <SectionLabel eyebrow="Leadership & Volunteering" title="Beyond the classroom" />
          <div className="mt-10 space-y-5">
            <Card
              icon={Users}
              title="Marketing Lead · EDC Cell"
              text="Driving outreach and team coordination at SRMIST Trichy's Entrepreneurship Development Cell — strengthening leadership and stakeholder communication."
            />
            <Card
              icon={Heart}
              title="Volunteer · AIHCF"
              text="Supporting educational and community development initiatives with the All India Helping Care Foundation — creating tangible social impact."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Card({ icon: Icon, title, text }: { icon: typeof Users; title: string; text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-2xl p-6 hover:border-blue-accent/40 transition duration-300"
    >
      <div className="flex items-start gap-4">
        <div className="h-12 w-12 rounded-xl bg-blue-accent/10 border border-blue-accent/20 flex items-center justify-center">
          <Icon className="h-5 w-5 text-blue-accent" />
        </div>
        <div>
          <h3 className="font-display text-xl">{title}</h3>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{text}</p>
        </div>
      </div>
    </motion.div>
  );
}
