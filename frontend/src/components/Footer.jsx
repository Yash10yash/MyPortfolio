import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaHeart } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <motion.p
            className="flex items-center gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            © {currentYear} Yash Gupta. Made with{' '}
            <FaHeart className="text-red-500 animate-pulse" /> using MERN Stack
          </motion.p>

          <motion.div
            className="flex items-center gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <a
              href="mailto:yg745192@gmail.com"
              className="hover:text-primary-400 transition-colors flex items-center gap-2"
            >
              <FaEnvelope /> Email
            </a>
            <a
              href="tel:+919713319182"
              className="hover:text-primary-400 transition-colors flex items-center gap-2"
            >
              <FaPhone /> Phone
            </a>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

