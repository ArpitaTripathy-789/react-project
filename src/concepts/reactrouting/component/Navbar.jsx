import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='h-[60px] w-full bg-gradient-to-r from-sky-400 to-fuchsia-500  flex items-center justify-around'>
      <div className='h-full w-[15%] flex items-center justify-center font-serif font-extrabold tracking-[3px] text-white'>LOGO</div>
      
        <ul className='h-full w-[40%] flex items-center justify-around text-white'>
            <li className='font-medium hover:bg-blue-400 text-white'><Link to="/home">Home</Link></li>
        <li className='font-medium  hover:bg-blue-400 text-white '><Link to="/about">about</Link></li>
        <li className='font-medium  hover:bg-blue-400 text-white'><Link to="/project">project</Link></li>
        <li  className='font-medium  hover:bg-blue-400 text-white'><Link to="/contact">contacts</Link></li></ul>
      
      <button className='pl-[20px] pr-[20px] p-[8px] bg-violet-500 rounded-[5px] text-white'>Login</button>
    </div>
  )
}

export default Navbar