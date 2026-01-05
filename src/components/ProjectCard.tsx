import { GithubIcon, Link2Icon } from "lucide-react";
import React from "react";

export function ProjectCard({
  name,
  link,
  repository,
  techs,
}: {
  name: string;
  link: string;
  repository: string;
  techs: string[];
}) {
  return (
    <div className="space-y-4">
      <p className="text-xl font-semibold">{name}</p>

      <div className="flex flex-col justify-between gap-2 md:flex-row">
        <span className="flex gap-2">
          {techs.map((tech, i) => (
            <React.Fragment key={i}>
              <p>{tech}</p>
              {i < techs.length - 1 && <p className="font-black">•</p>}
            </React.Fragment>
          ))}
        </span>

        <span className="flex gap-2">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1"
          >
            <p className="text-pink-400 hover:underline">Link</p>
            <Link2Icon className="h-4 w-4" />
          </a>
          <p>/</p>
          <a
            href={repository}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1"
          >
            <p className="text-purple-400 hover:underline">Repository</p>
            <GithubIcon className="h-4 w-4" />
          </a>
        </span>
      </div>
    </div>
  );
}
