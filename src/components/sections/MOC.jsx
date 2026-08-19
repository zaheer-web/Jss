import React from "react";

import team1 from "../../../public/mo1.jpeg";
import team2 from '../../../public/mo4.jpeg'

import team3 from "../../../public/mo2.jpeg";
import team4 from "../../../public/mo3.jpeg";
import team5 from "../../../public/mo5.jpeg";


import team7 from "../../../public/mo7.jpeg";
import team8 from "../../../public/mo8.jpeg";


const MOC = () => {
  return (
    <section className="section-y bg-slate-50  ">
      <div className="container-x">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          

          <h2 className="text-3xl font-extrabold text-[#C7A05C] sm:text-4xl">
           MOC CANCER CARE CENTER
          </h2>

         
        </div>

        {/* Gallery */}
       {/* Gallery */}
<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">

  <div className="group overflow-hidden  shadow-lg">
    <img
      src={team1}
      alt="Team"
     className="h-[260px] w-full object-cover object-top transition-transform duration-700 group-hover:scale-110 sm:h-[320px] lg:h-[380px]" />
  </div>



  <div className="group overflow-hidden  shadow-lg">
    <img
      src={team3}
      alt="Team"
      className="h-[260px] w-full object-cover object-top transition-transform duration-700 group-hover:scale-110 sm:h-[320px] lg:h-[380px]"/>
  </div>

  <div className="group overflow-hidden  shadow-lg">
    <img
      src={team4}
      alt="Team"
      className="h-[260px] w-full object-cover transition-transform duration-700 group-hover:scale-110 sm:h-[320px] lg:h-[380px]"
    />
  </div>
  <div className="group overflow-hidden  shadow-lg">
    <img
      src={team2}
      alt="Team"
      className="h-[260px] w-full object-cover transition-transform duration-700 group-hover:scale-110 sm:h-[320px] lg:h-[380px]"
    />
  </div>
  <div className="group overflow-hidden  shadow-lg">
    <img
      src={team5}
      alt="Team"
     className="h-[260px] w-full object-cover object-top transition-transform duration-700 group-hover:scale-110 sm:h-[320px] lg:h-[380px]" />
  </div>



  

  <div className="group overflow-hidden  shadow-lg">
    <img
      src={team7}
      alt="Team"
      className="h-[260px] w-full object-cover transition-transform duration-700 group-hover:scale-110 sm:h-[320px] lg:h-[380px]"
    />
  </div>
  <div className="group overflow-hidden  shadow-lg">
    <img
      src={team8}
      alt="Team"
      className="h-[260px] w-full object-cover transition-transform duration-700 group-hover:scale-110 sm:h-[320px] lg:h-[380px]"
    />
  </div>

</div>
      </div>
    </section>
  );
};

export default MOC;