const addTodoBtn = document.getElementById("addTodoBtn")
const inputTag = document.getElementById("todoInput")
const todoListUl = document.getElementById("todoList")
const remaining = document.getElementById("remaining-count")
const clearCompletedBtn = document.getElementById("clearCompletedBtn");
let todoText; // This should be populated when the user clicks on Add button
let todos = [];
let todosString = localStorage.getItem("todos")
// If we have todos in the localStorage, we will read it
if (todosString) {
    todos = JSON.parse(todosString);
}



const populateTodos = () => {
    let string = ""; 
    for (const todo of todos) {
        string += `<li id="todo-${todo.id}" class="todo-item ${todo.isCompleted ? "completed" : ""}">
            <input type="checkbox" class="todo-checkbox" ${todo.isCompleted ? "checked" : ""} >
            <span class="todo-text">${todo.title}</span>
            <button class="delete-btn">×</button>
        </li>` 
    }
    todoListUl.innerHTML = string


    // Add the checkbox logic to populate todos
    const todoCheckboxes = document.querySelectorAll(".todo-checkbox")

    todoCheckboxes.forEach((element) => { //Runs for every checkbox
        element.addEventListener("click", (e) => {
            if (e.target.checked) { //e.target => it is the element that is triggered here if the checkbox that is clicked
                element.parentNode.classList.add("completed")
                console.log(todos)
                // Grab this todo from todos array and update the todos array to set this todo's isCompleted attribute as true
                todos = todos.map(todo => {
                    if ("todo-" + todo.id == element.parentNode.id) {
                        console.log(todo.id, element.parentNode.id)
                        return { ...todo, isCompleted: true }
                    }
                    else {
                        return todo
                    }
                })
                remaining.innerHTML = todos.filter((item)=> {return item.isCompleted!=true}).length;
                localStorage.setItem("todos", JSON.stringify(todos))
            }
            else {
                element.parentNode.classList.remove("completed")
                // Grab this todo from todos array and update the todos array to set this todos isCompleted attribute as false
                todos = todos.map(todo => {
                    if ("todo-" + todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: false }
                    }
                    else {
                        return todo
                    }
                })
                remaining.innerHTML = todos.filter((item)=> {return item.isCompleted!=true}).length;
                localStorage.setItem("todos", JSON.stringify(todos))
            }
        })
    })
    //Handle the clear completed button click
    clearCompletedBtn.addEventListener("click",()=>{
        todos = todos.filter((todo)=> todo.isCompleted == false)
        populateTodos();
        localStorage.setItem("todos",JSON.stringify(todos))
    })

  // Handle the delete buttons
    let deleteBtns = document.querySelectorAll(".delete-btn")

deleteBtns.forEach((element) => {
    element.addEventListener("click", (e) => {
        const confirmation = confirm("Do you want to delete ? ");

        if (confirmation) {
            todos = todos.filter((todo) => {
                return ("todo-" + todo.id) !== e.target.parentNode.id;
            });
        }

            localStorage.setItem("todos", JSON.stringify(todos));
            populateTodos();
        
        });
    });
}

addTodoBtn.addEventListener("click", () => {
    todoText = inputTag.value
    // check if the length of todo is greater than 3 
    if(todoText.trim().length<4){
        alert("You cannot add a todo that small!")
        return
    }
    inputTag.value = ""
    let todo = {
        id: "todo-" + Date.now(),
        title: todoText,
        isCompleted: false
    }
    todos.push(todo)
    localStorage.setItem("todos", JSON.stringify(todos))
    populateTodos()
})

populateTodos()

const starsContainer = document.getElementById('stars');
for (let i = 0; i < 120; i++) {
  const star = document.createElement('div');
  star.style.cssText = `
    position: fixed;
    width: ${Math.random() * 2.5 + 1}px;
    height: ${Math.random() * 2.5 + 1}px;
    background: white;
    border-radius: 50%;
    top: ${Math.random() * 100}vh;
    left: ${Math.random() * 100}vw;
    opacity: ${Math.random() * 0.6 + 0.2};
    animation: twinkle ${Math.random() * 3 + 2}s infinite alternate;
    z-index: 0;
  `;
  starsContainer.appendChild(star);
}
