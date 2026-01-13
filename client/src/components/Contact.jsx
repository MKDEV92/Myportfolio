import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import axios from 'axios';
import { toast } from 'react-toastify';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post('/api/contact/send', formData);
      
      toast.success('Message sent successfully!');
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      
      // Reset submitted state after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error(error.response?.data?.error || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: <FiMail />,
      title: 'Email',
      value: 'dennacemurangiri12@gmail.com',
      href: 'mailto:dennacemurangiri12@gmail.com'
    },
    {
      icon: <FiPhone />,
      title: 'Phone',
      value: '+254 701 152 721',
      href: 'tel:+2547XXXXXXXXX'
    },
    {
      icon: <FiMapPin />,
      title: 'Location',
      value: 'Nairobi, Kenya',
      href: '#'
    }
  ];

  const socialLinks = [
    {
      icon: <FaGithub />,
      label: 'GitHub',
      href: 'https://github.com/Alxdeveloper',
      color: 'hover:text-gray-800 dark:hover:text-white'
    },
    {
      icon: <FaLinkedin />,
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/denismurangiri',
      color: 'hover:text-blue-600'
    },
    {
      icon: <FaTwitter />,
      label: 'Twitter',
      href: 'https://twitter.com/denismurangiri',
      color: 'hover:text-sky-500'
    }
  ];

  return (
    <section id="contact" className="py-20">
      <div className="section-padding">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Have a project in mind or want to discuss opportunities? I'd love to hear from you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Left Column - Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Contact Information */}
              <div className="glass-effect rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-6 gradient-text">Contact Information</h3>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <a
                      key={index}
                      href={info.href}
                      className="flex items-center space-x-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-100 transition-colors"
                    >
                      <div className="p-3 rounded-lg bg-primary-500/10 text-primary-500">
                        {info.icon}
                      </div>
                      <div>
                        <p className="font-medium">{info.title}</p>
                        <p className="text-gray-600 dark:text-gray-300">{info.value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="glass-effect rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-6 gradient-text">Connect With Me</h3>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex flex-col items-center p-4 rounded-xl bg-gray-50 dark:bg-dark-100 ${social.color} transition-colors`}
                    >
                      <div className="text-2xl mb-2">{social.icon}</div>
                      <span className="text-sm font-medium">{social.label}</span>
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="glass-effect rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-4 gradient-text">Availability</h3>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  Currently available for freelance projects and full-time opportunities.
                  Let's build something amazing together!
                </p>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-green-600 dark:text-green-400 font-medium">
                    Open to opportunities
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="glass-effect rounded-2xl p-8">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 mx-auto rounded-full bg-green-500/10 flex items-center justify-center mb-6">
                      <FiCheckCircle className="w-10 h-10 text-green-500" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Message Sent!</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-8">
                      Thank you for reaching out. I'll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-secondary"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <h3 className="text-2xl font-bold mb-6 gradient-text">Send a Message</h3>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Name Field */}
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          minLength={2}
                          maxLength={100}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 
                                   bg-white dark:bg-dark-100 focus:outline-none focus:ring-2 
                                   focus:ring-primary-500 focus:border-transparent transition-all"
                          placeholder="Enter your name"
                        />
                      </div>

                      {/* Email Field */}
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 
                                   bg-white dark:bg-dark-100 focus:outline-none focus:ring-2 
                                   focus:ring-primary-500 focus:border-transparent transition-all"
                          placeholder="you@example.com"
                        />
                      </div>

                      {/* Message Field */}
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Your Message *
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          minLength={10}
                          maxLength={2000}
                          rows={6}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 
                                   bg-white dark:bg-dark-100 focus:outline-none focus:ring-2 
                                   focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                          placeholder="Tell me about your project or opportunity..."
                        />
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                          Minimum 10 characters
                        </p>
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary flex items-center justify-center space-x-2"
                      >
                        {loading ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <FiSend />
                            <span>Send Message</span>
                          </>
                        )}
                      </button>

                      {/* Privacy Note */}
                      <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                        Your information is secure. I'll only use it to respond to your message.
                      </p>
                    </form>
                  </>
                )}
              </div>

              {/* Response Time */}
              <div className="mt-6 glass-effect rounded-xl p-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                    <FiPhone className="text-blue-500" />
                  </div>
                  <div>
                    <h4 className="font-medium">Quick Response</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      I typically respond within 24 hours
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;