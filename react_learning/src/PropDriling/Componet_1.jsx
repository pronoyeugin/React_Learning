import React, {useState} from 'react'
import Component_2 from './Componet_2';
import { UserContext } from '../UseContextHook/UserContext';

const Componet_1 = () => {

    const [user, setUser] = useState({
        id: 101,
        name: "Pronoy Eugin Khalko"
    });

    const [name, setName] = useState({
        title: "Web developer",
        desc: "This is Description"
    });


  return (
    <>
        <h5>Prop Driling | useContext Hook </h5>
        <UserContext.Provider value={{user, name}}>
          <Component_2  />
        </UserContext.Provider>

    </>
  )
}

export default Componet_1;
