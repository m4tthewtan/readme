import { About } from "@/components/About";
import { Contacts } from "@/components/Contacts";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";

export function App() {
  return (
    <main className="container mx-auto space-y-32 px-2">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contacts />
      <div />
    </main>
  );
}
