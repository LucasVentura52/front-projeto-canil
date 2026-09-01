import Link from "next/link";
import { site } from "@/config/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-xl group-hover:bg-white/20 transition-colors">
                🐾
              </div>
              <span className="text-xl font-bold">{site.name}</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              {site.description}
            </p>
            <div className="flex gap-3">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-accent rounded-lg flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <span className="text-sm">📷</span>
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-accent rounded-lg flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <span className="text-sm">📘</span>
              </a>
              <a
                href={site.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-accent rounded-lg flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <span className="text-sm">▶️</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-warm-light">
              Links Rápidos
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Início" },
                { href: "/sobre", label: "Sobre Nós" },
                { href: "/adocao", label: "Adoção" },
                { href: "/blog", label: "Blog" },
                { href: "/contato", label: "Contato" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-warm transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-warm-light">
              Contato
            </h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-2">
                <span className="text-warm mt-0.5">📍</span>
                <span>
                  {site.address.street}<br />
                  {site.address.city}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-warm">📞</span>
                <a
                  href={`tel:${site.phoneRaw}`}
                  className="hover:text-warm transition-colors"
                >
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-warm">✉️</span>
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-warm transition-colors"
                >
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4 text-warm-light">
              Horário de Funcionamento
            </h3>
            <ul className="space-y-2 text-sm text-white/60">
              <li className="flex justify-between">
                <span>Segunda a Sexta</span>
                <span className="text-white/80">8h - 18h</span>
              </li>
              <li className="flex justify-between">
                <span>Sábado</span>
                <span className="text-white/80">8h - 14h</span>
              </li>
              <li className="flex justify-between">
                <span>Domingo</span>
                <span className="text-red-300">Fechado</span>
              </li>
            </ul>
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-xs text-white/40">
                Desde {site.founded} resgatando vidas
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm text-center sm:text-left">
            © {currentYear} {site.fullName}. Todos os direitos reservados.
          </p>
          <p className="text-white/40 text-xs">
            Feito com ❤️ para todos os animais
          </p>
        </div>
      </div>
    </footer>
  );
}
