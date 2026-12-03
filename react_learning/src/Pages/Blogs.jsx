import React,{useState} from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { blogsData } from '../Data';
import { number } from 'yup';




const Blogs = () => {
  const [blogs, setBlogs] = useState(blogsData);
  console.log(blogs);
  const truncateString = (str, num)=>{
    if (str.length > num){
      return str.slice(0, num) + '...';
    }else{
      return str;
    }
  }


  const navigate = useNavigate();


  return (
    <div>
        <h3>Blogs Page</h3>
        <section>
          {blogs.map((blog) => {
            const { id, title, body } = blog;
            return (
              <article key={id}>
                <h4>{title}</h4>
                <p>{truncateString(body, 100)}</p>
                <Link to={title} state={{id, title, body}}>Learn More</Link>
              </article>
            );
          })}
        </section>

        <button onClick={() => navigate('/')}>Back to Home</button>
    </div>
  )
}

export default Blogs
