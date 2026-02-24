import React from 'react'
import Navbar from './Component/navbar'

const page = () => {
  return (
    <>
    <Navbar/>
    <header className='text-center'>
      <h1 className='m-5 text-6xl'>Welcome to our HOME PAGE </h1>
      <p className='text-2xl'>
        this is our home page and we welcome you here - in this webpage we have use - nextjs, typescript and Tailwind
      </p>
      <div className='flex flex-wrap justify-center'>
      <img className='w-96 h-96' src="/img/hero.png" alt="hero_image" />
      </div>
    </header>



    </>
  )
}

export default page
