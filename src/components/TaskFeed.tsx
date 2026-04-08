"use client";

import { Task } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const getStatusBadgeClass = (status: Task["status"]) => {
  switch (status) {
    case "completed":
      return "bg-cyan-500/20 text-cyan-300";
    case "in_progress":
      return "bg-purple-500/20 text-purple-300";
    case "failed":
      return "bg-red-500/20 text-red-300";
    default:
      return "bg-white/10 text-white/50";
  }
};

export const TaskFeed = ({ tasks }: { tasks: Task[] }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.06, delayChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, x: -30, scale: 0.95 },
    show: { opacity: 1, x: 0, scale: 1 },
    exit: { opacity: 0, x: 30, scale: 0.95, transition: { duration: 0.2 } },
  };

  return (
    <motion.ul
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-3"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }}
      layout // Enable layout animations for smooth insertion
    >
      <AnimatePresence mode="popLayout">
        {tasks.map((task) => (
          <motion.li
            key={task.id}
            variants={item}
            initial="hidden"
            animate="show"
            exit="exit"
            layout
            className="relative overflow-hidden rounded-xl glass-surface transition-all"
            whileHover={{ scale: 1.02 }}
          >
            {/* Specular highlight overlay */}
            <div
              className="absolute inset-0 specular-highlight pointer-events-none"
              style={
                {
                  "--mouse-x": `${mousePosition.x}px`,
                  "--mouse-y": `${mousePosition.y}px`,
                } as React.CSSProperties
              }
            />
            {/* Progress bar background */}
            {task.status === "in_progress" && (
              <motion.div
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-500"
                initial={{ width: 0 }}
                animate={{ width: `${task.progress}%` }}
                transition={{ type: "spring", stiffness: 50, damping: 20 }}
              />
            )}
            <div className="p-4 relative z-10 grid grid-cols-[1fr_auto] items-center gap-x-3">
              <span className="text-white/80 font-medium min-w-0 break-words">
                {task.text}
              </span>
              <span
                className={`text-xs px-2 py-1 rounded-full self-center row-span-2 ${getStatusBadgeClass(task.status)}`}
              >
                {task.status.replace("_", " ")}
              </span>
              {task.status === "failed" && task.failureReason && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="text-xs text-red-300/70 mt-2"
                >
                  Reason: {task.failureReason}
                </motion.p>
              )}
              {task.status === "in_progress" && (
                <div className="text-xs text-white/40 mt-1">
                  {task.progress}%
                </div>
              )}
            </div>
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  );
};
