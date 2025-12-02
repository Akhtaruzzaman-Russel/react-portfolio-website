import React from 'react'
import { motion } from 'framer-motion'
import { fadeInUp, transitions } from './../utils/animations';

const Footer = () => {
  return (
    <motion.footer 
    variants={fadeInUp}
    initial = "initial"
    animate = "animate"
    transition={{...transitions.default, delay: 0.4}}
    
    className='bg-black border-t border-gray-700/80 py-8 px-4 md:px-6 '>
        
        <div className='max-w-6xl flex mx-auto flex-col md:flex-row text-sm items-center justify-between'>
            <p>© 2026 All Rights Reserved</p>

            <div className='flex gap-4 mt-4 md:mt-0'>
                <a href="#" className='hover:text-white transition-colors'>LinkedIn</a>
                <span>/</span>
                <a href="#" className='hover:text-white transition-colors'>Dribble</a>
                <span>/</span>
                <a href="#" className='hover:text-white transition-colors'>Instagram</a>
            </div>
        </div>

    </motion.footer>
  )
}

export default Footer 