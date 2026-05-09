// Simple in-memory Todo service
let todos = [];
let nextId = 1;

function getAllTodos() {
  return [...todos];
}

function getTodoById(id) {
  return todos.find(t => t.id === id) || null;
}

function createTodo(title) {
  if (!title || typeof title !== "string") throw new Error("Title is required");
  const todo = { id: nextId++, title, completed: false };
  todos.push(todo);
  return todo;
}

function updateTodo(id, updates) {
  const index = todos.findIndex(t => t.id === id);
  if (index === -1) throw new Error("Todo not found");
  todos[index] = { ...todos[index], ...updates };
  return todos[index];
}

function deleteTodo(id) {
  const index = todos.findIndex(t => t.id === id);
  if (index === -1) throw new Error("Todo not found");
  todos.splice(index, 1);
  return true;
}

function reset() { todos = []; nextId = 1; }

module.exports = { getAllTodos, getTodoById, createTodo, updateTodo, deleteTodo, reset };
