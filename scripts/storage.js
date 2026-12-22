// Storage abstraction layer.
// Currently backed by localStorage; can be replaced with REST/database calls later.

const STORAGE_KEY = "studyflow_tasks_v1";

function getStarterTasks() {
  const today = new Date();
  const formatDate = (offsetDays) => {
    const d = new Date(today);
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().slice(0, 10);
  };

  return [
    {
      id: "seed-1",
      title: "BIT 329 Kanban Board & WIP Limits Setup",
      course: "BIT 329",
      dueDate: formatDate(1),
      priority: "High",
      completed: false
    },
    {
      id: "seed-2",
      title: "BITD 335 Normalization Assignment 2",
      course: "BITD 335",
      dueDate: formatDate(-1),
      priority: "High",
      completed: false
    },
    {
      id: "seed-3",
      title: "Review Agile Planning Poker Estimates",
      course: "BIT 329",
      dueDate: formatDate(3),
      priority: "Medium",
      completed: true
    }
  ];
}

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const starter = getStarterTasks();
      saveTasks(starter);
      return starter;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function exportTasksJson(tasks) {
  const blob = new Blob([JSON.stringify(tasks, null, 2)], {
    type: "application/json"
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `studyflow-tasks-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function validateImportedTasks(data) {
  if (!Array.isArray(data)) {
    throw new Error("Invalid JSON format: expected an array of tasks.");
  }

  const seenIds = new Set();
  return data.map((item, idx) => {
    if (!item || typeof item.title !== "string" || !item.title.trim()) {
      throw new Error(`Task at index ${idx} is missing a valid title.`);
    }

    let id = typeof item.id === "string" && item.id.trim() ? item.id.trim() : `import-${Date.now()}-${idx}`;
    if (seenIds.has(id)) {
      id = `${id}-${idx}`;
    }
    seenIds.add(id);

    const allowedPriorities = ["High", "Medium", "Low"];
    const priority = allowedPriorities.includes(item.priority) ? item.priority : "Medium";

    return {
      id,
      title: item.title.trim(),
      course: typeof item.course === "string" ? item.course.trim() : "",
      dueDate: typeof item.dueDate === "string" ? item.dueDate : "",
      priority,
      completed: Boolean(item.completed)
    };
  });
}

window.StudyFlowStorage = {
  loadTasks,
  saveTasks,
  exportTasksJson,
  validateImportedTasks
};
