import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { deleteBook } from './BookSlice';
import {Link} from 'react-router-dom';


const BooksView = () => {

    const books = useSelector((state) => state.bookReducer.books);
    const dispatch = useDispatch();
    const handleDeleteBook = (id) => {
        dispatch(deleteBook(id));
    }
  return (
    <>
      <table>
        <thead>
            <tr>
                {/* <th>Id</th> */}
                <th>Title</th>
                <th>Author</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            {books && books.map((book)=>{
                const { id, title, author } = book;
                console.log(book)
                return (
                <tr key={id}>
                    {/* <td>{id}</td> */}
                    <td>{title}</td>
                    <td>{author}</td>
                    <td>
                        <Link to="/edit-books" state={{title, author}}>
                              <button>Edit</button>
                        </Link>
                      
                        <button onClick={() => {handleDeleteBook(id)}}>Delete</button>
                    </td>
                </tr>
            )})}
        </tbody>
      </table>
    </>
  )
}

export default BooksView;
