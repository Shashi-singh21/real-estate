import React from 'react'
import brand_img from "../assets/brand_img.png"
import {motion} from "framer-motion"
const About = () => {
  return (
    <motion.div 
    initial={{opacity:0 , y:100}}
    transition={{duration:1.5}}
    whileInView={{opacity:1 , y:0}}
    viewport={{once:true}}
    className='flex flex-col items-center justify-center container mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden' id='About'>
    <h1 className='text-2xl sm:text-4xl font-bold mb-2'>About</h1>
    <p className='text-gray-500 max-w-80 text-center mb-8'>Passionate About Properties,Dedicated to your vision</p>
    <div className='flex flex-col  items-center md:items-start md:gap-20'>
     <img src={brand_img} alt="" />
     <div className='flex flex-col items-center md:items-start mt-10 text-gray-600'>
        <div className='grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28'>
            <div>
              <p className='text-4xl font-medium text-gray-800'>10+</p>
              <p>Years of Excellence</p>
            </div>
            <div>
              <p className='text-4xl font-medium text-gray-800'>12+</p>
              <p>Projects completed</p>
            </div>
            <div>
              <p className='text-4xl font-medium text-gray-800'>20+</p>
              <p>Mt. sq.feet deleivered</p>
            </div>
            <div>
              <p className='text-4xl font-medium text-gray-800'>25+</p>
              <p>Ongoing projects</p>
            </div>
        </div>
        <p className='my-8 max-w-lg'>Real estate refers to property consisting of land, buildings, and natural resources like water or minerals. It includes residential, commercial, and industrial properties. Investing in real estate is often seen as a stable and long-term way to build wealth. The market is influenced by factors such as location, demand, economy, and government policies.</p>
        <button 
        onClick={() => window.open("https://www.investopedia.com/terms/r/realestate.asp","_blank")}
        className='bg-blue-600 text-white px-8 py-2 rounded'>Learn More</button>
     </div>
    </div>
    </motion.div>
  )
}

export default About
