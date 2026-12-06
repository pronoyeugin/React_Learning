// defining constants for action types
const INCREMENT = 'INCREMENT';
const DECREMENT = 'DECREMENT';
const ADD_USER = 'ADD_USER';

//state
const initialCounterState = {
    count : 0,
   
}

const initialUserState = {
   users: [{
        name: "John Doe",
   }]
};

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

const addUser = () => {
    return {
        type: 'ADD_USER',
        payload: {
            name: 'Pronoy Eugin'
        }
    };
};


// 1. State
// 2. dispatch action
// 3. reducer
// 4. store


//INCREMENT COUNTER

//DECREMENT COUNTER
