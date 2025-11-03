import "./style.css"

import { Todo } from "./modules/todo.js";
import { Project } from "./modules/project.js";
import { ProjectManager } from "./modules/projectManager.js";
import { renderProjects } from "./dom/displayProjects.js";
import { renderTodos } from "./dom/displayTodos.js";
import { renderTodoDetails } from "./dom/displayTodoDetails.js";
import { setupAddTodoForm } from "./dom/displayAddTodo.js";
import { setupAddProjectForm } from "./dom/displayAddProjects.js";


const projectManager = new ProjectManager();

// create dummy todos

if (projectManager.projects.length === 0) {
    const todo1 = new Todo("JavaScript Project", "Finish UI", "31 Oct 2025", "High", false);
    const project1 = new Project("School");

    project1.addTodos(todo1);
    projectManager.addProject(project1);
}

// 4. TEST UI: show projects in sidebar
renderProjects(projectManager);
renderTodos(projectManager);
setupAddTodoForm(projectManager);
setupAddProjectForm(projectManager)


