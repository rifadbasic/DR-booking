import React from 'react';
import { Outlet } from 'react-router';
import Footer from '../component/Footer/Footer';
import Navbar from '../component/Navbar/Navbar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Bounce } from 'react-toastify';

const MainLayouts = () => {
    return (
        <>
        <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
            transition={Bounce}
            /> 
        
            <div className='mx-auto w-11/12 md:w-11/12'>
                <Navbar></Navbar>
                <Outlet></Outlet>
            </div>
            
            <Footer></Footer>
            
        </>
    );
};

export default MainLayouts;