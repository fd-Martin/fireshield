import React from "react";
import Marquee from "react-fast-marquee";
import "animate.css";

const AwardMarquee = () => {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-6 text-center animate__animated animate__rubberBand">
        Awards & Recognition
      </h1>
      <div className="px-10">
        <Marquee speed={50} pauseOnHover gradient={false}>
          <img
            className="mx-8 w-28 h-28 object-contain rounded-lg transition-transform duration-300 hover:scale-110 animate__animated animate__fadeIn"
            src={"/1.png"}
            alt=""
          />
          <img
            className="mx-8 w-28 h-28 object-contain rounded-lg transition-transform duration-300 hover:scale-110 animate__animated animate__fadeIn"
            src={"/2.png"}
            alt=""
          />
          <img
            className="mx-8 w-28 h-28 object-contain rounded-lg transition-transform duration-300 hover:scale-110 animate__animated animate__fadeIn"
            src={"/3.png"}
            alt=""
          />
          <img
            className="mx-8 w-28 h-28 object-contain rounded-lg transition-transform duration-300 hover:scale-110 animate__animated animate__fadeIn"
            src={"/4.png"}
            alt=""
          />
          <img
            className="mx-8 w-28 h-28 object-contain rounded-lg transition-transform duration-300 hover:scale-110 animate__animated animate__fadeIn"
            src={"/5.png"}
            alt=""
          />
          <img
            className="mx-8 w-28 h-28 object-contain rounded-lg transition-transform duration-300 hover:scale-110 animate__animated animate__fadeIn"
            src={"/6.png"}
            alt=""
          />
          <img
            className="mx-8 w-28 h-28 object-contain rounded-lg transition-transform duration-300 hover:scale-110 animate__animated animate__fadeIn"
            src={"/7.png"}
            alt=""
          />
          <img
            className="mx-8 w-28 h-28 object-contain rounded-lg transition-transform duration-300 hover:scale-110 animate__animated animate__fadeIn"
            src={"/9.png"}
            alt=""
          />
        </Marquee>
      </div>
    </div>
  );
};

export default AwardMarquee;
