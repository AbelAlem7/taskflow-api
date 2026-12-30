import { readJson, writeJson } from "../src/utils/jsonutils.js";
export async function loadTasks() {
  const d = await readJson("data/tasks.json", []);
  return d;
}
export async function saveTasks(tasks) {
  await writeJson("data/tasks.json", tasks);
}
