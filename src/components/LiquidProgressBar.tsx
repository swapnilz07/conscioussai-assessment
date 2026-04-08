"use client";

import { motion } from "framer-motion";

export const LiquidProgressBar = ({ isActive }: { isActive: boolean }) => {
  if (!isActive) return null;

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="absolute liquid-progress"
        style={{ width: 4, height: 4 }}
        animate={{
          left: ["0%", "100%", "100%", "0%", "0%"],
          top: ["0%", "0%", "100%", "100%", "0%"],
          width: ["100%", "4px", "4px", "100%", "100%"],
          height: ["4px", "4px", "100%", "100%", "4px"],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear",
          times: [0, 0.25, 0.5, 0.75, 1],
        }}
      />
    </motion.div>
  );
};
