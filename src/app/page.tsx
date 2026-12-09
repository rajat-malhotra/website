import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { About, Experience, Skills } from "@/components/content";
import { Projects } from "@/components/projects";
import { AskMe } from "@/components/ask-me";
import { Contact } from "@/components/contact";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      <Nav>
        <AskMe />
      </Nav>
      <main className="flex-1">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-border py-8 text-center text-sm text-muted">
        © {profile.name}
      </footer>
    </>
  );
}
