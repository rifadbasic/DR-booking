import React from 'react';
import Home from './Home';
import { useLoaderData } from 'react-router';
import Lawyers from '../Lawyer/Lawyers';

const Header = () => {
  const lawyer = useLoaderData();
    return (
        <div>
          <Home></Home>
          <Lawyers lawyer={lawyer}></Lawyers>
        </div>
        
    );
};

export default Header;