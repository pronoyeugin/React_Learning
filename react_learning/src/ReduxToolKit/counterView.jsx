import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement, reset, increaseByAmount } from './CounterSlice';


const CounterView = () => {
     const count = useSelector((state) => state.counterSlice.count); 
    const dispatch = useDispatch();
  return (
    <>
        <h5>Rudux Toolkit | Counter App</h5>
        <h2>Count: {count} </h2>
        <button onClick={() => {dispatch(increment())}}>+</button>
        <button onClick={() => {dispatch(decrement())}}>-</button>
        <button onClick={() => {dispatch(reset())}}>Reset</button>
        <button onClick={() => {dispatch(increaseByAmount(5))}}>5+</button>
    </>
  )
}

export default CounterView;
