interface ITodoItem {
    id: number
    task: string
    completed: boolean
    dueDate: Date
}

class TodoList{
    private todos: ITodoItem[] = []
    private nextId: number = 1;

    addTodo (task: string, dueDate: Date): void {
        const newTodo: ITodoItem = {
            id: this.nextId++,
            task: task,
            completed: false,
            dueDate: dueDate
        };
        this.todos.push(newTodo);
    }

    completeTodo(id: number): void {
        const todo = this.todos.find(todo => todo.id === id);
        if(todo) {
            todo.completed = true;
        }
    }

    removeTodo(id: number): void {
        this.todos = this.todos.filter(todo => todo.id !== id);
    }

    listTodos(): ITodoItem[] {
        return this.todos;

    }

    filterTodos(completed: boolean): ITodoItem[] {
        return this.todos.filter(todo => todo.completed === completed);
    }
    updateTodo(id: number, newTask: string): void {
        const todo = this.todos.find(todo => todo.id === id);
        if(todo) {
            todo.task = newTask;
        }
    }
    clearCompleted(): void{
        this.todos = this.todos.filter(todo => todo.completed === false);
    }
}

const myList = new TodoList();

myList.addTodo("Buy Garri", new Date ("2026-05-20"));
myList.addTodo("Study Typescript", new Date("2026-05-18"));
myList.addTodo("Exercise with buckets of water", new Date("2026-05-19"));

myList.completeTodo(1);

console.log("all todos:", myList.listTodos());
console.log("Completed:", myList.filterTodos(true));
console.log("Incomplete:", myList.filterTodos(false));

myList.updateTodo(2, "Study Typescript and React");
myList.removeTodo(3);
myList.clearCompleted();

console.log("Final list:", myList.listTodos());