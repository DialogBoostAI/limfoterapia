import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react"

export function TopBar() {
  return (
    <div className="hidden lg:block bg-emerald-600 py-3 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 text-sm font-medium">
        <div className="flex gap-8">
          <a
            href="tel:661483465"
            className="flex items-center gap-2 transition-colors duration-300 hover:text-emerald-200"
          >
            <Phone className="h-4 w-4 text-emerald-300" strokeWidth={1.5} />
            661 483 465
          </a>
          <a
            href="mailto:limfoterapia.rabiej@onet.pl"
            className="flex items-center gap-2 transition-colors duration-300 hover:text-emerald-200"
          >
            <Mail className="h-4 w-4 text-emerald-300" strokeWidth={1.5} />
            limfoterapia.rabiej@onet.pl
          </a>
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-emerald-300" strokeWidth={1.5} />
            ul. Zdrowa 12, Warszawa
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span>Obserwuj nas:</span>
          <div className="flex gap-3">
            <a
              href="https://www.facebook.com/p/LimfoTerapia-Gabinet-Terapii-Przeciwobrz%C4%99kowej-Ewelina-Rabiej-61553684465955/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-300 hover:text-emerald-300"
              aria-label="Facebook"
            >
              <Facebook className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a
              href="#"
              className="transition-colors duration-300 hover:text-emerald-300"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
