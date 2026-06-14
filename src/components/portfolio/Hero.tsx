"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Github, Linkedin } from "lucide-react";
import portrait from "@/assets/sahil-portrait.jpg";

const roles = [
  "Electrical Engineering Student",
  "Aspiring Software Engineer",
  "MATLAB & Simulink Specialist",
  "Java Programmer",
  "Full Stack Web Developer",
];

function useTyped() {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const full = roles[i];
    const t = setTimeout(
      () => {
        if (!del) {
          setText(full.slice(0, text.length + 1));
          if (text.length + 1 === full.length) setTimeout(() => setDel(true), 1500);
        } else {
          setText(full.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setDel(false);
            setI((i + 1) % roles.length);
          }
        }
      },
      del ? 40 : 80,
    );
    return () => clearTimeout(t);
  }, [text, del, i]);
  return text;
}

export function Hero() {
  const typed = useTyped();

  return (
    <section
      id="top"
      className="relative min-h-screen pt-28 pb-16 overflow-hidden gradient-hero-bg"
    >
      {/* floating decor */}
      <div className="absolute top-32 right-[12%] flex items-center gap-2 animate-float">
        <div className="h-16 w-16 rounded-full border-2 border-primary/40" />
        <div className="h-10 w-10 rounded-full border-2 border-cyan-accent/30 -ml-6 mt-4" />
      </div>
      <div className="absolute top-56 right-[8%] h-4 w-4 rounded-full bg-primary animate-pulse-glow" />
      <div className="absolute bottom-32 left-[20%] h-3 w-3 rounded-full bg-cyan-accent animate-pulse-glow" />

      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-10 items-center min-h-[80vh]">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 space-y-8"
        >
          <div className="text-sm tracking-widest uppercase text-muted-foreground flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" /> Available for
            opportunities
          </div>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] text-balance">
            Hi,
            <br />
            I&apos;m <span className="text-blue-accent italic">Sahil Singh</span>
          </h1>
          <p className="text-lg sm:text-xl text-foreground/90 font-medium h-8">
            <span className="caret">{typed}</span>
          </p>
          <p className="text-muted-foreground max-w-md leading-relaxed">
            Building innovative solutions at the intersection of Electrical Engineering and Software
            Development.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full gradient-blue px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow hover:shadow-[0_0_80px_-5px_var(--blue-accent)] transition-all hover:-translate-y-0.5"
            >
              Hire Me
              <span className="h-7 w-7 rounded-full bg-black/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-semibold hover:bg-secondary transition-colors"
            >
              View Projects
            </a>
          </div>
        </motion.div>

        {/* Center portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-4 relative flex justify-center"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-blue-accent/20 via-transparent to-cyan-accent/10 blur-3xl" />
          <div className="relative">
            <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-br from-blue-accent via-transparent to-cyan-accent opacity-50 blur-2xl animate-pulse-glow" />
            <img
              src={portrait.src}
              alt="Sahil Singh"
              width={520}
              height={650}
              className="relative rounded-[2rem] w-[280px] sm:w-[360px] lg:w-[420px] object-cover shadow-card border border-border"
            />
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="lg:col-span-3 space-y-5 lg:pl-4"
        >
          <div className="text-blue-accent text-sm font-semibold tracking-wider uppercase">
            Profile
          </div>
          <h2 className="font-display text-2xl lg:text-3xl font-bold leading-snug">
            Based in India, I&apos;m an engineer & developer.
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            I specialize in combining electrical systems simulation with robust software design.
            Open to collaborations and internships.
          </p>
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 text-blue-accent text-sm font-semibold border-b border-blue-accent pb-1 hover:gap-3 transition-all"
          >
            <Download className="h-4 w-4" /> Download CV
          </a>
        </motion.div>
      </div>

      {/* Footer bar inside hero */}
      <div className="mx-auto max-w-7xl px-6 mt-12 flex flex-wrap items-end justify-between gap-6">
        <div className="flex gap-4 text-muted-foreground">
          <a
            href="https://github.com/sahils785"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-blue-accent transition"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/sahil-singh-a7a93a289"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-blue-accent transition"
          >
            <Linkedin className="h-5 w-5" />
          </a>
        </div>
        <a
          href="mailto:sahilkrsingh12@gmail.com?subject=Portfolio%20inquiry"
          className="group inline-flex items-center gap-3 rounded-full gradient-blue px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:-translate-y-0.5 hover:shadow-[0_0_42px_-5px_var(--blue-accent)]"
        >
          <Mail className="h-4 w-4" />
          Let&apos;s Chat
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
}
