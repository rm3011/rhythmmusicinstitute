'use client'

import { motion } from 'framer-motion'
import { Music, Keyboard, Guitar, Drum, Piano, Star } from 'lucide-react'

const courses = [
  {
    icon: Piano,
    title: 'Piano',
    level: 'Beginner to Advanced',
    description: 'Western classical, Carnatic, and contemporary styles',
    color: 'from-yellow-400 to-yellow-500',
    duration: 'Flexible Schedule',
  },
  {
    icon: Keyboard,
    title: 'Keyboard',
    level: 'All Levels',
    description: 'Western Classical, Carnatic, Cine-style',
    color: 'from-yellow-400 to-yellow-500',
    duration: 'Flexible Schedule',
  },
  {
    icon: Guitar,
    title: 'Guitar',
    level: 'Beginner to Advanced',
    description: 'Western Classical, Cine-style',
    color: 'from-yellow-400 to-yellow-500',
    duration: 'Flexible Schedule',
  },
  {
    icon: Music,
    title: 'Flute',
    level: 'All Levels',
    description: 'Carnatic, Cine-style',
    color: 'from-yellow-400 to-yellow-500',
    duration: 'Flexible Schedule',
  },
  {
    icon: Drum,
    title: 'Drum-kit',
    level: 'All Levels',
    description: 'Build timing, coordination, and ensemble skills',
    color: 'from-yellow-400 to-yellow-500',
    duration: 'Flexible Schedule',
  },
  {
    icon: Star,
    title: 'Advanced Performance',
    level: 'Advanced',
    description: 'Appear for Trinity College London exams. Earn globally recognized certificates',
    color: 'from-yellow-400 to-yellow-500',
    duration: 'Monthly',
  },
]

export default function CoursesSection() {
  return (
    <section className="section-space blue-depth-reverse relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_0%,rgba(113,137,196,0.10),transparent_60%)]" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our{' '}
            <span className="bg-gradient-to-r from-white to-yellow-400 bg-clip-text text-transparent">
              Courses
            </span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Comprehensive music education for every passion and skill level
          </p>
          <div className="piano-line mt-6 mx-auto w-24 h-px bg-gradient-to-r from-transparent via-yellow-400/50 to-transparent" />
        </motion.div>

        {/* Courses grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 items-stretch gap-5 md:gap-6">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative h-full"
            >
              <div className="relative flex h-full min-h-[300px] flex-col bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-yellow-400/30 transition-colors duration-300">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${course.color} p-3 mb-4`}>
                  <course.icon className="w-full h-full text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-2">{course.title}</h3>
                <p className="text-sm text-yellow-400 mb-2">{course.level}</p>
                <p className="min-h-10 text-white/60 text-sm leading-relaxed mb-5">{course.description}</p>

                {/* Details */}
                <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4 text-sm text-white/50">
                  <span>{course.duration}</span>
                </div>

                {/* Hover effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${course.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}