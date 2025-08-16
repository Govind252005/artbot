import React, { useContext } from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'
import { Appcontext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const Header = () => {
    const { user, setshowLogin } = useContext(Appcontext)
    const { isDark } = useTheme()
    const navigate = useNavigate()
    
    const onClickHandler = () => {
        if (user) {
            navigate('/result')
        } else {
            setshowLogin(true)
        }
    }

    return (
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className='flex flex-col justify-center items-center py-8 px-4 sm:px-6'
        >
            {/* Hero Badge */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className={`inline-flex text-center gap-2 px-4 sm:px-6 py-2 rounded-full border transition-all duration-300 mb-6 sm:mb-8 ${
                    isDark 
                        ? 'bg-gray-800/50 border-gray-600 text-gray-300' 
                        : 'bg-white/80 border-neutral-300 text-stone-600'
                }`}
            >
                <p className='text-xs sm:text-sm font-medium'>Your Imagination, Our AI — The Ultimate Text-to-Image Tool</p>
                <img src={assets.star_icon} alt="" className="w-4 h-4" />
            </motion.div>

            {/* Main Heading */}
            <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className={`text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-center leading-tight mb-6 ${
                    isDark ? 'text-white' : 'text-gray-900'
                }`}
            >
                <span className="block sm:inline">Turn text to </span>
                <span className='bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>
                    Image
                </span>
                <span className="block sm:inline">, in seconds</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className={`text-center max-w-xs sm:max-w-lg lg:max-w-xl mx-auto text-sm sm:text-base lg:text-lg leading-relaxed mb-8 ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                }`}
            >
                Let your imagination run wild. With AI, your words become stunning visuals in just seconds.
            </motion.p>

            {/* CTA Button */}
            <motion.button 
                onClick={onClickHandler} 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className='bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 sm:px-8 lg:px-12 py-3 sm:py-3.5 rounded-full font-semibold text-sm sm:text-base lg:text-lg flex items-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300 mb-12 sm:mb-16'
            >
                Generate Images
                <img className='h-5 sm:h-6' src={assets.star_group} alt="" />
            </motion.button>

            {/* Sample Images Grid */}
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className='w-full max-w-4xl'
            >
                <div className='grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3 lg:gap-4 justify-items-center mb-4'>
                    {Array(6).fill('').map((item, index) => (
                        <motion.img 
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.2 + (index * 0.1), duration: 0.5 }}
                            whileHover={{ scale: 1.1, rotate: 2 }}
                            className={`rounded-lg cursor-pointer transition-all duration-300 shadow-md hover:shadow-lg ${
                                'w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 object-cover'
                            }`}
                            src={index % 2 === 0 ? assets.sample_img_2 : assets.sample_img_1} 
                            alt={`Sample ${index + 1}`}
                        />
                    ))}
                </div>

                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.8, duration: 0.5 }}
                    className={`text-center text-xs sm:text-sm ${
                        isDark ? 'text-gray-500' : 'text-neutral-600'
                    }`}
                >
                    Generated images from ARTBOT
                </motion.p>
            </motion.div>
        </motion.div>
    )
}

export default Header