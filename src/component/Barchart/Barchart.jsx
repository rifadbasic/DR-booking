import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import TriangleBar from './TriangleBar';

const Barchart = ({displayLawyer}) => {

  const lawyerData = displayLawyer.map((lawyer) => {
    const lawyers = {
      name: lawyer.lawyer_name,
      fee: lawyer.fee
    }
    return lawyers;
  });



  return (
    <div  className=' grid mb-8 items-center justify-center p-8 mx-auto border-2 rounded-xl border-base-300'>
    <BarChart width={600}  height={300} data={lawyerData}>
    <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />

      <YAxis />

      <Bar dataKey="fee" fill="#8884d8" shape={<TriangleBar />} label={{ position: 'top' }}/>

    </BarChart>
      
    </div>
  );
};

export default Barchart;