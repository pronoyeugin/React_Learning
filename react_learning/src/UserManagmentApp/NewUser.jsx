import React,{useContext, useState} from 'react'
import {useContextCustom} from './UseContextHook/useContextCustom'


const NewUser = () => {
    const {setUsers} = useContextCustom();
    const [username, setUserName] = useState("");



    const handleChange =(e) => {
        setUserName(e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const newUser = {id: new Date().getTime().toString(),  username:username};
        setUsers(prevUsers => [...prevUsers, newUser ])
        setUserName("");
    }


    return (
        <>  
            <h4>User Registration</h4>
            <form onSubmit={handleSubmit}>
                
                    <label htmlFor="username">Name:</label>
                    <input  
                        type="text"
                        id="username"
                        name="username"
                        value={username} 
                        onChange={handleChange}
                        required
                    />
             
                    <button type="submit">Add User</button>
            </form>
        
        </>
    )
}

export default NewUser;
