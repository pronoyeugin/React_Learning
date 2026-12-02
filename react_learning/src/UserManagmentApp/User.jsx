import React, { useContext } from 'react'
import { UsersContextApi } from './UseContextHook/UserContextApi'


const User = ({user}) => {
    const {deleteUser} = useContext (UsersContextApi);

    const {id, username} = user;

    function handleDelete(id) {
        deleteUser(id);
    }

    return (
        <>
            <article style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
                <h2>{id}</h2>
                <h2>{username}</h2>
                <button onClick={() => {handleDelete(id)}}>Delete</button>
            </article>

        </>
    )
}

export default User;
