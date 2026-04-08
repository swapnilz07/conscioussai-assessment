"use client";

import { motion } from "framer-motion";

export const ThinkingPulse = ({
  isThinking,
  children,
}: {
  isThinking: boolean;
  children: React.ReactNode;
}) => {
  return (
    <motion.div
      animate={{
        filter: isThinking
          ? [
              "brightness(1) hue-rotate(0deg)",
              "brightness(1.05) hue-rotate(2deg)",
              "brightness(1) hue-rotate(0deg)",
            ]
          : "brightness(1) hue-rotate(0deg)",
      }}
      transition={{
        duration: 3,
        repeat: isThinking ? Infinity : 0,
        ease: "easeInOut",
      }}
      className="w-full h-full"
    >
      {children}
    </motion.div>
  );
};
