import React from 'react'
import { motion } from 'framer-motion'
import { stepsData } from '../assets/assets'
import { useTheme } from '../context/ThemeContext'

const Steps = () => {
  const { isDark } = useTheme()

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className='flex flex-col items-center justify-center py-12 sm:py-16 lg:py-20 px-4 sm:px-6'
    >
      {/* Section Header */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-8 sm:mb-12"
      >
        <h1 className={`text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}>
          From Text to Image: How It Works
        </h1>
        <p className={`text-sm sm:text-base lg:text-lg ${
          isDark ? 'text-gray-400' : 'text-gray-600'
        }`}>
          Convert Your Words into Visually Striking Images
        </p>
      </motion.div>

      {/* Steps Grid */}
      <div className='w-full max-w-4xl'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'>
          {stepsData.map((item, index) => (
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
              <div className='flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6'>
                {/* Step Icon */}
                <motion.div 
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  className="flex-shrink-0"
                >
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center ${
                    isDark ? 'bg-blue-600/20' : 'bg-blue-50'
                  }`}>
                    <img 
                      width={32} 
                      height={32}
                      src={item.icon} 
                      alt={`Step ${index + 1}`}
                      className="w-8 h-8"
                    />
                  </div>
                </motion.div>

                {/* Step Content */}
                <div className="flex-1 min-w-0">
                  <h2 className={`text-lg sm:text-xl font-semibold mb-2 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {item.title}
                  </h2>
                  <p className={`text-sm sm:text-base leading-relaxed ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Step Number */}
              <div className="absolute top-4 right-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  isDark 
                    ? 'bg-blue-600/30 text-blue-300' 
                    : 'bg-blue-100 text-blue-600'
                }`}>
                  {index + 1}
                </div>
              </div>
            </motion.div>  
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default Steps
