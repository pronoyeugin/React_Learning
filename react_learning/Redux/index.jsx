const { createStore } = require('redux');

// defining constants for action types
const INCREMENT = 'INCREMENT';
const DECREMENT = 'DECREMENT';
// const ADD_USER = 'ADD_USER';

//state
const initialCounterState = {
    count : 0,
    users: ''
   
}

// const initialUserState = {
//    users: [{
//         name: "John Doe",
//    }]
// };

//action-object-type,payload
const incrementCounter = () => {
    return {
        type: 'INCREMENT',
    };
};

const decrementCounter = () => {
    return {
        type: 'DECREMENT',
    };
};

// const addUser = () => {
//     return {
//         type: 'ADD_USER',
//         payload: {
//             name: 'Pronoy Eugin'
//         }
//     };
// };

// create reduer function for counter
const counterReducer = (state = initialCounterState, action) => {
    switch(action.type) {
        case INCREMENT:
            return {
                ...state,
                count: state.count + 1
            }
        case DECREMENT:
            return {
                ...state,
                count: state.count - 1
            }
        default:
            return state;
    }
}

// create store
const store = createStore(counterReducer);
store.subscribe(() => 
    console.log(store.getState())
);

// dispatch action
store.dispatch(incrementCounter());
store.dispatch(decrementCounter());



// 1. State
// 2. dispatch action
// 3. reducer
// 4. store - getState(), dispatch(), subscribe()


//INCREMENT COUNTER

//DECREMENT COUNTER

