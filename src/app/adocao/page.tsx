"use client";

import { useState } from "react";
import DogCard from "@/components/DogCard";
import { dogs } from "@/data/dogs";

export default function AdocaoPage() {
  const [sizeFilter, setSizeFilter] = useState<string>("Todos");
  const [genderFilter, setGenderFilter] = useState<string>("Todos");

  const filteredDogs = dogs.filter((dog) => {
    const matchesSize = sizeFilter === "Todos" || dog.size === sizeFilter;
    const matchesGender = genderFilter === "Todos" || dog.gender === genderFilter;
    return matchesSize && matchesGender;
  });

  return (
    <>
      {/* Hero */}
      <section className="relative py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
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
      <section className="py-8 bg-white border-b border-warm-light/30 sticky top-16 md:top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-foreground/70">
                Porte:
              </label>
              <select
                value={sizeFilter}
                onChange={(e) => setSizeFilter(e.target.value)}
                className="bg-cream border border-warm-light rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option>Todos</option>
                <option>Pequeno</option>
                <option>Médio</option>
                <option>Grande</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-foreground/70">
                Sexo:
              </label>
              <select
                value={genderFilter}
                onChange={(e) => setGenderFilter(e.target.value)}
                className="bg-cream border border-warm-light rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option>Todos</option>
                <option>Macho</option>
                <option>Fêmea</option>
              </select>
            </div>

            <span className="text-sm text-foreground/50">
              {filteredDogs.length} cão(ães) encontrado(s)
            </span>
          </div>
        </div>
      </section>

      {/* Dogs Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredDogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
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
              <p className="text-foreground/60">
                Tente ajustar os filtros para encontrar mais amigos.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">
            Não Encontrou o que Procurava?
          </h2>
          <p className="text-foreground/60 mb-8">
            Novos cães chegam regularmente. Entre em contato para saber mais.
          </p>
          <a
            href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20a%20ado%C3%A7%C3%A3o."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-accent hover:bg-accent-light text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105"
          >
            Falar no WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
