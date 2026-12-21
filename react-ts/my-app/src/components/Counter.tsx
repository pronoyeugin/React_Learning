import React, { useReducer } from 'react'


const initialState = {
    count: 0
}

type counterStateType = {
    count: number;
}

const INCREMENT = "INCREMENT"
const DECREMENT = "DECREMENT"
const RESET = "RESET"
const INCREMENTBYAMOUNT = "INCREMENTBYAMOUNT"


type IncrementActionType = {type: typeof INCREMENT}
type DecrementActionType = {type: typeof DECREMENT}
type ResetActionType = {type: typeof RESET}
type IncrementByAmountActionType = {type: typeof INCREMENTBYAMOUNT, payload:number}

type CounterActionType = IncrementActionType | DecrementActionType | ResetActionType | IncrementByAmountActionType;



const reducer = (state: counterStateType, action: CounterActionType) => {
    switch (action.type){
        case INCREMENT:
            return {count: state.count + 1}
        case DECREMENT:
            return {count: state.count - 1}
        case RESET:
            return {count: 0}
        case INCREMENTBYAMOUNT:
            return {count: state.count + action.payload}
        default:
            throw new Error();
    }
}


const Counter = () => {
    const [state, dispatch] = useReducer(reducer, initialState );



  return (
    <div>
        <h3>Count: {state.count}</h3>
        <button onClick={()=> {dispatch({type: INCREMENT})}}>+</button>
        <button onClick={()=> {dispatch({type: DECREMENT})}}>-</button>
        <button onClick={()=> {dispatch({type: INCREMENTBYAMOUNT,payload:5})}}>5+</button>
        <button onClick={()=> {dispatch({type: RESET})}}>Reset</button>
      
    </div>
  )
}

export default Counter
