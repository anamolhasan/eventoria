// MyCarousel.jsx
// import React, { useState } from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import {Navigation, Pagination,Thumbs, Autoplay  } from 'swiper/modules';
// import {   } from 'swiper';

import { Helmet } from "react-helmet";
// import Carousel1 from "../components/carousel/Carousel1";
// import Carousel2 from "../components/carousel/Carousel2";
// import Carousel3 from "../components/carousel/Carousel3";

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
     <Helmet>
        <title>About | Eventoria</title>
        <meta name="description" content="This is your profile page on Eventoria." />
      </Helmet>
      <div className="max-w-4xl mx-auto p-6 text-gray-800">
      <h1 className="text-3xl font-bold mb-4">About Us</h1>
      <p className="mb-4">
        Welcome to <span className="font-semibold">Eventoria</span> – your
        go-to platform for managing events, bookings, and user authentication.
        This application is designed to offer seamless login and signup
        experiences, including social authentication using Google.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Features</h2>
      <ul className="list-disc pl-6 mb-4">
        <li>Email/password based login system</li>
        <li>Google sign-in integration using Firebase</li>
        <li>User-friendly dashboard and booking forms</li>
        <li>Protected routes using React Router</li>
        <li>Real-time user state management with Context API</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Technologies Used</h2>
      <ul className="list-disc pl-6 mb-4">
        <li>React & React Router</li>
        <li>Firebase Authentication</li>
        <li>Tailwind CSS for UI styling</li>
        <li>React Toastify for notifications</li>
        <li>Context API for global state</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Our Mission</h2>
      <p className="mb-4">
        We aim to simplify event and booking management through easy-to-use and
        secure user authentication processes. This project is ideal for
        developers learning authentication, routing, and user state management
        in React.
      </p>

      <p className="text-sm text-gray-600">© {new Date().getFullYear()} Eventoria. All rights reserved.</p>
    </div>
   </>
  );
};

export default About;
