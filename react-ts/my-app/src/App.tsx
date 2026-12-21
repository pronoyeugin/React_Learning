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
import Todos from './components/Todos';
import AddTodo from './components/AddTodo';
import type { TodoType } from './types';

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

const todosData = [
  {
    id: 501,
    title: "Todo Title 501"
  },
  {
    id: 502,
    title: "Todo Title 502"
  },
  {
    id: 503,
    title: "Todo Title 503"
  },
  {
    id: 504,
    title: "Todo Title 504"
  },
  {
    id: 505,
    title: "Todo Title 505"
  },
  {
    id: 506,
    title: "Todo Title 506"
  }

]

function App() {
  
  const [singleUsers, setsingleUsers] = useState<singleUsers>({} as singleUsers);
  const [todos, setTodos] = useState(todosData);

  const handleAddUser = () => {
    setsingleUsers({id:101, name: "Pronoy"})
  };

  const handleDeleteTodo = (id:string)=>{
    const filterTodos = todos.filter((todo) => todo.id !== id);
      setTodos(filterTodos);
  };

  const handleAddNewTodo = (newTodo: TodoType ) => {
      setTodos(prevState => [...prevState, newTodo]);
  };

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

      <div className="component-section">
        <AddTodo handleAddNewTodo={handleAddNewTodo} />
        <Todos todos={todos} handleDeleteTodo={handleDeleteTodo}  />
      </div>
    </>
  )
}

export default App
