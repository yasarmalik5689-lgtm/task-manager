let tasks = [];

export function addTask(title) {
  const trimmedTitle = title.trim();
  if (!trimmedTitle) {
    throw new Error("Please enter a task title.");
  }

  const newTask = {
    id: Date.now() + Math.random(),
    title: trimmedTitle,
    completed: false
  };

  tasks = [...tasks, newTask];
  return newTask;
}

export function editTask(id, newTitle) {
  const trimmedTitle = newTitle.trim();
  if (!trimmedTitle) {
    throw new Error("Task title cannot be empty.");
  }

  tasks = tasks.map((task) =>
    task.id === id ? { ...task, title: trimmedTitle } : task
  );
}

export function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
}

export function toggleTaskComplete(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
}

export function getFilteredTasks(filter = "all") {
  if (filter === "completed") {
    return tasks.filter(({ completed }) => completed);
  }
  if (filter === "pending") {
    return tasks.filter(({ completed }) => !completed);
  }
  return [...tasks];
}

export function getTaskStats() {
  return tasks.reduce(
    (stats, { completed }) => {
      stats.total += 1;
      if (completed) {
        stats.completed += 1;
      } else {
        stats.pending += 1;
      }
      return stats;
    },
    { total: 0, pending: 0, completed: 0 }
  );
}