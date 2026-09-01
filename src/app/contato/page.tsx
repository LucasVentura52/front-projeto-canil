"use client";

import { useState } from "react";
import { site } from "@/config/site";

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulação de envio - em produção, integrar com backend
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setLoading(false);
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });

    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative py-16 md:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-2">
              Fale conosco
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Entre em Contato
            </h1>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Estamos aqui para ajudar. Tire suas dúvidas, agende uma visita ou
              saiba mais sobre nossos cães.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Info */}
            <div>
              <h2 className="text-2xl font-bold text-primary mb-6">
                Informações de Contato
              </h2>

              <div className="space-y-5">
                {[
                  {
                    icon: "📍",
                    title: "Endereço",
                    content: `${site.address.street}\n${site.address.city}`,
                    href: "https://maps.google.com/?q=São+Paulo+SP",
                  },
                  {
                    icon: "📞",
                    title: "Telefone",
                    content: site.phone,
                    href: `tel:${site.phoneRaw}`,
                  },
                  {
                    icon: "✉️",
                    title: "E-mail",
                    content: site.email,
                    href: `mailto:${site.email}`,
                  },
                  {
                    icon: "🕐",
                    title: "Horário de Funcionamento",
                    content: `${site.hours.weekdays}\n${site.hours.saturday}\n${site.hours.sunday}`,
                    href: null,
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className={item.href ? "cursor-pointer" : ""}
                    onClick={item.href ? () => window.open(item.href!, "_blank") : undefined}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-primary mb-1">
                          {item.title}
                        </h3>
                        <p className="text-foreground/60 text-sm whitespace-pre-line">
                          {item.content}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={`https://wa.me/${site.phoneRaw}?text=${encodeURIComponent(site.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-xl transition-all hover:scale-105"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Falar no WhatsApp
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold py-3 px-6 rounded-xl transition-all"
                >
                  ✉️ Enviar E-mail
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-warm-light/20">
              <h2 className="text-2xl font-bold text-primary mb-2">
                Envie uma Mensagem
              </h2>
              <p className="text-foreground/50 text-sm mb-6">
                Preencha o formulário abaixo e responderemos o mais breve possível.
              </p>

              {submitted && (
                <div className="bg-accent/10 border border-accent/30 text-accent p-4 rounded-xl mb-6 flex items-center gap-3">
                  <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Mensagem enviada com sucesso! Entraremos em contato em breve.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground/70 mb-2">
                    Nome completo <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-warm-light rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent bg-cream transition-all"
                    placeholder="Seu nome completo"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground/70 mb-2">
                      E-mail <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-warm-light rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent bg-cream transition-all"
                      placeholder="seu@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground/70 mb-2">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-warm-light rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent bg-cream transition-all"
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-foreground/70 mb-2">
                    Assunto <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-warm-light rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent bg-cream transition-all cursor-pointer"
                  >
                    <option value="">Selecione um assunto</option>
                    <option value="adocao">Adoção</option>
                    <option value="visita">Agendar Visita</option>
                    <option value="doacao">Doação</option>
                    <option value="voluntario">Ser Voluntário</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground/70 mb-2">
                    Mensagem <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-warm-light rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent bg-cream transition-all resize-none"
                    placeholder="Escreva sua mensagem aqui..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-accent hover:bg-accent-light disabled:bg-foreground/30 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] disabled:hover:scale-100 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Enviando...
                    </>
                  ) : (
                    "Enviar Mensagem"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-primary mb-2">
              Nossa Localização
            </h2>
            <p className="text-foreground/60">
              Venha nos visitar! Será um prazer recebê-lo.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg h-80 md:h-96 border border-warm-light/20">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=-46.65%2C-23.58%2C-46.63%2C-23.56&layer=mapnik&marker=-23.57%2C-46.64"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Localização do Canil Patas & Cia"
            />
          </div>
        </div>
      </section>
    </>
  );
}
