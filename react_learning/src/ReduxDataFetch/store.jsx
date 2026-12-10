import { applyMiddleware, createStore } from "redux";
import todosReducer from "./TodosReducer";
import { thunk } from "redux-thunk";


const store2 = createStore(todosReducer, applyMiddleware(thunk));


export default store2;
