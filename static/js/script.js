// ---------- ELEMENTS ----------
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// ---------- LOAD TASKS ON PAGE LOAD ----------
async function loadTasks() {
    const response = await fetch("/api/tasks");
    const tasks = await response.json();
    taskList.innerHTML = "";
    tasks.forEach(task => renderTask(task));
}

// ---------- RENDER ONE TASK ----------
function renderTask(task) {
    const li = document.createElement("li");
    li.className = "task-item";
    if (task.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = task.title;
    span.addEventListener("click", () => toggleTask(task.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

// ---------- ADD TASK ----------
async function addTask() {
    const title = taskInput.value.trim();
    if (!title) return;

    const response = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
    });

    if (response.ok) {
        const newTask = await response.json();
        renderTask(newTask);
        taskInput.value = "";
        taskInput.focus();
    }
}

// ---------- TOGGLE COMPLETE ----------
async function toggleTask(id) {
    const response = await fetch(`/api/tasks/${id}`, { method: "PUT" });
    if (response.ok) {
        const updated = await response.json();
        // Find and update the DOM
        const items = document.querySelectorAll(".task-item");
        items.forEach(item => {
            const span = item.querySelector("span");
            if (item.querySelector(".delete-btn") && span) {
                // simple approach: reload
            }
        });
        loadTasks(); // easiest: reload all
    }
}

// ---------- DELETE TASK ----------
async function deleteTask(id) {
    const response = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    if (response.ok) {
        loadTasks();
    }
}

// ---------- EVENT LISTENERS ----------
addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask();
});

// ---------- INITIAL LOAD ----------
loadTasks();