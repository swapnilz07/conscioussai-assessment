export interface Task {
  id: number;
  text: string;
  status: "completed" | "in_progress" | "failed" | "pending";
  progress: number;
  failureReason?: string;
}
