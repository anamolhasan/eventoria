import React from 'react'
import Hero from '../components/Hero'
import Cards from '../components/Cards'
import { Helmet } from 'react-helmet'


const Home = () => {
  return (
    <div className='container mx-auto '>
       <Helmet>
        <title>Home | Eventoria</title>
        <meta name="description" content="This is your profile page on Eventoria." />
      </Helmet>
      <Hero />
      <Cards />
    </div>
  )
}

export default Home