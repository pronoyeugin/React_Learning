import React, {useReducer} from 'react'
import { createContext } from "react";
import { initialState, reducer } from "../../Reducer/userReducer"; 

 export const UsersContextApi = createContext({});

 const UserProvider = ({children}) => {

    const [state, dispatch] = useReducer(reducer, initialState);

    const value = {users: state.users, 
        addUser: (newUser) => {
            dispatch({type: 'ADD_USER', payload: newUser});
        },
        deleteUser: (id) => {
            dispatch({ type: 'DELETE_USER', payload: id }); 
        }
    }

    return  <UsersContextApi.Provider value={value}>
        {children}
    </UsersContextApi.Provider>

}

export default UserProvider;