'use client'

import { motion } from 'framer-motion'
import { ArrowRight, TrendingUp, Users, Zap } from 'lucide-react'

const successCases = [
  {
    id: 1,
    title: 'Manufacturing Excellence',
    subtitle: 'Process Optimization',
    description: 'Transformed a traditional manufacturing company by implementing automated workflows and data-driven decision making, resulting in 40% efficiency improvement and 25% cost reduction.',
    metrics: [
      { label: 'Efficiency Gain', value: '40%', icon: TrendingUp },
      { label: 'Cost Reduction', value: '25%', icon: Zap },
      { label: 'Team Size', value: '150+', icon: Users }
    ],
    image: '/api/placeholder/600/400',
    reverse: false
  },
  {
    id: 2,
    title: 'Digital Transformation',
    subtitle: 'Cloud Migration',
    description: 'Led a complete digital transformation for a mid-size enterprise, migrating legacy systems to cloud infrastructure and implementing modern collaboration tools.',
    metrics: [
      { label: 'Migration Time', value: '6 months', icon: TrendingUp },
      { label: 'Uptime', value: '99.9%', icon: Zap },
      { label: 'User Adoption', value: '95%', icon: Users }
    ],
    image: '/api/placeholder/600/400',
    reverse: true
  },
  {
    id: 3,
    title: 'Retail Innovation',
    subtitle: 'Customer Experience',
    description: 'Redesigned customer journey and implemented AI-powered analytics for a retail chain, increasing customer satisfaction by 60% and sales by 35%.',
    metrics: [
      { label: 'Customer Satisfaction', value: '60%', icon: TrendingUp },
      { label: 'Sales Increase', value: '35%', icon: Zap },
      { label: 'Stores', value: '50+', icon: Users }
    ],
    image: '/api/placeholder/600/400',
    reverse: false
  }
]

export default function SuccessCases() {
  return (
    <section id="success-cases" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl font-heading font-bold text-gray-900 mb-6">
            Success Cases
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Real results from real businesses. See how we've transformed organizations across industries.
          </p>
        </motion.div>

        <div className="space-y-32">
          {successCases.map((caseStudy, index) => (
            <motion.div
              key={caseStudy.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`flex flex-col ${caseStudy.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-20`}
            >
              {/* Content */}
              <div className="flex-1 space-y-8">
                <div>
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-royalBlue font-semibold text-lg"
                  >
                    {caseStudy.subtitle}
                  </motion.span>
                  <motion.h3
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="text-4xl lg:text-5xl font-heading font-bold text-gray-900 mt-2 mb-6"
                  >
                    {caseStudy.title}
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-xl text-gray-600 leading-relaxed"
                  >
                    {caseStudy.description}
                  </motion.p>
                </div>

                {/* Metrics */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-6"
                >
                  {caseStudy.metrics.map((metric, metricIndex) => (
                    <div key={metricIndex} className="text-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-royalBlue to-accentGlow rounded-xl flex items-center justify-center mx-auto mb-3">
                        <metric.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-2xl font-bold text-gray-900">{metric.value}</div>
                      <div className="text-sm text-gray-600">{metric.label}</div>
                    </div>
                  ))}
                </motion.div>

                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 5 }}
                  className="group flex items-center text-royalBlue font-semibold hover:text-accentGlow transition-colors duration-300"
                >
                  Read Full Case Study
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
              </div>

              {/* Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
                className="flex-1"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <div className="aspect-[4/3] bg-gradient-to-br from-royalBlue/10 to-accentGlow/10 flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <div className="w-16 h-16 bg-royalBlue/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <TrendingUp className="w-8 h-8 text-royalBlue" />
                      </div>
                      <p className="text-sm">Case Study Image</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
