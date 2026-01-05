import { FlipWords } from "@/components/ui/flip-words";
import { motion } from "motion/react";

export function HeroPartOne() {
  const words = ["engineer", "developer", "student", "gamer"];

  const variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="z-10 mt-20 text-center md:mt-100 md:mr-100">
      {/* Desktop View */}
      <div className="hidden flex-col md:flex">
        <motion.div
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
          className="text-4xl font-medium"
        >
          m4tthewtan
        </motion.div>

        <motion.div
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.5 }}
        >
          <FlipWords words={words} className="text-7xl font-bold" />
        </motion.div>
      </div>

      {/* Mobile View */}
      <div className="flex flex-col md:hidden">
        <motion.div
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
          className="text-2xl font-medium"
        >
          m4tthewtan
        </motion.div>

        <motion.div
          variants={variants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.5 }}
        >
          <FlipWords words={words} className="text-4xl font-bold" />
        </motion.div>
      </div>
    </div>
  );
}
