import React,{useContext} from 'react'
import { UserContext } from '../UseContextHook/UserContext';

const Componet_4 = () => {
  const {user, name} = useContext(UserContext);
  return (
    <>
        <h3>{user.id}</h3>
        <h3>{user.name}</h3>
        <h3>{name.title}</h3>
        <h3>{name.desc}</h3>
    </>
  )
}

export default Componet_4;
