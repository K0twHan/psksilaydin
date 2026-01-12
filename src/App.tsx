import Layout from './components/Layout'
import Hero from './components/Hero'
import Expertise from './components/Expertise'
import Process from './components/Process'
import './App.css'

export default function App() {
  return (
    <Layout>
      <Hero />
      <section id="about" className="py-24">
        <div className="container">
          <h2 className="font-serif text-3xl mb-4" style={{ color: 'var(--text-heading)' }}>Hakkında</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Lisans: Çanakkale Onsekiz Mart Üniversitesi Psikoloji</p>
        </div>
      </section>
      <Expertise />
      <Process />
    </Layout>
  )
}
