import { ExperienceCard } from "@/components/ExperienceCard";
import { Squares } from "@/components/ui/squares";
import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Developer } from "./models/Developer";

export function Experience() {
  return (
    <section className="mx-auto max-w-5xl space-y-8">
      <div className="text-4xl font-bold">EXPERIENCE</div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="relative min-h-60 rounded-2xl border">
          <Squares borderColor="#60a5fa" />
          <div className="absolute inset-0">
            <Canvas>
              <ambientLight intensity={2} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={2} />
              <directionalLight position={[10, 10, 10]} intensity={2} />
              <OrbitControls
                enablePan={false}
                enableZoom={false}
                maxPolarAngle={Math.PI / 2}
              />
              <Developer
                scale={12}
                position={[0, -20, 0]}
                rotation={[0, 0, 0]}
                allowSpin={true}
                allowAnimate={false}
              />
            </Canvas>
          </div>
        </div>

        <div className="space-y-4">
          <ExperienceCard
            role="Software Engineer Intern"
            company="GovTech Singapore"
            location="Singapore"
            start="Jan 2026"
            end="Present"
            description=""
            url="https://www.tech.gov.sg/"
          />
          <ExperienceCard
            role="Software Engineer Intern"
            company="Fling.AI"
            location="Remote"
            start="Apr 2025"
            end="Jul 2025"
            description=""
            url="https://www.flingai.com/"
          />
          <ExperienceCard
            role="Software Engineer Intern"
            company="Keppel Ltd."
            location="Singapore"
            start="Jan 2025"
            end="Mar 2025"
            description=""
            url="https://www.keppel.com/"
          />
        </div>
      </div>
    </section>
  );
}
