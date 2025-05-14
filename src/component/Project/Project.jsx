// import React from 'react';

import { useEffect, useState } from "react";
import { assets, projectsData } from "../../assets/assets";

const Project = () => {
    const [currentIndex,setCurrentIndex] = useState(0);
    const [cardToShow,setCardToShow] = useState(1);

    // to adjust with screen size 
    useEffect(() => {
        
        const updateCartToShow = () => {

            if(window.innerWidth >= 1024){
                setCardToShow(6);
            }
            else{
                setCardToShow(1);
            }
        }

        updateCartToShow();

        window.addEventListener('resize',updateCartToShow);

        return window.removeEventListener('resize',updateCartToShow);
    },[]);

    const prevSliderIndex = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % projectsData.length);
    }

    const nextSliderIndex = () => {
        setCurrentIndex((prevIndex) => prevIndex === 0 ? projectsData.length - 1 : prevIndex - 1 );
    }

    return (
        <div id="project" className="container mx-auto px-6 py-4 pt-20 md:px-20 lg:px-32 my-20 w-full overflow-hidden">
            <h1 className="text-2xl sm:text-4xl text-center font-bold mb-4">Project <span className="underline underline-offset-4 decoration-1 under font-light">completed</span></h1>
            <p className="text-center text-gray-500 mb-8 max-w-80 mx-auto">Crafting spaces, building legacies - explore our portfolio</p>

            {/* slider button  */}

            <div className="flex justify-end items-center mb-8">
                <button onClick={ prevSliderIndex} className="p-3 bg-gray-200 rounded mr-2">
                    <img src={assets.left_arrow} alt="prev" aria-label="Previous project" />
                </button>
                <button onClick={  nextSliderIndex} className="p-3 bg-gray-200 rounded mr-2">
                    <img src={assets.right_arrow} alt="next" aria-label="Next project" />
                </button>
            </div>

                {/* slider projects  */}

            <div className="overflow-hidden">
                <div className="flex gap-8 transition-transform duration-500 ease-in-out" style={{transform:`translateX(-${(currentIndex * 100) / cardToShow}%)`}}>
                    {
                        projectsData.map((project,index) => (
                            <div key={index} className="relative flex-shrink-0 w-full sm:w-1/4">
                                <img src={project.image} alt="img" className="w-full h-auto mb-14" />

                                <div className="absolute left-0 right-0 bottom-5 flex justify-center">
                                    <div className="inline-block bg-white w-3/4 px-4 py-2 shadow-md">
                                        <h2 className="text-xl font-semi-bold text-gray-800">{project.title}</h2>
                                        <p className="text-sm text-gray-500">{project.price} <span></span> {project.location} </p>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    );
};

export default Project;