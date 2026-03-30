import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin } from 'lucide-react'
import { useTypingEffect } from '../hooks/useTypingEffect'
import { siteConfig } from '../data/site'
import { fadeInUp, staggerChildren } from '../utils/animations'

interface HeroProps {
  theme: 'dark' | 'light'
}

export default function Hero({ theme }: HeroProps) {
  const typedText = useTypingEffect(siteConfig.roles)

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="hero"
      className={`relative min-h-screen flex items-center justify-center overflow-hidden ${
        theme === 'dark' ? 'bg-slate-950' : 'bg-white'
      }`}
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 hero-gradient pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp} className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Available for opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={fadeInUp}
            className={`text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}
          >
            Hi, I'm{' '}
            <span className="gradient-text">Sachin Yadav</span>
          </motion.h1>

          {/* Typing role */}
          <motion.div variants={fadeInUp} className="h-12 sm:h-14 flex items-center justify-center mb-6">
            <span
              className={`text-2xl sm:text-3xl font-semibold ${
                theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {typedText}
              <span className="inline-block w-0.5 h-7 bg-primary ml-1 animate-pulse" />
            </span>
          </motion.div>

          {/* Intro */}
          <motion.p
            variants={fadeInUp}
            className={`text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed ${
              theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            {siteConfig.intro} Based in{' '}
            <span className="text-primary font-medium">{siteConfig.location}</span>.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={() => scrollTo('projects')}
              className="px-8 py-4 rounded-xl bg-primary text-white font-semibold text-base hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg shadow-primary/25"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className={`px-8 py-4 rounded-xl font-semibold text-base border hover:scale-105 active:scale-95 transition-all duration-200 ${
                theme === 'dark'
                  ? 'border-white/20 text-white hover:bg-white/5'
                  : 'border-slate-300 text-slate-900 hover:bg-slate-50'
              }`}
            >
              Contact Me
            </button>
          </motion.div>

          {/* Social links */}
          <motion.div variants={fadeInUp} className="flex justify-center gap-4 mb-16">
            {[
              { icon: Github,   url: 'https://github.com/Sachin-Yadav-2004',      label: 'GitHub'   },
              { icon: Linkedin, url: 'https://www.linkedin.com/in/sachin-yadav-b96552292', label: 'LinkedIn' },
            ].map(({ icon: Icon, url, label }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`p-3 rounded-xl border transition-all duration-200 hover:scale-110 hover:border-primary/50 hover:text-primary ${
                  theme === 'dark'
                    ? 'border-white/10 text-slate-400 hover:bg-primary/10'
                    : 'border-slate-200 text-slate-600 hover:bg-primary/5'
                }`}
              >
                <Icon size={20} />
              </a>
            ))}
          </motion.div>

          {/* Scroll indicator */}
          <motion.button
            variants={fadeInUp}
            onClick={() => scrollTo('about')}
            aria-label="Scroll to about"
            className={`mx-auto flex flex-col items-center gap-2 text-sm transition-colors ${
              theme === 'dark' ? 'text-slate-500 hover:text-slate-300' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <span>Scroll down</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            >
              <ArrowDown size={18} />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
