// import React from 'react';

import { useState } from "react";
import { assets } from "../../assets/assets";
import { useEffect } from "react";

const Navbar = () => {
    const [shoMobileMenu, setShowMobileMenu] = useState(false);

    useEffect(() => {
        if(shoMobileMenu){
            document.body.style.overflow = 'hidden';
        }
        else{
            document.body.style.overflow = 'auto';
        }

        return () => {
            document.body.style.overflow = 'auto';
        }

    },[shoMobileMenu]);

    return (
        <div className="absolute top-0 left-0 w-full z-10">
            <div className="container mx-auto flex justify-between items-center bg-transparent px-6 py-4 md:px-20 lg:px-32">

                <img className="" src={assets.logo} alt="" />

                <ul className="hidden md:flex gap-7 text-white">
                    <a href="#header" className="cursor-pointer hover:text-gray-400">Home</a>
                    <a href="#about" className="cursor-pointer hover:text-gray-400">About</a>
                    <a href="#project" className="cursor-pointer hover:text-gray-400">Projects</a>
                    <a href="#testimonial" className="cursor-pointer hover:text-gray-400">Testimonials</a>
                </ul>
                <button className="hidden md:block bg-white px-6 py-2 rounded-full">Sign Up</button>

                <img onClick={()=>setShowMobileMenu(true)} src={assets.menu_icon} alt="icn" className="md:hidden w-7 cursor-pointer" />
            </div>

                     {/* mobile menu */}
            <div className={`md:hidden ${shoMobileMenu ? 'fixed w-full' : 'h-0 w-0'} right-0 top-0 bottom-0 overflow-hidden bg-white transition-all`}>

                <div className="flex justify-end p-6 cursor-pointer">
                    <img onClick={()=>setShowMobileMenu(false)} src={assets.cross_icon} className="w-6" alt="icn" />
                </div>

                <ul className="flex flex-col items-center mt-5 gap-2 px-5 text-lg font-medium">
                    <a onClick={()=>setShowMobileMenu(false)} href="#header" className="px-4 py-2 rounded-full inline-block">Header</a>
                    <a onClick={()=>setShowMobileMenu(false)} href="#contact" className="px-4 py-2 rounded-full inline-block">Contact</a>
                    <a onClick={()=>setShowMobileMenu(false)} href="#project" className="px-4 py-2 rounded-full inline-block">Projects</a>
                    <a onClick={()=>setShowMobileMenu(false)} href="#testimonial" className="px-4 py-2 rounded-full inline-block">Testimonials</a>
                </ul>
            </div>
              
        </div>
    );
};

export default Navbar;