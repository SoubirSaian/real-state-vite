//  import React from 'react';

import About from "./component/About/About";
import Contact from "./component/Contact/Contact";
import Footer from "./component/Footer/Footer";
import Header from "./component/Header/Header";
import Project from "./component/Project/Project";
import Testimonial from "./component/Testimonial/Testimonial";
 

 
 const App = () => {
  return (
    <div className="w-full overflow-hidden">
        
       <Header/>
       <About/>
       <Project/>
       <Testimonial/>
       <Contact/>
       <Footer/>
    </div>
  );
 };
 
 export default App;