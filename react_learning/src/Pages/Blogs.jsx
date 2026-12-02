import React from 'react'
import { useNavigate } from 'react-router-dom'

const Blogs = () => {
  const navigate = useNavigate();
  return (
    <div>
        <h3>Blogs Page</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus repellendus, saepe commodi impedit totam, error nemo corporis labore veritatis facilis alias sequi. Repudiandae, molestias impedit! Sapiente libero eius sunt, nulla dolorum reiciendis dolores perspiciatis corporis ratione debitis quam? Tenetur quos quia veritatis error eos repudiandae, nam sint reprehenderit dolor explicabo?</p>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ex aspernatur repellendus necessitatibus dolor voluptatem! Cum natus delectus odio? Eveniet culpa dignissimos necessitatibus molestiae neque voluptas debitis tempore soluta eos tenetur?</p>

        <button onClick={() => navigate('/')}>Go to Home Page</button>
    </div>
  )
}

export default Blogs
