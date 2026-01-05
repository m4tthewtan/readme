import { ContactCard } from "@/components/ContactCard";
import { Developer } from "@/components/models/Developer";
import { Squares } from "@/components/ui/squares";
import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

export function Contacts() {
  return (
    <section className="mx-auto max-w-5xl space-y-8">
      <div className="text-4xl font-bold">CONTACTS</div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="order-last space-y-4 md:order-first">
          <ContactCard
            title="LinkedIn"
            description="Let's Connect!"
            url="https://www.linkedin.com/in/m4tthewtan/"
          />
          <ContactCard
            title="GitHub"
            description="Let's Build!"
            url="https://github.com/m4tthewtan"
          />
        </div>

        <div className="relative min-h-60 rounded-2xl border">
          <Squares borderColor="#4ade80" />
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
                allowSpin={false}
                allowAnimate={true}
              />
            </Canvas>
          </div>
        </div>
      </div>
    </section>
  );
}
