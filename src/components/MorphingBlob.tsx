"use client";

import { motion } from "framer-motion";

const paths = {
  idle: "M50,50 C50,50 80,30 90,50 C100,70 80,90 50,90 C20,90 0,70 10,50 C20,30 50,50 50,50 Z",
  active: [
    "M50,40 C70,30 85,50 80,70 C75,90 50,100 30,90 C10,80 5,55 20,40 C35,25 50,40 50,40 Z",
    "M45,35 C65,25 90,45 85,70 C80,95 50,105 25,90 C0,75 -5,45 20,30 C45,15 45,35 45,35 Z",
    "M55,45 C75,40 85,60 80,80 C75,100 45,95 25,85 C5,75 10,50 25,40 C40,30 55,45 55,45 Z",
  ],
};

export const MorphingBlob = ({ isThinking }: { isThinking: boolean }) => {
  return (
    <div className="w-12 h-12">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <motion.path
          fill="url(#liquidGradient)"
          d={paths.idle}
          animate={isThinking ? { d: paths.active } : { d: paths.idle }}
          transition={{
            duration: isThinking ? 1.5 : 0.5,
            repeat: isThinking ? Infinity : 0,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        />
        <defs>
          <linearGradient
            id="liquidGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#00FFFF" />
            <stop offset="100%" stopColor="#8A2BE2" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
