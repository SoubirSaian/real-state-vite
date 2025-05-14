// import React from 'react';

import { assets } from "../../assets/assets";

const Footer = () => {
    return (
        <div className="w-full bg-gray-900 pt-10 px-4 md:px-20 lg-px-32 overflow-hidden">
            <div className="container mx-auto flex flex-col md:flex-row justify-center items-center">
                <div className="w-full md:w-1/3 mb-8 md:mb-0">
                    <img src={assets.logo_dark} alt="logo" />
                    <p className="text-gray-400 mt-4"> At first, I was stressed and anxiou about everything, but after 4 months of delaying everything, I am just disappointed now.</p>
                </div>

                <div className="w-full md:w-1/3 mb-8 md:mb-0">
                    <h3 className="text-lg text-white font-bold mb-4">Company</h3>
                    <ul className="flex flex-col gap-2 text-gray-400">
                        <a href="#header" className="hover:text-white">Home</a>
                        <a href="#about" className="hover:text-white">About Us</a>
                        <a href="#contact" className="hover:text-white">Contact Us</a>
                        <a href="#" className="hover:text-white">Privacy Policy</a>
                    </ul>
                </div>

                <div className="w-full md:w-1/2">
                    <h3 className="text-lg text-white font-bold mb-4">Subscribe to our newsletter</h3>
                    <p className="text-gray-400 mb-4 max-w-80">The latest news,update,resources, sent to your inbox weekly</p>

                    <div className="flex gap-2">
                        <input type="email" placeholder="enter your email" className="w-full md:w-auto p-2 bg-gray-700 text-gray-400 border border-gray-800 focus:outline-none " />
                        <button className="px-4 py-2 rounded bg-blue-500 text-white">Subscribe</button>
                    </div>
                </div>
            </div>

            <div className="text-center text-gray-500 border-t border-gray-700 py-4 mt-10">
                <p>Copyright 2024&copy; Greatstack. All right reserved</p>
            </div>
        </div>
    );
};

export default Footer;