import { expertise } from '../data/content'

export default function Expertise() {
  return (
    <section id="expertise" className="py-24">
      <div className="container">
        <h2 className="font-serif text-3xl mb-8" style={{ color: 'var(--text-heading)' }}>Uzmanlık Alanları</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {expertise.map((e) => (
            <div key={e} className="rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow border" style={{
              backgroundColor: 'var(--bg-primary)',
              borderColor: 'var(--border-color)'
            }}>
              <div className="text-lg font-medium" style={{ color: 'var(--text-heading)' }}>{e}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
