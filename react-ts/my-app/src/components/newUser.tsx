import React, {useState, MouseEvent, ChangeEvent} from 'react'

const newUser = () => {
    const[ userName, setUserName]= useState("");

    const hnadleUserNameChange = (e: ChangeEvent<HTMLInputElement>) => {
        setUserName(e.target.value)
    }

    const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
        console.log(userName)
    }

  return (
    <div>
      <h3>Create New User</h3>
      <input 
        type="text"
        placeholder="Enter user name"
        value={userName} 
        onChange={hnadleUserNameChange}  />

        <button onClick={handleClick}>Show Name</button>
        {/* <h4>{userName}</h4> */}
    </div>
  )
}

export default newUser
