import { site } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-white py-8">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <div className="font-semibold">Adres</div>
            <div className="text-sm text-stone-300">[Adres bilgisi]</div>
          </div>
          <div>
            <div className="font-semibold">İletişim</div>
            <div className="text-sm text-stone-300">Telefon / E-posta</div>
          </div>
        </div>
        <div className="pt-6 border-t border-stone-700">
          <div className="text-center text-sm text-stone-400">{site.disclaimer}</div>
        </div>
      </div>
    </footer>
  )
}
