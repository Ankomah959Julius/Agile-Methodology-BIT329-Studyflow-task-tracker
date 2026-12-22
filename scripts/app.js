(() => {
  const { loadTasks, saveTasks, exportTasksJson, validateImportedTasks } = window.StudyFlowStorage;

  let tasks = loadTasks();

  const form = document.getElementById("task-form");
  const formHeading = document.getElementById("form-heading");
  const taskIdInput = document.getElementById("task-id");
  const titleInput = document.getElementById("task-title");
  const courseInput = document.getElementById("task-course");
  const dueInput = document.getElementById("task-due");
  const priorityInput = document.getElementById("task-priority");
  const formError = document.getElementById("form-error");
  const submitBtn = document.getElementById("submit-btn");
  const cancelEditBtn = document.getElementById("cancel-edit-btn");

  const searchInput = document.getElementById("search-input");
  const filterStatus = document.getElementById("filter-status");
  const filterPriority = document.getElementById("filter-priority");
  const filterCourse = document.getElementById("filter-course");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");

  const taskList = document.getElementById("task-list");
  const emptyState = document.getElementById("empty-state");
  const visibleCount = document.getElementById("visible-count");
  const statProgress = document.getElementById("stat-progress");
  const statOverdue = document.getElementById("stat-overdue");
  const statDueSoon = document.getElementById("stat-due-soon");

  const exportBtn = document.getElementById("export-btn");
  const importInput = document.getElementById("import-input");

  function getDueStatus(task) {
    if (task.completed || !task.dueDate) return "none";

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(`${task.dueDate}T00:00:00`);
    const diffDays = Math.floor((due - today) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "overdue";
    if (diffDays <= 2) return "due-soon";
    return "none";
  }

  function showError(msg) {
    formError.textContent = msg;
    formError.hidden = false;
  }

  function clearError() {
    formError.textContent = "";
    formError.hidden = true;
  }

  function resetForm() {
    taskIdInput.value = "";
    form.reset();
    priorityInput.value = "Medium";
    formHeading.textContent = "Add Academic Task";
    submitBtn.textContent = "Add Task";
    cancelEditBtn.hidden = true;
    clearError();
  }

  function updateCourseFilterOptions() {
    const current = filterCourse.value;
    const courses = [...new Set(tasks.map((t) => t.course.trim()).filter(Boolean))].sort();

    filterCourse.innerHTML = '<option value="All">All Courses</option>';
    courses.forEach((course) => {
      const opt = document.createElement("option");
      opt.value = course;
      opt.textContent = course;
      filterCourse.appendChild(opt);
    });

    filterCourse.value = courses.includes(current) ? current : "All";
  }

  function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const overdue = tasks.filter((t) => getDueStatus(t) === "overdue").length;
    const dueSoon = tasks.filter((t) => getDueStatus(t) === "due-soon").length;

    statProgress.textContent = `${completed} of ${total} completed`;
    statOverdue.textContent = String(overdue);
    statDueSoon.textContent = String(dueSoon);
  }

  function getFilteredTasks() {
    const query = searchInput.value.trim().toLowerCase();
    const status = filterStatus.value;
    const priority = filterPriority.value;
    const course = filterCourse.value;

    return tasks.filter((task) => {
      if (status === "Pending" && task.completed) return false;
      if (status === "Completed" && !task.completed) return false;
      if (priority !== "All" && task.priority !== priority) return false;
      if (course !== "All" && task.course.trim() !== course) return false;

      if (query) {
        const hay = `${task.title} ${task.course}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }

      return true;
    });
  }

  function render() {
    updateCourseFilterOptions();
    updateStats();

    const filtered = getFilteredTasks();
    visibleCount.textContent = `${filtered.length} shown`;
    taskList.innerHTML = "";

    if (filtered.length === 0) {
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;

    filtered.forEach((task) => {
      const dueStatus = getDueStatus(task);
      const li = document.createElement("li");
      li.className = "task-item";
      if (task.completed) li.classList.add("is-completed");
      if (dueStatus === "overdue") li.classList.add("is-overdue");
      if (dueStatus === "due-soon") li.classList.add("is-due-soon");

      const main = document.createElement("div");
      main.className = "task-main";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "task-checkbox";
      checkbox.checked = task.completed;
      checkbox.setAttribute("aria-label", `Mark ${task.title} as completed`);
      checkbox.addEventListener("change", () => {
        task.completed = checkbox.checked;
        saveTasks(tasks);
        render();
      });

      const content = document.createElement("div");
      content.className = "task-content";

      const titleEl = document.createElement("div");
      titleEl.className = "task-title";
      titleEl.textContent = task.title;

      const meta = document.createElement("div");
      meta.className = "task-meta";

      if (task.course) {
        const courseBadge = document.createElement("span");
        courseBadge.className = "badge badge-course";
        courseBadge.textContent = task.course;
        meta.appendChild(courseBadge);
      }

      const priorityBadge = document.createElement("span");
      priorityBadge.className = `badge badge-${task.priority.toLowerCase()}`;
      priorityBadge.textContent = task.priority;
      meta.appendChild(priorityBadge);

      if (task.dueDate) {
        const dueText = document.createElement("span");
        dueText.className = "muted-text";
        dueText.textContent = `Due: ${task.dueDate}`;
        meta.appendChild(dueText);
      }

      if (dueStatus === "overdue") {
        const overdueBadge = document.createElement("span");
        overdueBadge.className = "badge badge-overdue";
        overdueBadge.textContent = "Overdue";
        meta.appendChild(overdueBadge);
      } else if (dueStatus === "due-soon") {
        const soonBadge = document.createElement("span");
        soonBadge.className = "badge badge-due-soon";
        soonBadge.textContent = "Due Soon";
        meta.appendChild(soonBadge);
      }

      content.appendChild(titleEl);
      content.appendChild(meta);
      main.appendChild(checkbox);
      main.appendChild(content);

      const actions = document.createElement("div");
      actions.className = "task-actions";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn btn-ghost btn-sm";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => {
        taskIdInput.value = task.id;
        titleInput.value = task.title;
        courseInput.value = task.course;
        dueInput.value = task.dueDate;
        priorityInput.value = task.priority;
        formHeading.textContent = "Edit Academic Task";
        submitBtn.textContent = "Save Changes";
        cancelEditBtn.hidden = false;
        clearError();
        titleInput.focus();
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn btn-ghost btn-sm btn-danger-ghost";
      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", () => {
        tasks = tasks.filter((t) => t.id !== task.id);
        if (taskIdInput.value === task.id) resetForm();
        saveTasks(tasks);
        render();
      });

      actions.appendChild(editBtn);
      actions.appendChild(deleteBtn);

      li.appendChild(main);
      li.appendChild(actions);
      taskList.appendChild(li);
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = titleInput.value.trim();
    if (!title) {
      showError("Please enter a task title.");
      titleInput.focus();
      return;
    }

    const editingId = taskIdInput.value;
    const payload = {
      title,
      course: courseInput.value.trim().toUpperCase(),
      dueDate: dueInput.value,
      priority: priorityInput.value
    };

    if (editingId) {
      tasks = tasks.map((t) => (t.id === editingId ? { ...t, ...payload } : t));
    } else {
      tasks.unshift({
        id: `task-${Date.now()}`,
        ...payload,
        completed: false
      });
    }

    saveTasks(tasks);
    resetForm();
    render();
  });

  cancelEditBtn.addEventListener("click", resetForm);

  [searchInput, filterStatus, filterPriority, filterCourse].forEach((el) => {
    el.addEventListener("input", render);
    el.addEventListener("change", render);
  });

  resetFiltersBtn.addEventListener("click", () => {
    searchInput.value = "";
    filterStatus.value = "All";
    filterPriority.value = "All";
    filterCourse.value = "All";
    render();
  });

  exportBtn.addEventListener("click", () => {
    exportTasksJson(tasks);
  });

  importInput.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      tasks = validateImportedTasks(parsed);
      saveTasks(tasks);
      resetForm();
      render();
    } catch (err) {
      alert(err.message || "Failed to import JSON file.");
    } finally {
      importInput.value = "";
    }
  });

  render();
})();
