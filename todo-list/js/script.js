// =========================================
// État de l'application & localStorage
// =========================================
const STORAGE_KEY = "tp_web_todo_tasks";
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let currentFilter = "all";

const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoError = document.getElementById("todo-error");
const todoList = document.getElementById("todo-list");
const tasksCounter = document.getElementById("tasks-counter");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearCompletedBtn = document.getElementById("clear-completed");

function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function updateCounter() {
    const remaining = tasks.filter((t) => !t.completed).length;
    tasksCounter.textContent =
        remaining <= 1 ? `${remaining} tâche restante` : `${remaining} tâches restantes`;
}

function renderTasks() {
    todoList.innerHTML = "";

    const filteredTasks = tasks.filter((task) => {
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    if (filteredTasks.length === 0) {
        const emptyMsg = document.createElement("li");
        emptyMsg.className = "todo-item";
        emptyMsg.textContent = "Aucune tâche à afficher pour le moment.";
        todoList.appendChild(emptyMsg);
    } else {
        filteredTasks.forEach((task) => {
            const li = document.createElement("li");
            li.className = `todo-item${task.completed ? " completed" : ""}`;

            const leftDiv = document.createElement("div");
            leftDiv.className = "todo-left";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.className = "todo-checkbox";
            checkbox.checked = task.completed;
            checkbox.setAttribute("aria-label", `Marquer "${task.text}" comme terminée`);
            checkbox.addEventListener("change", () => toggleTask(task.id));

            const span = document.createElement("span");
            span.className = "todo-text";
            span.textContent = task.text;

            leftDiv.append(checkbox, span);

            const actionsDiv = document.createElement("div");
            actionsDiv.className = "todo-actions";

            const editBtn = document.createElement("button");
            editBtn.type = "button";
            editBtn.className = "btn-action btn-edit";
            editBtn.textContent = "Modifier";
            editBtn.addEventListener("click", () => editTask(task.id));

            const deleteBtn = document.createElement("button");
            deleteBtn.type = "button";
            deleteBtn.className = "btn-action btn-delete";
            deleteBtn.textContent = "Supprimer";
            deleteBtn.addEventListener("click", () => deleteTask(task.id));

            actionsDiv.append(editBtn, deleteBtn);
            li.append(leftDiv, actionsDiv);
            todoList.appendChild(li);
        });
    }

    updateCounter();
}

function addTask(text) {
    const cleanText = text.trim();
    if (!cleanText) {
        todoError.textContent = "Veuillez saisir une tâche avant d'ajouter.";
        return;
    }

    todoError.textContent = "";
    tasks.push({
        id: Date.now(),
        text: cleanText,
        completed: false
    });

    saveTasks();
    renderTasks();
    todoInput.value = "";
    todoInput.focus();
}

function toggleTask(id) {
    tasks = tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
    renderTasks();
}

function editTask(id) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    const newText = prompt("Modifier la tâche :", task.text);
    if (newText !== null && newText.trim() !== "") {
        task.text = newText.trim();
        saveTasks();
        renderTasks();
    }
}

function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    saveTasks();
    renderTasks();
}

todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTask(todoInput.value);
});

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});

clearCompletedBtn.addEventListener("click", () => {
    tasks = tasks.filter((task) => !task.completed);
    saveTasks();
    renderTasks();
});

// Affichage initial
renderTasks();