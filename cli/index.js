import { loadTasks, saveTasks } from "./taskstore.js";
import { nanoid } from "nanoid";
import {
  filterByStatus,
  sortByDate,
  countByStatus,
  paginate,
} from "../src/utils/taskhelper.js";
const args = process.argv.slice(2);
const command = args[0];
const title = args.slice(1).join(" ");
const taskId = args[1];
async function main() {
  if (command === "add") {
    if (title === "") {
      console.log("Task title cannot be empty.");
      process.exitCode = 1;
      return;
    }
    const tasks = await loadTasks();
    const newTask = {
      id: nanoid(),
      title: title,
      status: "todo",
      priority: "medium",
      createdAt: new Date().toISOString(),
    };
    tasks.push(newTask);
    await saveTasks(tasks);
    console.log("Task added");
  } else if (command === "list") {
    let tasks = await loadTasks();
    if (tasks.length === 0) {
      console.log("No tasks found.");
      return;
    }
    const counts = countByStatus(tasks);
    console.log("Task Summary:");
    console.log("Todo:", counts.todo);
    console.log("In Progress:", counts["in-progress"]);
    console.log("Done:", counts.done);

    const status = args[1];
    if (status) {
      tasks = filterByStatus(tasks, status);
    }
    if (tasks.length === 0) {
      console.log("No tasks found with that status.");
      return;
    }
    tasks = sortByDate(tasks);
    const page = Number(args[2]) || 1;
    tasks = paginate(tasks, page, 5);
    console.log("\nYour Tasks:");
    tasks.forEach((task) => {
      console.log(
        task.id,
        "-",
        task.title,
        "| Status:",
        task.status,
        "| Priority:",
        task.priority,
      );
    });
  } else if (command === "done") {
    const tasks = await loadTasks();
    const task = tasks.find((task) => task.id === taskId);
    if (!task) {
      console.log("Task not found.");
      process.exitCode = 1;
      return;
    }
    task.status = "done";
    await saveTasks(tasks);
    console.log("Task marked as done!");
  } else if (command === "delete") {
    const tasks = await loadTasks();

    const taskIndex = tasks.findIndex((task) => task.id === taskId);
    if (taskIndex === -1) {
      console.log("Task not found.");
      process.exitCode = 1;
      return;
    }
    tasks.splice(taskIndex, 1);
    await saveTasks(tasks);
    console.log("Task deleted");
  } else {
    console.log("Unknown command");
    console.log("Available commands: add, list, done, delete");
    process.exitCode = 1;
  }
}
main().catch((error) => {
  console.log("Error:", error.message);
  process.exitCode = 1;
});
