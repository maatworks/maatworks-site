'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Zap, Target, Users } from 'lucide-react'

const services = [
  {
    icon: Zap,
    title: 'Process Optimization',
    description: 'Streamline your workflows and eliminate inefficiencies with our data-driven approach to process improvement.',
    features: ['Workflow Analysis', 'Efficiency Metrics', 'Automation Solutions']
  },
  {
    icon: Target,
    title: 'Digital Transformation',
    description: 'Modernize your business with cutting-edge technology solutions tailored to your specific needs.',
    features: ['Cloud Migration', 'System Integration', 'Digital Strategy']
  },
  {
    icon: Users,
    title: 'Team Training',
    description: 'Empower your team with the skills and knowledge needed to thrive in the digital age.',
    features: ['Skill Assessment', 'Custom Training', 'Ongoing Support']
  }
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl font-heading font-bold text-gray-900 mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We provide comprehensive solutions to transform your business and drive sustainable growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -8, 
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(65, 105, 225, 0.15)"
              }}
              className="group relative bg-white rounded-3xl p-8 shadow-card hover:shadow-premium transition-all duration-300 border border-gray-100 h-full"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-royalBlue/5 to-accentGlow/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="w-16 h-16 bg-gradient-to-br from-royalBlue to-accentGlow rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-heading font-semibold text-gray-900 mb-4">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 bg-royalBlue rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <motion.button
                  whileHover={{ x: 5 }}
                  className="group/btn flex items-center text-royalBlue font-semibold hover:text-accentGlow transition-colors duration-300 self-start"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
