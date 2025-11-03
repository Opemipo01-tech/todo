export class Project {
    constructor(name) {
        this.name = name;
        this.todos = [];
    }

    addTodos(todo) {
        this.todos.push(todo);
         console.log(`Todo "${todo.title}" added to project "${this.name}"`);
    }

    removeTodo(title) {
        this.todos = this.todos.filter((todo) => {
           return todo.title !== title
        });
    }
    getAllTodos(){
        return this.todos;
    }

} 