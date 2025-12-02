
# Todo App - Frontend Mentor Solution

![Design Preview](./src/assets/images/active-states-light.jpg)

<div align="center">

  <a href="https://fahatadam.github.io/week4-todo/"><strong>Live Demo</strong></a>
  <span> | </span>
  <a href="https://github.com/fahatadam/week4-todo.git"><strong>Github Repo</strong></a>

</div>

## About The Project

This project is a solution to the [Todo App challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/todo-app-Su1_KokOW). The goal was to build a fully functional classic Todo application that looks beautiful on both mobile and desktop devices.

Unlike a basic todo list, this application features a **complex state management system**, **data persistence**, and **drag-and-drop reordering**, all built with vanilla JavaScript without any external frameworks.

## Key Features

* **Create & Delete:** Users can add new todos and delete items.
* **State Management:** Mark items as complete or active.
* **Filtering:** Filter the list by "All", "Active", or "Completed".
* **Theme Toggle:** Switch between Light and Dark modes. The interface automatically saves your preference.
* **Drag & Drop:** Reorder todo items using a custom drag-and-drop implementation.
* **Data Persistence:** Uses `LocalStorage` to keep your list saved even after refreshing the browser.
* **Responsive Design:** Optimized layouts for Mobile (375px) and Desktop (1440px).
* **Dynamic Backgrounds:** The header image changes based on both the theme (Light/Dark) and the device screen size.

## Tech Stack

* **HTML5:** Semantic markup structure.
* **CSS3:** Custom properties (Variables) for theming and Flexbox for layout.
* **JavaScript (ES6+):** logic for DOM manipulation, state management, and event handling.

## How to Run Locally

1.  **Clone the repository**
    ```bash
    git clone https://github.com/fahatadam/week4-todo.git
    ```

2.  **Navigate to the project directory**
    ```bash
    cd week4-todo
    ```

3.  **Launch the App**
    * Simply open the `index.html` file in your preferred browser.
    * *Recommended:* Use the "Live Server" extension in VS Code for the best experience.

## 📂 Project Structure

```text
WEEK4-TODO/
├── src/
│   └── assets/
│       ├── icon/
│       │   ├── icon-check.svg
│       │   ├── icon-cross.svg
│       │   ├── icon-moon.svg
│       │   └── icon-sun.svg
│       └── images/
│           ├── bg-desktop-dark.jpg
│           ├── bg-desktop-light.jpg
│           ├── bg-mobile-dark.jpg
│           ├── bg-mobile-light.jpg
│           └── favicon-32x32.png
├── css/
│   └── style.css
├── js/
│   └── app.js
├── index.html
└── README.md
````

## 💡 Code Highlights

### Drag and Drop Logic

I implemented a custom algorithm to determine where a dragged item should be placed relative to other items in the list.

```javascript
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
```

### Theme Management via CSS Variables

Switching themes is handled efficiently by toggling a single class on the body, which reassigns CSS variables.

```css
:root {
  --bg-body: hsl(0, 0%, 98%); /* Light Mode Default */
}

body.dark-theme {
  --bg-body: hsl(235, 21%, 11%); /* Dark Mode Override */
}
```

## Author

**Fahad Adam**

  * GitHub: [@fahatadam](https://github.com/fahatadam)

*This README was generated with ❤️ by Fahad Adam*