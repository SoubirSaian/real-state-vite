// import React from 'react';
import { assets } from "../../assets/assets";
import { motion } from "framer-motion";


const About = () => {
    return (
        <motion.div initial={{opacity: 0, x:200}} transition={{duration: 1}} whileInView={{opacity: 1, x: 0}} viewport={{once: true}} className="container flex flex-col justify-center items-center w-full overflow-hidden mx-auto p-14 md:px-20 lg:px-32" id="about">

            <h1 className="text-2xl sm:text-4xl font-bold mb-2">About <span className="underline underline-offset-4 decoration-1 under font-light">our brand</span></h1> 
            <p className="text-center text-gray-500 mb-8 max-w-80">Passionate about properties, dedicated to your vision</p>

            <div className="flex flex-col items-center md:flex-row md:items-start md:gap-20">
                <img src={assets.brand_img} className="w-full sm:w-1/2 max-w-lg" alt="img" />

                <div className="flex flex-col items-center md:items-start mt-10 text-gray-600">
                    <div className="grid grid-cols-2 gap-6 md:gap-6 w-full">
                        <div>
                            <p className="text-4xl text-gray-800 font-medium">10+</p>
                            <p>Years of excellence</p>
                        </div>
                        <div>
                            <p className="text-4xl text-gray-800 font-medium">12+</p>
                            <p>Project completed</p>
                        </div>
                        <div>
                            <p className="text-4xl text-gray-800 font-medium">20+</p>
                            <p>Mn. Sq. Ft. delivered</p>
                        </div>
                        <div>
                            <p className="text-4xl text-gray-800 font-medium">25+</p>
                            <p>Ongoing projects</p>
                        </div>
                    </div>

                    <p className="my-4 max-w-lg">
                        For students travelling to countries like us, the problem was the closure of the countries embassay itself which resulted in all students visa applications getting delayed. For others , like students travelling to different European countries like Finland, Romania, Czech Republic, the situation was vastlt different.
                    </p>

                    <button className="bg-blue-600 text-white px-8 py-2 rounded hover:bg-blue-400">Learn more</button>
                </div>
            </div>
        </motion.div>
    );
};

export default About;