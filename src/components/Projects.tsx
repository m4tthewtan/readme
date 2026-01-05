import { ProjectCard } from "@/components/ProjectCard";
import { Divider } from "@/components/ui/divider";

export function Projects() {
  return (
    <section className="mx-auto max-w-5xl space-y-8">
      <div className="text-4xl font-bold">PROJECTS</div>
      <Divider />
      <ProjectCard
        name="SplitNow"
        link="https://splitnow.m4tthewtan.dev/"
        repository="https://github.com/m4tthewtan/splitnow"
        techs={["Next.js", "React", "TypeScript"]}
      />
      <Divider />
      <ProjectCard
        name="BMW M4 CS"
        link="https://bmw-m4-cs.m4tthewtan.dev/"
        repository="https://github.com/m4tthewtan/bmw-m4-cs"
        techs={["React", "TypeScript"]}
      />
      <Divider />
      <ProjectCard
        name="README"
        link="/"
        repository="https://github.com/m4tthewtan/readme"
        techs={["React", "TypeScript"]}
      />
      <Divider />
    </section>
  );
}
