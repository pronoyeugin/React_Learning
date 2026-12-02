import React from 'react'
import {NavLink} from "react-router-dom"

const Navbar = () => {
  return (
    <>
        <nav>
            <NavLink to="/" className="navlink" >Home</NavLink>
            <NavLink to="/contact" className="navlink" >Contact</NavLink>
            <NavLink to="/blogs" className="navlink" >Blogs</NavLink>
        </nav>
    </>
  )
}

export default Navbar
