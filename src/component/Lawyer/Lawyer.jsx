import React from 'react';
import { BsRCircle } from "react-icons/bs";
import { Link } from 'react-router';

const Lawyer = ({lawyer}) => {
    const {lawyer_name, experience, experience_time,status, bd_license_no, image, id} = lawyer
    return (
        <div>
            <div className='flex  items-center justify-center p-4 border-2 rounded-xl border-base-300'>
                <div className='w-1/3'>
                    <img
                    className='w-[100px] h-[100px]  rounded-xl border-2 border-base-300'
                    src={image} />
                </div>
                <div className='w-2/3'>
                    <div className='flex justify-between items-center mb-1'>
                        <p className='text-[#09982F] text-[10px] bg-[#09982f2c]  px-4 rounded-full'>{status}</p>
                        <p className='text-[#176AE5] bg-[#1769e533] text-[10px]  px-4 rounded-full'>{experience_time}</p>
                    </div>
                    <div className='mb-1'>
                        <h3 className='font-bold text-2xl mb-1 text-base-400'>{lawyer_name}</h3>
                        <p className='mb-1 text-gray-400 text-xl border-b-2 pb-2 border-gray-300 border-dashed'>{experience}</p>
                        <div className='text-gray-400 flex items-center'><BsRCircle className='mr-1'></BsRCircle> License No: {bd_license_no}</div>
                    </div>
                    
                    <Link to={`/lawyer-details/${id}`}><button className='btn text-[#176AE5] rounded-full border-2 border-[#176AE5] w-full'>View Details</button></Link>
                </div>
            </div>
        </div>
    );
};

export default Lawyer;