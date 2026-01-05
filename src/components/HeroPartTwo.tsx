import { Astronaut } from "@/components/models/Astronaut";
import { Float } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useMediaQuery } from "react-responsive";

export function HeroPartTwo() {
  const isMobile = useMediaQuery({ maxWidth: 767 });

  return (
    <figure className="absolute inset-0">
      <Canvas camera={{ position: [0, 1, 3] }}>
        <Float>
          <Astronaut
            scale={isMobile ? 0.2 : 0.3}
            position={isMobile ? [0, -1.5, 0] : [1, -1, 0]}
          />
        </Float>
      </Canvas>
    </figure>
  );
}
