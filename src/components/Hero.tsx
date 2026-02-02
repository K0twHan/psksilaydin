import { useState } from 'react'
import { motion } from 'framer-motion'
import { site } from '../data/content'
import ContactModal from './ContactModal'

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <section className="py-32">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <h1 className="font-serif text-5xl md:text-6xl leading-tight" style={{ color: 'var(--text-heading)' }}>{site.name}</h1>
              <p className="mt-6 text-xl" style={{ color: 'var(--text-secondary)' }}>{site.subtitle}</p>
              <div className="mt-8">
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="px-6 py-3 rounded-full border transition-all duration-300 hover:shadow-lg hover:scale-105 hover:-translate-y-0.5 group" 
                  style={{ 
                    borderColor: 'var(--border-color)',
                    color: 'var(--text-heading)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--text-heading)'
                    e.currentTarget.style.color = 'var(--bg-primary)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent'
                    e.currentTarget.style.color = 'var(--text-heading)'
                  }}
                >
                  İletişim Bilgileri
                </button>
              </div>
            </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <div className="w-full aspect-square max-w-md mx-auto rounded-2xl shadow-2xl overflow-hidden border-4" style={{
              borderColor: 'var(--border-color)'
            }}>
              <img 
                src="/profile.png" 
                alt="Psikolog Sıla Aydın" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
