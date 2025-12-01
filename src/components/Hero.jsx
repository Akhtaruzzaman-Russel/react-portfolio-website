import React from 'react'

import profileImg from "../assets/akhtaruzzaman.jpg"

import {motion} from 'framer-motion'
import { fadeInUp, nameTagAnimation, transitions } from '../utils/animations'

const Hero = () => {

  return (
    <div className='flex flex-col items-center justify-center min-h-[70vh] text-center'>
        
        {/* image and name animation */}
        <div className='relative'>
            <div className='relative mb-8'>
                {/* gradient effect */}

                <div className='absolute inset-0 bg-gradient-to-b from-white/10 to-transparent rounded-full blur-xl '>

                </div>

                {/* static portfolio image */}
                <div className='relative'>
                    <img src={profileImg} alt="Profile Image" className='w-32 h-32 rounded-full z-10 relative' />
                </div>


                {/* animated name tag*/}

                <motion.div 
                initial={nameTagAnimation.initial}
                animate = {nameTagAnimation.animate}
                transition={nameTagAnimation.transition}
                style={{
                    transformOrigin: "center center"
                }}

                className='absolute -rotate-1 -top-0 -right-28 z-30 bg-gray-200 text-black px-4 py-2 rounded-full shadow-lg'>
                    <p className='text-sm font-medium '>Zaman Russel 👋</p>
                </motion.div>


            </div>
        </div>


        {/* heading or title */}
        <motion.h1  

        variants={fadeInUp}
        initial="initial"
        animate = "animate"
        transition={{...transitions.default, delay:0.4}}
        
        className='text-3xl md:text-5xl px-2 md:px-0 font-medium mb-4 max-w-xl'>
            <span className='bg-gradient-to-r from-white via-gray-300 to-gray-500 text-transparent bg-clip-text'>Building Digital </span> <br/>
            <span className='bg-gradient-to-r from-gray-300 via-gray-400 to-gray-500 text-transparent bg-clip-text'> Products, Brands and </span><br/>
            <span className='bg-gradient-to-r from-gray-500 via-gray-600 to-gray-700 text-transparent bg-clip-text'>Experience </span>
            </motion.h1>


        {/* button */}
        <motion.button 
        variants={fadeInUp}
        initial="initial"
        animate = "animate"
        transition={{...transitions.default, delay:0.6}}
        className='border border-gray-600 bg-[#1A1A1A] py-4 px-12 mt-8 text-gray-600 hover:border-gray-400 hover:text-white transition-colors rounded-full cursor-pointer'>Latest Shot</motion.button>

    </div>
  )
}

export default Hero