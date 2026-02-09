import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [shutterClosing, setShutterClosing] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setShutterClosing(true), 300);
          setTimeout(() => onComplete(), 1200);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onComplete]);

  const bladeCount = 8;
  const blades = Array.from({ length: bladeCount }, (_, i) => i);

  return (
    <AnimatePresence>
      {!shutterClosing ? (
        <motion.div
          key="loader"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{ background: "#0a0a0a" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative w-40 h-40 mb-8">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              {blades.map((i) => {
                const angle = (i * 360) / bladeCount;
                const closeFactor = progress / 100;
                const innerRadius = 20 + closeFactor * 60;
                return (
                  <motion.path
                    key={i}
                    d={generateBladePath(angle, 100, innerRadius)}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                  />
                );
              })}
              <circle
                cx="100"
                cy="100"
                r={80 - (progress / 100) * 50}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="1.5"
                opacity="0.5"
              />
              <circle
                cx="100"
                cy="100"
                r="85"
                fill="none"
                stroke="#333"
                strokeWidth="3"
              />
              <circle
                cx="100"
                cy="100"
                r="15"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="1"
                opacity="0.3"
              />
            </svg>

            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                border: "2px solid rgba(245, 158, 11, 0.3)",
                boxShadow: `0 0 ${20 + progress * 0.3}px rgba(245, 158, 11, ${0.1 + progress * 0.003})`,
              }}
            />
          </div>

          <motion.p
            className="text-amber-500 font-display text-xl tracking-widest uppercase mb-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Lens Studios
          </motion.p>

          <div className="w-48 h-[2px] bg-neutral-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-amber-500 to-orange-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <motion.p
            className="text-neutral-500 text-sm mt-3 tracking-wider"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {progress < 100 ? "FOCUSING..." : "READY"}
          </motion.p>
        </motion.div>
      ) : (
        <motion.div
          key="shutter"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          style={{ background: "#0a0a0a" }}
        >
          {blades.map((i) => {
            const angle = (i * 360) / bladeCount;
            return (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  width: "200vmax",
                  height: "200vmax",
                  background: "#0a0a0a",
                  transformOrigin: "center center",
                  left: "50%",
                  top: "50%",
                  marginLeft: "-100vmax",
                  marginTop: "-100vmax",
                  clipPath: `polygon(50% 50%, ${50 + 50 * Math.cos(((angle - 22.5) * Math.PI) / 180)}% ${50 + 50 * Math.sin(((angle - 22.5) * Math.PI) / 180)}%, ${50 + 50 * Math.cos(((angle + 22.5) * Math.PI) / 180)}% ${50 + 50 * Math.sin(((angle + 22.5) * Math.PI) / 180)}%)`,
                }}
                initial={{ scale: 1, opacity: 1 }}
                animate={{ scale: 0, opacity: 0 }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.03,
                  ease: "easeInOut",
                }}
              />
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function generateBladePath(
  angle: number,
  center: number,
  innerRadius: number,
): string {
  const outerRadius = 80;
  const halfAngle = 22.5;
  const startAngle = ((angle - halfAngle) * Math.PI) / 180;
  const endAngle = ((angle + halfAngle) * Math.PI) / 180;

  const x1 = center + innerRadius * Math.cos(startAngle);
  const y1 = center + innerRadius * Math.sin(startAngle);
  const x2 = center + outerRadius * Math.cos(startAngle);
  const y2 = center + outerRadius * Math.sin(startAngle);
  const x3 = center + outerRadius * Math.cos(endAngle);
  const y3 = center + outerRadius * Math.sin(endAngle);
  const x4 = center + innerRadius * Math.cos(endAngle);
  const y4 = center + innerRadius * Math.sin(endAngle);

  return `M ${x1} ${y1} L ${x2} ${y2} A ${outerRadius} ${outerRadius} 0 0 1 ${x3} ${y3} L ${x4} ${y4} A ${innerRadius} ${innerRadius} 0 0 0 ${x1} ${y1} Z`;
}
