// To-do List program 

const inputTask = document.getElementById("input-task");
const addBtn = document.getElementById("add-btn");
const allBtn = document.getElementById("all-btn");
const activeBtn = document.getElementById("active-btn");
const completedBtn = document.getElementById("completed-btn");
const numOfItems = document.getElementById("number-of-items");
const clearBtn = document.getElementById("clear-btn");
const todoList = document.querySelector(".tasks");

let todos = [];
let currentFilter = "all";

function addTask() {
    if (inputTask.value.trim() === "") {
        inputTask.reportValidity();
        return;
    }
    const text = inputTask.value.trim();
    if(text !== ""){
            todos.push({
                id: Date.now(),
                text: text,
                completed: false
            })
            console.log(todos);
    }
    inputTask.value = "";
    render()

}

inputTask.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});

function render() {
    let filteredTodos;
    if(currentFilter === "all"){
        filteredTodos = todos;
    }
    else if(currentFilter === "active"){
        filteredTodos = todos.filter(todo => {
            return todo.completed === false;
        })
    }
    else if(currentFilter === "completed"){
        filteredTodos = todos.filter(todo => {
            return todo.completed === true;
        })
    }

    todoList.innerHTML = "";

    filteredTodos.forEach(todo => {
        const taskDiv = document.createElement("div");
        taskDiv.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        taskDiv.innerHTML = `
            <div class="todo-left">
                <input type="checkbox" data-id="${todo.id}" ${todo.completed ? 'checked' : ''}>
                <span class="todo-text">${todo.text}</span>
            </div>
            <button data-id="${todo.id}" class="del-btn">✕</button>
        `;
        todoList.appendChild(taskDiv);
    });

    const activeCount = todos.filter(todo => !todo.completed).length;
    numOfItems.textContent = `${activeCount} items left`;

    allBtn.classList.toggle("active", currentFilter === "all");
    activeBtn.classList.toggle("active", currentFilter === "active");
    completedBtn.classList.toggle("active", currentFilter === "completed");
}

todoList.addEventListener("click", (e) => {
    if(e.target.classList.contains("del-btn")){
        let delId = Number(e.target.dataset.id);
        todos = todos.filter(todo => {
            return todo.id !== delId;
        })
    }
    else if(e.target.type === "checkbox"){
        todos.forEach(todo => {
            if(todo.id === Number(e.target.dataset.id)){
                todo.completed = !todo.completed;
            }

        })
    }
    render()
    }
)

function showAll() {
    currentFilter = "all";
    render();
}

function showActive() {
    currentFilter = "active";
    render();
}

function showCompleted() {
    currentFilter = "completed";
    render();
}


function clearCompleted() {
    todos = todos.filter(todo => {
        return todo.completed === false;
    })
    render()
}



