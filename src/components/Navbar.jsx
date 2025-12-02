import React, { useState } from 'react'
import { IoMailOutline } from "react-icons/io5";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
  return (
    <header className='border border-gray-600 border-r-0 border-l-0'>

      <div className=' max-w-7xl mx-auto flex justify-between items-center p-6 relative '>

            <div className='flex items-center gap-2'> 
                <span className='p-2 bg-gray-800 rounded-full'><IoMailOutline className='text-white' /></span>
                <span className={`${isMenuOpen ? 'hidden' : 'block'}`}>admin@gmail.com</span>
            </div>

            {/* Mobile menu Button */}
            <div className='md:hidden z-50 ' onClick={()=>setIsMenuOpen(!isMenuOpen)}>
              <div className={`w-6 h-0.5 bg-gray-300 transition-all ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}>

              </div>
              <div className={`w-6 h-0.5 bg-gray-300 my-1.5 transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></div>
              <div className={`w-6 h-0.5 bg-gray-300  transition-all ${isMenuOpen ? '-rotate-45 -' : ''}`}></div>
            </div>

            {/* Desktop nevigation */}

            <nav className='hidden md:block'>
              <ul className='flex space-x-6'>
                <li> 
                  <a href="#" className='text-gray-300 hover:text-white '>LinkedIn  </a>
                  <span className='ml-3 text-gray-300'>/</span>
                </li>
                <li> 
                  <a href="#" className='text-gray-300 hover:text-white '>Dribble </a>
                                    <span className='ml-3 text-gray-300'>/</span>
                </li>
                <li> 
                  <a href="#" className='text-gray-300 hover:text-white '>Instagram</a>
                </li>
              </ul>
            </nav>

            {/* Mobile Nevigation menu */}
            <nav className={`h-screen w-64 top-0 right-0 bg-black/95 fixed md:hidden transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} flex items-center justify-center z-40`}>

              <ul className='space-y-8 flex flex-col text-center'>
                <li>
                  <a href="#" onClick={()=> setIsMenuOpen(false)} className='text-xl text-gray-300 hover:text-white'>LinkedIn</a>
                </li>
                <li>
                  <a href="#" onClick={()=> setIsMenuOpen(false)} className='text-xl text-gray-300 hover:text-white'>Dribble</a>
                </li>
                <li>
                  <a href="#" onClick={()=> setIsMenuOpen(false)} className='text-xl text-gray-300 hover:text-white'>Instagram</a>
                </li>

              </ul>
            </nav>

            {/* overlay */}

            {
              isMenuOpen && (
                <div className='fixed md:hidden inset-0 bg-black/60 z-30' onClick={()=>setIsMenuOpen(false)}></div>
              )
            }

      </div>


    </header>
  )
}

export default Navbar 