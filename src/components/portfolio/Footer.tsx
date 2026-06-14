import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-12 relative z-10 bg-background">
      <div className="mx-auto max-w-7xl grid md:grid-cols-3 gap-8 items-start">
        <div>
          <div className="font-display text-2xl font-bold">
            Sahil<span className="text-blue-accent">.</span>
          </div>
          <p className="text-sm text-muted-foreground mt-3 max-w-xs">
            Electrical Engineering student & aspiring software engineer bridging hardware and
            software for a sustainable future.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <div className="text-xs uppercase tracking-widest font-semibold text-muted-foreground mb-1">
            Quick Links
          </div>
          {["About", "Skills", "Projects", "Contact"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-foreground/80 hover:text-blue-accent transition w-fit"
            >
              {l}
            </a>
          ))}
        </div>
        <div className="flex md:justify-end items-start gap-3">
          <a
            href="https://www.linkedin.com/in/sahil-singh-a7a93a289"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="h-10 w-10 rounded-full glass flex items-center justify-center hover:text-blue-accent hover:border-blue-accent/30 transition"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="https://github.com/sahils785"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="h-10 w-10 rounded-full glass flex items-center justify-center hover:text-blue-accent hover:border-blue-accent/30 transition"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="mailto:sahilkrsingh12@gmail.com?subject=Portfolio%20inquiry"
            aria-label="Email"
            className="h-10 w-10 rounded-full glass flex items-center justify-center hover:text-blue-accent hover:border-blue-accent/30 transition"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="h-10 w-10 rounded-full gradient-blue flex items-center justify-center shadow-glow hover:shadow-[0_0_20px_-2px_var(--blue-accent)] transition-all"
          >
            <ArrowUp className="h-4 w-4 text-primary-foreground" />
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-7xl mt-10 pt-6 border-t border-border text-xs text-muted-foreground flex justify-between flex-wrap gap-2">
        <div>© {new Date().getFullYear()} Sahil Singh. All rights reserved.</div>
        <div>Designed & built with care.</div>
      </div>
    </footer>
  );
}
