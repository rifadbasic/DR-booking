import React from 'react';
import { NavLink } from 'react-router';
// import Header from './../Header/Header';

const Navbar = () => {
    return (
        <div>


            <div className="navbar">
                <div className="navbar-start">
                    <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn mr-1.5 btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0} 
                        className="menu gap-2 menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li>
                            <NavLink className={({isActive}) => isActive ? "text-violet-500" : ""} to={"/home"}>Home</NavLink>
                        </li>
                        <li>
                            <NavLink className={({isActive}) => isActive ? "text-violet-500" : ""} to={"/bookings"}>My-Bookings</NavLink>
                        </li>
                        <li>
                            <NavLink className={({isActive}) => isActive ? "text-violet-500" : ""} to={"/blogs"}>Blogs</NavLink>
                        </li>
                        <li>
                            <NavLink className={({isActive}) => isActive ? "text-violet-500" : ""} to={"/contact"}>Contact Us</NavLink>
                        </li>
                       
                    </ul>
                    </div>
                    <div className='flex items-center'>
                        <img className='w-8' src="/src/assets/image/logo.png" alt="" />
                        <h3 className='text-xl font-bold'>Law.BD</h3>
                    </div>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        <li>
                            <NavLink className={({isActive}) => isActive ? "text-violet-500" : ""} to={"/home"}>Home</NavLink>
                        </li>
                        <li>
                            <NavLink className={({isActive}) => isActive ? "text-violet-500" : ""} to={"/bookings"}>My-Bookings</NavLink>
                        </li>
                        <li>
                            <NavLink className={({isActive}) => isActive ? "text-violet-500" : ""} to={"/blogs"}>Blogs</NavLink>
                        </li>
                        <li>
                            <NavLink className={({isActive}) => isActive ? "text-violet-500" : ""} to={"/contact"}>Contact Us</NavLink>
                        </li>
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="btn rounded-full bg-green-500 text-white">Contact Now</a>
                </div>
                </div>
        </div>
    );
};

export default Navbar;