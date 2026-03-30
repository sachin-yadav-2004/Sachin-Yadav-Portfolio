import { motion } from 'framer-motion'
import { skills } from '../data/skills'
import type { SkillCategory } from '../types'
import { fadeInUp, staggerChildren } from '../utils/animations'

interface SkillBarProps {
  name: string
  level: number
  theme: 'dark' | 'light'
}

function SkillBar({ name, level, theme }: SkillBarProps) {
  const isDark = theme === 'dark'
  return (
    <motion.div variants={fadeInUp} className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <span className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{name}</span>
        <span className="text-xs font-semibold text-primary">{level}%</span>
      </div>
      <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-slate-200'}`}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
        />
      </div>
    </motion.div>
  )
}

const CATEGORIES: { key: SkillCategory; label: string; emoji: string }[] = [
  { key: 'frontend', label: 'Frontend',  emoji: '🎨' },
  { key: 'backend',  label: 'Backend',   emoji: '⚙️' },
  { key: 'tools',    label: 'Tools',     emoji: '🛠️' },
]

interface SkillsProps {
  theme: 'dark' | 'light'
}

export default function Skills({ theme }: SkillsProps) {
  const isDark = theme === 'dark'

  return (
    <section id="skills" className={`py-24 ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Skills</span>
          <h2 className={`text-4xl sm:text-5xl font-bold mt-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            What I Work With
          </h2>
          <p className={`mt-4 text-lg max-w-xl mx-auto ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            A snapshot of my technical toolkit and proficiency levels.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {CATEGORIES.map((cat) => (
            <motion.div
              key={cat.key}
              variants={staggerChildren}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`p-6 rounded-2xl border ${
                isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{cat.emoji}</span>
                <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {cat.label}
                </h3>
              </div>
              {skills
                .filter((s) => s.category === cat.key)
                .map((s) => (
                  <SkillBar key={s.name} name={s.name} level={s.level} theme={theme} />
                ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
