import Image from "next/image";
import Link from "next/link";
import DogCard from "@/components/DogCard";
import StatsSection from "@/components/StatsSection";
import { dogs } from "@/data/dogs";

export default function Home() {
  const featuredDogs = dogs.slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=1920&h=1080&fit=crop"
            alt="Cães felizes"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur text-white/90 text-sm px-4 py-2 rounded-full mb-6 animate-fade-in-up">
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                Mais de 500 vidas já foram transformadas
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight animate-fade-in-up animate-delay-100">
                Cada Vida Merece
                <span className="block text-warm mt-1">Amor e um Lar</span>
              </h1>

              <p className="text-lg md:text-xl text-white/85 mb-8 leading-relaxed animate-fade-in-up animate-delay-200">
                No Canil Patas & Cia, acreditamos que todo animal merece uma
                segunda chance. Encontre seu novo melhor amigo e transforme uma
                vida para sempre.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animate-delay-300">
                <Link
                  href="/adocao"
                  className="bg-warm hover:bg-warm-light text-primary font-bold py-4 px-8 rounded-xl transition-all hover:scale-105 text-center shadow-lg"
                >
                  Conheça Nossos Cães
                </Link>
                <Link
                  href="/sobre"
                  className="border-2 border-white/30 text-white hover:bg-white hover:text-primary font-bold py-4 px-8 rounded-xl transition-all text-center backdrop-blur-sm"
                >
                  Nossa História
                </Link>
              </div>

              <div className="flex items-center gap-6 mt-10 animate-fade-in-up animate-delay-400">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-white bg-warm-light/50 flex items-center justify-center text-sm"
                    >
                      🐾
                    </div>
                  ))}
                </div>
                <div className="text-white/70 text-sm">
                  <span className="text-white font-semibold">500+</span> famílias felizes
                </div>
              </div>
            </div>

            <div className="hidden lg:block relative">
              <div className="relative w-80 h-80 mx-auto animate-float">
                <Image
                  src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=600&fit=crop"
                  alt="Cão adotado feliz"
                  fill
                  className="object-cover rounded-3xl shadow-2xl"
                />
                <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-lg">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">❤️</span>
                    <div>
                      <p className="font-bold text-primary text-sm">Adoção Responsável</p>
                      <p className="text-xs text-foreground/50">Processo seguro e acompanhamento</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-accent rounded-2xl p-4 shadow-lg">
                  <p className="text-white font-bold text-2xl">500+</p>
                  <p className="text-white/80 text-xs">Vidas resgatadas</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <Link href="#featured" aria-label="Rolar para baixo">
            <svg
              className="w-6 h-6 text-white/60"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Featured Dogs */}
      <section id="featured" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-2">
              Disponível para adoção
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Conheça Nossos Amigos
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              Estes cães incríveis estão esperando por um lar. Cada um deles tem
              uma história e muito amor para oferecer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDogs.map((dog) => (
              <DogCard key={dog.id} dog={dog} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/adocao"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white font-bold py-4 px-8 rounded-xl transition-all hover:scale-105 shadow-lg"
            >
              Ver Todos os Cães
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-2">
              Processo simples
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Como Funciona a Adoção
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              Nosso processo de adoção é simples e seguro, garantindo o melhor
              para você e para o animal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-0.5 bg-warm-light/40" />

            {[
              {
                step: "01",
                title: "Conheça o Cão",
                description:
                  "Venha visitar nosso canil, interaja com os cães e encontre o companheiro ideal para sua família.",
                icon: "🏠",
              },
              {
                step: "02",
                title: "Processo de Adoção",
                description:
                  "Preencha nosso formulário, participe de uma conversa sobre o perfil do cão e assinne o termo de responsabilidade.",
                icon: "📋",
              },
              {
                step: "03",
                title: "Leve Para Casa",
                description:
                  "Após a aprovação, finalize a adoção com todo o kit de boas-vindas e acompanhamento veterinário.",
                icon: "❤️",
              },
            ].map((item, index) => (
              <div
                key={item.step}
                className="relative bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 text-center border border-warm-light/20 group"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-accent text-white text-sm font-bold rounded-full flex items-center justify-center">
                  {item.step}
                </div>
                <div className="text-4xl mb-4 mt-2 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">
                  {item.title}
                </h3>
                <p className="text-foreground/60 leading-relaxed text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-2">
              Depoimentos
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              O Que Dizem Quem Adotou
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Ana Paula",
                text: "Adotamos o Thor e ele trouxe tanta alegria para nossa família! O canil foi muito atencioso durante todo o processo. Recomendo a todos!",
                dog: "Tutora do Thor",
                rating: 5,
              },
              {
                name: "Carlos Eduardo",
                text: "A Luna era exatamente o que precisávamos. Energética e carinhosa, ela se tornou parte da família instantaneamente. Obrigado Patas & Cia!",
                dog: "Tutor da Luna",
                rating: 5,
              },
              {
                name: "Mariana Silva",
                text: "O Max é perfeito para nosso apartamento. Inteligente e dócil, ele conquistou todos nós no primeiro encontro. Processado incrível!",
                dog: "Tutora do Max",
                rating: 5,
              },
            ].map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-cream p-8 rounded-2xl relative border border-warm-light/20 hover:shadow-md transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-foreground/70 leading-relaxed mb-6 relative z-10 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-primary text-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-foreground/50">
                      {testimonial.dog}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-light" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Pronto para Encontrar Seu Novo Melhor Amigo?
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Visite nosso canil ou entre em contato. Estamos prontos para ajudar
            você a dar uma nova chance a um animal que precisa de amor.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/adocao"
              className="bg-warm hover:bg-warm-light text-primary font-bold py-4 px-8 rounded-xl transition-all hover:scale-105 shadow-lg"
            >
              Ver Cães Disponíveis
            </Link>
            <Link
              href="/contato"
              className="border-2 border-white/40 text-white hover:bg-white hover:text-primary font-bold py-4 px-8 rounded-xl transition-all"
            >
              Fale Conosco
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
