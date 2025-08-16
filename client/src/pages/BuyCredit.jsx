import React from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { assets } from '../assets/assets'

const BuyCredit = () => {
  const { isDark } = useTheme()

  const plans = [
    {
      name: 'Basic',
      credits: 100,
      price: 10,
      features: ['100 Credits', 'Standard Quality', 'Email Support', '30 Days Validity'],
      popular: false
    },
    {
      name: 'Pro',
      credits: 500,
      price: 40,
      features: ['500 Credits', 'High Quality', 'Priority Support', '90 Days Validity', 'Commercial License'],
      popular: true
    },
    {
      name: 'Enterprise',
      credits: 2000,
      price: 120,
      features: ['2000 Credits', 'Ultra Quality', '24/7 Support', '1 Year Validity', 'Commercial License', 'API Access'],
      popular: false
    }
  ]

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className='py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8'
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className='text-center mb-12 sm:mb-16'
        >
          <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Choose Your Plan
          </h1>
          <p className={`text-base sm:text-lg max-w-2xl mx-auto ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Select the perfect plan for your creative needs. Get more credits, better quality, and premium features.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10'>
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                delay: 0.4 + (index * 0.1), 
                duration: 0.6,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`relative p-6 sm:p-8 rounded-2xl transition-all duration-300 border-2 ${
                plan.popular
                  ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20'
                  : isDark
                    ? 'border-gray-700 bg-gray-800/50 hover:bg-gray-800/70'
                    : 'border-gray-200 bg-white hover:bg-gray-50'
              } shadow-lg hover:shadow-xl`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                >
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    Most Popular
                  </div>
                </motion.div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-6">
                <h3 className={`text-xl sm:text-2xl font-bold mb-2 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {plan.name}
                </h3>
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <img src={assets.credit_star} alt="credits" className="w-6 h-6" />
                  <span className={`text-lg font-semibold ${
                    isDark ? 'text-blue-400' : 'text-blue-600'
                  }`}>
                    {plan.credits} Credits
                  </span>
                </div>
                <div className="space-y-1">
                  <div className={`text-4xl sm:text-5xl font-bold ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    ${plan.price}
                  </div>
                  <div className={`text-sm ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    One-time payment
                  </div>
                </div>
              </div>

              {/* Features List */}
              <div className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <motion.div
                    key={featureIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + (featureIndex * 0.1), duration: 0.5 }}
                    className="flex items-center space-x-3"
                  >
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                      plan.popular
                        ? 'bg-blue-500'
                        : isDark
                          ? 'bg-green-600'
                          : 'bg-green-500'
                    }`}>
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className={`text-sm sm:text-base ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Purchase Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3 sm:py-4 rounded-xl font-semibold text-base transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg hover:shadow-xl'
                    : isDark
                      ? 'bg-gray-700 text-white hover:bg-gray-600 border border-gray-600'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-200'
                }`}
              >
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-16 sm:mt-20 text-center"
        >
          <h2 className={`text-2xl sm:text-3xl font-bold mb-8 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Frequently Asked Questions
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {[
              {
                question: "How do credits work?",
                answer: "Each image generation uses 1 credit. Credits never expire and can be used anytime."
              },
              {
                question: "Can I upgrade later?",
                answer: "Yes! You can purchase additional credits anytime. Your existing credits will be added to your account."
              },
              {
                question: "What's the image quality?",
                answer: "All plans generate high-quality images. Pro and Enterprise plans offer enhanced resolution and detail."
              },
              {
                question: "Is there a refund policy?",
                answer: "We offer a 30-day money-back guarantee if you're not satisfied with our service."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + (index * 0.1), duration: 0.5 }}
                className={`text-left p-6 rounded-xl ${
                  isDark ? 'bg-gray-800/50' : 'bg-gray-50'
                }`}
              >
                <h3 className={`font-semibold mb-2 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {faq.question}
                </h3>
                <p className={`text-sm ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default BuyCredit