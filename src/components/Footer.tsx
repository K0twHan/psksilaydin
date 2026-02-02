import { site } from '../data/content'

export const contactInfo = {
  address: 'Uyanık SokakNo:1 Merkez Eczanesi Üstü, Kemalpaşa, Demircioğlu Cd., 17100 Çanakkale Merkez/Çanakkale MRT PSİKOLOJİ',
  instagram: 'https://www.instagram.com/psk.silaydin?igsh=djNvbTVtYjA5cjFr',
  detayliBilgi: 'https://share.google/LfOtV1RFrXEbU0j05'
}

export default function Footer() {
  return (
    <footer className="py-8 transition-colors duration-300" style={{
      backgroundColor: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-color)'
    }}>
      <div className="container">
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <div className="font-semibold" style={{ color: 'var(--text-heading)' }}>Adres</div>
            <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>{contactInfo.address}</div>
          </div>
          <div>
            <div className="font-semibold" style={{ color: 'var(--text-heading)' }}>İletişim</div>
            <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              <a href={contactInfo.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a>
              {' / '}
              <a href={contactInfo.detayliBilgi} target="_blank" rel="noopener noreferrer" className="hover:underline">Görüşme bilgileri ve takvim için tıklayın</a>
            </div>
          </div>
        </div>
        <div className="pt-6 border-t" style={{ borderColor: 'var(--border-color)' }}>
          <div className="text-center text-sm" style={{ color: 'var(--text-secondary)' }}>{site.disclaimer}</div>
        </div>
      </div>
    </footer>
  )
}
