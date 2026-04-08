"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassContainer } from "./GlassContainer";
import { MagneticButton } from "./MagneticButton";

export const MorphingInput = ({
  onSubmit,
  isThinking,
}: {
  onSubmit: (value: string) => void;
  isThinking: boolean;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    onSubmit(inputValue);
    setInputValue("");
  };

  return (
    <GlassContainer depth="foreground" className="p-4">
      <AnimatePresence mode="wait">
        {!isExpanded ? (
          <motion.div
            key="search"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="flex items-center gap-3"
            style={{ WebkitAppRegion: "no-drag" } as React.CSSProperties} // 👈 Enable clicks
            onClick={() => setIsExpanded(true)}
          >
            <div className="flex-1 bg-white/5 rounded-full px-4 py-2 cursor-pointer">
              <span className="text-white/40">Add a new task...</span>
            </div>
            <MagneticButton>Search</MagneticButton>
          </motion.div>
        ) : (
          <motion.form
            key="chat"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-3"
            style={{ WebkitAppRegion: "no-drag" } as React.CSSProperties} // 👈 Enable typing & clicks
          >
            <div className="flex items-center gap-3">
              <motion.input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your request..."
                className="flex-1 bg-transparent border-b border-white/20 outline-none text-white/90 placeholder-white/30 px-2 py-2"
                autoFocus
                whileFocus={{ borderColor: "#00FFFF" }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
              <MagneticButton type="submit">
                {isThinking ? "Thinking..." : "Send"}
              </MagneticButton>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                className="text-white/40 text-sm hover:text-white/60 transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </GlassContainer>
  );
};
