"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import Image from "next/image";
import "swiper/css/pagination";

export default function HomeSlider() {
  return (
    <section className="relative h-screen w-full">
      <Swiper
        modules={[Autoplay, EffectFade,Pagination]}
        effect="fade"
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop pagination={{
          clickable: true,
        }}
        className="h-full w-full hero-slider"
      >
        {/* SLIDE 1 */}
        <SwiperSlide>
          <Slide
            image="/slides/slider-1.png"
            title="Welcome to Candóre"
            subtitle="Restaurant & Wine"
          />
        </SwiperSlide>

        {/* SLIDE 2 */}
        <SwiperSlide>
          <Slide
            image="/slides/slider-2.png"
            title="Fine Dining Experience"
            subtitle="Luxury & Taste"
          />
        </SwiperSlide>

        {/* SLIDE 3 */}
        <SwiperSlide>
          <Slide
            image="/slides/slider-3.png"
            title="Premium Wines"
            subtitle="Selected With Care"
          />
        </SwiperSlide>
      </Swiper>
    </section>
  );
}

/* ---------- Slide Component ---------- */

function Slide({
  image,
  title,
  subtitle,
}: {
  image: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="relative h-screen w-full">
      {/* Background Image */}
      <Image
        src={image}
        alt={title}
        fill
        priority
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
        <p className="tracking-[4px] text-lg text-white uppercase mb-4">
          Est. 1895
        </p>

       
        <h1 className="font-serif text-6xl md:text-7xl mb-5">
          {title}
</h1>


        <h2 className="font-sans text-4xl tracking-[4px]  mb-6 uppercase text-[#d4af37]">

          {subtitle}
        </h2>

        <button className="cursor-pointer border border-[#d4af37] px-8 py-3 tracking-widest uppercase hover:bg-[#d4af37] hover:text-black transition">
          Check Our Menu
        </button>
      </div>
    </div>
  );
}
