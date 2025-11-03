import { ProjectManager } from "../modules/projectManager";
import { saveToLocalStorage } from "../modules/storage";
import { renderTodos } from "./displayTodos";

export function renderTodoDetails(todo, projectManager) {
      const detailsContainer = document.querySelector("#to-do-details-content");
      detailsContainer.textContent = "";
       const detailsCard = document.createElement("div")
       detailsCard.classList.add("card");

       const title = document.createElement("h2");
       title.textContent = `${todo.title}`;
      const description = document.createElement("p")
       description.textContent = `Description: ${todo.description}`
       const dueDate = document.createElement("p");
       dueDate.textContent = `Due Date: ${todo.dueDate}`;
      const priority = document.createElement("p");
      priority.textContent = `Priority: ${ todo.priority }`;
      const completed = document.createElement("p");
      completed.textContent = `Completed: ${todo.completed}`;

      const editDetails = document.createElement("button");
      editDetails.classList.add("edit-details");
      editDetails.textContent = "Edit";

      editDetails.addEventListener("click", () => {
        detailsCard.textContent = "";

          // Create form-style inputs with the current values filled in
          const titleInput = document.createElement("input");
          titleInput.classList.add("edit-input");
          titleInput.value = todo.title;

          const descInput = document.createElement("textarea");
          descInput.classList.add("edit-input");
          descInput.value = todo.description;

          const dueInput = document.createElement("input");
          dueInput.classList.add("edit-input");
          dueInput.type = "date";
          dueInput.value = todo.dueDate;
           
          const completedInput = document.createElement("input");
          completedInput.classList.add("edit-input");
          completedInput.value = todo.completed;

            // Create save button
            const saveBtn = document.createElement("button");
            saveBtn.textContent = "Save";
            
            // adding into detailscard
            detailsCard.append(titleInput,descInput,dueInput,completedInput,saveBtn)

             // Saving changes when clicking save

             saveBtn.addEventListener("click", () => {
              
              todo.title = titleInput.value; 

              todo.description = descInput.value; 

              todo.dueDate = dueInput.value; 

              todo.completed = completedInput.value;
              saveToLocalStorage(projectManager.projects);

              renderTodos(projectManager);
              renderTodoDetails(todo,projectManager);
             })

      })


      detailsCard.appendChild(title);
      detailsCard.appendChild(description);
      detailsCard.appendChild(dueDate);
      detailsCard.appendChild(priority);
      detailsCard.appendChild(completed);
      detailsCard.appendChild(editDetails);

      detailsContainer.appendChild(detailsCard)
    }
