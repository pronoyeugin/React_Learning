const { default: axios } = require("axios");
const { createStore, applyMiddleware } = require("redux");
const { thunk } = require("redux-thunk");


//constants
const GET_TODOS_REQUEST = 'GET_TODOS_REQUEST';
const GET_TODOS_SUCCESS = 'GET_TODOS_SUCCESS';
const GET_TODOS_FAILURE = 'GET_TODOS_FAILURE';
const API_URL = "https://jsonplaceholder.typicode.com/todos";


//states
const initialTodosStates = {
    todos : [],
    isLoading: false,
    error: null
}

const getTodosRequest = () => {
    return {
        type: GET_TODOS_REQUEST,
    }
}

const getTodosSuccess = (todos) => {
    return {
        type: GET_TODOS_SUCCESS,
        payload: todos
    }
}

const getTodosFailed = (error) => {
    return {
        type: GET_TODOS_FAILURE,
        payload: error
    }
}

//Reducer
const todosReducer = (state = initialTodosStates, action ) => {
    switch(action.type){
        case GET_TODOS_REQUEST:
            return {
                ...state,
                isLoading: true
            }
        case  GET_TODOS_SUCCESS:
            return {
                ...state,
                isLoading: false,
                todos: action.payload
            }
        case  GET_TODOS_FAILURE:
            return {
                ...state,
                isLoading: false,
                error: action.payload
            }
        default:
            return state;
    }
}

// aysnc creator
const fatchData = () => {
    return (dispatch) =>{
        dispatch(getTodosRequest());
        axios.get(API_URL)
        .then(res => {
            const todos = res.data;
            const titles = todos.map(todo => todo.title);
            dispatch(getTodosSuccess(titles));
        })
        .catch(error => {
            const errorMessage = error.errorMessage;
            dispatch(getTodosFailed(errorMessage));
        })
    }
}


//store
const store = createStore(todosReducer, applyMiddleware(thunk));

store.subscribe (() =>{
    console.log(store.getState());
})

store.dispatch(fatchData());