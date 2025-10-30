import React from 'react'
import { testimonialsData } from '../assets/assets'
import { assets } from '../assets/assets'
import { motion } from "motion/react"

const Testimonials = () => {
  return (
    <div>
      <motion.div
                      initial={{ opacity: 0, x: 100 }}
                      transition={{ duration: 1 }}
                      whileInView={{ opacity: 1, x: 0 }}  // also fixed opacity value
                      viewport={{ once: true }}
       className='container mx-auto py-10 lg:px-32 w-full overflow-hidden' id='Testimonails'>
        <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Customer <span className='underline underline-offset-4 decoration-4 under font-light'>Testimonails</span></h1>
        <p className='text-center text-gray-500 mb-12 max-w-80 mx-auto'>Real Stories from Those who Found With Us</p>

        <div className='flex flex-wrap justify-center gap-8'>
        {testimonialsData.map((testimonials, index) => (
            <div key={index} className='max-w-[340px] border-cyan-950  shadow-md rounded px-8 py-12 text-center'>
                <img className='w-20 h-20 rounded-full mx-auto mb-4 ' src={testimonials.image} alt={testimonials.alt} />
                <h2 className='text-xl text-gray-700 font-medium'>{testimonials.name}</h2>
                <p className='text-gray-500 mb-4 text:sm'>{testimonials.text}</p>
                <div className='flex justify-center gap-1 text-red-500 mb-4'>
                {Array.from({ length: testimonials?.rating || 0 }, (_, index) => (
  <img key={index} src={assets.star_icon} alt='star' />
))}

                </div>

                </div>
        ))}
        </div>
        </motion.div>
    </div>
  )
}

export default Testimonials