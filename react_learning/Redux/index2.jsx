const { createStore, combineReducers} = require('redux');


//Products Constants
const GET_PRODUCTS = 'GET_PRODUCTS'
const ADD_PRODUCTS = 'ADD_PRODUCTS'

//Cards Constants
const GET_CART_ITEMS = 'GET_CART_ITEMS'
const ADD_CART_ITEMS = 'ADD_CART_ITEMS'

//productReducer
const initialProductState = {
    products: ["sugar", "salt"],
    numberOfProducts: 2,
}

//card Reducer
const initialCardState = {
    cartItems: ["flour"],
    numberOfCartItems: 1,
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

//card Actions
const getCardItems = () => {
    return{
        type: GET_CARD_ITEMS,
    }
}

const addCardItems = (cardItem) => {
    return{
        type: ADD_CARD_ITEMS,
        payload: cardItem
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



//card Reducer
const cardReducer = (state = initialCardState, action) => {
    switch(action.type){
        case GET_CART_ITEMS:
            return{
                ...state
            };
        case ADD_CART_ITEMS:
            return{
                ...state,
                cartItems: [...state.cartItems, action.payload],
                numberOfCartItems: state.numberOfCartItems + 1
            };
        default:
            return state;
    }
}

const rootReducer = combineReducers({
    productR:productReducer,
    cartR:cardReducer
})


//store
const store = createStore(rootReducer);
store.subscribe(() => {
    console.log(store.getState())
});

//Products 
store.dispatch(getProducts());
store.dispatch(addProducts("rice"));

//card
store.dispatch(getCardItems());
store.dispatch(addCardItems("milk"));
