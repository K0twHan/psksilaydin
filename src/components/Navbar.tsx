import { useEffect, useState } from 'react'
import { site } from '../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark'
    }
    return false
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [isDark])

  const toggleTheme = () => setIsDark(!isDark)

  return (
    <header className={`fixed top-4 left-0 right-0 z-40 transition-all ${scrolled ? 'backdrop-blur-md shadow-sm' : ''}`} style={{
      backgroundColor: scrolled ? (isDark ? 'rgba(31, 41, 55, 0.6)' : 'rgba(255, 255, 255, 0.6)') : 'transparent'
    }}>
      <div className="container flex items-center justify-between py-3">
        <div className="font-serif text-xl" style={{ color: 'var(--text-heading)' }}>{site.name}</div>
        <nav className="flex items-center gap-6">
          <a href="#about" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>Hakkında</a>
          <a href="#expertise" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>Uzmanlık</a>
          <a href="#process" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>Süreç</a>
          <a href="#contact" className="px-4 py-2 rounded-full border" style={{ 
            borderColor: 'var(--border-color)',
            color: 'var(--text-heading)'
          }}>Randevu Bilgisi</a>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border"
            style={{ borderColor: 'var(--border-color)' }}
            aria-label="Tema değiştir"
          >
            {isDark ? '☀️' : '🌙'}
          </button>
        </nav>
      </div>
    </header>
  )
}
