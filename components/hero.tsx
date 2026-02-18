import Image from "next/image"
import { HeartPulse, CheckCircle2, ShieldCheck } from "lucide-react"

export function Hero() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-emerald-50/50 via-white to-white pb-24 pt-12 lg:pb-32 lg:pt-24">
      {/* Decor */}
      <div className="absolute left-10 top-20 animate-pulse text-emerald-400 opacity-20">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </div>
      <div className="absolute bottom-40 right-10 animate-pulse text-blue-400 opacity-20" style={{ animationDelay: "1s" }}>
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </div>
      <div className="absolute right-1/2 top-40 text-slate-200 opacity-60">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" className="animate-[spin_10s_linear_infinite]">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" strokeDasharray="8 8" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        {/* Text */}
        <div className="space-y-8">
          <div className="inline-flex cursor-default items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-xs font-semibold tracking-wide text-emerald-700 shadow-sm transition-shadow hover:shadow-md">
            <HeartPulse className="h-4 w-4 text-emerald-500" strokeWidth={1.5} />
            GABINET EWELINA RABIEJ
          </div>

          <h1 className="text-balance text-5xl font-semibold leading-[1.1] tracking-tight text-slate-900 lg:text-7xl">
            Troska o Twoje{" "}
            <br />
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              {"Zdrowie i Komfort"}
            </span>
          </h1>

          <p className="max-w-lg text-pretty text-lg leading-relaxed text-slate-500">
            {"Profesjonalna terapia przeciwobrz\u0119kowa, kt\u00F3ra przywraca lekko\u015B\u0107 i poprawia jako\u015B\u0107 \u017Cycia. Skuteczne metody leczenia obrz\u0119k\u00F3w limfatycznych w nowoczesnym gabinecie."}
          </p>

          <div className="flex flex-col gap-4 pt-2 sm:flex-row">
            <a
              href="#efekty"
              className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-emerald-200 transition-all hover:-translate-y-1 hover:bg-emerald-700 active:scale-95"
            >
              POZNAJ EFEKTY
            </a>
            <a
              href="#o-nas"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-8 py-4 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 active:scale-95"
            >
              {"WI\u0118CEJ O MNIE"}
            </a>
          </div>
        </div>

        {/* Image Composition */}
        <div className="relative flex items-center justify-center lg:h-[600px] lg:justify-end">
          {/* Blob BG */}
          <div className="animate-blob absolute h-[400px] w-[400px] rounded-full bg-blue-100 opacity-50 mix-blend-multiply blur-3xl filter lg:h-[500px] lg:w-[500px]" />
          <div className="animate-blob animation-delay-2000 absolute right-10 top-10 h-[400px] w-[400px] rounded-full bg-emerald-100 opacity-50 mix-blend-multiply blur-3xl filter lg:h-[500px] lg:w-[500px]" />

          <div className="group relative z-10 w-full max-w-md lg:max-w-lg">
            <div className="relative overflow-hidden rounded-3xl border-4 border-white shadow-2xl shadow-emerald-900/10 transition-transform duration-700 group-hover:scale-[1.02]">
              <Image
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800"
                alt="Fizjoterapeuta Ewelina Rabiej"
                width={800}
                height={1000}
                className="h-auto w-full object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>

            {/* Floating Cards */}
            <div className="absolute -bottom-6 -left-6 flex cursor-default items-center gap-3 rounded-2xl border border-slate-50 bg-white p-4 shadow-xl transition-transform hover:scale-105">
              <div className="rounded-full bg-blue-50 p-2 text-blue-600">
                <CheckCircle2 className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  {"Do\u015Bwiadczenie"}
                </p>
                <p className="text-sm font-semibold text-slate-900">Certyfikowany Terapeuta</p>
              </div>
            </div>

            <div className="absolute -right-6 top-10 flex cursor-default items-center gap-3 rounded-2xl border border-slate-50 bg-white p-4 shadow-xl transition-transform hover:scale-105">
              <div className="rounded-full bg-emerald-50 p-2 text-emerald-600">
                <ShieldCheck className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  {"Jako\u015B\u0107"}
                </p>
                <p className="text-sm font-semibold text-slate-900">100% Profesjonalizmu</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
