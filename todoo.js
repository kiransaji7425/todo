let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const taskList = document.getElementById("taskList");

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `flex items-center justify-between bg-gray-50 p-3 rounded-xl shadow`;

    li.innerHTML = `
      <div>
        <p class="text-lg ${task.completed ? "line-through text-gray-500" : ""}">
          ${task.text}
        </p>
        <p class="text-sm text-gray-400">📅 ${task.date || "No due date"} | 🏷 ${task.category}</p>
      </div>
      <div class="flex gap-2">
        <button onclick="toggleComplete(${index})" class="text-green-600"><i data-lucide="check-circle"></i></button>
        <button onclick="editTask(${index})" class="text-yellow-500"><i data-lucide="edit-3"></i></button>
        <button onclick="deleteTask(${index})" class="text-red-500"><i data-lucide="trash-2"></i></button>
      </div>
    `;
    taskList.appendChild(li);
  });
  lucide.createIcons();
  saveTasks();
}

function addTask() {
  const text = document.getElementById("taskInput").value.trim();
  const date = document.getElementById("dateInput").value;
  const category = document.getElementById("categoryInput").value;

  if (text === "") return alert("Please enter a task!");

  tasks.push({ text, date, category, completed: false });
  document.getElementById("taskInput").value = "";
  document.getElementById("dateInput").value = "";
  renderTasks();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function editTask(index) {
  const newTask = prompt("Edit task:", tasks[index].text);
  if (newTask !== null && newTask.trim() !== "") {
    tasks[index].text = newTask.trim();
    renderTasks();
  }
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function clearAll() {
  if (confirm("Are you sure you want to clear all tasks?")) {
    tasks = [];
    renderTasks();
  }
}

// Initial render
renderTasks();
