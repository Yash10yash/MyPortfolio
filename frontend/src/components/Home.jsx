import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaCode } from 'react-icons/fa'

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center section-container pt-24 relative">
      <motion.div
        className="text-center max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Profile Photo */}
        <motion.div
          variants={itemVariants}
          className="mb-6 sm:mb-8"
        >
          <motion.div
            className="relative inline-block"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 mx-auto">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-400 via-primary-500 to-purple-500 p-1 shadow-lg"></div>
              <div className="relative rounded-full overflow-hidden bg-white dark:bg-gray-800 p-1">
                <img
                  src="/profile-photo.jpg.png"
                  alt="Yash Gupta - MERN Stack Developer"
                  className="w-full h-full object-cover rounded-full"
                  onError={(e) => {
                    // If image doesn't exist, show a placeholder with initials
                    e.target.style.display = 'none'
                    const placeholder = e.target.parentElement.querySelector('.placeholder')
                    if (placeholder) placeholder.style.display = 'flex'
                  }}
                />
                <div className="placeholder w-full h-full rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white text-3xl sm:text-4xl md:text-5xl font-bold shadow-inner" style={{ display: 'none' }}>
                  YG
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-primary-600 to-purple-600 dark:from-primary-400 dark:to-purple-400 bg-clip-text text-transparent px-4"
        >
          Yash Gupta
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-700 dark:text-gray-300 mb-3 sm:mb-4 px-4"
        >
          MERN Stack Developer
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-6 sm:mb-8 max-w-2xl mx-auto px-4"
        >
          B.Tech Computer Science student passionate about building scalable web applications
          using MongoDB, Express, React, and Node.js
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 mb-8 sm:mb-12 px-4"
        >
          <motion.a
            href="#contact"
            className="btn-primary inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] text-base sm:text-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get In Touch
          </motion.a>
          <motion.a
            href="mailto:yg745192@gmail.com"
            className="btn-secondary inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] text-base sm:text-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaEnvelope /> Email Me
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center gap-6 text-2xl"
        >
          <motion.a
            href="mailto:yg745192@gmail.com"
            className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            whileHover={{ scale: 1.2, y: -5 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Email"
          >
            <FaEnvelope />
          </motion.a>
          <motion.a
            href="tel:+919713319182"
            className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            whileHover={{ scale: 1.2, y: -5 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Phone"
          >
            <FaPhone />
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2"></div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Home

