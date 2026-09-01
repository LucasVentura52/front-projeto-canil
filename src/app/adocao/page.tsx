"use client";

import { useState } from "react";
import DogCard from "@/components/DogCard";
import { dogs } from "@/data/dogs";

export default function AdocaoPage() {
  const [sizeFilter, setSizeFilter] = useState<string>("Todos");
  const [genderFilter, setGenderFilter] = useState<string>("Todos");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDogs = dogs.filter((dog) => {
    const matchesSize = sizeFilter === "Todos" || dog.size === sizeFilter;
    const matchesGender = genderFilter === "Todos" || dog.gender === genderFilter;
    const matchesSearch =
      searchTerm === "" ||
      dog.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dog.breed.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSize && matchesGender && matchesSearch;
  });

  const clearFilters = () => {
    setSizeFilter("Todos");
    setGenderFilter("Todos");
    setSearchTerm("");
  };

  const hasActiveFilters = sizeFilter !== "Todos" || genderFilter !== "Todos" || searchTerm !== "";

  return (
    <>
      {/* Hero */}
      <section className="relative py-16 md:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-2">
              Encontre seu companheiro
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Adote um Amigo
            </h1>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Cada um destes cães está esperando por um lar. Conheça suas
              histórias e encontre o companheiro perfeito para você.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 bg-white border-b border-warm-light/30 sticky top-16 md:top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-3 items-center w-full sm:w-auto">
              {/* Search */}
              <div className="relative w-full sm:w-64">
                <svg
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="text"
                  placeholder="Buscar por nome ou raça..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-cream border border-warm-light rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
                />
              </div>

              {/* Size filter */}
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-foreground/60 whitespace-nowrap">
                  Porte:
                </label>
                <select
                  value={sizeFilter}
                  onChange={(e) => setSizeFilter(e.target.value)}
                  className="bg-cream border border-warm-light rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 cursor-pointer"
                >
                  <option>Todos</option>
                  <option>Pequeno</option>
                  <option>Médio</option>
                  <option>Grande</option>
                </select>
              </div>

              {/* Gender filter */}
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-foreground/60 whitespace-nowrap">
                  Sexo:
                </label>
                <select
                  value={genderFilter}
                  onChange={(e) => setGenderFilter(e.target.value)}
                  className="bg-cream border border-warm-light rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 cursor-pointer"
                >
                  <option>Todos</option>
                  <option>Macho</option>
                  <option>Fêmea</option>
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1 text-sm text-accent hover:text-accent-light font-medium transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Limpar
                </button>
              )}
            </div>

            <span className="text-sm text-foreground/50 bg-cream px-4 py-2 rounded-full">
              {filteredDogs.length} cão(ões) encontrado(s)
            </span>
          </div>
        </div>
      </section>

      {/* Dogs Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredDogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredDogs.map((dog) => (
                <DogCard key={dog.id} dog={dog} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🐕</div>
              <h3 className="text-xl font-bold text-primary mb-2">
                Nenhum cão encontrado
              </h3>
              <p className="text-foreground/60 mb-6">
                Tente ajustar os filtros para encontrar mais amigos.
              </p>
              <button
                onClick={clearFilters}
                className="bg-accent hover:bg-accent-light text-white font-semibold py-2 px-6 rounded-xl transition-all"
              >
                Limpar Filtros
              </button>
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
              Perguntas Frequentes
            </h2>
            <p className="text-foreground/60">
              Tire suas dúvidas sobre o processo de adoção
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Quais documentos preciso para adotar?",
                a: "RG, CPF, comprovante de residência, comprovante de renda e autorização do proprietário do imóvel (se for aluguel).",
              },
              {
                q: "A adoção tem algum custo?",
                a: "Não! A adoção é gratuita. Nosso processo inclui castração, vacinação e vermifugação, todos realizados pelo canil.",
              },
              {
                q: "Posso levar o cão para casa no mesmo dia?",
                a: "Depende da análise do processo de adoção. Em média, levamos de 1 a 3 dias úteis para aprovar e liberar a adoção.",
              },
              {
                q: "Os cães são vacinados e castrados?",
                a: "Sim! Todos os nossos cães chegamvacinados e a maioria já é castrada. Os que ainda não foram castrados recebem esse cuidado antes da adoção.",
              },
              {
                q: "Posso devolver o cão se não der certo?",
                a: "Pedimos comprometimento, mas entendemos que imprevistos acontecem. Entre em contato conosco para encontrarmos a melhor solução.",
              },
            ].map((faq, index) => (
              <FAQItem key={index} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
            Não Encontrou o que Procurava?
          </h2>
          <p className="text-foreground/60 mb-8 max-w-2xl mx-auto">
            Novos cães chegam regularmente ao nosso canil. Entre em contato para
            saber mais ou para agendar uma visita.
          </p>
          <a
            href="https://wa.me/5511999999999?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20a%20adoção."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Falar no WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-warm-light/20 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-cream/50 transition-colors"
      >
        <span className="font-semibold text-primary pr-4">{question}</span>
        <svg
          className={`w-5 h-5 text-accent flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="px-5 pb-5 text-foreground/70 leading-relaxed">
          {answer}
        </div>
      )}
    </div>
  );
}
