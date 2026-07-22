import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🐾</span>
              <span className="text-xl font-bold">Patas & Cia</span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed">
              Dedicados ao resgate e adoção responsável de cães há mais de 10
              anos. Cada vida merece amor.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Início" },
                { href: "/sobre", label: "Sobre Nós" },
                { href: "/adocao", label: "Adoção" },
                { href: "/blog", label: "Blog" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-warm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contato</h3>
            <ul className="space-y-2 text-white/70">
              <li className="flex items-center gap-2">
                <span>📍</span>
                <span>Rua das Patas, 123 - São Paulo, SP</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <span>(11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span>
                <span>contato@patasEcia.com.br</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Horário</h3>
            <ul className="space-y-2 text-white/70">
              <li>Seg - Sex: 8h às 18h</li>
              <li>Sábado: 8h às 14h</li>
              <li>Domingo: Fechado</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60 text-sm">
          <p>
            © {new Date().getFullYear()} Patas & Cia. Todos os direitos
            reservados. Feito com ❤️ para todos os animais.
          </p>
        </div>
      </div>
    </footer>
  );
}
