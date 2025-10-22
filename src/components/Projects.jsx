import { motion } from 'framer-motion'
import { ExternalLink, Github, Smartphone, Globe, Gamepad2 } from 'lucide-react'
import './Projects.css'

const Projects = () => {
  const projects = [
    {
      title: 'eBotify / aiBotify CRM',
      category: 'Enterprise Platform',
      description: 'Comprehensive CRM platform for business management with WhatsApp campaigns, live chat, customer management, and real-time analytics.',
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'WebSocket', 'OpenAI API'],
      icon: <Globe size={40} />,
      highlights: [
        'Built 250+ RESTful APIs',
        'Real-time communication with WebSocket',
        'RBAC implementation',
        'ChatGPT integration'
      ]
    },
    {
      title: 'Engagement Platform',
      category: 'Social Media Integration',
      description: 'Unified engagement platform integrating WhatsApp, Instagram, and Facebook with live chat, sentiment analysis, and automated task management.',
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'WebSocket', 'OpenAI', 'Meta APIs'],
      icon: <Globe size={40} />,
      highlights: [
        'Multi-platform integration',
        'AI-powered sentiment analysis',
        'Real-time notifications',
        'Automated post scheduling'
      ]
    },
    {
      title: 'Online Content Downloader',
      category: 'Android Application',
      description: 'Android app to download videos from multiple social media platforms including YouTube, WhatsApp, Instagram, and Facebook.',
      technologies: ['Android Studio', 'Java', 'XML', 'Adobe XD'],
      icon: <Smartphone size={40} />,
      highlights: [
        'Multi-platform support',
        'User-friendly interface',
        'Fast download speeds',
        'Background downloads'
      ]
    },
    {
      title: 'Number Cube',
      category: 'Puzzle Game',
      description: 'Single-player sliding tile puzzle game designed to enhance logical thinking and problem-solving skills.',
      technologies: ['Python', 'Visual Studio'],
      icon: <Gamepad2 size={40} />,
      highlights: [
        'Engaging gameplay',
        'Multiple difficulty levels',
        'Score tracking',
        'Clean UI design'
      ]
    },
    {
      title: 'CubixSys Website',
      category: 'Web Development',
      description: 'Responsive corporate website showcasing IT system design services, posts, events, and job opportunities.',
      technologies: ['WordPress', 'PHP', 'MySQL', 'CSS'],
      icon: <Globe size={40} />,
      highlights: [
        'Fully responsive design',
        'Content management',
        'SEO optimized',
        'Fast loading times'
      ]
    },
    {
      title: 'WhatsApp Automation Flows',
      category: 'Automation',
      description: 'Custom WhatsApp automation solutions for multiple clients enabling automated responses, workflows, and customer engagement.',
      technologies: ['Node.js', 'Express.js', 'WhatsApp API', 'MongoDB'],
      icon: <Globe size={40} />,
      highlights: [
        'Delivered 4 clients in <2 days each',
        'Custom workflow builder',
        'Real-time analytics',
        'High reliability'
      ]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 }
    }
  }

  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Featured <span className="gradient-text">Projects</span>
        </motion.h2>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <div className="project-icon">{project.icon}</div>

              <div className="project-category">{project.category}</div>

              <h3>{project.title}</h3>

              <p className="project-description">{project.description}</p>

              <div className="project-highlights">
                {project.highlights.map((highlight, idx) => (
                  <span key={idx} className="highlight-badge">{highlight}</span>
                ))}
              </div>

              <div className="project-tech">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="projects-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3>Let's Build Something Amazing Together!</h3>
          <p>I'm always excited to work on innovative projects. Have an idea? Let's discuss!</p>
          <button
            className="btn-primary"
            onClick={() => {
              const contactSection = document.querySelector('#contact')
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' })
              }
            }}
          >
            Start a Project
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
