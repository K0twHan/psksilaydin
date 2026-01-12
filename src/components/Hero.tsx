import { motion } from 'framer-motion'
import { site } from '../data/content'

export default function Hero() {
  return (
    <section className="py-32">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="font-serif text-5xl md:text-6xl leading-tight" style={{ color: 'var(--text-heading)' }}>{site.name}</h1>
            <p className="mt-6 text-xl" style={{ color: 'var(--text-secondary)' }}>{site.subtitle}</p>
            <div className="mt-8">
              <button className="px-6 py-3 rounded-full border" style={{ 
                borderColor: 'var(--border-color)',
                color: 'var(--text-heading)' 
              }}>Randevu Bilgisi</button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <div className="w-full h-72 rounded-xl shadow-soft-lg flex items-center justify-center" style={{
              background: 'linear-gradient(to top right, var(--bg-primary), var(--bg-secondary))'
            }}>
              <div style={{ color: 'var(--text-secondary)' }}>Görsel / Yer Tutucu</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
