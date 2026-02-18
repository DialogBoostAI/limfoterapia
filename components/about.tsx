import Image from "next/image"
import { Check } from "lucide-react"

const FEATURES = [
  "Certyfikowana wiedza medyczna",
  "Nowoczesny sprzet terapeutyczny",
  "Przyjazna atmosfera",
]

export function About() {
  return (
    <section id="o-nas" className="relative bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Images */}
          <div className="relative order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <Image
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=400"
                alt="Gabinet terapeutyczny"
                width={400}
                height={300}
                className="mt-12 h-64 w-full rounded-2xl object-cover shadow-lg transition-shadow duration-500 hover:shadow-2xl"
              />
              <Image
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=400"
                alt="Sprzet medyczny"
                width={400}
                height={300}
                className="h-64 w-full rounded-2xl object-cover shadow-lg transition-shadow duration-500 hover:shadow-2xl"
              />
            </div>
            <div className="absolute -z-10 bottom-0 left-10 h-full w-full -translate-x-4 translate-y-4 rounded-3xl bg-slate-50" />
          </div>

          {/* Text */}
          <div className="order-1 space-y-6 lg:order-2">
            <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-tight text-emerald-600">
              <span className="h-px w-8 bg-emerald-600" /> O Gabinecie
            </span>
            <h2 className="text-balance text-4xl font-semibold tracking-tight text-slate-900">
              {"Indywidualne podej\u015Bcie do ka\u017Cdego pacjenta"}
            </h2>
            <p className="text-lg leading-relaxed text-slate-600">
              {"Nazywam si\u0119 "}
              <strong className="font-serif text-emerald-700">Ewelina Rabiej</strong>
              {". W moim gabinecie \u201CLimfoTerapia\u201D skupiam si\u0119 na kompleksowej terapii przeciwobrz\u0119kowej. Rozumiem, jak trudne mo\u017Ce by\u0107 \u017Cycie z przewlek\u0142ym obrz\u0119kiem, dlatego ka\u017Cdy przypadek traktuj\u0119 z najwy\u017Csz\u0105 uwag\u0105."}
            </p>
            <p className="text-lg leading-relaxed text-slate-600">
              {"Korzystam z nowoczesnych metod drena\u017Cu limfatycznego oraz kompresjoterapii, aby zapewni\u0107 Ci ulg\u0119, zmniejszy\u0107 b\u00F3l i przywr\u00F3ci\u0107 sprawno\u015B\u0107 ruchow\u0105."}
            </p>

            <ul className="space-y-4 pt-4">
              {FEATURES.map((feature) => (
                <li key={feature} className="group flex items-center gap-3">
                  <div className="rounded-full bg-emerald-100 p-1 transition-transform group-hover:scale-110">
                    <Check className="h-4 w-4 text-emerald-600" strokeWidth={2} />
                  </div>
                  <span className="font-medium text-slate-700 transition-colors group-hover:text-emerald-700">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
