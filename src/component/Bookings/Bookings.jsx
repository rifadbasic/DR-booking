import React, { useEffect } from 'react';
import { useState } from 'react';
import { getBooking, removeBooking } from '../../utilitis';
import Booking from './booking';
import Barchart from '../Barchart/Barchart';
import { toast } from 'react-toastify';


const Bookings = () => {
    const [displayLawyer, setDisplayLawyer] = useState([])

    // bookings add

    useEffect(() => {
        const saveLawyer = getBooking();
        setDisplayLawyer(saveLawyer);
        

    }, [])

    

    // remove booking
    const handelRemove = id => {
        removeBooking(id);
        setDisplayLawyer(getBooking());

        toast.warn('🦄 item removed from Booking!', {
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
            <h1 className='text-3xl font-bold mb-1'>My Today Appointments</h1>
            <p className='mb-8 mx-auto'>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.</p>

            <div className='mb-8 items-center justify-center p-8 mx-auto border-2 rounded-xl border-base-300'>
                {
                    displayLawyer.length > 0 && <Barchart displayLawyer={displayLawyer}></Barchart>
                }
            </div>
            
            <div className='flex flex-col gap-4 text-left'>
                {
                    displayLawyer.map((lawyer) => <Booking  key={lawyer.id} lawyer={lawyer} handelRemove={handelRemove}></Booking>)
                }
            </div>
            
        </div>
    );
};

export default Bookings;