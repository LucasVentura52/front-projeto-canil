import Image from "next/image";
import Link from "next/link";
import DogCard from "@/components/DogCard";
import { dogs } from "@/data/dogs";

export default function Home() {
  const featuredDogs = dogs.slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=1920&h=1080&fit=crop"
            alt="Cães felizes"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight animate-fade-in-up">
              Cada Vida Merece
              <span className="block text-warm-light">Amor e um Lar</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 animate-fade-in-up animate-delay-100">
              No Canil Patas & Cia, acreditamos que todo animal merece uma
              segunda chance. Encontre seu novo melhor amigo e transforme uma
              vida.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animate-delay-200">
              <Link
                href="/adocao"
                className="bg-warm hover:bg-warm-light text-primary font-bold py-4 px-8 rounded-xl transition-all hover:scale-105 text-center"
              >
                Conheça Nossos Cães
              </Link>
              <Link
                href="/sobre"
                className="border-2 border-white text-white hover:bg-white hover:text-primary font-bold py-4 px-8 rounded-xl transition-all text-center"
              >
                Nossa História
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-white/70"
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
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "500+", label: "Cães Adotados" },
              { number: "10+", label: "Anos de Atuação" },
              { number: "50+", label: "Cães Disponíveis" },
              { number: "100%", label: "Dedicação" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-foreground/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dogs */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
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
              className="inline-block bg-accent hover:bg-accent-light text-white font-bold py-4 px-8 rounded-xl transition-all hover:scale-105"
            >
              Ver Todos os Cães
            </Link>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Como Funciona a Adoção
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              Nosso processo de adoção é simples e seguro, garantindo o melhor
              para você e para o animal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Visite o Canil",
                description:
                  "Venha conhecer pessoalmente nossos cães e encontre o companheiro ideal para sua família.",
                icon: "🏠",
              },
              {
                step: "02",
                title: "Preencha o Formulário",
                description:
                  "Complete nosso formulário de adoção com suas informações e perfil familiar.",
                icon: "📋",
              },
              {
                step: "03",
                title: "Leve Para Casa",
                description:
                  "Após a aprovação, finalized a adoção e dê início a uma bela amizade.",
                icon: "❤️",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow text-center"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <div className="text-sm font-bold text-accent mb-2">
                  Passo {item.step}
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">
                  {item.title}
                </h3>
                <p className="text-foreground/60 leading-relaxed">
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
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              O Que Dizem Quem Adotou
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Ana Paula",
                text: "Adotamos o Thor e ele trouxe tanta alegria para nossa família! O canil foi muito atencioso durante todo o processo.",
                dog: "Dona do Thor",
              },
              {
                name: "Carlos Eduardo",
                text: "A Luna era exatamente o que precisávamos. Energética e carinhosa, ela se tornou parte da família instantaneamente.",
                dog: "Dono da Luna",
              },
              {
                name: "Mariana Silva",
                text: "O Max é perfeito para nosso apartamento. Inteligente e dócil, ele conquistou todos nós no primeiro encontro.",
                dog: "Dona do Max",
              },
            ].map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-cream p-8 rounded-2xl relative"
              >
                <div className="text-5xl text-warm-light absolute top-4 right-6">
                  &ldquo;
                </div>
                <p className="text-foreground/70 leading-relaxed mb-6 relative z-10">
                  {testimonial.text}
                </p>
                <div>
                  <div className="font-bold text-primary">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-foreground/50">
                    {testimonial.dog}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Pronto para Encontrar Seu Novo Melhor Amigo?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Visite nosso canil ou entre em contato. Estamos prontos para ajudar
            você a dar uma nova chance a um animal que precisa de amor.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/adocao"
              className="bg-warm hover:bg-warm-light text-primary font-bold py-4 px-8 rounded-xl transition-all hover:scale-105"
            >
              Ver Cães Disponíveis
            </Link>
            <Link
              href="/contato"
              className="border-2 border-white text-white hover:bg-white hover:text-primary font-bold py-4 px-8 rounded-xl transition-all"
            >
              Fale Conosco
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
