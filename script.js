// Store all tasks
let todos = [];
let currentFilter = 'all';

// Get HTML elements
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const taskCount = document.getElementById('taskCount');
const clearBtn = document.getElementById('clearBtn');
const filterBtns = document.querySelectorAll('.filter-btn');

// Load tasks when page opens
document.addEventListener('DOMContentLoaded', () => {
    loadTodos();
    renderTodos();
});

// Add event listeners
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});
clearBtn.addEventListener('click', clearCompleted);

// Filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentFilter = e.target.dataset.filter;
        renderTodos();
    });
});

// Click on todo items
todoList.addEventListener('click', (e) => {
    const todoItem = e.target.closest('.todo-item');
    const id = todoItem?.dataset.id;

    if (e.target.type === 'checkbox') {
        toggleTodo(id);
    } else if (e.target.classList.contains('delete-btn')) {
        deleteTodo(id);
    }
});

// ADD NEW TASK
function addTodo() {
    const text = todoInput.value.trim();
    if (text === '') {
        alert('Please enter a task!');
        return;
    }

    const todo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(todo);
    saveTodos();
    renderTodos();
    todoInput.value = '';
    todoInput.focus();
}

// TOGGLE TASK (check/uncheck)
function toggleTodo(id) {
    todos = todos.map(todo =>
        todo.id == id ? { ...todo, completed: !todo.completed } : todo
    );
    saveTodos();
    renderTodos();
}

// DELETE TASK
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id != id);
    saveTodos();
    renderTodos();
}

// CLEAR ALL COMPLETED TASKS
function clearCompleted() {
    todos = todos.filter(todo => !todo.completed);
    saveTodos();
    renderTodos();
}

// GET FILTERED TASKS
function getFilteredTodos() {
    switch (currentFilter) {
        case 'active':
            return todos.filter(todo => !todo.completed);
        case 'completed':
            return todos.filter(todo => todo.completed);
        default:
            return todos;
    }
}

// DISPLAY TASKS ON PAGE
function renderTodos() {
    const filtered = getFilteredTodos();
    todoList.innerHTML = '';

    filtered.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.dataset.id = todo.id;
        li.innerHTML = `
            <input type="checkbox" ${todo.completed ? 'checked' : ''}>
            <span class="todo-text">${todo.text}</span>
            <button class="delete-btn">Delete</button>
        `;
        todoList.appendChild(li);
    });

    updateStats();
}

// UPDATE TASK COUNT
function updateStats() {
    const activeTodos = todos.filter(t => !t.completed).length;
    taskCount.textContent = `${activeTodos} ${activeTodos === 1 ? 'task' : 'tasks'}`;
}

// SAVE TASKS TO BROWSER STORAGE
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// LOAD TASKS FROM BROWSER STORAGE
function loadTodos() {
    const saved = localStorage.getItem('todos');
    todos = saved ? JSON.parse(saved) : [];
}