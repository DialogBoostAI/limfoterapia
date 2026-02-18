import { Activity, Facebook, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 py-12 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-emerald-500/10 p-2">
            <Activity className="h-5 w-5 text-emerald-500" strokeWidth={2} />
          </div>
          <span className="font-serif text-lg font-medium tracking-wide text-white">
            LimfoTerapia
          </span>
        </div>
        <div className="text-center text-sm md:text-left">
          {"© 2025 LimfoTerapia Ewelina Rabiej. Wszelkie prawa zastrze\u017Cone."}
        </div>
        <div className="flex gap-6">
          <a
            href="https://www.facebook.com/p/LimfoTerapia-Gabinet-Terapii-Przeciwobrz%C4%99kowej-Ewelina-Rabiej-61553684465955/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-emerald-400 active:scale-95"
            aria-label="Facebook"
          >
            <Facebook className="h-5 w-5" strokeWidth={1.5} />
          </a>
          <a
            href="#"
            className="transition-colors hover:text-pink-500 active:scale-95"
            aria-label="Instagram"
          >
            <Instagram className="h-5 w-5" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </footer>
  )
}
