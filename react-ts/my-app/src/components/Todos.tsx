import React from 'react'
import Todo from './Todo';
import type { TodosProps } from '../types';


const Todos = (props: TodosProps) => {
    console.log(props.todos);
  return (
    <>
        <section>
            <h5>Todo App</h5>
            {props.todos.map(todo => 
                <Todo 
                    key={todo.id}
                    todos={todo}
                    handleDeleteTodo={props.handleDeleteTodo}
                />)}
        </section> 
    </>
  )
}

export default Todos;
