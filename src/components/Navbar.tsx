import { useEffect, useState } from 'react'
import { site } from '../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme')
      return saved ? saved === 'dark' : false // Varsayılan olarak light tema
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

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <>
      <header className={`fixed top-4 left-0 right-0 z-40 transition-all ${scrolled ? 'backdrop-blur-md shadow-sm' : ''}`} style={{
        backgroundColor: scrolled ? (isDark ? 'rgba(31, 41, 55, 0.6)' : 'rgba(255, 255, 255, 0.6)') : 'transparent'
      }}>
        <div className="container flex items-center justify-between py-3">
          <div className="font-serif text-xl" style={{ color: 'var(--text-heading)' }}>{site.name}</div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#about" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>Hakkında</a>
            <a href="#expertise" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>Uzmanlık</a>
            <a href="#process" className="hover:underline" style={{ color: 'var(--text-secondary)' }}>Süreç</a>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border"
              style={{ borderColor: 'var(--border-color)' }}
              aria-label="Tema değiştir"
            >
              {isDark ? '☀️' : '🌙'}
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border"
              style={{ borderColor: 'var(--border-color)' }}
              aria-label="Tema değiştir"
            >
              {isDark ? '☀️' : '🌙'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2"
              style={{ color: 'var(--text-heading)' }}
              aria-label="Menü"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 md:hidden"
          style={{ backgroundColor: 'var(--bg-primary)', paddingTop: '80px' }}
        >
          <nav className="container flex flex-col gap-4 py-6">
            <a
              href="#about"
              onClick={closeMenu}
              className="text-lg py-2 hover:underline"
              style={{ color: 'var(--text-secondary)' }}
            >
              Hakkında
            </a>
            <a
              href="#expertise"
              onClick={closeMenu}
              className="text-lg py-2 hover:underline"
              style={{ color: 'var(--text-secondary)' }}
            >
              Uzmanlık
            </a>
            <a
              href="#process"
              onClick={closeMenu}
              className="text-lg py-2 hover:underline"
              style={{ color: 'var(--text-secondary)' }}
            >
              Süreç
            </a>
          </nav>
        </div>
      )}
    </>
  )
}
