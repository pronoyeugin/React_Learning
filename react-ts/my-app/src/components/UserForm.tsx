import React, { useState, ChangeEvent, FormEvent } from 'react'

const UserForm = () => {
    const [name, setName] = useState("");
     const [email, setEmail] = useState("");

    const handleNameChange = (event: ChangeEvent<HTMLInputElement>) => {
        setName(event.target.value);
    }

    const handleEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
        setEmail(event.target.value);
    }

     const hanldeFormSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const newUser = {name, email};
        console.log(newUser);
    }


  return (
    <div>
        <h2>Create User </h2>
        <form onSubmit={hanldeFormSubmit}>
            <div>
                <label htmlFor="name">Name:</label>
                <input
                    type="text"
                    id="name" value={name}
                    onChange={handleNameChange}
                    required
                />
            </div>
             <div>
                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    id="email" value={email}
                    onChange={handleEmailChange}
                    required
                />
            </div>

            <button type="submit">Create User</button>
        </form>
      
    </div>
  )
}

export default UserForm
