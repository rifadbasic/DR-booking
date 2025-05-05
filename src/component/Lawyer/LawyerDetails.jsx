import React from 'react';
import {useParams, useLoaderData, Link } from 'react-router';
import { BsRCircle } from "react-icons/bs";
import { AiOutlineExclamationCircle } from "react-icons/ai";
import { addBooking } from '../../utilitis';
import {  toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



const LawyerDetails = () => {
    const data = useLoaderData();
    
    const {id} = useParams();
    
    const singleLawyer = data.find(lawyer => lawyer.id === id);

    const {lawyer_name, experience, experience_time, available_days, fee, image, bd_license_no} = singleLawyer || {};

    // date format
    const date = new Date();
    const options = { weekday: 'long' };
    const days = date.toLocaleDateString('en-US', options);
 

    // booking


    // handel booking
    const handelBooking = () => {
        addBooking(singleLawyer)

        // add toast
        
            toast.success('🦄 Item added to Booking!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                });
        
        
    }
        



      

    return (
        <div className='py-12 items-center justify-center text-center'>
            <div className='mb-12 bg-base-200 p-4 border-2 border-base-300 rounded-xl'>
                <h1 className='text-3xl font-bold mb-1'>Lawyer’s Profile Details</h1>
                <p className='mb-8 mx-auto text-gray-400'>Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci tortor amet ut. Suscipit sed est fermentum magna. Quis vitae tempus facilisis turpis imperdiet mattis donec dignissim volutpat.</p>
            </div>
            <div className='mb-12'>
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
                            
            <div className='mb-12 bg-base-200 p-4 border-2 border-base-300 rounded-xl'>
                <div className='border-b-2 border-base-300 border-dashed mb-2'>
                    <h1 className='text-3xl font-bold mb-2'>Book an Appointment</h1>
                </div>
                <div className='mb-2 flex justify-between items-center border-b-2 border-base-300 border-solid'>
                    <p className='font-bold mb-2'>Availability</p>
                    <div className='mb-2'>
                    {/* if available then show available */}
                        {
                           available_days.includes(days) ? <button className='text-[#09982F] text-[12px] bg-[#09982f2c] p-2  px-4 rounded-full'>Lawyer  Available Today</button> : <button className='text-[#a50b0b] text-[12px] p-2 bg-[#9927272c]  px-4 rounded-full '>Lawyer Not Available Today</button>
                        }
                    </div>
                </div>
                <div className='mb-12'>
                    
                        <button className='flex mx-auto  justify-center items-center p-2 px-4 bg-amber-100 text-orange-400 rounded-full '>
                        <AiOutlineExclamationCircle className='mr-2' /><p>Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</p>
                        </button>
                    
                </div>
               <Link to={"/bookings"}>
                <button onClick={handelBooking} className='btn w-full text-white bg-green-500 rounded-full px-8' >Book an Appointment</button>
                </Link>
                
                
            </div>

        </div>
    );
};

export default LawyerDetails;