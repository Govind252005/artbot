import React, { useContext, useState } from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'
import { Appcontext } from '../context/AppContext'
import { useTheme } from '../context/ThemeContext'

const Result = () => {
    const [image, setimage] = useState(assets.sample_img_1)
    const [isImageLoaded, setIsImageLoaded] = useState(false)
    const [loading, setloading] = useState(false)
    const [input, setinput] = useState('')
    const { isDark } = useTheme()
    
    const {generateImage} = useContext(Appcontext)

    const onSubmitHandler = async (e) => {
        e.preventDefault()
        setloading(true)
        setIsImageLoaded(false) //  Reset image state

        if(input){
            const generatedImage = await generateImage(input) //  Store result
            if(generatedImage){ //  Check if image was generated
                setIsImageLoaded(true)
                setimage(generatedImage) // Use generated image
            }
        }
        setloading(false)
    }

    return (
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className='pb-16 px-4 sm:px-6 lg:px-8'
        >
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className='text-center py-8 sm:py-12'
                >
                    <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${
                        isDark ? 'text-white' : 'text-gray-900'
                    }`}>
                        AI Image Generator
                    </h1>
                    <p className={`text-base sm:text-lg ${
                        isDark ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                        Generate stunning images from text
                    </p>
                </motion.div>
                
                {/* Main Content */}
                <div className='flex flex-col items-center space-y-8'>
                    {/* Image Display */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className={`w-full max-w-lg aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 ${
                            isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-100'
                        }`}
                    >
                        {loading ? (
                            <div className='w-full h-full flex items-center justify-center'>
                                <div className='text-center space-y-4'>
                                    <motion.div 
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                        className='w-12 h-12 sm:w-16 sm:h-16 border-4 border-blue-600 border-t-transparent rounded-full mx-auto'
                                    />
                                    <div className="space-y-2">
                                        <p className={`text-lg font-semibold ${
                                            isDark ? 'text-white' : 'text-gray-900'
                                        }`}>
                                            Creating your image...
                                        </p>
                                        <p className={`text-sm ${
                                            isDark ? 'text-gray-400' : 'text-gray-600'
                                        }`}>
                                            This may take a few seconds
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <motion.img 
                                src={image} 
                                alt="Generated" 
                                className='w-full h-full object-cover'
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                            />
                        )}
                    </motion.div>
                    
                    {/* Input Form */}
                    {!isImageLoaded && (
                        <motion.form 
                            onSubmit={onSubmitHandler} 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.5 }}
                            className='w-full max-w-2xl space-y-4'
                        >
                            <div className="relative">
                                <input 
                                    onChange={(e) => setinput(e.target.value)} 
                                    value={input} 
                                    type="text" 
                                    placeholder='Describe what you want to generate...' 
                                    className={`w-full px-4 sm:px-6 py-3 sm:py-4 rounded-xl border-2 text-base focus:ring-4 transition-all duration-300 ${
                                        isDark 
                                            ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500/20' 
                                            : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500/20'
                                    }`}
                                />
                                <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                                    <motion.button 
                                        type="submit" 
                                        disabled={loading || !input.trim()}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className='px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl'
                                    >
                                        Generate
                                    </motion.button>
                                </div>
                            </div>
                            
                            {/* Tips */}
                            <div className={`text-center text-sm ${
                                isDark ? 'text-gray-400' : 'text-gray-600'
                            }`}>
                                <p>Try: "A futuristic city at sunset" or "A cute cat wearing sunglasses"</p>
                            </div>
                        </motion.form>
                    )}
                    
                    {/* Action Buttons */}
                    {isImageLoaded && (
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            className='flex flex-col sm:flex-row gap-4 w-full max-w-md'
                        >
                            <motion.button 
                                onClick={() => {
                                    setIsImageLoaded(false)
                                    setimage(assets.sample_img_1)
                                    setinput('')
                                }} 
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`flex-1 px-6 py-3 rounded-xl font-semibold transition-all duration-300 border-2 ${
                                    isDark 
                                        ? 'border-gray-600 text-gray-300 hover:bg-gray-800 hover:border-gray-500' 
                                        : 'border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'
                                }`}
                            >
                                Generate Another
                            </motion.button>
                            <motion.a 
                                href={image} 
                                download="artbot_generated_image.png" 
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className='flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-center transition-all duration-300 shadow-lg hover:shadow-xl'
                            >
                                Download Image
                            </motion.a>
                        </motion.div>
                    )}
                </div>
            </div>
        </motion.div>
    )
}
export default Result