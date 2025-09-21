import Head from 'next/head'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Zap, 
  Target, 
  Users, 
  ArrowRight, 
  CheckCircle, 
  BarChart3, 
  Cloud, 
  Settings,
  Brain,
  Shield,
  Clock
} from 'lucide-react'

const services = [
  {
    icon: Zap,
    title: 'Process Optimization',
    description: 'Streamline your workflows and eliminate inefficiencies with our data-driven approach to process improvement.',
    features: [
      'Workflow Analysis & Mapping',
      'Efficiency Metrics & KPIs',
      'Automation Solutions',
      'Performance Monitoring',
      'Continuous Improvement'
    ],
    benefits: [
      '40% average efficiency gain',
      '25% cost reduction',
      'Improved quality control',
      'Faster delivery times'
    ],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Target,
    title: 'Digital Transformation',
    description: 'Modernize your business with cutting-edge technology solutions tailored to your specific needs.',
    features: [
      'Cloud Migration Strategy',
      'System Integration',
      'Digital Strategy Planning',
      'Technology Assessment',
      'Change Management'
    ],
    benefits: [
      'Scalable infrastructure',
      'Enhanced security',
      'Improved collaboration',
      'Future-proof technology'
    ],
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Users,
    title: 'Team Training & Development',
    description: 'Empower your team with the skills and knowledge needed to thrive in the digital age.',
    features: [
      'Skill Assessment & Analysis',
      'Custom Training Programs',
      'Leadership Development',
      'Ongoing Support & Mentoring',
      'Certification Programs'
    ],
    benefits: [
      'Increased productivity',
      'Higher employee satisfaction',
      'Reduced turnover',
      'Enhanced innovation'
    ],
    color: 'from-emerald-500 to-teal-500'
  }
]

const additionalServices = [
  {
    icon: BarChart3,
    title: 'Data Analytics & Insights',
    description: 'Transform raw data into actionable business intelligence.',
    features: ['Data Visualization', 'Predictive Analytics', 'Custom Dashboards', 'Real-time Reporting']
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'Secure, scalable cloud infrastructure for modern businesses.',
    features: ['Cloud Architecture', 'Migration Services', 'Security Implementation', 'Cost Optimization']
  },
  {
    icon: Settings,
    title: 'System Integration',
    description: 'Seamlessly connect your existing systems and applications.',
    features: ['API Development', 'Legacy System Integration', 'Data Synchronization', 'Workflow Automation']
  },
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    description: 'Leverage artificial intelligence to automate and optimize processes.',
    features: ['Process Automation', 'Predictive Modeling', 'Natural Language Processing', 'Computer Vision']
  },
  {
    icon: Shield,
    title: 'Cybersecurity',
    description: 'Protect your business with comprehensive security solutions.',
    features: ['Security Assessment', 'Threat Monitoring', 'Compliance Management', 'Incident Response']
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock support to keep your systems running smoothly.',
    features: ['Technical Support', 'System Monitoring', 'Emergency Response', 'Performance Optimization']
  }
]

const processSteps = [
  {
    step: '01',
    title: 'Discovery & Analysis',
    description: 'We begin by understanding your current processes, challenges, and goals through comprehensive analysis.'
  },
  {
    step: '02',
    title: 'Strategy Development',
    description: 'Based on our findings, we develop a customized strategy tailored to your specific needs and objectives.'
  },
  {
    step: '03',
    title: 'Implementation',
    description: 'Our expert team implements the solution with minimal disruption to your daily operations.'
  },
  {
    step: '04',
    title: 'Monitoring & Optimization',
    description: 'We continuously monitor performance and optimize the solution to ensure maximum efficiency and ROI.'
  }
]

export default function Services() {
  return (
    <>
      <Head>
        <title>Services - Maatworks Business Transformation Solutions</title>
        <meta name="description" content="Discover Maatworks' comprehensive business transformation services including process optimization, digital transformation, and team training solutions." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-royalBlue to-navy overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat'
          }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl lg:text-6xl font-heading font-bold text-white mb-6"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed"
          >
            Comprehensive business transformation solutions designed to drive efficiency, 
            innovation, and sustainable growth for your organization.
          </motion.p>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-heading font-bold text-gray-900 mb-6">Core Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our flagship services that deliver the most significant impact for your business.
            </p>
          </motion.div>

          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-20`}
              >
                {/* Content */}
                <div className="flex-1 space-y-8">
                  <div>
                    <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6`}>
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-6">
                      {service.title}
                    </h3>
                    <p className="text-xl text-gray-600 leading-relaxed mb-8">
                      {service.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-4">What We Deliver</h4>
                    <ul className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-600">
                          <CheckCircle className="w-5 h-5 text-royalBlue mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-4">Expected Results</h4>
                    <ul className="space-y-3">
                      {service.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-center text-gray-600">
                          <ArrowRight className="w-5 h-5 text-royalBlue mr-3 flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href="/contact">
                    <motion.button
                      whileHover={{ x: 5 }}
                      className="group flex items-center text-royalBlue font-semibold hover:text-accentGlow transition-colors duration-300"
                    >
                      Get Started
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                    </motion.button>
                  </Link>
                </div>

                {/* Visual */}
                <div className="flex-1">
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                    <div className="aspect-[4/3] bg-gradient-to-br from-royalBlue/10 to-accentGlow/10 flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <div className={`w-24 h-24 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                          <service.icon className="w-12 h-12 text-white" />
                        </div>
                        <p className="text-sm">Service Visualization</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-heading font-bold text-gray-900 mb-6">Additional Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized solutions to complement your core business transformation needs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group bg-white rounded-3xl p-8 shadow-card hover:shadow-premium transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-royalBlue to-accentGlow rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-heading font-semibold text-gray-900 mb-4">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 bg-royalBlue rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-heading font-bold text-gray-900 mb-6">Our Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A proven methodology that ensures successful project delivery and maximum ROI.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="relative mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-royalBlue to-accentGlow rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">{step.step}</span>
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-royalBlue to-accentGlow transform translate-x-10"></div>
                  )}
                </div>
                <h3 className="text-2xl font-heading font-semibold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-royalBlue to-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-heading font-bold text-white mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto">
              Let's discuss how our services can help you achieve your business goals and drive sustainable growth.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(255, 255, 255, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="group relative overflow-hidden rounded-full bg-white px-8 py-4 text-royalBlue font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get Started Today
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-royalBlue to-accentGlow opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
