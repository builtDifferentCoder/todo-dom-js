const todos = ["Walk the dog", "Water the plants", "Sand the chairs"];

const todoInput = document.getElementById("todo-input");
const addTodoBtn = document.getElementById("add-todo");
const todoList = document.getElementById("todo-list");

todos.forEach((todo) => todoList.append(renderTodoInReadMode(todo)));

addTodoBtn.disabled = todoInput.value.length < 3;

todoInput.addEventListener("input", () => {
  addTodoBtn.disabled = todoInput.value.length < 3;
});

todoInput.addEventListener("keydown", ({ key }) => {
  if (key === "Enter" && todoInput.value.length >= 3) {
    addTodo();
  }
});

addTodoBtn.addEventListener("click", () => addTodo());

function renderTodoInReadMode(todo) {
  const newTodo = document.createElement("li");
  const newTodoSpan = document.createElement("span");
  const newTodoBtn = document.createElement("button");

  newTodoSpan.textContent = todo;
  newTodoBtn.textContent = "Done";

  newTodoSpan.addEventListener("dblclick", () => {
    const index = todos.indexOf(todo);
    if (index === -1) return;
    todoList.replaceChild(renderTodoInEditMode(todo), todoList.children[index]);
  });

  newTodoBtn.addEventListener("click", () => {
    const index = todos.indexOf(todo);
    if (index === -1) return;
    removeTodo(index);
  });

  newTodo.append(newTodoSpan, newTodoBtn);
  return newTodo;
}

function renderTodoInEditMode(todo) {
  const li = document.createElement("li");
  const input = document.createElement("input");
  input.value = todo;
  input.type = "text";

  const saveBtn = document.createElement("button");
  saveBtn.textContent = "Save";
  saveBtn.addEventListener("click", () => {
    const index = todos.indexOf(todo);
    if (index === -1) return;
    updateTodo(index, input.value);
  });

  const cancelBtn = document.createElement("button");
  cancelBtn.textContent = "Cancel";
  cancelBtn.addEventListener("click", () => {
    const index = todos.indexOf(todo);
    if (index === -1) return;
    todoList.replaceChild(renderTodoInReadMode(todo), todoList.children[index]);
  });

  li.append(input, saveBtn, cancelBtn);
  input.focus();
  return li;
}

function updateTodo(index, description) {
  if (index < 0 || index >= todos.length) return;
  todos[index] = description;
  const todo = renderTodoInReadMode(description);
  todoList.replaceChild(todo, todoList.children[index]);
}

function removeTodo(index) {
  if (index < 0 || index >= todos.length) return;
  todos.splice(index, 1);

  todoList.removeChild(todoList.children[index]);
}

function addTodo() {
  const description = todoInput.value.trim();
  if (description.length < 3) return;
  todos.push(description);
  const todo = renderTodoInReadMode(description);
  todoList.append(todo);
  todoInput.value = "";
  addTodoBtn.disabled = true;
}
