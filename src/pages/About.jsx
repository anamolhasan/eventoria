// MyCarousel.jsx
import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import {Navigation, Pagination,Thumbs, Autoplay  } from 'swiper/modules';
// import {   } from 'swiper';

import 'swiper/css';
import 'swiper/css/thumbs';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import Hero from '../components/Hero';
import '../components/carusel.css'

const About = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  

  return (
    <div className="container mx-auto">
      {/* Main Swiper */}
      <Swiper
        modules={[Thumbs, Autoplay, Navigation, Pagination]}
        thumbs={{ swiper: thumbsSwiper }}
        autoplay={{ delay: 1000, disableOnInteraction: false }}
        loop={true}
        spaceBetween={10}
        navigation={true}
        pagination={{clickable:true}}
        className="mb-4 bg-green-700"
      >
        {/* {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative ">
              <img src={slide.img} alt={slide.title} className="w-full h-60 rounded-lg" />
         
            </div>
          </SwiperSlide>
        ))} */}
        <SwiperSlide>
           <Hero />
          
        </SwiperSlide>
        <SwiperSlide>
           <Hero />
          
        </SwiperSlide>
        <SwiperSlide>
           <Hero />
          
        </SwiperSlide>
      </Swiper>

    
    </div>
  );
};

export default About;
