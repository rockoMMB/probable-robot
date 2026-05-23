export type Priority = "low" | "medium" | "high";
export type Status = "pending" | "in-progress" | "done";

export interface Task {
  id: number;
  title: string;
  priority: Priority;
  status: Status;
  createdAt: string; // ISO date string
  dueDate?: string;  // ISO date string, optional
  tags: string[];
}

/** Factory – creates a new task with sensible defaults. */
export function createTask(
  id: number,
  title: string,
  priority: Priority = "medium",
  dueDate?: string,
  tags: string[] = []
): Task {
  return {
    id,
    title,
    priority,
    status: "pending",
    createdAt: new Date().toISOString(),
    dueDate,
    tags,
  };
}

// TODO: Add a function that returns true when a task is overdue
//       (dueDate is set and is earlier than today's date).

// TODO: Add a `updateTaskStatus` helper that validates the transition is
//       allowed (pending → in-progress → done, no skipping or going back).
