import React, {useState} from 'react'
import { useSearchParams } from 'react-router-dom';

const User = () => {
    const[searchParams, setSearchParams] = useSearchParams();
    

    const [name, setName] = useState("");


    const handleSumit = (e) => {
        e.preventDefault();
        setSearchParams({name: name});
    }
    
    return (
        <>
            <h3>User Page</h3>
            <form onSubmit={handleSumit}>
                <label>Name:</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                <button type="submit">Find User</button>
            </form>
            
            {/* <p>User ID : {searchParams.get("id")}</p>
            <p>User Name : {searchParams.get("name")}</p>
            <p>User Age : {searchParams.get("age")}</p> */}
        </>
     )
}

export default User
