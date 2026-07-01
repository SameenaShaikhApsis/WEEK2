let todos = JSON.parse(localStorage.getItem('todos')) || [];

// DOM Elements
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

// Save to localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Render interface
function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        if (todo.completed) li.classList.add('completed');

        li.innerHTML = `
            <span class="todo-text" onclick="toggleComplete(${index})">${todo.text}</span>
            <div class="actions">
                <button class="edit-btn" onclick="editTodo(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteTodo(${index})">Delete</button>
            </div>
        `;
        todoList.appendChild(li);
    });
}

// Add Todo
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = todoInput.value.trim();
    if (!text) return;
    
    todos.push({ text, completed: false });
    todoInput.value = '';
    saveTodos();
    renderTodos();
});

// Toggle Complete
window.toggleComplete = (index) => {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
};

// Edit Todo
window.editTodo = (index) => {
    const newText = prompt('Update your task:', todos[index].text);
    if (newText !== null && newText.trim() !== '') {
        todos[index].text = newText.trim();
        saveTodos();
        renderTodos();
    }
};

// Delete Todo
window.deleteTodo = (index) => {
    todos.splice(index, 1);
    saveTodos();
    renderTodos();
};

// Initial invocation
renderTodos();