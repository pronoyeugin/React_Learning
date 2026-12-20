import React from 'react';
import './App.css'
import User from "./components/User"



const user1 ={
    name:"Pronoy Eugin Khalko",
    age:28,
    isRegistered:true,
    lang:["Bangla", "English"]
}
const user2 ={
    nname:"John Doe",
    age:40,
    isRegistered:false,
    lang:["English"]
}


function App() {
  
  return (
    <>
      <div className="component-section">
        <h5>React TypeScript</h5>
      </div>
    
      <div className="component-section">
        <User user={user1} />
        <User user={user2} />
      </div>
      
    </>
  )
}

export default App
