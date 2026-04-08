"use client";

import { GlassContainer } from "@/components/GlassContainer";
import { MorphingBlob } from "@/components/MorphingBlob";
import { TaskFeed } from "@/components/TaskFeed";
import { LiquidProgressBar } from "@/components/LiquidProgressBar";
import { BackgroundBlobs } from "@/components/BackgroundBlobs";
import { MorphingInput } from "@/components/MorphingInput";
import { ThinkingPulse } from "@/components/ThinkingPulse";
import { useState, type CSSProperties } from "react";
import initialTasks from "@/data/tasks.json";
import { Task } from "@/types";

type ElectronAppRegionStyle = CSSProperties & {
  WebkitAppRegion?: "drag" | "no-drag";
};

// Enhanced mock AI response generator with random statuses
const generateAIResponse = (query: string): Task => {
  const lowerQuery = query.toLowerCase();

  // Randomly determine status with weighted probabilities
  const random = Math.random();
  let status: Task["status"];
  let progress: number;
  let failureReason: string | undefined;

  if (random < 0.3) {
    // 30% chance: completed
    status = "completed";
    progress = 100;
  } else if (random < 0.6) {
    // 30% chance: in_progress
    status = "in_progress";
    progress = Math.floor(Math.random() * 60) + 20; // 20-80%
  } else if (random < 0.85) {
    // 25% chance: failed
    status = "failed";
    progress = Math.floor(Math.random() * 40) + 10; // 10-50%
    const reasons = [
      "CUDA out of memory",
      "Network timeout",
      "Disk quota exceeded",
      "Model inference failed",
      "API rate limit reached",
      "Invalid input format",
      "Resource temporarily unavailable",
    ];
    failureReason = reasons[Math.floor(Math.random() * reasons.length)];
  } else {
    // 15% chance: pending
    status = "pending";
    progress = 0;
  }

  // Customize the task text based on query content
  let taskText: string;
  if (lowerQuery.includes("market")) taskText = `Market analysis: "${query}"`;
  else if (lowerQuery.includes("report"))
    taskText = `Generate report: "${query}"`;
  else if (lowerQuery.includes("scan")) taskText = `Security scan: "${query}"`;
  else if (lowerQuery.includes("optimize"))
    taskText = `Optimization: "${query}"`;
  else taskText = `Process: "${query}"`;

  return {
    id: Date.now() + Math.floor(Math.random() * 1000), // Ensure uniqueness
    text: taskText,
    status,
    progress,
    ...(failureReason && { failureReason }),
  };
};

export default function AIAgentUI() {
  const [isThinking, setIsThinking] = useState(false);
  const [intensity, setIntensity] = useState(0);
  const [tasks, setTasks] = useState<Task[]>(initialTasks as Task[]);
  const dragRegionStyle: ElectronAppRegionStyle = { WebkitAppRegion: "drag" };
  const noDragRegionStyle: ElectronAppRegionStyle = {
    WebkitAppRegion: "no-drag",
  };

  const handleSubmit = (value: string) => {
    setIsThinking(true);

    const interval = setInterval(() => {
      setIntensity((prev) => Math.min(prev + 0.15, 1));
    }, 200);

    setTimeout(() => {
      clearInterval(interval);
      setIntensity(0);
      setIsThinking(false);

      const newTask = generateAIResponse(value);
      setTasks((prev) => [newTask, ...prev]);
    }, 2500);
  };

  return (
    <>
      <BackgroundBlobs intensity={intensity} />
      <LiquidProgressBar isActive={isThinking} />
      <ThinkingPulse isThinking={isThinking}>
        <main
          className="h-screen w-screen p-8 select-none"
          style={noDragRegionStyle}
        >
          <div
            className="max-w-4xl mx-auto h-[calc(100%-2rem)] flex flex-col gap-6"
            style={noDragRegionStyle}
          >
            <GlassContainer
              depth="deep"
              className="p-6 flex items-center justify-between"
            >
              <div className="flex items-center gap-4" style={dragRegionStyle}>
                <MorphingBlob isThinking={isThinking} />
                <h1 className="text-2xl font-light text-white/90 tracking-wide">
                  AI OS Agent
                </h1>
              </div>
              <div className="text-cyan-300/80 text-sm font-mono">
                {isThinking ? "Processing..." : "Ready"}
              </div>
            </GlassContainer>

            <GlassContainer
              depth="surface"
              className="flex-1 p-6 overflow-auto"
            >
              <h2 className="text-lg text-white/70 mb-4">Task Activity</h2>
              <TaskFeed tasks={tasks} />
            </GlassContainer>

            <MorphingInput onSubmit={handleSubmit} isThinking={isThinking} />
          </div>
        </main>
      </ThinkingPulse>
    </>
  );
}
