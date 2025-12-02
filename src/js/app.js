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

 });