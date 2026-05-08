// Aplica as configurações do config.js (que está no .gitignore)
// Se o config.js não existir, usa valores padrão
const cfg = typeof CONFIG !== "undefined"
  ? CONFIG
  : {
      appName: "Lista de Tarefas",
      welcomeMessage: "Configure o config.js para personalizar!",
      themeColor: "#6c63ff",
      authorName: "Anônimo",
    };

document.getElementById("app-name").textContent = cfg.appName;
document.getElementById("welcome-message").textContent = cfg.welcomeMessage;
document.getElementById("author-name").textContent = cfg.authorName;
document.documentElement.style.setProperty("--theme-color", cfg.themeColor);
document.title = cfg.appName;

// Estado da aplicação
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
let currentFilter = "all";

const taskInput = document.getElementById("task-input");
const descInput = document.getElementById("desc-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const clearDoneBtn = document.getElementById("clear-done-btn");
const filterBtns = document.querySelectorAll(".filter-btn");

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getFilteredTasks() {
  if (currentFilter === "pending") return tasks.filter((t) => !t.done);
  if (currentFilter === "done") return tasks.filter((t) => t.done);
  return tasks;
}

function renderTasks() {
  const filtered = getFilteredTasks();
  taskList.innerHTML = "";

  if (filtered.length === 0) {
    taskList.innerHTML = `<li class="empty-state">Nenhuma tarefa aqui ainda 🎉</li>`;
  } else {
    filtered.forEach((task) => {
      const li = document.createElement("li");
      li.className = "task-item" + (task.done ? " done" : "");
      li.innerHTML = `
        <input type="checkbox" ${task.done ? "checked" : ""} data-id="${task.id}" />
        <div class="task-content">
          <span class="task-title">${escapeHtml(task.text)}</span>
          ${task.desc ? `<span class="task-desc">${escapeHtml(task.desc)}</span>` : ""}
        </div>
        <button class="delete-btn" data-id="${task.id}" title="Remover">✕</button>
      `;
      taskList.appendChild(li);
    });
  }

  const total = tasks.length;
  const done = tasks.filter((t) => t.done).length;
  taskCount.textContent = `${total} tarefa${total !== 1 ? "s" : ""} · ${done} concluída${done !== 1 ? "s" : ""}`;
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const desc = descInput.value.trim();
  tasks.unshift({ id: Date.now(), text, desc, done: false });
  saveTasks();
  renderTasks();
  taskInput.value = "";
  descInput.value = "";
  taskInput.focus();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) task.done = !task.done;
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  renderTasks();
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

taskList.addEventListener("click", (e) => {
  const id = Number(e.target.dataset.id);
  if (!id) return;
  if (e.target.type === "checkbox") toggleTask(id);
  if (e.target.classList.contains("delete-btn")) deleteTask(id);
});

clearDoneBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.done);
  saveTasks();
  renderTasks();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

renderTasks();
