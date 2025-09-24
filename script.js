const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const darkToggle = document.getElementById("darkToggle");
const filterButtons = document.querySelectorAll(".filterBtn");

let tasks = [];
let filter = "all";

// Emoji mapping (AI-style icons)
function getIcon(task) {
  const lower = task.toLowerCase();
  if (lower.includes("study") || lower.includes("learn")) return "📚";
  if (lower.includes("shop") || lower.includes("buy")) return "🛒";
  if (lower.includes("work") || lower.includes("office")) return "💼";
  if (lower.includes("call") || lower.includes("meet")) return "📞";
  if (lower.includes("exercise") || lower.includes("run")) return "💪";
  return "✅";
}

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";
  tasks
    .filter(t => filter === "all" || (filter === "completed" && t.completed) || (filter === "active" && !t.completed))
    .forEach((task, index) => {
      const li = document.createElement("li");
      li.className = `flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg shadow transition transform`;
      li.innerHTML = `
        <span class="flex items-center gap-2 ${task.completed ? "line-through text-gray-400" : ""}">
          ${getIcon(task.text)} ${task.text}
        </span>
        <div class="flex gap-2">
          <button onclick="toggleTask(${index})" class="px-2 py-1 rounded bg-green-400 text-white hover:bg-green-500">${task.completed ? "Undo" : "Done"}</button>
          <button onclick="deleteTask(${index})" class="px-2 py-1 rounded bg-red-400 text-white hover:bg-red-500">❌</button>
        </div>
      `;
      taskList.appendChild(li);
    });
}

function addTask() {
  if (taskInput.value.trim() === "") return;
  tasks.push({ text: taskInput.value.trim(), completed: false });
  taskInput.value = "";
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// Dark Mode Toggle
darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  darkToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Filters
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filter = btn.getAttribute("data-filter");
    renderTasks();
  });
});

// Events
addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

renderTasks();
