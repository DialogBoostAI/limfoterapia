import { ArrowDownToLine, Smile, Activity } from "lucide-react"

const EFFECTS = [
  {
    icon: ArrowDownToLine,
    title: "Redukcja Obrzeków",
    description:
      "Widoczne zmniejszenie obwodu kończyn już po pierwszych zabiegach dzięki specjalistycznemu drenażowi.",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    iconHoverBg: "group-hover:bg-blue-600",
  },
  {
    icon: Smile,
    title: "Ulga w Bólu",
    description:
      "Zmniejszenie uczucia ciężkości i napięcia skóry, co bezpośrednio przekłada się na komfort poruszania się.",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    iconHoverBg: "group-hover:bg-emerald-600",
  },
  {
    icon: Activity,
    title: "Poprawa Krążenia",
    description:
      "Stymulacja układu limfatycznego wspomaga naturalne procesy oczyszczania organizmu i regeneracji tkanek.",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    iconHoverBg: "group-hover:bg-emerald-600",
  },
]

export function TherapyEffects() {
  return (
    <section id="efekty" className="relative overflow-hidden bg-slate-50 py-24">
      {/* Dots Pattern */}
      <div className="absolute left-10 top-10 text-slate-200">
        <svg width="200" height="200" fill="currentColor">
          <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2" />
          </pattern>
          <rect width="200" height="200" fill="url(#dots)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-tight text-emerald-600">
            Dlaczego warto?
          </span>
          <h2 className="mt-2 mb-4 text-balance text-4xl font-semibold tracking-tight text-slate-900">
            Efekty Terapii
          </h2>
          <p className="text-lg text-slate-500">
            {"Regularna terapia przeciwobrz\u0119kowa przynosi wymierne korzy\u015Bci dla Twojego zdrowia i samopoczucia."}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {EFFECTS.map((effect) => (
            <div
              key={effect.title}
              className="group cursor-default rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div
                className={`mb-6 flex h-14 w-14 items-center justify-center rounded-xl ${effect.iconBg} ${effect.iconColor} ${effect.iconHoverBg} transition-colors duration-300 group-hover:text-white`}
              >
                <effect.icon className="h-7 w-7" strokeWidth={1.5} />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-slate-900">{effect.title}</h3>
              <p className="leading-relaxed text-slate-600">{effect.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
