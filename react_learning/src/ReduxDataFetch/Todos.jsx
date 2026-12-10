import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import getAllTodos  from './TodoActions'

const Todos = () => {

    
    const { isLoading, todos, error } = useSelector((state) => state.todos);

    const dispatch = useDispatch();
    useEffect (() => {
        dispatch(getAllTodos())
    }, [])

  return (
    <>  
        <h3>Todo App</h3>
        {isLoading && <h3>Loading...</h3>}
        {error && <h3>{error.message}</h3>}
        <section>
            {todos && todos.map((todo)=> {
                return <article key={todo.id}>
                    <h4>{todo.id}</h4>
                    <h4>{todo.title}</h4>
                </article>
            })}
        </section>
    </>
  )
}

export default Todos;
