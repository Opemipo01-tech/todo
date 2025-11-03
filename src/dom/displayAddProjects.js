import { ProjectManager } from "../modules/projectManager";
import { renderTodos } from "./displayTodos";
import { renderTodoDetails } from "./displayTodoDetails";
import { renderProjects } from "./displayProjects";
import { Project } from "../modules/project";

export function setupAddProjectForm(projectManager) {
  const todoForm = document.querySelector("#project-form");

  todoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.querySelector("#project-name").value;

    const project = new Project(name);

    projectManager.addProject(project);

    todoForm.style.display = "none";
    

  renderProjects(projectManager);

  todoForm.reset();

  });
}