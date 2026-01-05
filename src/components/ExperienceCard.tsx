import { Card, CardContent } from "@/components/ui/card";
import { SquareArrowOutUpRightIcon } from "lucide-react";

export function ExperienceCard({
  role,
  company,
  location,
  start,
  end,
  description,
  url,
}: {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  description: string;
  url: string;
}) {
  return (
    <Card className="group hover:border-primary hover:bg-muted">
      <CardContent>
        <a href={url} target="_blank" rel="noopener noreferrer">
          <p className="text-xl font-semibold">{role}</p>

          <div className="flex flex-col justify-between md:flex-row">
            <span className="flex gap-2">
              <p>{company}</p>
              <p className="font-black">•</p>
              <p>{location}</p>
            </span>

            <span className="flex gap-2 text-sm">
              <p>{start}</p>
              <p>-</p>
              <p>{end}</p>
            </span>
          </div>

          <p className="mt-4">{description}</p>

          <div className="mt-4 flex items-center gap-1">
            <p className="text-sm text-pink-400 group-hover:underline">learn more</p>
            <SquareArrowOutUpRightIcon className="h-4 w-4 text-purple-400 transition-transform group-hover:translate-x-1" />
          </div>
        </a>
      </CardContent>
    </Card>
  );
}
