// MyCarousel.jsx
// import React, { useState } from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import {Navigation, Pagination,Thumbs, Autoplay  } from 'swiper/modules';
// import {   } from 'swiper';

import Carousel1 from "../components/carousel/Carousel1";
import Carousel2 from "../components/carousel/Carousel2";
import Carousel3 from "../components/carousel/Carousel3";

// import 'swiper/css';
// import 'swiper/css/thumbs';
// import 'swiper/css/navigation';
// import 'swiper/css/pagination';
// import 'swiper/css/autoplay';
// import Hero from '../components/Hero';
// import '../components/carusel.css'

const About = () => {
  // const [thumbsSwiper, setThumbsSwiper] = useState(null);

  

  return (
   <>
   <Carousel3 />
   <Carousel1 />
   <Carousel2 />
   </>
  );
};

export default About;
