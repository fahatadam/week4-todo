document.addEventListener('DOMContentLoaded', () => {
    // Select DOM elements
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');
    const itemsLeftSpan = document.getElementById('items-left');
    const clearCompletedBtn = document.getElementById('clear-completed');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const body = document.body;

    // --- THEME HANDLING ---
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        themeIcon.src = "./src/assets/icon/icon-sun.svg";
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        const isDark = body.classList.contains('dark-theme');
        themeIcon.src = isDark ? "./src/assets/icon/icon-sun.svg" : "./src/assets/icon/icon-moon.svg";
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });

    //  RENDER LOGIC 
    function renderTodos(filter = 'all') {
        todoList.innerHTML = '';
        let activeCount = 0;

        todos.forEach((todo, index) => {
            // Count active items
            if (!todo.completed) activeCount++;

            // Filter view
            if (filter === 'active' && todo.completed) return;
            if (filter === 'completed' && !todo.completed) return;

            // Create List Item
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            li.draggable = true; 
            li.dataset.index = index; 

            li.innerHTML = `
                <div class="check-circle"></div>
                <span class="todo-text">${todo.text}</span>
                <button class="delete-btn">
                    <img src="./images/icon-cross.svg" alt="delete">
                </button>
            `;
            
            // Add Drag Events
            addDragEvents(li);
            
            todoList.appendChild(li);
        });

        itemsLeftSpan.innerText = `${activeCount} items left`;
    }

     // DRAG AND DROP LOGIC 
    function addDragEvents(item) {
        item.addEventListener('dragstart', () => {
            item.classList.add('dragging');
        });

        item.addEventListener('dragend', () => {
            item.classList.remove('dragging');
            updateTodosOrder();
        });
    }

    todoList.addEventListener('dragover', (e) => {
        e.preventDefault();
        const afterElement = getDragAfterElement(todoList, e.clientY);
        const draggable = document.querySelector('.dragging');
        if (afterElement == null) {
            todoList.appendChild(draggable);
        } else {
            todoList.insertBefore(draggable, afterElement);
        }
    });

       // Helper to find position
    function getDragAfterElement(container, y) {
        const draggableElements = [...container.querySelectorAll('.todo-item:not(.dragging)')];

        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }

    // Sync DOM order to Data Array
    function updateTodosOrder() {
        const newOrderIndices = [...todoList.children].map(li => parseInt(li.dataset.index));
        const newTodos = newOrderIndices.map(index => todos[index]);
        todos = newTodos;
        saveToLocalStorage();
        renderTodos(getCurrentFilter());
    }

    renderTodos();
 });