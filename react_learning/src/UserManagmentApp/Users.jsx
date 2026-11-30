import React,{useContext} from 'react'
import User from './User';
import {useContextCustom} from './UseContextHook/useContextCustom'

const Users = () => { 

  const {users} = useContextCustom();

    return (
        <>
            <section>
                {users.map(user =>
                    <User key={user.id}
                    user= {user}
                /> )}
            </section>
        
        </>
    )
}

export default Users;
