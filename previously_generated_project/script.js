const LOCAL_STORAGE_KEY = "colourful-todo-app-todos";

function loadTodos() {
  const todosJSON = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (todosJSON == null) return [];
  return JSON.parse(todosJSON);
}

function saveTodos(todos) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(todos));
}

// Structure of a todo item: { id: string, text: string, completed: boolean }
let todos = loadTodos();

function toggleComplete(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveTodos(todos);
    renderTodos();
  }
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  saveTodos(todos);
  renderTodos();
}

function renderTodos() {
  const todoListElement = document.getElementById("todo-list");
  todoListElement.innerHTML = ""; // Clear existing todos

  todos.forEach(todo => {
    const listItem = document.createElement("li");
    listItem.classList.add("todo-item");
    listItem.dataset.id = todo.id; // Add data-id for delegation
    if (todo.completed) {
      listItem.classList.add("completed");
    }

    const todoText = document.createElement("span");
    todoText.textContent = todo.text;
    listItem.appendChild(todoText);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-button");
    // The event listener for delete button is now handled by delegation on todoListElement
    listItem.appendChild(deleteButton);

    todoListElement.appendChild(listItem);
  });
}

const newTodoInput = document.getElementById("new-todo-input");
const addTodoButton = document.getElementById("add-todo-button");
const todoListElement = document.getElementById("todo-list"); // Get the todo list element for event delegation

function addTodo(text) {
  if (text.trim() === "") {
    return; // Don't add empty todos
  }

  const newTodo = {
    id: Date.now().toString(), // Unique ID
    text: text.trim(),
    completed: false,
  };

  todos.push(newTodo);
  saveTodos(todos);
  renderTodos();
  newTodoInput.value = ""; // Clear the input field
}

addTodoButton.addEventListener("click", () => {
  addTodo(newTodoInput.value);
});

newTodoInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    addTodo(newTodoInput.value);
  }
});

// Event listener for todo list to delegate clicks for marking items complete and deleting items
todoListElement.addEventListener("click", (event) => {
  const clickedItem = event.target.closest(".todo-item");
  if (clickedItem) {
    const id = clickedItem.dataset.id;
    if (event.target.classList.contains("delete-button")) {
      deleteTodo(id);
    } else {
      toggleComplete(id);
    }
  }
});

// Initial render of todos when the page loads
document.addEventListener("DOMContentLoaded", renderTodos);