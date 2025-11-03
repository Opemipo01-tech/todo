import { renderTodoDetails } from "./displayTodoDetails";
import { ProjectManager } from "../modules/projectManager";

export function renderTodos(projectManager) {
    const todoList = document.querySelector("#todo-list");
    todoList.textContent = "";
    
    const currentProject = projectManager.getCurrentProject();
    if (!currentProject) return;
    
    currentProject.getAllTodos().forEach(todo => {
      
      const title = document.createElement("p");
      title.textContent = `Title:${todo.title}`;
      
      const dueDate = document.createElement("p");
      dueDate.textContent = `Due Date: ${todo.dueDate}`;

      const view = document.createElement("p");
      view.classList.add("view");
      view.textContent = "Click the card to view full details"
      view.style.display = "block";

      const delBtn = document.createElement("button");
      delBtn.classList.add("del-btn");
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", (event) => {
        event.stopPropagation(); 

           projectManager.getCurrentProject().removeTodo(todo.title);
          renderTodos(projectManager); 

              const detailsContainer = document.querySelector("#to-do-details-content");
              detailsContainer.textContent = "";
      });

      const todoCard = document.createElement("div");
      todoCard.classList.add("todo-card");
      

        todoCard.appendChild(title);
        todoCard.appendChild(dueDate);
        todoCard.appendChild(view);
        todoCard.appendChild(delBtn);

        todoCard.addEventListener("click", () => {
          renderTodoDetails(todo,projectManager);
        });

        todoList.appendChild(todoCard);
    });

}
const addTodo = document.querySelector("#addTodo");
const todoFormContainer = document.getElementById("todo-form-container");
addTodo.addEventListener("click", () => {
  todoFormContainer.style.display =
    todoFormContainer.style.display === "block" ? "none" : "block";

})