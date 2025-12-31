import { motion } from 'framer-motion'
import { FaTrophy, FaCertificate, FaCode, FaAward, FaRocket } from 'react-icons/fa'
import { SiLeetcode, SiCodechef, SiMicrosoftazure, SiOracle, SiIbm, SiHackerrank } from 'react-icons/si'

const Achievements = () => {
  const achievements = [
    {
      icon: FaCode,
      title: '100+ Problems Solved',
      platform: 'LeetCode',
      description: 'Consistent problem-solving practice',
      color: 'text-orange-500',
      bgColor: 'bg-orange-100 dark:bg-orange-900/30',
      platformIcon: SiLeetcode,
    },
    {
      icon: FaCode,
      title: '250+ Problems Solved',
      platform: 'CodeChef',
      description: 'Competitive programming challenges',
      color: 'text-red-500',
      bgColor: 'bg-red-100 dark:bg-red-900/30',
      platformIcon: SiCodechef,
    },
    {
      icon: FaRocket,
      title: 'IoT Bootcamp Participation',
      platform: 'IoT Bootcamp',
      description: 'Participated in comprehensive IoT training program',
      color: 'text-blue-500',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
      platformIcon: FaRocket,
    },
  ]

  const certifications = [
    {
      name: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
      issuer: 'Oracle',
      icon: SiOracle,
      color: 'text-red-600',
      bgColor: 'bg-red-100 dark:bg-red-900/30',
    },
    {
      name: 'IBM SkillsBuild – Learn Java',
      issuer: 'IBM',
      icon: SiIbm,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    },
    {
      name: 'HackerRank Java (Basic)',
      issuer: 'HackerRank',
      icon: SiHackerrank,
      color: 'text-green-500',
      bgColor: 'bg-green-100 dark:bg-green-900/30',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="achievements" className="section-container">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Achievements & Certifications</h2>
        <p className="section-subtitle">
          Recognition of my dedication to continuous learning and skill development
        </p>

        {/* Achievements */}
        <div className="mb-16">
          <div className="flex items-center justify-center gap-3 mb-8">
            <FaTrophy className="text-primary-600 dark:text-primary-400 text-3xl" />
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Achievements</h3>
          </div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon
              const PlatformIcon = achievement.platformIcon
              return (
                <motion.div
                  key={index}
                  className="card text-center"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className={`${achievement.bgColor} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <IconComponent className={`text-3xl ${achievement.color}`} />
                  </div>
                  <h4 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                    {achievement.title}
                  </h4>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <PlatformIcon className={`text-2xl ${achievement.color}`} />
                    <p className="text-primary-600 dark:text-primary-400 font-semibold">
                      {achievement.platform}
                    </p>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {achievement.description}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* Certifications */}
        <div>
          <div className="flex items-center justify-center gap-3 mb-8">
            <FaCertificate className="text-primary-600 dark:text-primary-400 text-3xl" />
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Certifications</h3>
          </div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {certifications.map((cert, index) => {
              const IconComponent = cert.icon
              return (
                <motion.div
                  key={index}
                  className="card"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className={`${cert.bgColor} w-16 h-16 rounded-full flex items-center justify-center mb-4`}>
                    <IconComponent className={`text-3xl ${cert.color}`} />
                  </div>
                  <h4 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                    {cert.name}
                  </h4>
                  <p className="text-primary-600 dark:text-primary-400 font-semibold">
                    {cert.issuer}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

export default Achievements

