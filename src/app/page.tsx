import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Education } from "@/components/portfolio/Education";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { CertsLeadership } from "@/components/portfolio/CertsLeadership";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground relative">
      <Nav />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Experience />
      <Projects />
      <CertsLeadership />
      <Contact />
      <Footer />
    </main>
  );
}
