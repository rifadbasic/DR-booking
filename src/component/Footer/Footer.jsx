import React from 'react';
import { NavLink } from 'react-router';
import { BsFacebook } from "react-icons/bs";
import { FaGithub, FaLink } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa6";

const Footer = () => {
    return (
        <div>
            <footer className="footer footer-horizontal footer-center bg-black text-primary-content p-10">
 
    <div className='flex items-center '>
    <img src='../src/assets/image/logo-footer.png' />
    <h3 className='font-bold ml-2 text-2xl'>Law.BD</h3>
    </div>
    <div className=' border-b-2 border-[#ffffff3b] border-dashed w-full pb-2'>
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
  
  <nav>
    <div className="grid grid-flow-col gap-4">
      <a href='https://www.facebook.com/khan.rifad.hossain' getTarget="_blank" className='text-3xl text-blue-400'>
        <BsFacebook></BsFacebook>
      </a>
      <a href='https://github.com/rifadbasic' getTarget="_blank" className='text-3xl text-gray-400'>
        <FaGithub></FaGithub>
      </a>
      <a href='https://www.linkedin.com/in/khan-rifad-33624a27b/' getTarget="_blank" className='text-3xl text-blue-400'>
        <FaLinkedin></FaLinkedin>
      </a>
      <a href='https://www.youtube.com/@bachelorvaibd0240' getTarget="_blank" className='text-3xl text-red-500'>
        <FaYoutube></FaYoutube>
      </a>
      
    </div>
  </nav>
</footer>
        </div>
    );
};

export default Footer;