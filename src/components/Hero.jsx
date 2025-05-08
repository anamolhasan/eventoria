import React, { useState } from 'react'
import { Autoplay, Navigation, Pagination, Thumbs } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';


import 'swiper/css';
import 'swiper/css/thumbs';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import '../components/carousel.css'

import Carousel1 from './carousel/Carousel1';
import Carousel2 from './carousel/Carousel2';
import Carousel3 from './carousel/Carousel3';




const Hero = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
 
   
 
   return (
	 <div className="container mx-auto mt-10">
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
		  <Carousel1 />
		   
		 </SwiperSlide>
		 <SwiperSlide>
	      <Carousel2 />
		   
		 </SwiperSlide>
		 <SwiperSlide>
			<Carousel3 />
		   
		 </SwiperSlide>
	   </Swiper>
 
	 
	 </div>
   );
}

export default Hero