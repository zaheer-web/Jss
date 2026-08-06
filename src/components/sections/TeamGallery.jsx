import React from "react";

import team1 from "../../../public/ta1.jpeg";
import team2 from "../../../public/ta2.jpeg";
import team3 from "../../../public/ta3.jpeg";
import team4 from "../../../public/ta4.jpeg";


const TeamGallery = () => {
  return (
    <section className="section-y bg-slate-50">
      <div className="container-x">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-gold">
            Our Professional Team
          </div>

          <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">
            Meet The Experts Behind Our Success
          </h2>

          <p className="mt-4 text-slate-600">
            Our experienced team is dedicated to delivering reliable,
            professional, and high-quality healthcare consultancy, fire safety,
            manpower, and business support services across India.
          </p>
        </div>

        {/* Gallery */}
       {/* Gallery */}
<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">

  <div className="group overflow-hidden  shadow-lg">
    <img
      src={team1}
      alt="Team"
     className="h-[260px] w-full object-cover object-top transition-transform duration-700 group-hover:scale-110 sm:h-[320px] lg:h-[380px]" />
  </div>

  <div className="group overflow-hidden  shadow-lg">
    <img
      src={team2}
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

</div>
      </div>
    </section>
  );
};

export default TeamGallery;