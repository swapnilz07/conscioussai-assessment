"use client";

import { cn } from "@/lib/utils";
import { HTMLMotionProps, motion } from "framer-motion";

interface GlassContainerProps extends HTMLMotionProps<"div"> {
  depth?: "deep" | "surface" | "foreground";
}

export const GlassContainer = ({
  depth = "surface",
  className,
  children,
  ...props
}: GlassContainerProps) => {
  const depthClass = {
    deep: "glass-deep",
    surface: "glass-surface",
    foreground: "glass-foreground",
  }[depth];

  return (
    <motion.div
      className={cn("rounded-3xl", depthClass, className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      {...props}
    >
      {children}
    </motion.div>
  );
};
