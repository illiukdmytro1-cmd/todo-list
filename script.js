// Вибір елементів
const input = document.querySelector("#taskInput");
const button = document.querySelector("#addTaskBtn");
const list = document.querySelector("#taskList");

// Фільтри
const showAllBtn = document.querySelector("#showAll");
const showCompletedBtn = document.querySelector("#showCompleted");
const showUncompletedBtn = document.querySelector("#showUncompleted");

// Масив завдань
let tasks = [];

// ===== LOCALSTORAGE =====
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const storedTasks = localStorage.getItem("tasks");
  if (storedTasks) {
    tasks = JSON.parse(storedTasks);
  }
  renderTasks(); // за замовчуванням "all"
}

// ===== РЕНДЕР ОДНОГО ЗАВДАННЯ =====
function renderTask(task) {
  const li = document.createElement("li");
  li.textContent = task.text;

  const doneBtn = document.createElement("button");
  doneBtn.textContent = "✅";
  doneBtn.style.marginLeft = "10px";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.style.marginLeft = "5px";

  li.appendChild(doneBtn);
  li.appendChild(deleteBtn);

  if (task.completed) li.classList.add("completed");

  doneBtn.addEventListener("click", () => {
    task.completed = !task.completed;
    li.classList.toggle("completed");
    saveTasks();
  });

  deleteBtn.addEventListener("click", () => {
    tasks = tasks.filter(t => t !== task);
    li.remove();
    saveTasks();
  });

  list.appendChild(li);
}

// ===== ВІДОБРАЖЕННЯ ЗАВДАНЬ =====
function renderTasks(filter = "all") {
  list.innerHTML = "";
  tasks.forEach(task => {
    if (filter === "completed" && !task.completed) return;
    if (filter === "uncompleted" && task.completed) return;
    renderTask(task);
  });
}

// ===== ДОДАВАННЯ НОВОГО ЗАВДАННЯ =====
function addTask() {
  const taskText = input.value.trim();
  if (taskText === "") return;

  const newTask = { text: taskText, completed: false };
  tasks.push(newTask);
  renderTask(newTask);
  saveTasks();
  input.value = "";
}

// ===== ПОДІЇ =====
button.addEventListener("click", addTask);

input.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});

showAllBtn.addEventListener("click", () => renderTasks("all"));
showCompletedBtn.addEventListener("click", () => renderTasks("completed"));
showUncompletedBtn.addEventListener("click", () => renderTasks("uncompleted"));

// ===== ЗАВАНТАЖЕННЯ СТОРІНКИ =====
loadTasks();