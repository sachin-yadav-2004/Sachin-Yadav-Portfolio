import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Github, Linkedin, Twitter, CheckCircle, AlertCircle } from 'lucide-react'
import { validateForm, type ContactFormData } from '../utils/validateForm'
import { siteConfig } from '../data/site'
import { fadeInUp, fadeInLeft, fadeInRight } from '../utils/animations'

const ICON_MAP: Record<string, React.ElementType> = { Github, Linkedin, Twitter }

interface ContactProps {
  theme: 'dark' | 'light'
}

export default function Contact({ theme }: ContactProps) {
  const isDark = theme === 'dark'
  const [form, setForm] = useState<ContactFormData>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name as keyof ContactFormData]) {
      setErrors((e) => ({ ...e, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const result = validateForm(form)
    if (!result.valid) { setErrors(result.errors); return }
    setStatus('loading')
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1500))
    setStatus('success')
    setForm({ name: '', email: '', message: '' })
  }

  const inputClass = (field: keyof ContactFormData) =>
    `w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 border ${
      errors[field]
        ? 'border-red-500/50 focus:border-red-500'
        : isDark
        ? 'bg-white/5 border-white/10 text-white placeholder-slate-500 focus:border-primary/50 focus:bg-white/8'
        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-primary/50 focus:shadow-sm'
    }`

  return (
    <section id="contact" className={`py-24 ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Contact</span>
          <h2 className={`text-4xl sm:text-5xl font-bold mt-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Let's Work Together
          </h2>
          <p className={`mt-4 text-lg max-w-xl mx-auto ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Have a project in mind or just want to say hi? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: info */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Get in Touch
            </h3>
            <p className={`text-base leading-relaxed mb-8 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              I'm currently open to freelance projects and full-time opportunities. Whether you have a question or just want to connect — feel free to reach out.
            </p>

            <div className="flex flex-col gap-4 mb-10">
              <div className={`flex items-center gap-3 text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                <span className="text-primary font-medium">Email:</span>
                <span>{siteConfig.email}</span>
              </div>
              <div className={`flex items-center gap-3 text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                <span className="text-primary font-medium">Location:</span>
                <span>{siteConfig.location}</span>
              </div>
            </div>

            <div className="flex gap-3">
              {siteConfig.socialLinks.map((link) => {
                const Icon = ICON_MAP[link.icon] ?? Github
                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.platform}
                    className={`p-3 rounded-xl border transition-all hover:scale-110 hover:border-primary/50 hover:text-primary ${
                      isDark
                        ? 'border-white/10 text-slate-400 hover:bg-primary/10'
                        : 'border-slate-200 text-slate-600 hover:bg-primary/5'
                    }`}
                  >
                    <Icon size={20} />
                  </a>
                )
              })}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`p-8 rounded-2xl border text-center ${
                  isDark ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
                }`}
              >
                <CheckCircle size={48} className="text-accent mx-auto mb-4" />
                <h3 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Message Sent!
                </h3>
                <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                  Thanks for reaching out. I'll get back to you soon.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-6 px-6 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className={`p-8 rounded-2xl border ${
                isDark ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
              }`}>
                {status === 'error' && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-4">
                    <AlertCircle size={16} />
                    Something went wrong. Please try again.
                  </div>
                )}

                <div className="mb-4">
                  <label htmlFor="name" className={`block text-sm font-medium mb-1.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={inputClass('name')}
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                </div>

                <div className="mb-4">
                  <label htmlFor="email" className={`block text-sm font-medium mb-1.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={inputClass('email')}
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                </div>

                <div className="mb-6">
                  <label htmlFor="message" className={`block text-sm font-medium mb-1.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    className={`${inputClass('message')} resize-none`}
                  />
                  {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  {status === 'loading' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
