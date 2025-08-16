import React, { useContext } from 'react'
import { motion } from 'framer-motion'
import { assets, testimonialsData } from '../assets/assets'
import { Appcontext } from '../context/AppContext'
import { useTheme } from '../context/ThemeContext'

const Testimonials = () => {
    const { isDark } = useTheme()
   
    return (
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className='py-16 sm:py-20 lg:py-24 px-4 sm:px-6'
        >
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${
                        isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                        Customer Testimonials
                    </h1>
                    <p className={`text-base sm:text-lg ${
                        isDark ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                        What Our Users Are Saying
                    </p>
                </motion.div>

                {/* Testimonials Grid */}
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8'>
                    {testimonialsData.map((testimonial, index) => (
                        <motion.div 
                            key={index}
                            initial={{ opacity: 0, y: 30, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ 
                                delay: 0.4 + (index * 0.1), 
                                duration: 0.6,
                                type: "spring",
                                stiffness: 100
                            }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.02, y: -5 }}
                            className={`p-6 sm:p-8 rounded-xl cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl border ${
                                isDark 
                                    ? 'bg-gray-800/50 border-gray-700 hover:bg-gray-800/70' 
                                    : 'bg-white/80 border-gray-200 hover:bg-white'
                            }`}
                        >
                            <div className='flex flex-col items-center text-center space-y-4'>
                                {/* Profile Image */}
                                <motion.div
                                    whileHover={{ scale: 1.1 }}
                                    className="relative"
                                >
                                    <img 
                                        src={testimonial.image} 
                                        alt={testimonial.name} 
                                        className='w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-4 border-blue-100 dark:border-blue-900/50' 
                                    />
                                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
                                </motion.div>

                                {/* User Info */}
                                <div className="space-y-1">
                                    <h2 className={`text-lg sm:text-xl font-bold ${
                                        isDark ? 'text-white' : 'text-gray-900'
                                    }`}>
                                        {testimonial.name}
                                    </h2>
                                    <p className={`text-sm ${
                                        isDark ? 'text-blue-400' : 'text-blue-600'
                                    } font-medium`}>
                                        {testimonial.role}
                                    </p>
                                </div>

                                {/* Rating Stars */}
                                <div className='flex justify-center space-x-1'>
                                    {Array(testimonial.stars).fill().map((item, starIndex) => (
                                        <motion.img 
                                            key={starIndex}
                                            initial={{ opacity: 0, scale: 0 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.6 + (starIndex * 0.1), duration: 0.3 }}
                                            viewport={{ once: true }}
                                            src={assets.rating_star} 
                                            alt="star" 
                                            className="w-5 h-5"
                                        />
                                    ))}
                                </div>

                                {/* Testimonial Text */}
                                <blockquote className={`text-sm sm:text-base leading-relaxed italic ${
                                    isDark ? 'text-gray-300' : 'text-gray-600'
                                }`}>
                                    "{testimonial.text}"
                                </blockquote>

                                {/* Quote Icon */}
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                    isDark ? 'bg-blue-600/20' : 'bg-blue-50'
                                }`}>
                                    <svg className={`w-4 h-4 ${
                                        isDark ? 'text-blue-400' : 'text-blue-600'
                                    }`} fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                                    </svg>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    )
}

export default Testimonials
