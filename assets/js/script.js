document.addEventListener('DOMContentLoaded', () => {
    // Selectors
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.querySelector('.task-input');
    const todoList = document.getElementById('todo-list');
    const taskCountSpan = document.getElementById('task-count');
    const emptyState = document.getElementById('empty-state');
    const dateDisplay = document.getElementById('date-display');

    // State
    let todos = JSON.parse(localStorage.getItem('myTodos')) || [];

    // Initialize
    init();

    function init() {
        renderDate();
        renderTodos();
    }

    // Event Listeners
    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        addTodo();
    });

    // Functions
    function renderDate() {
        const options = { weekday: 'long', month: 'long', day: 'numeric' };
        const today = new Date();
        dateDisplay.textContent = today.toLocaleDateString('en-US', options);
    }

    function addTodo() {
        const taskText = todoInput.value.trim();
        if (taskText === '') return;

        const newTodo = {
            id: Date.now(),
            text: taskText,
            completed: false
        };

        todos.push(newTodo);
        saveAndRender();
        todoInput.value = '';
    }

    function toggleComplete(id) {
        todos = todos.map(todo => {
            if (todo.id === id) {
                return { ...todo, completed: !todo.completed };
            }
            return todo;
        });
        saveAndRender();
    }

    function deleteTodo(id) {
        // Add exit animation
        const itemToRemove = document.getElementById(id);
        if(itemToRemove) {
            itemToRemove.classList.add('delete-animation');
            itemToRemove.addEventListener('animationend', () => {
                todos = todos.filter(todo => todo.id !== id);
                saveAndRender();
            });
        } else {
             // Fallback if DOM element missing
             todos = todos.filter(todo => todo.id !== id);
             saveAndRender();
        }
    }

    function saveAndRender() {
        localStorage.setItem('myTodos', JSON.stringify(todos));
        renderTodos();
    }

    function renderTodos() {
        // Clear list (except for animation items if we handled it differently, but re-render is safer for state sync)
        // Ideally with a framework we'd diff, but for vanilla we'll rebuild
        todoList.innerHTML = '';

        if (todos.length === 0) {
            emptyState.style.display = 'block';
        } else {
            emptyState.style.display = 'none';
            
            // Sort: Incomplete first, then completed
            const sortedTodos = [...todos].sort((a, b) => a.completed - b.completed);

            sortedTodos.forEach(todo => {
                const li = document.createElement('li');
                li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
                li.id = todo.id;
                
                li.innerHTML = `
                    <button class="action-btn check-btn" aria-label="Toggle Complete">
                        <i class="fa-${todo.completed ? 'solid' : 'regular'} fa-circle-check"></i>
                    </button>
                    <span class="todo-content">${todo.text}</span>
                    <button class="action-btn delete-btn" aria-label="Delete Task">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                `;

                // Add event listeners locally to avoid delegation issues with complex distinct actions
                const checkBtn = li.querySelector('.check-btn');
                checkBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    toggleComplete(todo.id);
                });

                const deleteBtn = li.querySelector('.delete-btn');
                deleteBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    deleteTodo(todo.id);
                });

                // Row click toggles completion too for better UX
                li.addEventListener('click', () => {
                    toggleComplete(todo.id);
                });

                todoList.appendChild(li);
            });
        }
        
        // Update Stats
        const remaining = todos.filter(t => !t.completed).length;
        taskCountSpan.textContent = remaining;
    }
});
