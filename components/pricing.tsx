import { Check } from "lucide-react"

const PLANS = [
  {
    name: "Konsultacja",
    price: "150 zl",
    unit: "/ wizyta",
    description: "Idealne na start, aby ocenic stan zdrowia.",
    features: ["Wywiad medyczny", "Pomiar obrzeku", "Plan terapii"],
    cta: "Umow wizyte",
    featured: false,
  },
  {
    name: "Pojedynczy Zabieg",
    price: "200 zl",
    unit: "/ 60 min",
    description: "Pelny drenaz limfatyczny manualny.",
    features: ["Manualny drenaz", "Kompresjoterapia", "Taping limfatyczny"],
    cta: "Wybieram",
    featured: true,
  },
  {
    name: "Pakiet 10 Zabiegow",
    price: "1800 zl",
    unit: "/ calosc",
    description: "Najlepsze efekty w nizszej cenie.",
    features: ["Oszczedzasz 200 zl", "Stale terminy", "Kontrola postepow"],
    cta: "Zapytaj o pakiet",
    featured: false,
  },
]

export function Pricing() {
  return (
    <section id="cennik" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="text-balance text-4xl font-semibold tracking-tight text-slate-900">
            {"Cennik Us\u0142ug"}
          </h2>
          <p className="mt-4 text-lg text-slate-500">
            {"Przejrzyste zasady i pakiety dostosowane do potrzeb."}
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl p-8 transition-all duration-300 ${
                plan.featured
                  ? "relative z-10 border-2 border-emerald-500 bg-slate-900 shadow-2xl md:-translate-y-4 hover:scale-105"
                  : "border border-slate-200 bg-white hover:border-emerald-200 hover:shadow-xl"
              }`}
            >
              {plan.featured && (
                <div className="absolute right-0 top-0 rounded-bl-xl rounded-tr-2xl bg-emerald-500 px-3 py-1 text-xs font-bold text-white shadow-lg">
                  POLECANE
                </div>
              )}

              <h3
                className={`text-lg font-semibold ${plan.featured ? "text-white" : "text-slate-900"}`}
              >
                {plan.name}
              </h3>

              <div className="my-4">
                <span
                  className={`text-4xl font-semibold ${plan.featured ? "text-white" : "text-slate-900"}`}
                >
                  {plan.price}
                </span>
                <span className={`text-sm ${plan.featured ? "text-slate-400" : "text-slate-500"}`}>
                  {" "}
                  {plan.unit}
                </span>
              </div>

              <p className={`mb-6 text-sm ${plan.featured ? "text-slate-400" : "text-slate-500"}`}>
                {plan.description}
              </p>

              <a
                href="#kontakt"
                className={`block w-full rounded-xl py-3 text-center font-semibold transition-all active:scale-95 ${
                  plan.featured
                    ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-900/50 hover:from-emerald-600 hover:to-emerald-700"
                    : "border border-slate-200 text-slate-700 hover:border-emerald-300 hover:bg-slate-50"
                }`}
              >
                {plan.cta}
              </a>

              <ul
                className={`mt-8 space-y-4 text-sm ${plan.featured ? "text-slate-300" : "text-slate-600"}`}
              >
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check
                      className={`h-4 w-4 ${plan.featured ? "text-emerald-400" : "text-emerald-500"}`}
                      strokeWidth={2}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
