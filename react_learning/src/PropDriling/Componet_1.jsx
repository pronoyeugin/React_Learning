import React, {useState} from 'react'
import Component_2 from './Componet_2';

const Componet_1 = () => {

    const [user, setUser] = useState({
        id: 101,
        name: "Pronoy Eugin Khalko"
    });


  return (
    <>
        <h5>Prop Driling</h5>
        <Component_2 user={user} />
    </>
  )
}

export default Componet_1;
