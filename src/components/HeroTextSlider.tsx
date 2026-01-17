"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

const slides = [
  {
    title: "Welcome to Candóre",
    subtitle: "Restaurant & Wine",
  },
  {
    title: "Fine Dining Experience",
    subtitle: "Luxury & Taste",
  },
  {
    title: "Premium Wines",
    subtitle: "Selected With Care",
  },
];

export default function HeroTextSlider() {
  return (
    <div className="relative z-10">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        loop
        className="w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="text-center text-white">
              <p className="tracking-[4px] text-sm text-[#d4af37] uppercase mb-4">
                Est. 1895
              </p>

              <h1 className="text-5xl md:text-6xl font-serif mb-4">
                {slide.title}
              </h1>

              <p className="text-xl text-[#d4af37]">
                {slide.subtitle}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
