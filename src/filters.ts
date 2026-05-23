import { Priority, Status, Task } from "./task";

export interface FilterOptions {
  status?: Status;
  priority?: Priority;
  tag?: string;
}

/**
 * Narrows a task list by any combination of status, priority, and tag.
 * Each option is optional; when omitted that dimension is not filtered.
 */
export function filterTasks(tasks: Task[], options: FilterOptions): Task[] {
  return tasks.filter((task) => {
    if (options.status !== undefined && task.status !== options.status) {
      return false;
    }
    if (options.priority !== undefined && task.priority !== options.priority) {
      return false;
    }
    if (options.tag !== undefined && !task.tags.includes(options.tag)) {
      return false;
    }
    return true;
  });
}
