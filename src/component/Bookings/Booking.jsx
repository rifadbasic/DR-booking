import React from 'react';

const Booking = ({lawyer, handelRemove}) => {

  const {lawyer_name, experience , fee ,id} = lawyer
    return (
          <div>  
          
            
            <div className='items-center justify-center p-4 border-2 rounded-xl border-base-300'>
                
               
                    <div className=' flex justify-between items-center mb-1 border-b-2 border-base-300 border-dashed'>
                        <div>
                        <h3 className='font-bold text-2xl mb-1 text-base-400'>{lawyer_name}</h3>
                        <p className='mb-1 text-gray-400 text-xl'>{experience}</p>
                        </div>
                        <div>
                        <h3 className=' text-lg mb-1 text-gray-400'>Appointment Fee : {fee} Taka</h3>
                        </div>
                    </div>
                       
                    <div className='mt-4'>
                      <button onClick={() => handelRemove(id)} className='btn w-full text-[#e51717] rounded-full border-2 border-[#e51717]'>Cancel Appointment</button>
                    </div>
                    
                   
                </div>
            </div>
    );
};

export default Booking;