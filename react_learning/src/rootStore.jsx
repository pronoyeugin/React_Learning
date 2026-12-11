import { createStore, applyMiddleware, combineReducers } from 'redux';
import { thunk } from 'redux-thunk';
import counterReducer from "./services/reducer/counterReducer";
import todosReducer from './ReduxDataFetch/TodosReducer';

const rootReducer = combineReducers({
  counter: counterReducer,
  todos: todosReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;




