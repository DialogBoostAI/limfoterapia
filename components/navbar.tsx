"use client"

import { useState, useEffect } from "react"
import { Menu, X, Facebook, Instagram } from "lucide-react"

const NAV_LINKS = [
  { href: "#o-nas", label: "O NAS" },
  { href: "#efekty", label: "EFEKTY TERAPII" },
  { href: "#cennik", label: "CENNIK" },
  { href: "#kontakt", label: "KONTAKT" },
]

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <nav
      className={`sticky top-0 z-50 border-b border-slate-100 backdrop-blur-xl transition-all duration-300 ${
        isScrolled ? "bg-white/95 shadow-md" : "bg-white/90"
      }`}
    >
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        {/* Logo */}
        <a href="#" className="group flex items-center gap-3 active:scale-95">
          <div className="rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 p-2.5 text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 group-hover:shadow-emerald-500/30">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2" />
              <path d="M12 8c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4" />
              <path d="M12 2v6" />
              <path d="M12 16v6" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-2xl font-bold leading-none tracking-tight text-slate-800 transition-colors group-hover:text-emerald-700">
              LimfoTerapia
            </span>
            <span className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-600">
              Ewelina Rabiej
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-10 text-sm font-medium text-slate-800 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-2 transition-colors duration-300 hover:text-emerald-600"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-emerald-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <a
            href="tel:661483465"
            className="inline-block rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold tracking-tight text-white shadow-lg shadow-emerald-900/10 ring-2 ring-transparent transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-600 hover:ring-emerald-200 active:scale-95"
          >
            {"UM\u00D3W WIZYT\u0118"}
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 text-slate-900 transition-transform duration-300 lg:hidden active:scale-95"
          aria-label={isMenuOpen ? "Zamknij menu" : "Otworz menu"}
        >
          {isMenuOpen ? (
            <X className="h-8 w-8" strokeWidth={1.5} />
          ) : (
            <Menu className="h-8 w-8" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`absolute left-0 top-full w-full origin-top overflow-hidden border-b border-slate-100 bg-white shadow-xl transition-all duration-300 lg:hidden ${
          isMenuOpen
            ? "flex scale-y-100 flex-col opacity-100"
            : "pointer-events-none hidden scale-y-95 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-4 p-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="block border-b border-slate-50 border-l-2 border-l-transparent py-2 pl-2 text-base font-medium text-slate-800 transition-colors duration-200 hover:border-l-emerald-500 hover:pl-4 hover:text-emerald-600"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4">
            <a
              href="tel:661483465"
              className="block w-full rounded-xl bg-emerald-500 px-6 py-3 text-center font-semibold text-white shadow-lg transition-colors hover:bg-emerald-600 active:scale-95"
            >
              {"Zadzwo\u0144: 661 483 465"}
            </a>
          </div>
          <div className="flex justify-center gap-6 pt-4">
            <a
              href="https://www.facebook.com/p/LimfoTerapia-Gabinet-Terapii-Przeciwobrz%C4%99kowej-Ewelina-Rabiej-61553684465955/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 transition-transform hover:scale-110 hover:text-emerald-600"
              aria-label="Facebook"
            >
              <Facebook className="h-6 w-6" strokeWidth={1.5} />
            </a>
            <a
              href="#"
              className="text-slate-400 transition-transform hover:scale-110 hover:text-pink-600"
              aria-label="Instagram"
            >
              <Instagram className="h-6 w-6" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
