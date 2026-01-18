import React from 'react'
import NavBar from '../components/Navbar'
import Header from '../components/Header'


const Home = () => {
  return (
    <div className='flex flex-col items-center justify-center min-h-s bg-[url("/bg_img.png")] bg-cover bg-center'>
      <NavBar />
      <Header />
    </div>
  )
}

export default Home