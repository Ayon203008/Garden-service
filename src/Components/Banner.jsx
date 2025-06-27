import React from "react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const Banner = () => {
  return (
    <div className="w-full mt-10">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop={true}
        spaceBetween={30}
        slidesPerView={1}
      >
        <SwiperSlide>
          <div>
            <div className="relative">
              <img
                className="w-full object-cover h-[600px]"
                src="https://i.ibb.co/WNJVDZJv/markus-spiske-4-PG6w-Ll-Vag4-unsplash.jpg"
                alt="Slide 1"
              />
              <div className="absolute top-1/2 font-semibold left-20">
                <h1 className="text-7xl text-white drop-shadow-xl font-bold font-serif"> "Grow With Us"</h1>
                <h1 className="text-5xl">
                  Discover the Joy of Gardening Today!
                </h1>
                <button className="btn btn-secondary mt-2">Explore now</button>
              </div>
            </div>
            <div>
              <h1></h1>
              <h1></h1>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="relative">
            <img
              className="w-full object-cover h-[600px]"
              src="https://i.ibb.co/GvMWNPkY/flash-alexander-v-XRHPy41k-Mo-unsplash.jpg"
              alt="Slide 2"
            />
            <div className="absolute top-1/2 font-semibold left-20">
              <h1 className="text-7xl text-white drop-shadow-xl font-bold font-serif"> Love Plants?</h1>
              <h1 className="text-5xl">
                Let’s Grow Something Beautiful Together!
              </h1>
              <button className="btn btn-secondary mt-2">Explore now</button>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div>
            <img
              className="w-full object-cover h-[600px]"
              src="https://i.ibb.co/RTdwcMhD/sergey-shmidt-koy6-Fl-CCy5s-unsplash.jpg"
              alt="Slide 3"
            />
            <div className="absolute top-1/2 font-semibold left-20">
              <h1 className="text-7xl text-white  drop-shadow-xl font-bold font-serif"> From Seeds to Blossoms</h1>
              <h1 className="text-5xl">
                {" "}
                We’re With You Every Step of the Way." !
              </h1>
              <button className="btn btn-secondary mt-2">Explore Now</button>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Banner;
