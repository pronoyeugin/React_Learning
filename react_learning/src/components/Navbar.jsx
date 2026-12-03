import React from 'react'
import {NavLink} from "react-router-dom"

const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {
  return (
    <>
        <nav style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '10px' }}>
            <NavLink to="/home" className="navlink" >Home</NavLink>
            <NavLink to="/contact" className="navlink" >Contact</NavLink>
            <NavLink to="/blogs" className="navlink" >Blogs</NavLink>
            <NavLink to="/user" className="navlink" >User</NavLink>
            <NavLink to="/addblog" className="navlink" >AddBlog</NavLink>
            <div style={{ marginLeft: 'auto' }}> 
              {isLoggedIn ? (
                <button onClick={() => setIsLoggedIn(false)} style={{ padding: '5px 10px', cursor: 'pointer' }}>
                  Logout
                </button>
              ) : (
                <button onClick={() => setIsLoggedIn(true)} style={{ padding: '5px 10px', cursor: 'pointer' }}>
                  Login
                </button>
              )}
            </div>
        </nav>
    </>
  )
}

export default Navbar
