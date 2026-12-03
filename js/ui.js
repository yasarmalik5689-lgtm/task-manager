const taskListEl = document.getElementById("tasklist");
const emptyMessageEl = document.getElementById("emptymessage");
const statTotalEl = document.getElementById("stattotal");
const statPendingEl = document.getElementById("statpending");
const statCompletedEl = document.getElementById("statcompleated");
const errorMessageEl = document.getElementById("errormessage");
const quoteTextEl = document.getElementById("quote-text");
const quoteAuthorEl = document.getElementById("quote-author");

export function showError(message) {
  errorMessageEl.textContent = message;
}

export function clearError() {
  errorMessageEl.textContent = "";
}

export function renderStats({ total, pending, completed }) {
  statTotalEl.textContent = total;
  statPendingEl.textContent = pending;
  statCompletedEl.textContent = completed;
}

export function updateFilterButtons(activeFilter) {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === activeFilter);
  });
}

export function renderQuote({ quote, author }) {
  quoteTextEl.textContent = `"${quote}"`;
  quoteAuthorEl.textContent = `— ${author}`;
}

export function renderTasks(tasks, handlers) {
  const { onToggle, onDelete, onEdit } = handlers;
  taskListEl.innerHTML = "";

  if (tasks.length === 0) {
    emptyMessageEl.classList.remove("hidden");
    return;
  }

  emptyMessageEl.classList.add("hidden");

  tasks.forEach(({ id, title, completed }) => {
    const li = document.createElement("li");
    li.className = `task-item ${completed ? "completed" : ""}`;

    const leftDiv = document.createElement("div");
    leftDiv.className = "task-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = completed;
    checkbox.addEventListener("change", () => onToggle(id));

    const titleSpan = document.createElement("span");
    titleSpan.className = "task-title";
    titleSpan.textContent = title;

    leftDiv.append(checkbox, titleSpan);

    const actionsDiv = document.createElement("div");
    actionsDiv.className = "task-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-sm btn-edit";
    editBtn.textContent = "Edit";

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-sm btn-delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => onDelete(id));

    editBtn.addEventListener("click", () => {
      const editInput = document.createElement("input");
      editInput.type = "text";
      editInput.className = "edit-input";
      editInput.value = title;

      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.className = "btn-sm btn-save";
      saveBtn.textContent = "Save";

      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "btn-sm btn-edit";
      cancelBtn.textContent = "Cancel";

      const commit = () => onEdit(id, editInput.value);

      saveBtn.addEventListener("click", commit);
      cancelBtn.addEventListener("click", () => onEdit(id, title));
      editInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") commit();
        if (e.key === "Escape") onEdit(id, title);
      });

      leftDiv.replaceChild(editInput, titleSpan);
      actionsDiv.replaceChildren(saveBtn, cancelBtn);
      editInput.focus();
    });

    actionsDiv.append(editBtn, deleteBtn);
    li.append(leftDiv, actionsDiv);
    taskListEl.appendChild(li);
  });
}