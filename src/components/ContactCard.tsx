import { Card, CardContent } from "@/components/ui/card";
import { SquareArrowOutUpRightIcon } from "lucide-react";

export function ContactCard({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: string;
}) {
  return (
    <Card className="group hover:bg-muted hover:border-primary">
      <CardContent>
        <a href={url} target="_blank" rel="noopener noreferrer">
          <p className="text-xl font-semibold">{title}</p>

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
