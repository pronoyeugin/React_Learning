const { createStore, applyMiddleware} = require('redux');
const logger = require('redux-logger').createLogger();


//Products Constants
const GET_PRODUCTS = 'GET_PRODUCTS'
const ADD_PRODUCTS = 'ADD_PRODUCTS'

//productReducer
const initialProductState = {
    products: ["sugar", "salt"],
    numberOfProducts: 2,
}


//product Actions
const getProducts = () => {
    return{
        type: GET_PRODUCTS,
    }
}

const addProducts = (product) => {
    return{
        type: ADD_PRODUCTS,
        payload: product
    }
}


//Product Reducer
const productReducer = (state = initialProductState, action) => {
    switch(action.type){
        case GET_PRODUCTS:
            return{
                ...state
            };
        case ADD_PRODUCTS:
            return{
                ...state,
                products: [...state.products, action.payload],
                numberOfProducts: state.numberOfProducts + 1
            };
        default:
            return state;

    }
}

//store
const store = createStore(productReducer, applyMiddleware(logger));
store.subscribe(() => {
    console.log(store.getState())
});

//Products 
store.dispatch(getProducts());
store.dispatch(addProducts("rice"));


