import { renderTodos } from "./displayTodos";

export function renderProjects(projectManager) {
    const sidebarProjects = document.querySelector("#project-list");
    sidebarProjects.textContent = "";

    projectManager.getAllProjects().forEach(project => {
       const projectDiv = document.createElement("div")
       projectDiv.classList.add("project-card");
       projectDiv.textContent = project.name;

       projectDiv.addEventListener("click", () => {
            projectManager.setCurrentProject(project.name);
            renderProjects(projectManager);
            renderTodos(projectManager);  
       });

       if (projectManager.currentProject?.name === project.name) {
    projectDiv.classList.add("active-project");
        }

       sidebarProjects.appendChild(projectDiv);

    });
}

const addProject = document.querySelector("#addProject");
const todoForm = document.querySelector("#project-form");
addProject.addEventListener("click", () => {
        todoForm.style.display =
    todoForm.style.display === "block" ? "none" : "block";
})