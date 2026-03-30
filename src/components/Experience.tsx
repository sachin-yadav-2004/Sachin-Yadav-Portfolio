import { motion } from 'framer-motion'
import { GraduationCap, Briefcase } from 'lucide-react'
import { timelineItems } from '../data/timeline'
import { fadeInLeft, fadeInRight } from '../utils/animations'

interface ExperienceProps {
  theme: 'dark' | 'light'
}

export default function Experience({ theme }: ExperienceProps) {
  const isDark = theme === 'dark'

  return (
    <section id="experience" className={`py-24 ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Journey</span>
          <h2 className={`text-4xl sm:text-5xl font-bold mt-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Experience & Education
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className={`absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 hidden md:block ${
            isDark ? 'bg-white/10' : 'bg-slate-200'
          }`} />

          <div className="flex flex-col gap-12">
            {timelineItems.map((item, i) => {
              const isLeft = i % 2 === 0
              const Icon = item.type === 'education' ? GraduationCap : Briefcase
              const variants = isLeft ? fadeInLeft : fadeInRight

              return (
                <motion.div
                  key={item.id}
                  variants={variants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className={`relative flex items-center gap-8 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col md:flex-row`}
                >
                  {/* Card */}
                  <div className={`flex-1 ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
                    <div
                      className={`inline-block p-6 rounded-2xl border transition-all hover:border-primary/40 ${
                        isDark
                          ? 'bg-white/5 border-white/10'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className={`flex items-center gap-2 mb-1 ${isLeft ? 'md:justify-end' : 'justify-start'}`}>
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                          item.type === 'education'
                            ? 'bg-primary/10 text-primary'
                            : 'bg-accent/10 text-accent'
                        }`}>
                          {item.type === 'education' ? 'Education' : 'Work'}
                        </span>
                      </div>
                      <h3 className={`text-lg font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {item.title}
                      </h3>
                      <p className="text-primary text-sm font-medium mb-1">{item.organization}</p>
                      <p className={`text-xs mb-3 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{item.period}</p>
                      <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Center icon */}
                  <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                    item.type === 'education'
                      ? 'bg-primary text-white'
                      : 'bg-accent text-white'
                  }`}>
                    <Icon size={20} />
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
