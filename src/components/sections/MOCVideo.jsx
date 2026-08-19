import React from "react";

import vid1 from "../../../public/mo1.mp4";
import vid2 from "../../../public/mo2.mp4";
import vid3 from "../../../public/mo3.mp4";
import vid4 from "../../../public/mo4.mp4";

const MOCVideo = () => {
  const videos = [vid1, vid3, vid4, vid2];

  return (
    <section className="section-y bg-slate-50">
      <div className="container-x">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="inline-block text-sm font-semibold uppercase tracking-[0.2em] text-[#C7A05C]">
            Gallery
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-800 sm:text-4xl">
            Our <span className="text-[#C7A05C]">Videos</span>
          </h2>

          <div className="mx-auto mt-4 h-[3px] w-20 rounded-full bg-[#C7A05C]"></div>

          <p className="mt-4 text-base text-slate-500">
            A glimpse into our journey, moments, and the care we bring every day.
          </p>
        </div>

        {/* Video Gallery */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
          {videos.map((vid, index) => (
            <div
              key={index}
              className="group overflow-hidden shadow-lg bg-black flex items-center justify-center"
            >
              <video
                src={vid}
                className="aspect-video w-full h-auto object-contain transition-transform duration-700 group-hover:scale-105"
                autoPlay
                muted
                loop
                playsInline
                controls
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default MOCVideo;