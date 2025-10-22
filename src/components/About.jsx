import { motion } from 'framer-motion'
import { Code2, Rocket, Users, Award } from 'lucide-react'
import './About.css'

const About = () => {
  const features = [
    {
      icon: <Code2 size={32} />,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient backend solutions'
    },
    {
      icon: <Rocket size={32} />,
      title: 'Fast Delivery',
      description: 'Delivering high-quality solutions within tight deadlines'
    },
    {
      icon: <Users size={32} />,
      title: 'Team Player',
      description: 'Collaborating effectively with cross-functional teams'
    },
    {
      icon: <Award size={32} />,
      title: 'Problem Solver',
      description: 'Solving complex technical challenges with innovative solutions'
    }
  ]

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About <span className="gradient-text">Me</span>
        </motion.h2>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Backend Developer & API Architect</h3>
            <p>
              I'm a passionate backend developer with over 3 years of experience in building
              robust and scalable applications. My expertise lies in creating efficient APIs,
              implementing real-time communication systems, and integrating complex automation
              workflows.
            </p>
            <p>
              Currently working at <strong>BotWot</strong>, I've built engagement platforms
              integrating WhatsApp, Instagram, and Facebook, developed real-time chat systems
              with WebSocket, and created intelligent task management solutions using OpenAI APIs.
            </p>
            <p>
              Previously at <strong>Mindpath Tech Pvt. Ltd.</strong>, I designed and implemented
              backend architecture for CRM platforms, built 250+ APIs, and led client communications
              to ensure smooth deployment and satisfaction.
            </p>
            <p>
              I'm passionate about automation, API development, and creating solutions that make
              a real impact. Let's connect and work together on your dream project!
            </p>

            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon">🎓</div>
                <div className="highlight-text">
                  <strong>B.E. Computer Science</strong>
                  <span>Mahakal Institute of Technology (8.46 CGPA)</span>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon">🏆</div>
                <div className="highlight-text">
                  <strong>HackerRank Achievements</strong>
                  <span>Gold Badge in C, 3-Star in C++, 250+ Problems Solved</span>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon">💼</div>
                <div className="highlight-text">
                  <strong>Professional Experience</strong>
                  <span>3+ Years in Backend Development</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-features"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h4>{feature.title}</h4>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
