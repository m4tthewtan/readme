import { motion, useScroll, useSpring, useTransform } from "motion/react";

export function HeroParallax() {
  const { scrollYProgress } = useScroll();
  const spring = useSpring(scrollYProgress, { damping: 30 });
  const planetsX = useTransform(spring, [0, 0.5], ["0%", "-20%"]);
  const mountains1Y = useTransform(spring, [0, 0.5], ["0%", "0%"]);
  const mountains2Y = useTransform(spring, [0, 0.5], ["0%", "30%"]);
  const mountains3Y = useTransform(spring, [0, 0.5], ["0%", "70%"]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-black/30">
      <div
        className="absolute inset-0 -z-50"
        style={{
          backgroundImage: "url(/sky.jpg)",
          backgroundPosition: "bottom",
          backgroundSize: "cover",
        }}
      />

      <motion.div
        className="absolute inset-0 -z-40"
        style={{
          backgroundImage: "url(/mountains-3.png)",
          backgroundPosition: "bottom",
          backgroundSize: "cover",
          y: mountains3Y,
        }}
      />

      <motion.div
        className="absolute inset-0 -z-30"
        style={{
          backgroundImage: "url(/planets.png)",
          backgroundPosition: "bottom",
          backgroundSize: "cover",
          x: planetsX,
        }}
      />

      <motion.div
        className="absolute inset-0 -z-20"
        style={{
          backgroundImage: "url(/mountains-2.png)",
          backgroundPosition: "bottom",
          backgroundSize: "cover",
          y: mountains2Y,
        }}
      />

      <motion.div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: "url(/mountains-1.png)",
          backgroundPosition: "bottom",
          backgroundSize: "cover",
          y: mountains1Y,
        }}
      />
    </div>
  );
}
