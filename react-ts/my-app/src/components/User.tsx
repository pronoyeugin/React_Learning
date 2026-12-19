import React from 'react'

//string, number, boolean, void, null

type UserProps = {
    name:string;
    age:number;
    isRegistered:boolean
};

const User = ({name, age, isRegistered}: UserProps) => {
  return (
    <>
      <h5>User Management</h5>
      <h2>Name: {name}</h2>
      <h3>Age: {age} Years Old</h3>
      {isRegistered ? <p>Registered User</p> : <p>Not Register User </p>}
    </>
  )
}

export default User;
