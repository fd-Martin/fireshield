import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import "animate.css";

const Providers = () => {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("./providers.json")
      .then((res) => res.json())
      .then((data) => {
        setProviders(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto my-5 px-8">
      <h1 className="text-3xl font-bold my-6 text-center animate__animated animate__rubberBand">
        Top Rated Providers
      </h1>

      {loading ? (
        <div className="flex justify-center py-16">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      ) : (
        <Swiper
          slidesPerView={1}
          spaceBetween={20}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          modules={[Autoplay]}
          className="py-4"
        >
          {providers.map((provider, index) => (
            <SwiperSlide key={index}>
              <div className="card bg-base-100 transition rounded-xl shadow-lg animate__animated animate__fadeInUp">
                <figure className="h-72 p-4 overflow-hidden">
                  <img
                    src={provider.image}
                    alt={provider.providerName}
                    className="w-full h-full object-cover"
                  />
                </figure>

                <div className="card-body p-4">
                  <h2 className="card-title text-2xl font-semibold">
                    {provider.providerName}
                  </h2>
                  <span className="text-gray-600 text-sm">
                    {provider.providerEmail}
                  </span>

                  <div>
                    <h3 className="text-xl font-bold">
                      Rating: {provider.rating}
                    </h3>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  );
};

export default Providers;
