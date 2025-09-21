'use client'

import { motion } from 'framer-motion'
import { TrendingUp, DollarSign, Clock, Users, Target, Zap } from 'lucide-react'

const kpiData = [
  {
    icon: TrendingUp,
    value: '+27%',
    label: 'Efficiency Gain',
    description: 'Average improvement across all projects',
    color: 'from-emerald-400 to-teal-500'
  },
  {
    icon: DollarSign,
    value: '€120K',
    label: 'Cost Savings',
    description: 'Annual savings per client',
    color: 'from-blue-400 to-cyan-500'
  },
  {
    icon: Clock,
    value: '480h',
    label: 'Time Saved',
    description: 'Hours saved per year',
    color: 'from-purple-400 to-pink-500'
  },
  {
    icon: Users,
    value: '150+',
    label: 'Teams Trained',
    description: 'Organizations transformed',
    color: 'from-orange-400 to-red-500'
  },
  {
    icon: Target,
    value: '95%',
    label: 'Success Rate',
    description: 'Project completion rate',
    color: 'from-indigo-400 to-purple-500'
  },
  {
    icon: Zap,
    value: '3x',
    label: 'ROI Multiplier',
    description: 'Average return on investment',
    color: 'from-yellow-400 to-orange-500'
  }
]

export default function InsightDashboard() {
  return (
    <section id="insights" className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl font-heading font-bold text-gray-900 mb-6">
            Insight Dashboard
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From complex data to clear insights — simplified for decision makers.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {kpiData.map((kpi, index) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -8, 
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(65, 105, 225, 0.15)"
              }}
              className="group relative rounded-3xl bg-white/80 backdrop-blur-sm p-8 shadow-card hover:shadow-premium transition-all duration-300 border border-white/20"
            >
              {/* Glassmorphism Background */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/40 to-white/10"></div>
              
              {/* Content */}
              <div className="relative z-10">
                <div className={`flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${kpi.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <kpi.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-4xl font-bold text-gray-900 mb-2 group-hover:text-royalBlue transition-colors duration-300">
                  {kpi.value}
                </h3>
                
                <p className="text-lg font-semibold text-gray-700 mb-2 group-hover:text-gray-900 transition-colors duration-300">
                  {kpi.label}
                </p>
                
                <p className="text-sm text-gray-500 group-hover:text-gray-600 transition-colors duration-300">
                  {kpi.description}
                </p>
              </div>
              
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-royalBlue/5 to-accentGlow/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
