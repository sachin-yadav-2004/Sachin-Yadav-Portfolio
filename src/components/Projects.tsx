import { useState } from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink, Code2 } from 'lucide-react'
import { projects } from '../data/projects'
import type { Project } from '../types'
import { fadeInUp, staggerChildren } from '../utils/animations'

interface ProjectCardProps {
  project: Project
  theme: 'dark' | 'light'
}

const TECH_COLORS: Record<string, string> = {
  React:       'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  Python:      'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  Django:      'bg-green-500/10 text-green-400 border-green-500/20',
  Flask:       'bg-slate-500/10 text-slate-400 border-slate-500/20',
  'REST API':  'bg-orange-500/10 text-orange-400 border-orange-500/20',
  'Tailwind CSS': 'bg-sky-500/10 text-sky-400 border-sky-500/20',
  'QR Code':   'bg-purple-500/10 text-purple-400 border-purple-500/20',
  AI:          'bg-pink-500/10 text-pink-400 border-pink-500/20',
}

function ProjectCard({ project, theme }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false)
  const isDark = theme === 'dark'

  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ y: -6 }}
      className={`group rounded-2xl border overflow-hidden transition-all duration-300 flex flex-col h-full ${
        isDark
          ? 'bg-white/5 border-white/10 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10'
          : 'bg-white border-slate-200 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10'
      }`}
    >
      {/* Image / placeholder */}
      <div className={`relative h-36 overflow-hidden flex-shrink-0 ${isDark ? 'bg-slate-800' : 'bg-slate-100'}`}>
        {project.imageUrl && !imgError ? (
          <img
            src={project.imageUrl}
            alt={project.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Code2 size={32} className="text-primary" />
            </div>
          </div>
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className={`text-base font-bold mb-1.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          {project.title}
        </h3>
        <p className={`text-xs leading-relaxed mb-3 line-clamp-3 flex-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          {project.description}
        </p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className={`px-2 py-0.5 rounded-full text-xs font-medium border ${
                TECH_COLORS[tech] ?? (isDark
                  ? 'bg-white/5 text-slate-400 border-white/10'
                  : 'bg-slate-100 text-slate-600 border-slate-200')
              }`}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-2 mt-auto">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub`}
              className={`flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border transition-all hover:scale-105 ${
                isDark
                  ? 'border-white/10 text-slate-400 hover:text-white hover:border-white/30'
                  : 'border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-400'
              }`}
            >
              <Github size={13} /> Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 hover:scale-105 transition-all"
            >
              <ExternalLink size={13} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

interface ProjectsProps {
  theme: 'dark' | 'light'
}

export default function Projects({ theme }: ProjectsProps) {
  const isDark = theme === 'dark'

  return (
    <section id="projects" className={`py-24 ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Projects</span>
          <h2 className={`text-4xl sm:text-5xl font-bold mt-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Things I've Built
          </h2>
          <p className={`mt-4 text-lg max-w-xl mx-auto ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Real-world applications built with modern technologies.
          </p>
        </motion.div>

        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} theme={theme} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
