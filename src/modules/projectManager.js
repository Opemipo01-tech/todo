import {Project} from "./project.js"
import { Todo } from "./todo.js";
import { saveToLocalStorage, loadFromLocalStorage } from "./storage.js";


 export class ProjectManager {
  constructor() {
    this.projects = [];
    this.currentProject = null;

    this.loadStoredProject();
  }

  addProject(project) {
    this.projects.push(project);
    this.currentProject = project;

    saveToLocalStorage(this.projects);
  }

  removeProject(projectName) {
    this.projects = this.projects.filter((project) => project.name !== projectName);
    saveToLocalStorage(this.projects);
  }

  setCurrentProject(projectName) {
    this.currentProject = this.projects.find((project) => project.name === projectName);
  }

  getCurrentProject() {
    return this.currentProject;
  }

  getAllProjects() {
    return this.projects;
  }
  
    addTodoToProject(projectName,todoData) {
        const project = this.projects.find((project) => project.name === projectName);
        if(!project) return;

        const newTodo = new Todo(
            todoData.title,
            todoData.description,
            todoData.dueDate,
            todoData.priority,
            todoData.completed
        )

        project.todos.push(newTodo);
        saveToLocalStorage(this.projects);
    }

    loadStoredProject() {
          const savedProjects = localStorage.getItem("projects");

    if (savedProjects === null) {
        console.log("No data found in localStorage yet.");
        return;
    }

    const projectsArray = JSON.parse(savedProjects);

  
    this.projects = [];

    projectsArray.forEach((projectData) => {

        const project = new Project(projectData.name);

        projectData.todos.forEach((todoData) => {
            const todo = new Todo(
                todoData.title,
                todoData.description,
                todoData.dueDate,
                todoData.priority,
                todoData.completed
            );

            project.todos.push(todo);
        });

        this.projects.push(project);
    });

    this.currentProject = this.projects[0] || null;
    }
}
