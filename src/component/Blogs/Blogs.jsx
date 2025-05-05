import React from 'react';
import { useLoaderData } from 'react-router';
import Blog from './Blog';

const Blogs = () => {
    const data = useLoaderData();

    
    return (
        
        <div>
            <div className='mb-8 mt-4 mx-auto px-12 items-center justify-center text-center'>
            <h1 className='text-3xl font-bold mb-1'>Blog</h1>
            <p className='mb-8 mx-auto'> Dive into essential React Router questions and answers that simplify client-side navigation.<br></br> Whether you're a beginner or brushing up your skills, this guide keeps routing crystal clear and beginner-friendly.</p>
            </div>

            {
                data.map(blog => <Blog key={blog.id} blog={blog}></Blog>)
            }
        </div>
    );
};

export default Blogs;