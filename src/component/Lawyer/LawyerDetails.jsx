import React from 'react';
import {useParams, useLoaderData } from 'react-router';
import { BsRCircle } from "react-icons/bs";


const LawyerDetails = () => {
    const data = useLoaderData();
    
    const {id} = useParams();
    
    const singleLawyer = data.find(lawyer => lawyer.id == id);

    const {lawyer_name, experience, experience_time, available_days, fee, image, bd_license_no} = singleLawyer
 

    return (
        <div className='py-12 items-center justify-center text-center'>
            <div className='mb-12 bg-base-200 p-4 border-2 border-base-300 rounded-xl'>
                <h1 className='text-3xl font-bold mb-1'>Lawyer’s Profile Details</h1>
                <p className='mb-8 mx-auto text-gray-400'>Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci tortor amet ut. Suscipit sed est fermentum magna. Quis vitae tempus facilisis turpis imperdiet mattis donec dignissim volutpat.</p>
            </div>
            <div>
                <div className='flex flex-col md:flex-row gap-6  items-center justify-center p-4 border-2 rounded-xl border-base-300 text-left'>
                    <div className='w-1/4 mb-6'>
                        <img
                        className='w-[300px] h-[300px]  rounded-xl border-2 border-base-300'
                        src={image} />
                    </div>
                    <div className='w-3/4'>
                        <div className=' mb-4 w-[200px]'>
                            
                            <p className='text-[#176AE5] bg-[#1769e533]  px-4 rounded-full'>{experience_time}</p>
                        </div>
                        <h3 className='font-bold text-2xl mb-4 text-base-400'>{lawyer_name}</h3>
                        <div className='mb-2 flex items-center gap-2'>
                           
                            <p className='mr-6 text-gray-400 text-xl'>{experience}</p>
                            <div className='text-gray-400 flex items-center'>
                                <BsRCircle className='mr-1'></BsRCircle> License No: {bd_license_no}</div>
                        </div>
                        
                        <div className='mb-4'>
                            
                            <p className=' text-gray-400 text-xl'>Availability {
                                available_days.map((day, index) => <button className='btn ml-4 text-[#FFA000] bg-[#ffa2002d] rounded-full border-2 border-[#FFA000]' key={index}>{day} </button>)}</p>
                        </div>
                        
                        <div className='mb-4 '>
                            <p className='mb-1 text-gray-400 text-xl'>Consultation Fee: <span className='text-green-500'>Taka : {fee}</span></p>
                        </div>
                        
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LawyerDetails;