import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin } from 'lucide-react'
import './Experience.css'

const Experience = () => {
  const experiences = [
    {
      company: 'BotWot',
      position: 'Software Developer - Backend',
      period: 'Feb 2025 - Present',
      location: 'Remote',
      description: 'Building advanced engagement platforms and automation solutions',
      achievements: [
        'Built Engagement Platform integrating WhatsApp, Instagram, and Facebook for unified customer interaction',
        'Developed Live Chat (DMs & comments) with WebSocket-based real-time communication',
        'Designed Live Dashboard showing follower trends, likes, sentiment/emotion analytics, and channel-wise engagement insights',
        'Created Social Feeds to display posts and threaded comments',
        'Implemented Task Manager to detect critical issues using OpenAI APIs and manage task lifecycle',
        'Added Schedule Post feature for automated publishing across platforms',
        'Delivered WhatsApp automation flows for 4 clients in under 2 days each'
      ]
    },
    {
      company: 'Mindpath Tech Pvt. Ltd.',
      position: 'Software Developer - Backend',
      period: 'Dec 2022 - Feb 2025',
      location: 'Hybrid',
      description: 'Development and enhancement of eBotify and aiBotify CRM platforms',
      achievements: [
        'Designed and implemented backend architecture for WhatsApp campaigns, live chat (WebSocket), customer management, and appointment scheduling',
        'Integrated advanced features like RBAC, ChatGPT, and OpenAI APIs to enhance user interaction',
        'Built 250+ APIs and integrated them with MongoDB and PostgreSQL for fast, reliable data operations',
        'Led client communications, resolving issues and gathering requirements for smooth deployment',
        'Collaborated with cross-functional teams to enhance system performance, scalability, and efficiency',
        'Implemented real-time analytics dashboards for business insights'
      ]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <section id="experience" className="experience">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Professional <span className="gradient-text">Experience</span>
        </motion.h2>

        <motion.div
          className="timeline"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="timeline-item"
              variants={itemVariants}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <motion.div
                  className="experience-card"
                  whileHover={{ scale: 1.02, y: -5 }}
                >
                  <div className="experience-header">
                    <div className="company-logo">
                      <Briefcase size={32} />
                    </div>
                    <div className="experience-info">
                      <h3>{exp.position}</h3>
                      <h4>{exp.company}</h4>
                      <div className="experience-meta">
                        <span className="meta-item">
                          <Calendar size={16} />
                          {exp.period}
                        </span>
                        <span className="meta-item">
                          <MapPin size={16} />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="experience-description">{exp.description}</p>

                  <div className="experience-achievements">
                    <h5>Key Achievements:</h5>
                    <ul>
                      {exp.achievements.map((achievement, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.1 }}
                        >
                          {achievement}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
