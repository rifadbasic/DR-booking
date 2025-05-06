import React, { useEffect } from 'react';
import { useState } from 'react';
import { getBooking, removeBooking } from '../../utilitis';
import Booking from './booking';
import Barchart from '../Barchart/Barchart';
import { toast } from 'react-toastify';
import { Link } from 'react-router';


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

            <div>
                {
                    displayLawyer.length > 0 && <Barchart displayLawyer={displayLawyer}></Barchart>
                }
            </div>

            <h1 className='text-3xl font-bold mb-1'>My Today Appointments</h1>
            <p className='mb-8 mx-auto'>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.</p>
            
            <div className='flex flex-col gap-4 text-left'>
                {
                    displayLawyer.map((lawyer) => <Booking  key={lawyer.id} lawyer={lawyer} handelRemove={handelRemove}></Booking>)
                }
            </div>
            {/* back to appointment page */}
            <div className='mt-4'>
                <Link to={'/Home'}><button className='btn text-white rounded-full border-2 bg-green-600 '>Back to Appointments</button></Link>
            </div>
            
        </div>
    );
};

export default Bookings;