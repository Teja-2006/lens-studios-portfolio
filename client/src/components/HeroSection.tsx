import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import { Environment } from "@react-three/drei";
import { motion } from "framer-motion";
import Camera3D from "./Camera3D";

function CameraScene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#fff" />
      <directionalLight position={[-3, 3, -3]} intensity={0.4} color="#f59e0b" />
      <pointLight position={[0, 0, 4]} intensity={0.8} color="#f59e0b" distance={10} />
      <spotLight
        position={[3, 5, 5]}
        angle={0.3}
        penumbra={0.8}
        intensity={1.5}
        color="#fff"
      />
      <Suspense fallback={null}>
        <Camera3D />
        <Environment preset="studio" />
      </Suspense>
    </>
  );
}

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setVisible(true);
  }, []);

  const handleScrollToPortfolio = () => {
    const el = document.querySelector("#portfolio");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 70% 50%, rgba(245, 158, 11, 0.08) 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 30% 80%, rgba(245, 158, 11, 0.05) 0%, transparent 50%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-8 items-center relative z-10">
        <div className="order-2 md:order-1">
          {visible && (
            <>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-amber-500 text-sm tracking-[0.3em] uppercase mb-4"
              >
                Professional Cinematographer
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6"
              >
                Capturing{" "}
                <span className="gradient-text">Moments</span>
                <br />
                That Last Forever
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-neutral-400 text-lg max-w-md mb-8 leading-relaxed"
              >
                Award-winning videographer specializing in cinematic storytelling,
                commercial productions, and event coverage that brings your vision
                to life.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex gap-4"
              >
                <button
                  onClick={handleScrollToPortfolio}
                  className="px-8 py-3 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-amber-500/20"
                >
                  View My Work
                </button>
                <button
                  onClick={() => {
                    const el = document.querySelector("#contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-8 py-3 border border-neutral-700 hover:border-amber-500 text-white rounded-lg transition-all"
                >
                  Get In Touch
                </button>
              </motion.div>
            </>
          )}
        </div>

        <div className="order-1 md:order-2 h-[400px] md:h-[600px] relative">
          <Canvas
            camera={{ position: [0, 0, 5], fov: 45 }}
            gl={{ antialias: true, alpha: true }}
            style={{ background: "transparent" }}
          >
            <CameraScene />
          </Canvas>

          <div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-neutral-600 text-xs tracking-widest uppercase pointer-events-none"
          >
            Move your mouse to interact
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <button
          onClick={handleScrollToPortfolio}
          className="flex flex-col items-center gap-2 text-neutral-500 hover:text-amber-500 transition-colors"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 4L10 16M10 16L4 10M10 16L16 10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>
        </button>
      </motion.div>
    </section>
  );
}
