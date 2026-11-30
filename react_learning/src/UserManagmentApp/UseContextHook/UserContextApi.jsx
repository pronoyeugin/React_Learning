import React, {useState} from 'react'
import { createContext } from "react";

 export const UsersContextApi = createContext({});

 const UserProvider = ({children}) => {

     const [users, setUsers] = useState ([
        {id: 1, username: "Pronoy Eugin"},
        {id: 2, username: "John Doe"}
    ])

    return <UsersContextApi.Provider value={{users, setUsers }}>
                {children}
            </UsersContextApi.Provider>

}

export default UserProvider;