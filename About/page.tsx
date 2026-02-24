import React from 'react'
import Navbar from '../Component/navbar'

const About = () => {
  return (
    <>
      <Navbar/>
      <header className='text-center'>
      <h1 className='m-5 text-6xl'>Welcome to our ABOUT PAGE </h1>
      <p className='text-2xl'></p>
        this is our About US page - 
      <div className='flex flex-wrap justify-center'>
      <img className='w-96 h-96' src="/img/2d_about_us_2.png" alt="hero_image" />
      </div>
    </header>


    </>
  )
}

export default About
