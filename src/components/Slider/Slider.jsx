import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

const slides = [
  {
    id: 1,
    title: "Beginner Guitar Lessons",
    text: "Learn basic chords, strumming patterns, and simple songs with Alex Martin. Perfect for complete beginners!",
    img: "./guiter.jpg",
  },
  {
    id: 2,
    title: "Spoken English Practice",
    text: "Boost your confidence and improve pronunciation with Sara Hossain’s conversational English sessions.",
    img: "./english.jpg",
  },
  {
    id: 3,
    title: "Basic Web Development",
    text: "Learn to build responsive websites with HTML, CSS, and JavaScript guided by James Carter.",
    img: "./web.jpg",
  },
  {
    id: 4,
    title: "Watercolor Painting Basics",
    text: "Explore blending, layering, and color theory to create beautiful art pieces with Lina Chowdhury.",
    img: "./water.jpg",
  },
];

const Slider = () => {
  return (
    <div className="w-full h-[60vh]" >
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        navigation
        pagination={{ clickable: true }}
        loop
        className="h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-full">
              <img
                src={slide.img}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute left-5 right-5 top-1/2 flex flex-col items-center -translate-y-1/2 text-center text-white">
                <h2 className="text-3xl font-bold">{slide.title}</h2>
                <p className="mt-2">{slide.text}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
