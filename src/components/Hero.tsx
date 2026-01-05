import { HeroParallax } from "@/components/HeroParallax";
import { HeroPartOne } from "@/components/HeroPartOne";
import { HeroPartTwo } from "@/components/HeroPartTwo";

export function Hero() {
  return (
    <section className="flex min-h-screen justify-center">
      <HeroParallax />
      <HeroPartOne />
      <HeroPartTwo />
    </section>
  );
}
