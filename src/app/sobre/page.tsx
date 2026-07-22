import Image from "next/image";
import Link from "next/link";

export default function SobrePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Nossa História
            </h1>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Desde 2015, o Canil Patas & Cia dedica-se ao resgate, reabilitação
              e adoção responsável de cães. Nascemos do amor aos animais e do
              desejo de fazer a diferença.
            </p>
          </div>
        </div>
      </section>

      {/* Missão */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1450778869180-cfe0112515ba?w=800&h=600&fit=crop"
                alt="Equipe do canil"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">
                Nossa Missão
              </h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Acreditamos que toda vida animal tem valor. Nossa missão é
                resgatar cães em situação de abandono, proporcionar cuidados
                veterinários adequados e encontrar lares amorosos e responsáveis.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Trabalhamos com amor, dedicação e profissionalismo, garantindo
                que cada adoção seja uma experiência positiva para todas as
                partes envolvidas.
              </p>
              <p className="text-foreground/70 leading-relaxed">
                Nosso canil é um espaço seguro e acolhedor, onde cada cão
                recebe atenção individualizada até encontrar sua nova família.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Nossos Valores
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "❤️",
                title: "Amor",
                description:
                  "Cada animal é tratado com carinho e respeito, como membro da nossa família.",
              },
              {
                icon: "🤝",
                title: "Responsabilidade",
                description:
                  "Garantimos a saúde e o bem-estar de todos os cães durante todo o processo de adoção.",
              },
              {
                icon: "🌟",
                title: "Compromisso",
                description:
                  "Nosso trabalho não termina na adoção. Oferecemos suporte contínuo às novas famílias.",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="bg-white p-8 rounded-2xl shadow-md text-center"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-primary mb-3">
                  {value.title}
                </h3>
                <p className="text-foreground/60 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipe */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Nossa Equipe
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              Profissionais dedicados e apaixonados por animais.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Dra. Maria Santos",
                role: "Veterinária Chefe",
                image:
                  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop",
              },
              {
                name: "Carlos Oliveira",
                role: "Diretor do Canil",
                image:
                  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
              },
              {
                name: "Ana Costa",
                role: "Coordenadora de Adoções",
                image:
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
              },
            ].map((member) => (
              <div key={member.name} className="text-center">
                <div className="relative w-40 h-40 mx-auto mb-4 rounded-full overflow-hidden shadow-lg">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold text-primary">
                  {member.name}
                </h3>
                <p className="text-foreground/60">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-accent to-accent-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Faça Parte Da Nossa História
          </h2>
          <p className="text-white/80 mb-8">
            Visite o canil e conheça nossos amigos peludos.
          </p>
          <Link
            href="/contato"
            className="inline-block bg-white hover:bg-cream text-primary font-bold py-3 px-8 rounded-xl transition-all hover:scale-105"
          >
            Entre em Contato
          </Link>
        </div>
      </section>
    </>
  );
}
