// ===============================
// Seleção de elementos do DOM
// ===============================
const input = document.getElementById("taskInput");
const addButton = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll("[data-filter]");

// ===============================
// Estado da aplicação
// ===============================
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ===============================
// Salvar no localStorage
// ===============================
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ===============================
// Renderizar tarefas na tela
// ===============================
function renderTasks(filter = "all") {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {

    // Lógica do filtro
    if (
      (filter === "pending" && task.done) ||
      (filter === "done" && !task.done)
    ) return;

    // Criar elementos
    const li = document.createElement("li");
    li.className = task.done ? "done" : "";

    const span = document.createElement("span");
    span.textContent = task.text;

    // Botão concluir
    const doneBtn = document.createElement("button");
    doneBtn.textContent = "✔";
    doneBtn.onclick = () => toggleTask(index);

    // Botão editar
    const editBtn = document.createElement("button");
    editBtn.textContent = "✏";
    editBtn.onclick = () => editTask(index);

    // Botão excluir
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.onclick = () => deleteTask(index);

    // Montar o LI
    li.appendChild(span);
    li.appendChild(doneBtn);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });
}

// ===============================
// Adicionar tarefa (botão)
// ===============================
addButton.addEventListener("click", () => {
  if (input.value.trim() === "") return;

  tasks.push({
    text: input.value,
    done: false
  });

  input.value = "";
  saveTasks();
  renderTasks();
});

// ===============================
// Atalho ENTER
// ===============================
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addButton.click();
  }
});

// ===============================
// Marcar como concluída
// ===============================
function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  saveTasks();
  renderTasks();
}

// ===============================
// Editar tarefa
// ===============================
function editTask(index) {
  const newText = prompt("Editar tarefa:", tasks[index].text);
  if (newText) {
    tasks[index].text = newText;
    saveTasks();
    renderTasks();
  }
}

// ===============================
// Excluir tarefa
// ===============================
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

// ===============================
// Filtros
// ===============================
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    renderTasks(button.dataset.filter);
  });
});

// ===============================
// Inicializar aplicação
// ===============================
renderTasks();
