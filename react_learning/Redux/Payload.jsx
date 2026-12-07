//state -- count:0
//action - increment, decrement, reset
// reduecer
//store - 

const { createStore } = require("redux");

// constants
const ADD_USER = 'ADD_USER'

const initialState = {
    users:["John Doe"],
    count: 1,
}

const  addUser = (user) => {
    return {
        type: ADD_USER,
        payload: user,
    }
}


const UserReducer = (state = initialState, action) => {
    switch (action.type){
        case ADD_USER :
            return{
                users:[...state.users, action.payload],
                count: state.count + 1, 
            };
        default:
            return state;
    }
}



//store 

const store = createStore(UserReducer);

store.subscribe(() => {
    console.log(store.getState());
})

store.dispatch(addUser("Pronoy"));
store.dispatch(addUser("Eugin"));