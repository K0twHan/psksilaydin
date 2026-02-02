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
          <p style={{ color: 'var(--text-secondary)' }}>Psikoloji lisans eğitimimi Çanakkale Onsekiz Mart Üniversitesi’nde tamamladım. Eğitim sürecim boyunca yalnızca teorik bilgiyle değil, sahada aktif gözlem ve uygulama deneyimiyle mesleki gelişimimi desteklemeye önem verdim.

Klinik alandaki deneyimimi; özel psikoloji merkezlerinde ve kamu kurumlarında gerçekleştirdiğim stajlar aracılığıyla edindim. Bu süreçte, danışan görüşmelerine gözlemci olarak katıldım, vaka formülasyonları ve değerlendirme süreçlerine dahil oldum. Süpervizyon eşliğinde yürütülen bu çalışmalar, klinik bakış açımı güçlendirmemi ve etik ilkelere dayalı çalışma becerisi kazanmamı sağladı.

Aile ve Sosyal Hizmetler İl Müdürlüğü bünyesinde yaptığım stajda ise sosyal hizmet uzmanları eşliğinde saha çalışmaları ve kurum işleyişi hakkında deneyim kazandım. Bu deneyim, bireysel sorunların sosyal bağlamla birlikte ele alınmasının önemini pekiştirdi.

Mesleki yaklaşımım; gizlilik, gönüllülük ve mesleki sınırlar çerçevesinde, bilimsel temellere dayalı ve danışanın ihtiyaçlarını merkeze alan bir anlayışa dayanır. Kendimi sürekli geliştirmeyi, güncel eğitimler ve süpervizyonlarla mesleki yetkinliğimi artırmayı öncelik olarak görüyorum.</p>
        </div>
      </section>
      <Expertise />
      <Process />
    </Layout>
  )
}
