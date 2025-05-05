import React from 'react';

const Blog = ({blog}) => {
  const { question, answer, date} = blog
  return (
    <div>
      
      <div className=" card mb-4 w-full bg-base-300">
        <div className="card-body">
          <div className='border-b-2 border-base-300 border-dashed'>
            <h2 className="card-title font-bold">{question}</h2>
          </div>
          <p className='text-blue-600'>Answer:</p>
            <p>{answer}</p>
          <div className="card-actions justify-end border-t-2 border-base-300 border-dashed">
            <p>Added at : {date}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;