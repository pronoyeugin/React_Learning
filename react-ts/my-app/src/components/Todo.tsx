import React from 'react'
import type {TodoProps } from '../types';



const Todo = (props: TodoProps) => {

    const {id, title} = props.todos;
    const DeleteTodo = (id: string) => {
       props.handleDeleteTodo(id);
    }

  return (
    <>
        <article className="todo">
            <h4>{id}</h4>
            <p>{title}</p>
            <button onClick={() => DeleteTodo(id)}>Delete</button>
        </article>
      
    </>
  )
}

export default Todo
