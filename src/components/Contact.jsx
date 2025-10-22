import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MessageCircle, Linkedin, Github, MapPin, Send } from 'lucide-react'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission (you can integrate with a backend or email service)
    setTimeout(() => {
      setSubmitMessage('Thank you for reaching out! I will get back to you soon.')
      setIsSubmitting(false)
      setFormData({ name: '', email: '', subject: '', message: '' })

      setTimeout(() => {
        setSubmitMessage('')
      }, 5000)
    }, 1500)
  }

  const contactMethods = [
    {
      icon: <Mail size={24} />,
      title: 'Email',
      value: 'surajjoshi461@gmail.com',
      action: () => window.location.href = 'mailto:surajjoshi461@gmail.com'
    },
    {
      icon: <Phone size={24} />,
      title: 'Phone',
      value: '+91 6265682863',
      action: () => window.location.href = 'tel:+916265682863'
    },
    {
      icon: <MessageCircle size={24} />,
      title: 'WhatsApp',
      value: 'Chat on WhatsApp',
      action: () => window.open('https://wa.me/916265682863', '_blank')
    },
    {
      icon: <Linkedin size={24} />,
      title: 'LinkedIn',
      value: 'Connect on LinkedIn',
      action: () => window.open('https://www.linkedin.com/in/suraj-joshi-723123231/', '_blank')
    },
    {
      icon: <Github size={24} />,
      title: 'GitHub',
      value: 'View on GitHub',
      action: () => window.open('https://github.com/Surajjoshi461', '_blank')
    },
    {
      icon: <MapPin size={24} />,
      title: 'Location',
      value: 'Indore, Madhya Pradesh, India',
      action: null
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Get In <span className="gradient-text">Touch</span>
        </motion.h2>

        <div className="contact-content">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Let's Work Together</h3>
            <p>
              I'm always excited to discuss new projects, creative ideas, or opportunities
              to be part of your vision. Feel free to reach out through any of the channels below.
            </p>

            <motion.div
              className="contact-methods"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {contactMethods.map((method, index) => (
                <motion.div
                  key={index}
                  className={`contact-method ${method.action ? 'clickable' : ''}`}
                  variants={itemVariants}
                  whileHover={method.action ? { scale: 1.05, x: 10 } : {}}
                  onClick={method.action}
                >
                  <div className="method-icon">{method.icon}</div>
                  <div className="method-info">
                    <h4>{method.title}</h4>
                    <p>{method.value}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="contact-form-container"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Project Inquiry"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Tell me about your project..."
                />
              </div>

              <motion.button
                type="submit"
                className="btn-primary submit-btn"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send size={20} />
              </motion.button>

              {submitMessage && (
                <motion.div
                  className="submit-message"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {submitMessage}
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
