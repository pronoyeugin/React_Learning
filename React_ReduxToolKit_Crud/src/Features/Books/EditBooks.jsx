import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { updateBooks } from './BookSlice';

const EditBooks = () => {

  const location = useLocation();
  const navigate = useNavigate();
  const [id, setId] = useState(location.state.id);
  const [title, setTitle] = useState(location.state.title);
  const [author, setAuthor] = useState(location.state.author);
  const dispatch = useDispatch();

  const handleSubmit =(e) => {
    e.preventDefault();
    dispatch(updateBooks({id, title, author}));
    navigate("/show-books",{replace:true});
  }

  return (
    <>
         <form onSubmit={handleSubmit}>
            <h2>Edit Books</h2>
            <div className="form-field">
                <label htmlFor="title">Title:</label>
                <input 
                    type="text"
                    id="title"
                    name="title"
                    value={title}
                    onChange={(e)=> setTitle(e.target.value)} 
                    required
                />
            </div>
            <div className="form-field">
                <label htmlFor="author">Author:</label>
                <input 
                    type="text"
                    id="author"
                    name="author"
                    value={author}
                    onChange={(e)=> setAuthor(e.target.value)} 
                    required
                />
            </div>
            <button type="submit">Update</button>
        </form>
    </>
  )
}

export default EditBooks;
