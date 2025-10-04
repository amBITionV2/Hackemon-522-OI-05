import React from "react";
import "./index.css";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

// Gold Bar 3D Model
function GoldBarModel() {
  const { scene } = useGLTF("/models/goldbar.glb"); // path in public folder
  return <primitive object={scene} scale={2} />;
}

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#0b0b0b] overflow-hidden">
      {/* BG golden accents */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="gold-blob gold-blob-1" />
        <div className="gold-blob gold-blob-2" />
        <div className="gold-vignette" />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6">
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight 
            text-transparent bg-clip-text bg-gradient-to-r 
            from-[#FFD87C] via-[#E6B94F] to-[#C9971C] 
            drop-shadow-[0_0_18px_rgba(201,151,28,0.3)]">
            Elegance in Every Gram
          </h1>
          <p className="mt-5 text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto">
            Digital gold, crafted for those who value time, trust, and taste.
          </p>
        </div>

        {/* 3D Gold Bar Section */}
        <div className="mt-16 w-full h-[400px]">
          <Canvas camera={{ position: [5, 3, 5] }}>
            {/* Lights */}
            <ambientLight intensity={0.6} />
            <directionalLight position={[5, 5, 5]} intensity={1.5} />
            <pointLight position={[-5, -5, -5]} intensity={1} />

            {/* Load 3D Gold Bar */}
            <GoldBarModel />

            {/* Camera controls */}
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
          </Canvas>
        </div>
      </section>
    </div>
  );
}
