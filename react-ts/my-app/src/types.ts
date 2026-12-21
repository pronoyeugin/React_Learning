export type TodoType = {
    id: number;
    title: string;
};

export type TodosProps = {
    todos: TodoType[];
    handleDeleteTodo: Function;
};

export type TodoProps = {
   todos: TodoType;
   handleDeleteTodo:Function;
};

export type AddTodoProps = {
    handleAddNewTodo: Function;
};