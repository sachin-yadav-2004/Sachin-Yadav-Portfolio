import { motion } from 'framer-motion'
import { MapPin, GraduationCap, Zap, Lightbulb, Target, Shuffle } from 'lucide-react'
import { siteConfig } from '../data/site'
import { fadeInUp, fadeInLeft, fadeInRight, staggerChildren } from '../utils/animations'

const iconMap: Record<string, React.ElementType> = {
  Zap, Lightbulb, Target, Shuffle,
}

interface AboutProps {
  theme: 'dark' | 'light'
}

export default function About({ theme }: AboutProps) {
  const isDark = theme === 'dark'

  return (
    <section id="about" className={`py-24 ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">About Me</span>
          <h2 className={`text-4xl sm:text-5xl font-bold mt-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Who I Am
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: bio */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className={`text-lg leading-relaxed mb-8 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {siteConfig.bio}
            </p>
            <p className={`text-base leading-relaxed mb-8 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              My goal: <span className={`font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>{siteConfig.goals}</span>
            </p>

            <div className="flex flex-col gap-3">
              <div className={`flex items-center gap-3 text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                <MapPin size={16} className="text-primary flex-shrink-0" />
                <span>{siteConfig.location}</span>
              </div>
              <div className={`flex items-center gap-3 text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                <GraduationCap size={16} className="text-primary flex-shrink-0" />
                <span>{siteConfig.education}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {siteConfig.hobbies.map((h) => (
                <span
                  key={h}
                  className={`px-3 py-1 rounded-full text-sm border ${
                    isDark
                      ? 'border-white/10 text-slate-400 bg-white/5'
                      : 'border-slate-200 text-slate-600 bg-white'
                  }`}
                >
                  {h}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: strengths */}
          <motion.div
            variants={staggerChildren}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {siteConfig.strengths.map((s) => {
              const Icon = iconMap[s.icon] ?? Zap
              return (
                <motion.div
                  key={s.label}
                  variants={fadeInRight}
                  className={`p-5 rounded-2xl border transition-all duration-300 hover:border-primary/40 hover:-translate-y-1 ${
                    isDark
                      ? 'bg-white/5 border-white/10 hover:bg-white/8'
                      : 'bg-white border-slate-200 hover:shadow-md'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                    <Icon size={20} className="text-primary" />
                  </div>
                  <h3 className={`font-semibold text-sm mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {s.label}
                  </h3>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {s.description}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
