import React from 'react'
import Hero from '../components/Hero'
import Cards from '../components/Cards'
import About from './About'

const Home = () => {
  return (
    <div className='container mx-auto '>
      <About />
      <Hero />
      <Cards />
    </div>
  )
}

export default Home