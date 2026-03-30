import { Heart } from 'lucide-react'
import { siteConfig } from '../data/site'

interface FooterProps {
  theme: 'dark' | 'light'
}

export default function Footer({ theme }: FooterProps) {
  const isDark = theme === 'dark'
  const year = new Date().getFullYear()

  return (
    <footer className={`py-8 border-t ${isDark ? 'border-white/10 bg-slate-950' : 'border-slate-200 bg-white'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className={`text-sm ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className={`flex items-center gap-1.5 text-sm ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            Built with <Heart size={14} className="text-red-400 fill-red-400" /> using React & Tailwind
          </p>
        </div>
      </div>
    </footer>
  )
}
