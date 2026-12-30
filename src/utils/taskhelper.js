export function filterByStatus(tasks, status) {
  return tasks.filter((task) => task.status === status);
}
export function sortByDate(tasks) {
  return tasks.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}
export function countByStatus(tasks) {
  return {
    todo: tasks.filter((task) => task.status === "todo").length,
    "in-progress": tasks.filter((task) => task.status === "in-progress").length,
    done: tasks.filter((task) => task.status === "done").length,
  };
}
export function paginate(tasks, page = 1, pageSize = 5) {
  const start = (page - 1) * pageSize;

  return tasks.slice(start, start + pageSize);
}
