import fs from "fs";
import path from "path";
import { Task } from "./task";

const DATA_FILE = path.join(__dirname, "..", "tasks.json");

/** Load all tasks from disk. Returns an empty array if the file doesn't exist. */
export function loadTasks(): Task[] {
  if (!fs.existsSync(DATA_FILE)) {
    return [];
  }
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(raw) as Task[];
}

/** Persist the full task list to disk. */
export function saveTasks(tasks: Task[]): void {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2), "utf-8");
}

/** Return the next available numeric ID. */
export function nextId(tasks: Task[]): number {
  if (tasks.length === 0) return 1;
  return Math.max(...tasks.map((t) => t.id)) + 1;
}

// TODO: Implement `exportToMarkdown(tasks: Task[]): string` that renders the
//       task list as a Markdown table so users can paste it into docs / READMEs.
