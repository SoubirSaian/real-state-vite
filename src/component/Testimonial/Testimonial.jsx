// import React from 'react';

import { assets, testimonialsData } from "../../assets/assets";

const Testimonial = () => {
    return (
        <div id="testimonial" className="  mx-auto w-full py-10 lg:px-32 overflow-hidden">

            <h1 className="text-center text-2xl sm:text-4xl font-bold mb-2">Customer <span className="underline underline-offset-4 decoration-1 under font-light">Testimonials</span></h1>

            <p className="text-center text-gray-500 mb-8">Real stories from those, who found home with us</p>

            <div className="flex flex-wrap justify-center gap-8">
                {
                    testimonialsData.map((testimonial,index) => (
                        <div key={index} className="max-w-[300px] border shadow-lg rounded px-8 py-12 text-center">

                            <img className="w-20 h-20 mx-auto rounded-lg mb-4" src={testimonial.image} alt="img" />

                            <h2 className="text-xl text-gray-700 font-medium">{testimonial.name}</h2>
                            <p className="text-sm text-gray-500 mb-4">{testimonial.title}</p>

                            <div className="flex justify-center gap-1 text-red-500 mb-4">
                                {
                                    Array.from({length: testimonial.rating}, (item,index) => (
                                        <img key={index} src={assets.star_icon} alt="img" />
                                    ))
                                }
                            </div>

                            <p className="text-gray-600">{testimonial.text}</p>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default Testimonial;