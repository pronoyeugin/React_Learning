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


// 1. State
// 2. dispatch action
// 3. reducer
// 


//INCREMENT COUNTER

//DECREMENT COUNTER
