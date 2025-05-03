import React from 'react';
import { Outlet } from 'react-router';
import Footer from '../component/Footer/Footer';
import Navbar from '../component/Navbar/Navbar';

const MainLayouts = () => {
    return (
        <>
            <div className='mx-auto w-11/12 md:w-11/12'>
                <Navbar></Navbar>
                <Outlet></Outlet>
            </div>
            
            <Footer></Footer>
            
        </>
    );
};

export default MainLayouts;