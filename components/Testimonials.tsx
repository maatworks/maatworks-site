'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechCorp',
    quote: 'Maatworks transformed our operations completely. The efficiency gains were immediate and substantial. Their team understood our challenges and delivered solutions that exceeded our expectations.',
    avatar: 'SJ',
    company: 'TechCorp'
  },
  {
    name: 'Michael Chen',
    role: 'CTO, InnovateLab',
    quote: 'Their digital transformation approach aligned perfectly with our business goals. The implementation was seamless and the results speak for themselves. Highly recommended for any organization.',
    avatar: 'MC',
    company: 'InnovateLab'
  },
  {
    name: 'Emma Rodriguez',
    role: 'Operations Director, GrowthCo',
    quote: 'The data insights they provided helped us make better decisions faster. ROI was evident within months, and our team productivity increased by 40%. Outstanding work.',
    avatar: 'ER',
    company: 'GrowthCo'
  }
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-br from-navy via-royalBlue to-accentGlow relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat'
        }}></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it. Here's what industry leaders say about working with Maatworks.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -8, 
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(255, 255, 255, 0.1)"
              }}
              className="group relative rounded-3xl bg-white/10 backdrop-blur-md p-8 shadow-card hover:shadow-premium transition-all duration-300 border border-white/20"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-20">
                <Quote className="w-8 h-8 text-white" />
              </div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Stars */}
                <div className="flex items-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                {/* Quote */}
                <blockquote className="text-lg text-white/90 italic mb-8 leading-relaxed group-hover:text-white transition-colors duration-300">
                  "{testimonial.quote}"
                </blockquote>
                
                {/* Avatar and Info */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-royalBlue to-accentGlow text-white font-bold text-lg">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-white group-hover:text-blue-100 transition-colors duration-300">
                      {testimonial.name}
                    </p>
                    <p className="text-white/70 text-sm group-hover:text-white/90 transition-colors duration-300">
                      {testimonial.role}
                    </p>
                    <p className="text-white/60 text-xs group-hover:text-white/80 transition-colors duration-300">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-white/5 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-300/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-purple-300/20 rounded-full blur-lg animate-pulse delay-500"></div>
    </section>
  )
}
