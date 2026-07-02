'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Magnetic } from './Magnetic'

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [dark, setDark] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const stored = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const isDark = stored ? stored === 'dark' : prefersDark
    setDark(isDark)
    document.documentElement.classList.toggle('dark', isDark)
  }, [])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 1.8 }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'py-4 bg-[var(--bg)]/90 backdrop-blur-md border-b border-[var(--border)]'
          : 'py-6 bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Magnetic strength={0.5}>
          <Link
            href="/"
            className="font-display text-lg font-medium tracking-tight transition-opacity hover:opacity-70 rounded-sm"
            style={{ color: 'var(--text)' }}
          >
            alisa<span style={{ color: 'var(--accent)' }}>.</span>
          </Link>
        </Magnetic>

        {/* Nav links */}
        <nav className="flex items-center gap-8">
          <Link
            href={isHome ? '#about' : '/#about'}
            className="hidden text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] sm:inline"
          >
            Обо мне
          </Link>
          <Link
            href={isHome ? '#projects' : '/#projects'}
            className="text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
          >
            Проекты
          </Link>

          {/* Theme toggle */}
          <Magnetic strength={0.5}>
            <button
              onClick={toggleTheme}
              aria-label="Переключить тему"
              className="w-8 h-8 flex items-center justify-center rounded-[var(--radius)] transition-colors hover:bg-[var(--accent-light)]"
              style={{ color: 'var(--text-muted)' }}
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </Magnetic>
        </nav>
      </div>
    </motion.header>
  )
}
