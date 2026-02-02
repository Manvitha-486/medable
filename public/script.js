const todoList = document.getElementById('todo-list');
const form = document.getElementById('todo-form');
const input = document.getElementById('task-input');

const API_URL = '/api/todos';

async function fetchTodos() {
  const res = await fetch(API_URL);
  const todos = await res.json();

  todoList.innerHTML = '';

  todos.forEach(todo => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="${todo.done ? 'done' : ''}">${todo.task}</span>
      <button onclick="deleteTodo(${todo.id})">❌</button>
    `;
    todoList.appendChild(li);
  });
}

async function addTodo(task) {
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ task, done: false })
  });
  input.value = '';
  fetchTodos();
}

async function deleteTodo(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  fetchTodos();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const task = input.value.trim();
  if (task) addTodo(task);
});

// Initial load
fetchTodos();
