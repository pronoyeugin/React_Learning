import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from './postSlice';


const PostsView = () => {
   const { isLoading, posts, error } = useSelector((state) => state.postSlice)

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchPosts());
    }, []);

  return (
    <>
        <h5> Redux ToolKit | Data Fetch </h5>
        {isLoading && <h4>Loading...</h4>}
        <section>
            {posts  && posts.map((post)=>{
                return(
                    <article key={post.id}>
                        <h5>{post.title}</h5>
                        <h5>{post.body}</h5>
                    </article>
                )
            })}
        </section>
        {error && <h4>{error}</h4>}
    </>
  )
}

export default PostsView;
