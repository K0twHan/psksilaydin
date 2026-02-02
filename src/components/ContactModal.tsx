import { motion, AnimatePresence } from 'framer-motion'
import { contactInfo } from './Footer'

interface ContactModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  if (!isOpen) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />
          
          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-md rounded-2xl shadow-2xl p-8 relative"
              style={{ backgroundColor: 'var(--bg-primary)' }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-opacity-20"
                style={{ 
                  color: 'var(--text-secondary)',
                  backgroundColor: 'var(--bg-secondary)'
                }}
                aria-label="Kapat"
              >
                ✕
              </button>

              {/* Content */}
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-3xl mb-2" style={{ color: 'var(--text-heading)' }}>
                    İletişim Bilgileri
                  </h2>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    Bana aşağıdaki iletişim bilgilerinden ulaşabilirsiniz
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Adres */}
                  <div className="p-4 rounded-xl border" style={{ 
                    borderColor: 'var(--border-color)',
                    backgroundColor: 'var(--bg-secondary)'
                  }}>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">📍</span>
                      <div>
                        <div className="font-semibold mb-1" style={{ color: 'var(--text-heading)' }}>
                          Adres
                        </div>
                        <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                          {contactInfo.address}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* İletişim */}
                  <div className="p-4 rounded-xl border" style={{ 
                    borderColor: 'var(--border-color)',
                    backgroundColor: 'var(--bg-secondary)'
                  }}>
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">📍</span>
                      <div className="w-full">
                        <div className="font-semibold mb-2" style={{ color: 'var(--text-heading)' }}>
                          İletişim
                        </div>
                        <div className="text-sm space-y-2" style={{ color: 'var(--text-secondary)' }}>
                          <a 
                            href={contactInfo.instagram} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="hover:underline block break-all"
                          >
                            📱 Instagram
                          </a>
                          <a 
                            href={contactInfo.detayliBilgi} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="hover:underline block break-all"
                          >
                             📍  Görüşme bilgileri ve takvim için tıklayın
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={onClose}
                    className="w-full py-3 rounded-full font-medium transition-all hover:shadow-md"
                    style={{
                      backgroundColor: 'var(--text-heading)',
                      color: 'var(--bg-primary)'
                    }}
                  >
                    Kapat
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
