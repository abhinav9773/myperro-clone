import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import CollarModel from "../canvas/CollarModel";

export default function SectionTwo() {
  return (
    <section className="bg-[#f3f2ed] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-[32px] bg-[#111] h-[680px] overflow-hidden">
          {/* BACKGROUND TEXT */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white/10 font-extrabold text-[120px] leading-relaxed tracking-tight select-none">
            <span>TAILORED</span>
            <span>TECHNOLOGY</span>
            <span>FOR YOUR PET</span>
          </div>

          {/* 3D CANVAS */}
          <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
            <ambientLight intensity={0.6} />
            <directionalLight position={[5, 5, 5]} intensity={1.2} />
            <directionalLight position={[-5, -5, -5]} intensity={0.4} />

            <CollarModel scale={0.015} rotation={[0, 0.3, 0]} />

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={1.2}
            />
          </Canvas>
        </div>
      </div>
    </section>
  );
}
