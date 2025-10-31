
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const taskList = document.getElementById("taskList");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const progress = document.getElementById("progress");


function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.dataset.priority = task.priority;
    li.innerHTML = `
      <span class="${task.completed ? "completed" : ""}">
        ${task.text} - <small>${task.dueDate}</small>
      </span>
      <div>
        <button onclick="toggleTask(${index})">✔</button>
        <button onclick="deleteTask(${index})">❌</button>
      </div>
    `;
    taskList.appendChild(li);
  });
  updateStats();
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

document.getElementById("addTask").addEventListener("click", () => {
  const text = document.getElementById("taskInput").value.trim();
  const dueDate = document.getElementById("dueDate").value;
  const priority = document.getElementById("priority").value;

  if (!text) return alert("Please enter a task!");

  tasks.push({ text, dueDate, priority, completed: false });
  document.getElementById("taskInput").value = "";
  renderTasks();
});

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}


document.getElementById("searchTask").addEventListener("input", e => {
  const query = e.target.value.toLowerCase();
  document.querySelectorAll("#taskList li").forEach(li => {
    li.style.display = li.textContent.toLowerCase().includes(query)
      ? "flex"
      : "none";
  });
});

document.getElementById("filterPriority").addEventListener("change", e => {
  const filter = e.target.value;
  document.querySelectorAll("#taskList li").forEach(li => {
    li.style.display =
      filter === "All" || li.dataset.priority === filter ? "flex" : "none";
  });
});


function updateStats() {
  totalTasks.textContent = tasks.length;
  const done = tasks.filter(t => t.completed).length;
  completedTasks.textContent = done;
  progress.textContent = tasks.length
    ? Math.round((done / tasks.length) * 100) + "%"
    : "0%";
}

renderTasks();
