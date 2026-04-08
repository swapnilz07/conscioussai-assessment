"use client";

import { motion } from "framer-motion";

export const BackgroundBlobs = ({ intensity = 0 }: { intensity: number }) => {
  // intensity 0-1, maps to scale and color brightness
  const scale = 1 + intensity * 0.3;
  const opacity = 0.4 + intensity * 0.2;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <svg width="100%" height="100%" className="absolute">
        <defs>
          <filter id="goo">
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation="30"
              result="blur"
            />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 35 -15"
              result="goo"
            />
          </filter>
        </defs>
        <g filter="url(#goo)">
          {/* Blob 1 */}
          <motion.circle
            cx="20%"
            cy="30%"
            r="150"
            fill="#00FFFF"
            animate={{
              scale: [1, scale, 1],
              x: [0, 30 * intensity, -20 * intensity, 0],
              y: [0, -20 * intensity, 30 * intensity, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            style={{ opacity }}
          />
          {/* Blob 2 */}
          <motion.circle
            cx="80%"
            cy="70%"
            r="200"
            fill="#8A2BE2"
            animate={{
              scale: [1, scale * 1.2, 1],
              x: [0, -40 * intensity, 30 * intensity, 0],
              y: [0, 25 * intensity, -35 * intensity, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            style={{ opacity: opacity * 0.8 }}
          />
          {/* Blob 3 */}
          <motion.circle
            cx="50%"
            cy="50%"
            r="180"
            fill="#FF00FF"
            animate={{
              scale: [1, scale * 0.9, 1],
              x: [0, 20 * intensity, -15 * intensity, 0],
              y: [0, -10 * intensity, 20 * intensity, 0],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            style={{ opacity: opacity * 0.6 }}
          />
        </g>
      </svg>
    </div>
  );
};
