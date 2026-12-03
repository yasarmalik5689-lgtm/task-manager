import {
  addTask,
  editTask,
  deleteTask,
  toggleTaskComplete,
  getFilteredTasks,
  getTaskStats
} from "./taskservice.js";

import {
  renderTasks,
  renderStats,
  renderQuote,
  updateFilterButtons,
  showError,
  clearError
} from "./ui.js";

import { fetchDailyQuote } from "./quoteservice.js";

let currentFilter = "all";

const taskForm = document.getElementById("taskform");
const taskInput = document.getElementById("taskinput");
const filterButtons = document.querySelectorAll(".filter-btn");
const newQuoteBtn = document.getElementById("new-quote-button");

function refreshApp() {
  const filteredTasks = getFilteredTasks(currentFilter);
  const stats = getTaskStats();

  renderTasks(filteredTasks, {
    onToggle: handleToggleTask,
    onDelete: handleDeleteTask,
    onEdit: handleEditTask
  });

  renderStats(stats);
  updateFilterButtons(currentFilter);
}

function handleAddTask(event) {
  event.preventDefault();
  clearError();

  try {
    addTask(taskInput.value);
    taskInput.value = "";
    refreshApp();
  } catch (error) {
    showError(error.message);
  }
}

function handleToggleTask(id) {
  clearError();
  toggleTaskComplete(id);
  refreshApp();
}

function handleDeleteTask(id) {
  clearError();
  deleteTask(id);
  refreshApp();
}

function handleEditTask(id, updatedTitle) {
  clearError();
  try {
    editTask(id, updatedTitle);
    refreshApp();
  } catch (error) {
    showError(error.message);
  }
}

async function loadQuote() {
  const quoteData = await fetchDailyQuote();
  renderQuote(quoteData);
}

taskForm.addEventListener("submit", handleAddTask);

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    refreshApp();
  });
});

newQuoteBtn.addEventListener("click", loadQuote);

refreshApp();
loadQuote();