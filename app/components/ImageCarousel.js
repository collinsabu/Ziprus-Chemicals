"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import "./carousel.css";

const slides = [1, 2, 3, 4];

export default function ImageCarousel() {
  return (
    <div className="w-full bg-base_color">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        lazyPreloadPrevNext={1}
        loop
        className="w-full h-[280px] md:h-[600px] custom-swiper"
      >
        {slides.map((number, index) => (
          <SwiperSlide key={number}>
            <picture className="block h-full w-full">
              <source media="(max-width: 767px)" srcSet={`/images/chemical${number}-mobile.jpg`} />
              {/* Only load the appropriate mobile or desktop image for each slide. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/chemical${number}.jpg`}
                alt={`Ziprus Chemicals promotional banner ${number}`}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "low"}
                decoding="async"
                className="w-full h-full object-cover"
              />
            </picture>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
