import React, { useEffect, useState } from 'react';
import Lawyer from './Lawyer';

const Lawyers = ({lawyer}) => {
    const [displayLawyer, setDisplayLawyer] = useState([])
    const [showAll, setShowAll] = useState(false)

    useEffect(() => {
        if(showAll){
            setDisplayLawyer(lawyer)
        }else{
            setDisplayLawyer(lawyer.slice(0,6))
        }

    },[lawyer, showAll])


    return (
        <div className='py-12 items-center justify-center text-center'>
            <h1 className='text-3xl font-bold mb-1'>Our Best Lawyers</h1>
            <p className='mb-8 mx-auto'> Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.<br></br> Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>

            
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 text-left'>
                {
                    displayLawyer.map((lawyer) => <Lawyer key={lawyer.id} lawyer={lawyer}></Lawyer>)
                }
            </div>

            <button className='btn text-white bg-green-500 rounded-full px-8' onClick={() => setShowAll(!showAll)} >{showAll ? 'Show Less' : 'Show All Lawyer'}</button>
            
        </div>
    );
};

export default Lawyers;