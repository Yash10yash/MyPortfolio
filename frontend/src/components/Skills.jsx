import { motion } from 'framer-motion'
import {
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaJava,
  FaCode,
  FaServer,
  FaBrain,
  FaUsers,
  FaComments,
  FaHandshake,
  FaLightbulb,
} from 'react-icons/fa'
import { SiMongodb, SiExpress, SiMysql, SiPostgresql } from 'react-icons/si'
import { TbApi } from 'react-icons/tb'

const Skills = () => {
  const technicalSkills = [
    { name: 'MongoDB', icon: SiMongodb, color: 'text-green-500' },
    { name: 'Express.js', icon: SiExpress, color: 'text-gray-800 dark:text-gray-200' },
    { name: 'React.js', icon: FaReact, color: 'text-blue-500' },
    { name: 'Node.js', icon: FaNodeJs, color: 'text-green-600' },
    { name: 'Java SE', icon: FaJava, color: 'text-orange-500' },
    { name: 'MySQL', icon: SiMysql, color: 'text-blue-600' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: 'text-blue-700' },
    { name: 'REST APIs', icon: TbApi, color: 'text-purple-500' },
    { name: 'JWT Authentication', icon: FaServer, color: 'text-red-500' },
    { name: 'Google Maps API', icon: FaCode, color: 'text-yellow-500' },
    { name: 'Data Structures & Algorithms', icon: FaBrain, color: 'text-indigo-500' },
    { name: 'DBMS', icon: FaDatabase, color: 'text-cyan-500' },
  ]

  const softSkills = [
    { name: 'Teamwork & Collaboration', icon: FaUsers },
    { name: 'Communication', icon: FaComments },
    { name: 'Interpersonal Skills', icon: FaHandshake },
    { name: 'Problem Solving', icon: FaLightbulb },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  }

  return (
    <section id="skills" className="section-container">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">
          Technologies and tools I work with to build amazing applications
        </p>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-6 max-w-6xl mx-auto mb-12 sm:mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {technicalSkills.map((skill, index) => {
            const IconComponent = skill.icon
            return (
              <motion.div
                key={skill.name}
                className="card text-center group cursor-pointer"
                variants={itemVariants}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <IconComponent
                  className={`text-2xl sm:text-3xl md:text-4xl mx-auto mb-2 sm:mb-3 ${skill.color} group-hover:scale-110 transition-transform`}
                />
                <p className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 leading-tight">
                  {skill.name}
                </p>
              </motion.div>
            )
          })}
        </motion.div>

        <h3 className="text-2xl sm:text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
          Soft Skills
        </h3>

        <motion.div
          className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {softSkills.map((skill, index) => {
            const IconComponent = skill.icon
            return (
              <motion.div
                key={skill.name}
                className="card text-center"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <IconComponent className="text-2xl sm:text-3xl mx-auto mb-2 sm:mb-3 text-primary-600 dark:text-primary-400" />
                <p className="text-sm sm:text-base font-medium text-gray-700 dark:text-gray-300 px-2">{skill.name}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Skills

