import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../Pages/Home'
import Error from '../Pages/Error'
import Navbar from '../Layouts/Navbar'
import BooksView from '../Features/Books/BooksView'
import AddBooks from '../Features/Books/AddBooks'
import EditBooks from '../Features/Books/EditBooks'


const Index = () => {
  return (
    <>
        <BrowserRouter>
            <Navbar />
             <h5>Redux ToolKit | Crud </h5>
             <main>
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='*' element={<Error />} />
                    <Route path='/show-books' element={<BooksView />} />
                    <Route path='/add-books' element={<AddBooks />} />
                    <Route path='/edit-books' element={<EditBooks />} />
                </Routes>
             </main>
        </BrowserRouter>
    </>
  )
}

export default Index
