import React from 'react';
import logoImage from '../../assets/logo.png'
import { FaGithub } from "react-icons/fa6";
import { Link } from 'react-router';

const Navbar = () => {
  return (
    
      <nav className='flex justify-between items-center py-4'>
      <div className='flex items-center gap-2'>
        <img className='w-8 h-8' src={logoImage} alt="" /> 
      <p className='font-bold bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent'>HERO HUB</p>
      </div>
      
         <div className='flex flex-col lg:flex-row gap-2 lg:gap-6'>
            <Link to='/'><li className='bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent underline font-bold'>Home</li></Link>
            <li className='font-bold' >Apps</li>
            <li className='font-bold'>Installation</li>
        </div> 

        <div>
          <button className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl bg-gradient-to-tl from-[#632EE3] to-[#9F62F2]"> <FaGithub /> Contribute</button>
        </div>
      
      
      
      </nav>
    
  );
};

export default Navbar;