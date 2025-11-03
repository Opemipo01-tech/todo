import { ProjectManager } from "../modules/projectManager";
import { renderTodos } from "./displayTodos";
import { renderTodoDetails } from "./displayTodoDetails";

export function setupAddTodoForm(projectManager) {
  const todoForm = document.querySelector("#todo-form");
  const formContainer = document.querySelector("#todo-form-container")

  todoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.querySelector("#title").value;
    const description = document.querySelector("#description").value;
    const dueDate = document.querySelector("#dueDate").value;
    const priority = document.querySelector("#priority").value;
    const completed = "false"

    const todoData = {
      title,
      description,
      dueDate,
      priority,
      completed
    };
 
    formContainer.style.display = "none";
    const activeProject = projectManager.getCurrentProject();

     projectManager.addTodoToProject(activeProject.name, todoData);

     renderTodos(projectManager);
     
      renderTodoDetails(todoData,projectManager);

      todoForm.reset();


  });
}