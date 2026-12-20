import React from 'react'

// build in type -> string, number, boolean, void, null
// user defined types  -> object, array, enum, union, any, custom type

type UserProps = {
    user:{
      name:string;
      age:number;
      isRegistered:boolean;
      lang:string[];
    };
};

const User = ({ user }: UserProps) => {
  return (
    <>
      <h5>User Management</h5>
      <h2>Name: {user.name}</h2>
      <h3>Age: {user.age} Years Old</h3>
      {user.isRegistered ? <p>Registered User</p> : <p>Not Register User </p>}
      <p>Speaks:
        {user.lang.map((language, index) => {
          return  <span key={index}> {language} </span>
        })} 
      </p>
    </>
  )
}

export default User;
