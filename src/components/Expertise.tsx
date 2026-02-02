import { expertise } from '../data/content'

export default function Expertise() {
  return (
    <section id="expertise" className="py-24">
      <div className="container">
        <h2 className="font-serif text-3xl mb-8" style={{ color: 'var(--text-heading)' }}>Uzmanlık Alanları</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {expertise.map((e) => (
            <div 
              key={e} 
              className="rounded-xl p-6 shadow-sm border transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:-translate-y-1 cursor-pointer group" 
              style={{
                backgroundColor: 'var(--bg-primary)',
                borderColor: 'var(--border-color)'
              }}
              onMouseEnter={(event) => {
                event.currentTarget.style.backgroundColor = 'var(--bg-secondary)'
                event.currentTarget.style.borderColor = 'var(--text-heading)'
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.backgroundColor = 'var(--bg-primary)'
                event.currentTarget.style.borderColor = 'var(--border-color)'
              }}
            >
              <div className="text-lg font-medium transition-colors" style={{ color: 'var(--text-heading)' }}>{e}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
