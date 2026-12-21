import React,{useState} from 'react';
import './App.css'
import User from "./components/User"
import UserDemo from './components/UserDemo';
import DataFetch from './components/DataFetch';
import Button from './components/Button';
import Post from './components/Post';
import ButtonStyle from './components/ButtonStyle';
import NewUser from './components/newUser';
import UserForm from './components/UserForm';
import Counter from './components/Counter';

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

const users = [
  {
    id: 101,
    name: "Pronoy Eugin",
    email:"pronoyeugin@gamil.com",
    age: 28
  },
  {
    id: 101,
    name: "Alex Smith",
    email:"alexsmith@gamil.com",
    age: 35
  }
]

const BtnStyle = {
  backgroundColor: "green",
   padding: "0.5rem"
}

type singleUsers = {
  id: number,
  name: string,
}

function App() {
  
  const [singleUsers, setsingleUsers] = useState<singleUsers>({} as singleUsers);
  const handleAddUser = () => {
    setsingleUsers({id:101, name: "Pronoy"})
  }

  return (
    <>
      <div className="component-section">
        <h5>React TypeScript</h5>
      </div>
    
      <div className="component-section">
        <User user={user1} />
        <User user={user2} />
      </div>

      <div className="component-section">
        <UserDemo users={users} />
      </div>

      <div className="component-section">
        <DataFetch status="success" />
      </div>

      <div className="component-section">
        <h3>Children Props</h3>
        <Button>click me</Button>
        <Post />
      </div>

      <div className="component-section">
        <ButtonStyle BtnStyle={BtnStyle}/>
      </div>

      <div className="component-section">
          <button onClick={handleAddUser}>Add User</button>
          <p>{singleUsers.name}</p>
      </div>

      <div className="component-section">
        <NewUser />
      </div>

      <div className="component-section">
          <UserForm />
      </div>

       <div className="component-section">
         <Counter />
       </div>
    </>
  )
}

export default App
