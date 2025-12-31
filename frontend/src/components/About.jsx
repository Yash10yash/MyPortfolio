import { motion } from 'framer-motion'
import { FaGraduationCap, FaMapMarkerAlt } from 'react-icons/fa'

const About = () => {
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

  const education = [
    {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'Technocrats Institute of Technology, Bhopal',
      cgpa: 'CGPA: 7.83',
      period: '2022–2026',
    },
    {
      degree: 'Higher Secondary (12th)',
      institution: 'HP Public Higher Secondary School, Gairatganj, Raisen (MP)',
      cgpa: '76.8%',
      period: '2021',
    },
    {
      degree: 'High School (10th)',
      institution: 'HP Public Higher Secondary School, Gairatganj, Raisen (MP)',
      cgpa: '74.2%',
      period: '2019',
    },
  ]

  return (
    <section id="about" className="section-container bg-gray-50 dark:bg-gray-800/50">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          Get to know more about my background, education, and career goals
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Objective */}
          <motion.div
            className="card"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4 text-primary-600 dark:text-primary-400">
              Objective
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Goal-oriented engineering graduate actively developing expertise in MERN stack,
              Core Java, Data Structures & Algorithms, and DBMS. Seeking opportunities to apply
              skills in real-world software development and grow as a software developer.
            </p>
          </motion.div>

          {/* Location */}
          <motion.div
            className="card"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <FaMapMarkerAlt className="text-primary-600 dark:text-primary-400 text-2xl" />
              <h3 className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                Location
              </h3>
            </div>
            <p className="text-lg text-gray-700 dark:text-gray-300">
              Bhopal, Madhya Pradesh, India
            </p>
          </motion.div>
        </div>

        {/* Education */}
        <motion.div
          className="mt-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <FaGraduationCap className="text-primary-600 dark:text-primary-400 text-3xl" />
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">Education</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                className="card"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <h4 className="text-lg sm:text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {edu.degree}
                </h4>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-2">{edu.institution}</p>
                <p className="text-primary-600 dark:text-primary-400 font-semibold mb-1">
                  {edu.cgpa}
                </p>
                <p className="text-gray-500 dark:text-gray-500 text-sm">{edu.period}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default About

