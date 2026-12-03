import {useState} from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Home from './Home';
import Contact from './Contact';
import Blogs from './Blogs';
import Error from './Error';
import Navbar from '../components/Navbar';
import Blog from './Blog';
import User from './User';
import AddBlog from './AddBlog';
import Protected from './Protected';

const Index = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <>
        <BrowserRouter>
             <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
            <Routes>
                <Route path="/home" element={<Home />}/>
                <Route path="/contact" element={<Contact />}/>
                <Route path="/blogs/:title" element={<Blog />}/>
                <Route path="/blogs" element={<Blogs />}/>
                <Route path="/*" element={<Error />}/>
                <Route path="/user" element={<User />}/>
                <Route path="/addblog" element={<Protected isLoggedIn={isLoggedIn}> <AddBlog /> </Protected>}/>
            </Routes>
        </BrowserRouter>

    </>
  )
}

export default Index;
