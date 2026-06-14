"use client";

import { motion } from "framer-motion";
import { MapPin, GraduationCap, Target, Sparkles } from "lucide-react";

const stats = [
  { label: "CGPA", value: "8.5" },
  { label: "Internships", value: "02" },
  { label: "Projects", value: "05+" },
  { label: "Volunteer Roles", value: "02" },
];

export function About() {
  return (
    <section id="about" className="relative py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionLabel eyebrow="About Me" title="A multidisciplinary engineering student" />
        <div className="mt-14 grid lg:grid-cols-5 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 space-y-6 text-muted-foreground leading-relaxed animate-fade-in"
          >
            <p className="text-lg text-foreground/90 font-medium">
              I am an Electrical and Electronics Engineering student at
              <span className="text-blue-accent font-semibold"> SRMIST Trichy</span> with a strong
              interest in software development and technology.
            </p>
            <p>
              I am deeply passionate about software development, renewable energy systems, and
              solving real-world problems through technology. By bridging the gap between hardware
              simulation and software implementation, I aim to create highly efficient, smart
              engineering systems.
            </p>
            <p>
              My experience ranges from object-oriented programming in Java and general-purpose
              development in Python to model-based engineering and hardware simulations using MATLAB
              and Simulink.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <InfoTile icon={MapPin} label="Location" value="Trichy, India" />
              <InfoTile icon={GraduationCap} label="Education" value="B.Tech EEE · SRMIST" />
              <InfoTile icon={Target} label="Core Focus" value="Software & Renewable Energy" />
              <InfoTile icon={Sparkles} label="Specialties" value="Java, MATLAB, Simulink" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 grid grid-cols-2 gap-4 content-start"
          >
            {stats.map((s, idx) => (
              <div
                key={s.label}
                className={`glass rounded-2xl p-6 hover:border-blue-accent/40 transition-all duration-300 hover:-translate-y-1 ${
                  idx === 0
                    ? "col-span-2 bg-gradient-to-br from-blue-accent/10 to-transparent border-blue-accent/20"
                    : ""
                }`}
              >
                <div className="font-display text-4xl font-extrabold text-blue-accent">
                  {s.value}
                </div>
                <div className="mt-2 text-xs uppercase tracking-widest font-semibold text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoTile({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-border p-4 hover:border-blue-accent/20 transition-all duration-300">
      <div className="h-9 w-9 rounded-lg bg-blue-accent/10 flex items-center justify-center">
        <Icon className="h-4 w-4 text-blue-accent" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="text-sm text-foreground font-semibold mt-0.5">{value}</div>
      </div>
    </div>
  );
}

export function SectionLabel({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex items-end justify-between gap-6 flex-wrap">
      <div>
        <div className="text-blue-accent text-sm font-bold tracking-widest uppercase">
          {eyebrow}
        </div>
        <h2 className="font-display text-4xl sm:text-5xl font-extrabold mt-3 max-w-2xl text-balance">
          {title}
        </h2>
      </div>
      <div className="hidden md:block h-px flex-1 bg-border min-w-[100px] mb-3" />
    </div>
  );
}
