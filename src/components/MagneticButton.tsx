"use client";

import {
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "framer-motion";

interface MagneticButtonProps extends Omit<
  HTMLMotionProps<"button">,
  "children"
> {
  children: ReactNode;
  className?: string;
}

export const MagneticButton = ({
  children,
  className = "",
  onClick,
  type = "button",
  ...props
}: MagneticButtonProps) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 300, damping: 25 });
  const springY = useSpring(y, { stiffness: 300, damping: 25 });

  const translateX = useTransform(springX, [-50, 50], [-15, 15]);
  const translateY = useTransform(springY, [-50, 50], [-15, 15]);

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY);
    if (distance < 50) {
      x.set(e.clientX - centerX);
      y.set(e.clientY - centerY);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
        setHovered(false);
      }}
      onMouseEnter={() => setHovered(true)}
      style={{ x: translateX, y: translateY }}
      className={`magnetic-btn relative overflow-hidden rounded-2xl px-6 py-3 glass-foreground text-white/90 font-medium ${className}`}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {hovered && (
        <motion.div
          className="absolute inset-0 specular-highlight pointer-events-none"
          style={
            {
              "--mouse-x": `${x.get()}px`,
              "--mouse-y": `${y.get()}px`,
            } as CSSProperties
          }
        />
      )}
      {hovered && (
        <motion.div
          className="absolute inset-0 shimmer pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}
    </motion.button>
  );
};
