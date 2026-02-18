"use client"

import { Phone, Mail, MapPin, Clock, Send } from "lucide-react"

export function Contact() {
  return (
    <section id="kontakt" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">
          {/* Contact Info */}
          <div className="group relative flex flex-col justify-between overflow-hidden bg-slate-900 p-12 text-white">
            {/* Dynamic BG */}
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl transition-transform duration-1000 group-hover:scale-150" />
            <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl transition-transform duration-1000 group-hover:scale-150" />

            <div className="relative z-10">
              <h2 className="mb-6 text-3xl font-semibold tracking-tight text-white">
                {"Skontaktuj si\u0119"}
              </h2>
              <p className="mb-12 text-lg text-slate-400">
                {"Masz pytania dotycz\u0105ce terapii? Chcesz um\u00F3wi\u0107 wizyt\u0119? Zadzwo\u0144 lub napisz."}
              </p>

              <div className="space-y-8">
                <a
                  href="tel:661483465"
                  className="group/item flex items-start gap-4 transition-transform hover:translate-x-2"
                >
                  <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 transition-colors group-hover/item:bg-emerald-500">
                    <Phone className="h-6 w-6 text-emerald-400 group-hover/item:text-white" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-400">
                      Telefon
                    </p>
                    <p className="text-xl font-semibold text-white">661 483 465</p>
                  </div>
                </a>

                <a
                  href="mailto:limfoterapia.rabiej@onet.pl"
                  className="group/item flex items-start gap-4 transition-transform hover:translate-x-2"
                >
                  <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 transition-colors group-hover/item:bg-emerald-500">
                    <Mail className="h-6 w-6 text-emerald-400 group-hover/item:text-white" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-400">
                      Email
                    </p>
                    <p className="break-all text-xl font-semibold text-white">
                      limfoterapia.rabiej@onet.pl
                    </p>
                  </div>
                </a>

                <div className="group/item flex items-start gap-4 transition-transform hover:translate-x-2">
                  <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 transition-colors group-hover/item:bg-emerald-500">
                    <MapPin className="h-6 w-6 text-emerald-400 group-hover/item:text-white" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-400">
                      Adres
                    </p>
                    <p className="text-xl font-semibold text-white">
                      ul. Zdrowa 12
                      <br />
                      00-001 Warszawa
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-12 border-t border-slate-800 pt-8">
              <p className="mb-1 text-sm text-slate-400">Godziny otwarcia:</p>
              <p className="flex items-center gap-2 font-medium text-white">
                <Clock className="h-4 w-4 text-emerald-500" />
                Pn - Pt: 09:00 - 18:00
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-12">
            <h3 className="mb-6 text-2xl font-semibold tracking-tight text-slate-900">
              {"Napisz wiadomo\u015B\u0107"}
            </h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="first-name" className="text-sm font-medium text-slate-700">
                    {"Imi\u0119"}
                  </label>
                  <input
                    id="first-name"
                    type="text"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 transition-all focus:border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="Jan"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="last-name" className="text-sm font-medium text-slate-700">
                    Nazwisko
                  </label>
                  <input
                    id="last-name"
                    type="text"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 transition-all focus:border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    placeholder="Kowalski"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-slate-700">
                  Numer telefonu
                </label>
                <input
                  id="phone"
                  type="tel"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 transition-all focus:border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="661 483 465"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-700">
                  {"Wiadomo\u015B\u0107"}
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 transition-all focus:border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder={"Opisz sw\u00F3j problem..."}
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 py-4 font-semibold text-white shadow-lg transition-all hover:bg-emerald-600 hover:shadow-emerald-500/20 active:scale-95"
              >
                {"Wy\u015Blij wiadomo\u015B\u0107"}
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
