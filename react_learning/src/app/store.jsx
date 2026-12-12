import { configureStore } from "@reduxjs/toolkit";

import counterSliceReducer from "../ReduxToolKit/CounterSlice";
import counterReducer from "../services/reducer/counterReducer";
import todosReducer from "../ReduxDataFetch/TodosReducer";
import postReducer from "../ReduxToolKitDataFetch/postSlice";

const store = configureStore({
  reducer: {
    counterSlice: counterSliceReducer, // RTK counter 
    postSlice: postReducer,           // RTK counter
    counter: counterReducer,           // old counter
    todos: todosReducer,               // old todos
  },
});

export default store;