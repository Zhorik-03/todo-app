// === 1. Состояние приложения ===
let todos = [];

// === 2. Ссылки на DOM-элементы ===
const form = document.getElementById('todoForm');
const input = document.getElementById('todoInput');
const list = document.getElementById('todoList');
const emptyMessage = document.getElementById('emptyMessage');
const clearBtn = document.getElementById('clearAllBtn');

// === 3. Функция отрисовки ===
function render() {
  list.innerHTML = '';

  if (todos.length === 0) {
    emptyMessage.style.display = 'block';
    return;
  }
  emptyMessage.style.display = 'none';

  todos.forEach(function (todo) {
    const li = document.createElement('li');
    li.className = 'todo-item' + (todo.done ? ' done' : '');

    const span = document.createElement('span');
    span.textContent = todo.text;
    span.className = 'todo-text';
    span.addEventListener('click', function () {
      toggleTodo(todo.id);
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '✕';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', function () {
      deleteTodo(todo.id);
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

// === 4. Действия ===
function addTodo(text) {
  todos.push({
    id: Date.now(),
    text: text,
    done: false
  });
  render();
  saveTodos(); // <-- ДОБАВЛЕНО
}

function toggleTodo(id) {
  todos = todos.map(function (todo) {
    if (todo.id === id) {
      return { ...todo, done: !todo.done };
    }
    return todo;
  });
  render();
  saveTodos(); // <-- ДОБАВЛЕНО
}

function deleteTodo(id) {
  todos = todos.filter(function (todo) {
    return todo.id !== id;
  });
  render();
  saveTodos(); // <-- ДОБАВЛЕНО
}

function clearAllTodos() {
  todos = [];
  render();
  saveTodos();
}

// === 5. Обработчик отправки формы ===
form.addEventListener('submit', function (event) {
  event.preventDefault();
  const text = input.value.trim();
  if (text === '') return;
  addTodo(text);
  input.value = '';
  input.focus();
});

clearBtn.addEventListener('click', function () {
  if (todos.length === 0) return;
  if (!confirm('Удалить все задачи?')) return;
  clearAllTodos();
});

// === 6. Сохранение в localStorage ===
function saveTodos() {
  localStorage.setItem('my-todos', JSON.stringify(todos));
}

function loadTodos() {
  const saved = localStorage.getItem('my-todos');
  if (saved) {
    todos = JSON.parse(saved);
  }
}

// === 7. Загрузка данных и первая отрисовка ===
loadTodos(); // <-- ДОБАВЛЕНО: загружаем сохраненные задачи
render();