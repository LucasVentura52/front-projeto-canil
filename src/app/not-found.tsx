import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-cream">
      <div className="text-center px-4">
        <div className="text-8xl md:text-9xl font-bold text-warm-light/40 mb-4">
          404
        </div>
        <div className="text-6xl mb-6">🐕</div>
        <h1 className="text-2xl md:text-3xl font-bold text-primary mb-4">
          Página não encontrada
        </h1>
        <p className="text-foreground/60 mb-8 max-w-md">
          Parece que esse cão se perdeu! A página que você procura não existe ou
          foi movida.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="bg-accent hover:bg-accent-light text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105"
          >
            Voltar ao Início
          </Link>
          <Link
            href="/adocao"
            className="border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold py-3 px-8 rounded-xl transition-all"
          >
            Ver Cães para Adoção
          </Link>
        </div>
      </div>
    </div>
  );
}
