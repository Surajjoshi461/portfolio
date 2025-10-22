import { motion } from 'framer-motion'
import { Download, Mail, Phone, MessageCircle, Linkedin, Github, ArrowRight } from 'lucide-react'
import './Hero.css'

const Hero = () => {
  const handleDownloadResume = () => {
    const link = document.createElement('a')
    link.href = '/Suraj_Joshi_Resume.pdf'
    link.download = 'Suraj_Joshi_Resume.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleEmail = () => {
    window.location.href = 'mailto:surajjoshi461@gmail.com'
  }

  const handlePhone = () => {
    window.location.href = 'tel:+916265682863'
  }

  const handleWhatsApp = () => {
    window.open('https://wa.me/916265682863', '_blank')
  }

  const handleLinkedIn = () => {
    window.open('https://www.linkedin.com/in/suraj-joshi-723123231/', '_blank')
  }

  const handleGithub = () => {
    window.open('https://github.com/Surajjoshi461', '_blank')
  }

  const handleHireMe = () => {
    const contactSection = document.querySelector('#contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="hero-badge" variants={itemVariants}>
          <span className="badge-dot"></span>
          Available for opportunities
        </motion.div>

        <motion.h1 className="hero-title" variants={itemVariants}>
          Hi, I'm <span className="gradient-text">Suraj Joshi</span>
        </motion.h1>

        <motion.h2 className="hero-subtitle" variants={itemVariants}>
          Backend Developer | API Architect | Automation Expert
        </motion.h2>

        <motion.p className="hero-description" variants={itemVariants}>
          A highly motivated software backend developer with hands-on experience in building
          and optimizing scalable applications. Specialized in Node.js, Express.js, MongoDB,
          and real-time communication systems. Built <span className="highlight">250+ APIs</span> and
          delivered solutions for multiple enterprise clients.
        </motion.p>

        <motion.div className="hero-stats" variants={itemVariants}>
          <div className="stat-item">
            <div className="stat-number">3+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">250+</div>
            <div className="stat-label">APIs Built</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">20+</div>
            <div className="stat-label">Projects Delivered</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">100%</div>
            <div className="stat-label">Client Satisfaction</div>
          </div>
        </motion.div>

        <motion.div className="hero-buttons" variants={itemVariants}>
          <button className="btn-primary" onClick={handleHireMe}>
            Hire Me <ArrowRight size={20} />
          </button>
          <button className="btn-secondary" onClick={handleDownloadResume}>
            <Download size={20} /> Download Resume
          </button>
        </motion.div>

        <motion.div className="hero-social" variants={itemVariants}>
          <motion.button
            className="social-icon"
            onClick={handleEmail}
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.95 }}
            title="Email"
          >
            <Mail size={20} />
          </motion.button>
          <motion.button
            className="social-icon"
            onClick={handlePhone}
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.95 }}
            title="Phone"
          >
            <Phone size={20} />
          </motion.button>
          <motion.button
            className="social-icon"
            onClick={handleWhatsApp}
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.95 }}
            title="WhatsApp"
          >
            <MessageCircle size={20} />
          </motion.button>
          <motion.button
            className="social-icon"
            onClick={handleLinkedIn}
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.95 }}
            title="LinkedIn"
          >
            <Linkedin size={20} />
          </motion.button>
          <motion.button
            className="social-icon"
            onClick={handleGithub}
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.95 }}
            title="GitHub"
          >
            <Github size={20} />
          </motion.button>
        </motion.div>

        <motion.div
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="scroll-mouse">
            <div className="scroll-wheel"></div>
          </div>
          <span>Scroll Down</span>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
