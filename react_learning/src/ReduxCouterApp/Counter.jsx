import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { incrementCounter, decrementCounter, resetCounter } from '../services/actions/counterAction';

const Counter = () => {

    const count = useSelector((state) => state.count);
    const dispatch = useDispatch();

    const handleIncrement = () => {
      dispatch(incrementCounter());
    };
    const handleDecrement = () => {
      dispatch(decrementCounter());
    }
    const handleReset = () => {
      dispatch(resetCounter());
    }
 
  return (
    <>
       <h5>Redux Complete Counter App</h5>
       <h3>Count :{count}</h3>
       <button onClick={handleIncrement}>+</button>
       <button onClick={handleDecrement}>-</button>
       <button onClick={handleReset}>Reset</button>
    </>
  )
}

export default Counter;




// state - count: 0
// actions - increment, dicrement, reset
// reducers: increment -> count => count + 1
// reducers: decrement -> count => count - 1
// reset -> count => 0
// store 
// Providing store in react

// index.jsx -> App.jsx -> Counter.jsx