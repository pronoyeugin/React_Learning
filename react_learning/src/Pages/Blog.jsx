import React,{useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'
import { blogsData } from '../Data';

const Blog = () => {
  const { title } = useParams();
  const [bodyData, setBodyData] = useState("");

  useEffect(() => {
    const blogData = blogsData.filter((blog) => blog.title === title);
        setBodyData(blogData[0].body);
    }, []);

  return (
    <div>
      <h3>Blog Page</h3>
      <h4>{title}</h4>
      <p>{bodyData.slice(0, 500)}</p>
      <p>{bodyData.slice(500, 1000)}</p>
    </div>
  );
};

export default Blog;
