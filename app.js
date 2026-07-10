const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const taskPriority = document.getElementById("taskPriority");

const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");
const pendingEmpty = document.getElementById("pendingEmpty");
const completedEmpty = document.getElementById("completedEmpty");

const totalCount = document.getElementById("totalCount");
const pendingCount = document.getElementById("pendingCount");
const completedCount = document.getElementById("completedCount");
const progressCount = document.getElementById("progressCount");
const pendingBadge = document.getElementById("pendingBadge");
const completedBadge = document.getElementById("completedBadge");

let tasks = JSON.parse(localStorage.getItem("flowtask-tasks")) || [];

document.getElementById("todayDate").textContent = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long"
});

function saveTasks() {
    localStorage.setItem("flowtask-tasks", JSON.stringify(tasks));
}

function formatDateTime(value) {
    return new Date(value).toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = taskInput.value.trim();
    if (!name) return;

    tasks.unshift({
        id: Date.now(),
        name,
        dueDate: taskDate.value,
        dueTime: taskTime.value,
        priority: taskPriority.value,
        completed: false,
        addedAt: new Date().toISOString(),
        completedAt: null
    });

    saveTasks();
    renderTasks();

    taskForm.reset();
    taskPriority.value = "medium";
    taskInput.focus();
});

function toggleTask(id) {
    const task = tasks.find((item) => item.id === id);
    if (!task) return;

    task.completed = !task.completed;
    task.completedAt = task.completed ? new Date().toISOString() : null;

    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    saveTasks();
    renderTasks();
}

function createTaskCard(task) {
    const item = document.createElement("div");
    item.className = task.completed ? "task-item completed" : "task-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const content = document.createElement("div");
    content.className = "task-content";

    const name = document.createElement("span");
    name.className = "task-name";
    name.textContent = task.name;

    const meta = document.createElement("div");
    meta.className = "task-meta";

    const added = document.createElement("span");
    added.textContent = `Added: ${formatDateTime(task.addedAt)}`;
    meta.appendChild(added);

    if (task.dueDate) {
        const due = document.createElement("span");
        due.textContent = `Due: ${task.dueDate}${task.dueTime ? ` at ${task.dueTime}` : ""}`;
        meta.appendChild(due);
    }

    if (task.completedAt) {
        const completed = document.createElement("span");
        completed.textContent = `Completed: ${formatDateTime(task.completedAt)}`;
        meta.appendChild(completed);
    }

    const priority = document.createElement("span");
    priority.className = `priority priority-${task.priority}`;
    priority.textContent = task.priority;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.type = "button";
    deleteButton.textContent = "✕";
    deleteButton.setAttribute("aria-label", `Delete ${task.name}`);
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    content.append(name, meta);
    item.append(checkbox, content, priority, deleteButton);

    return item;
}

function updateStats() {
    const completed = tasks.filter((task) => task.completed).length;
    const pending = tasks.length - completed;
    const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

    totalCount.textContent = tasks.length;
    pendingCount.textContent = pending;
    completedCount.textContent = completed;
    progressCount.textContent = `${progress}%`;
    pendingBadge.textContent = pending;
    completedBadge.textContent = completed;
}

function renderTasks() {
    pendingList.innerHTML = "";
    completedList.innerHTML = "";

    const pendingTasks = tasks.filter((task) => !task.completed);
    const completedTasks = tasks.filter((task) => task.completed);

    pendingTasks.forEach((task) => pendingList.appendChild(createTaskCard(task)));
    completedTasks.forEach((task) => completedList.appendChild(createTaskCard(task)));

    pendingEmpty.style.display = pendingTasks.length ? "none" : "flex";
    completedEmpty.style.display = completedTasks.length ? "none" : "flex";

    updateStats();
}

renderTasks();
