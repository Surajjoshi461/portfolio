import { motion } from 'framer-motion'
import { Database, Server, Code, Wrench } from 'lucide-react'
import './Skills.css'

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code size={32} />,
      title: 'Languages',
      skills: [
        { name: 'JavaScript', level: 95 },
        { name: 'Node.js', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'C/C++', level: 85 }
      ]
    },
    {
      icon: <Server size={32} />,
      title: 'Frameworks',
      skills: [
        { name: 'Express.js', level: 95 },
        { name: 'REST APIs', level: 95 },
        { name: 'WebSocket', level: 90 },
        { name: 'GraphQL', level: 80 }
      ]
    },
    {
      icon: <Database size={32} />,
      title: 'Databases',
      skills: [
        { name: 'MongoDB', level: 95 },
        { name: 'PostgreSQL', level: 85 },
        { name: 'Redis', level: 80 },
        { name: 'MySQL', level: 80 }
      ]
    },
    {
      icon: <Wrench size={32} />,
      title: 'Tools & Others',
      skills: [
        { name: 'Git', level: 90 },
        { name: 'Docker', level: 80 },
        { name: 'AWS', level: 75 },
        { name: 'OpenAI APIs', level: 90 }
      ]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  }

  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Technical <span className="gradient-text">Skills</span>
        </motion.h2>

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              className="skill-category"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <div className="category-header">
                <div className="category-icon">{category.icon}</div>
                <h3>{category.title}</h3>
              </div>

              <div className="category-skills">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-progress"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: idx * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="skills-highlights"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="highlight-box">
            <h4>Specializations</h4>
            <div className="highlight-tags">
              <span>API Development</span>
              <span>Real-time Systems</span>
              <span>WebSocket</span>
              <span>Automation</span>
              <span>ChatGPT Integration</span>
              <span>RBAC</span>
              <span>WhatsApp API</span>
              <span>Social Media APIs</span>
              <span>CRM Systems</span>
              <span>Microservices</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
