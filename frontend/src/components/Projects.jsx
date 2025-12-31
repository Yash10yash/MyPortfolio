import { motion } from 'framer-motion'
import { SiReact, SiNodedotjs, SiMongodb, SiExpress, SiPostgresql, SiVercel } from 'react-icons/si'
import { FaLock } from 'react-icons/fa'

const Projects = () => {
  const projects = [
    {
      title: 'Uber Clone Web Application',
      description:
        'A full-stack ride-sharing application with separate modules for riders and drivers, featuring real-time tracking and fare calculation.',
      techStack: ['MERN Stack', 'Google Maps API', 'JWT Authentication', 'REST APIs'],
      features: [
        'Rider and Driver modules',
        'Google Maps API for real-time tracking, routing, and fare calculation',
        'JWT authentication',
        'RESTful APIs',
        'Responsive UI',
      ],
      icons: [SiReact, SiNodedotjs, SiMongodb, SiExpress],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Full-Stack AI SaaS Application',
      description:
        'A comprehensive AI-powered SaaS platform with multiple AI tools and subscription management.',
      techStack: ['PERN Stack', 'Clerk Authentication', 'Neon PostgreSQL', 'Vercel'],
      features: [
        'AI tools: article generation, image generation, background & object removal, resume analysis',
        'Authentication & subscriptions using Clerk',
        'Serverless PostgreSQL (Neon)',
        'Deployed on Vercel',
        'Worked as Backend Developer designing scalable APIs',
      ],
      icons: [SiReact, SiNodedotjs, SiPostgresql, SiVercel, FaLock],
      color: 'from-purple-500 to-pink-500',
    },
  ]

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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="projects" className="section-container bg-gray-50 dark:bg-gray-800/50">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">
          Showcasing my recent work and projects built with modern technologies
        </p>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="card group"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              {/* Tech Stack Icons */}
              <div className="flex gap-3 mb-4">
                {project.icons.map((Icon, iconIndex) => (
                  <Icon
                    key={iconIndex}
                    className="text-2xl sm:text-3xl text-gray-600 dark:text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors"
                  />
                ))}
              </div>

              <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-gray-900 dark:text-white">
                {project.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4 leading-relaxed">
                {project.description}
              </p>

              {/* Features */}
              <div className="mb-4">
                <h4 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mb-2">Features:</h4>
                <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  {project.features.map((feature, featureIndex) => (
                    <li key={featureIndex}>{feature}</li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.techStack.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-2 sm:px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Projects

