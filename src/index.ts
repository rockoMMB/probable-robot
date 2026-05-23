import { createTask, Priority } from "./task";
import { loadTasks, saveTasks, nextId } from "./storage";
import { filterTasks } from "./filters";

const [, , command, ...args] = process.argv;

function printUsage() {
  console.log(`
probable-robot – a tiny CLI task manager

  add <title> [--priority low|medium|high] [--due YYYY-MM-DD] [--tag t1,t2]
  list [--status pending|in-progress|done] [--priority low|medium|high] [--tag t]
  done <id>
  help
`);
}

function parseFlags(args: string[]): Record<string, string> {
  const flags: Record<string, string> = {};
  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith("--") && i + 1 < args.length) {
      flags[args[i].slice(2)] = args[i + 1];
      i++;
    }
  }
  return flags;
}

switch (command) {
  case "add": {
    const titleParts: string[] = [];
    let i = 0;
    while (i < args.length && !args[i].startsWith("--")) {
      titleParts.push(args[i++]);
    }
    const title = titleParts.join(" ");
    if (!title) {
      console.error("Usage: add <title> [--priority low|medium|high] [--due YYYY-MM-DD] [--tag t1,t2]");
      process.exit(1);
    }
    const flags = parseFlags(args.slice(i));
    const tasks = loadTasks();
    const task = createTask(
      nextId(tasks),
      title,
      (flags.priority as Priority) ?? "medium",
      flags.due,
      flags.tag ? flags.tag.split(",") : []
    );
    tasks.push(task);
    saveTasks(tasks);
    console.log(`✅  Added task #${task.id}: "${task.title}"`);
    break;
  }

  case "list": {
    const flags = parseFlags(args);
    const tasks = loadTasks();
    const filtered = filterTasks(tasks, {
      status: flags.status as any,
      priority: flags.priority as any,
      tag: flags.tag,
    });
    if (filtered.length === 0) {
      console.log("No tasks found.");
    } else {
      console.log(`\n${"ID".padEnd(5)} ${"Status".padEnd(12)} ${"Priority".padEnd(10)} Title`);
      console.log("-".repeat(60));
      for (const t of filtered) {
        const due = t.dueDate ? ` (due ${t.dueDate})` : "";
        console.log(
          `${String(t.id).padEnd(5)} ${t.status.padEnd(12)} ${t.priority.padEnd(10)} ${t.title}${due}`
        );
      }
      console.log();
    }
    break;
  }

  case "done": {
    const id = parseInt(args[0], 10);
    if (isNaN(id)) {
      console.error("Provide a numeric task ID.");
      process.exit(1);
    }
    const tasks = loadTasks();
    const task = tasks.find((t) => t.id === id);
    if (!task) {
      console.error(`Task #${id} not found.`);
      process.exit(1);
    }
    task.status = "done";
    saveTasks(tasks);
    console.log(`🎉  Task #${id} marked as done.`);
    break;
  }

  default:
    printUsage();
}
