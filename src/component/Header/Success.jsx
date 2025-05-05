import React from 'react';
import CountUp from 'react-countup';

const Success = () => {
  return (
        <div className='py-12 items-center justify-center text-center'>
            <h1 className='text-3xl font-bold mb-1'>We Provide Best Law Services</h1>
            <p className='mb-8 mx-auto'>Our platform connects you with verified, experienced Lawyers across various specialities — all at your convenience. </p>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 '>
          
            <div className=' text-left bg-gray-100 rounded-2xl border-2 border-base-300 p-8'>
              <img src='../src/assets/image/success-doctor.png'/>
              <p className='text-3xl font-bold my-2'><CountUp end={199} duration={5} />+</p>
              <p>Total Lawyer</p>
            </div>

            <div className=' text-left bg-gray-100 rounded-2xl border-2 border-base-300 p-8'>
              <img src='../src/assets/image/success-review.png'/>
              <p className='text-3xl font-bold my-2'><CountUp end={467} duration={5} />+</p>
              <p>Total Reviews</p>
            </div>

            <div className=' text-left bg-gray-100 rounded-2xl border-2 border-base-300 p-8'>
              <img src='../src/assets/image/success-patients.png'/>
              <p className='text-3xl font-bold my-2'><CountUp end={1600} duration={5} />+</p>
              <p>Cases Initiated</p>
            </div>

            <div className=' text-left bg-gray-100 rounded-2xl border-2 border-base-300 p-8'>
              <img src='../src/assets/image/success-staffs.png'/>
              <p className='text-3xl font-bold my-2'><CountUp end={300} duration={5} />+</p>
              <p>Total Stuffs</p>
            </div>
          </div>
            
            
            
            
        </div>
  );
};

export default Success;