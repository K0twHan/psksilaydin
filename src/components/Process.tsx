import { useState } from 'react'
import { faqs } from '../data/content'
import { motion, AnimatePresence } from 'framer-motion'

export default function Process() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="process" className="py-24">
      <div className="container max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl mb-3" style={{ color: 'var(--text-heading)' }}>Sık Sorulan Sorular</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Merak ettiğiniz konular hakkında bilgi edinin</p>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <motion.div 
              key={f.q} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="border rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md" 
              style={{ 
                borderColor: 'var(--border-color)',
                backgroundColor: open === i ? 'var(--bg-secondary)' : 'var(--bg-primary)'
              }}
            >
              <button 
                className="w-full text-left p-6 flex justify-between items-start gap-4 group" 
                onClick={() => setOpen(open === i ? null : i)}
              >
                <div className="flex-1">
                  <div className="font-semibold text-lg leading-relaxed transition-colors" style={{ color: 'var(--text-heading)' }}>
                    {f.q}
                  </div>
                </div>
                <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110" 
                  style={{ 
                    backgroundColor: open === i ? 'var(--text-heading)' : 'transparent',
                    border: '2px solid',
                    borderColor: 'var(--border-color)'
                  }}
                >
                  <motion.span
                    animate={{ rotate: open === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-sm font-bold"
                    style={{ color: open === i ? 'var(--bg-primary)' : 'var(--text-secondary)' }}
                  >
                    {open === i ? '−' : '+'}
                  </motion.span>
                </div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }} 
                    animate={{ height: 'auto', opacity: 1 }} 
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-0">
                      <div className="pt-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
                        <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{f.a}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
