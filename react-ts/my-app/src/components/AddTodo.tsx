import React, { useState, type ChangeEvent, type FormEvent } from 'react';
import type {AddTodoProps} from '../types';



const AddTodo = (props: AddTodoProps) => {
    const [title, setTitle] = useState("");
    const handleChange = (event:ChangeEvent<HTMLInputElement>) => {
        setTitle(event.target.value);
    };
    const handleSubmit = (event:FormEvent <HTMLFormElement>) => {
        event.preventDefault();
        const newTodo = {id: new Date().getTime().toString(), title };
        props.handleAddNewTodo(newTodo);
        setTitle("");
    };
  return (
    <>
      <form onSubmit={handleSubmit}>
        <div>
            <label htmlFor="title">Todo Title: </label>
            <input
                type="text"
                id="title"
                value={title} 
                onChange={handleChange}
                required autoFocus
            />
        </div>
        <button type="submit">Add Todo</button>
      </form>
    </>
  )
}

export default AddTodo;

