export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  category: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "como-escolher-o-cachorro-ideal",
    title: "Como Escolher o Cão Ideal para Sua Família",
    excerpt:
      "Escolher um cão de estimação é uma decisão importante. Descubra como encontrar o companheiro perfeito para seu estilo de vida.",
    content: `Escolher um cão de estimação é uma das decisões mais importantes que uma família pode tomar. Não se trata apenas de escolher um animal bonito, mas de encontrar o companheiro que melhor se adapta ao seu estilo de vida.

**Considere seu espaço:** Apartamentos pequenos são ideais para cães de pequeno porte, como Poodles e Shih Tzus. Casas com quintal permitem raças maiores e mais ativas.

**Tempo disponível:** Cães precisam de atenção, exercícios e companhia. Se você trabalha longas horas, considere raças mais independentes.

**Família com crianças:** Raças como Labrador, Golden Retriever e Beagle são conhecidas por sua paciência e tolerância com crianças.

**Alergias:** Se alguém na família é alérgico, pesquise raças que produzem menos pelos ou alérgenos.

Lembre-se: adotar é um compromisso de anos. Visite nosso canil para conhecer pessoalmente nossos cães disponíveis.`,
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&h=500&fit=crop",
    date: "15 de Julho, 2026",
    author: "Dra. Maria Santos",
    category: "Dicas",
  },
  {
    id: 2,
    slug: "cuidados-com-cachorro-idoso",
    title: "Cuidados Essenciais com Cães Idosos",
    excerpt:
      "Cães idosos necessitam de cuidados especiais. Saiba como proporcionar qualidade de vida ao seu pet senior.",
    content: `Assim como humanos, cães envelhecem e precisam de cuidados adaptados à sua nova fase da vida.

**Alimentação:** Cães idosos precisam de dietas específicas, com menos calorias e mais nutrientes para articulações.

**Exercícios moderados:** Passeios curtas e leves são importantes, mas evite esforços excessivos.

**Check-ups regulares:** Visitas ao veterinário devem ser mais frequentes para detectar problemas precocemente.

**Conforto:** Colchões ortopédicos, rampas e acesso fácil a áreas de descanso são essenciais.

**Amor e paciência:** Cães idosos podem ficar confusos ou ansiosos. Dedique tempo e compreensão.`,
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=500&fit=crop",
    date: "10 de Julho, 2026",
    author: "Dr. João Oliveira",
    category: "Saúde",
  },
  {
    id: 3,
    slug: "beneficios-da-adocao",
    title: "Os Benefícios de Adotar um Cão",
    excerpt:
      "Adotar um cão transforma vidas. Descubra os benefícios para você e para o animal resgatado.",
    content: `Adotar um cão é um ato de amor que traz benefícios inestimáveis para ambas as partes.

**Para o cão:** Uma segunda chance de vida, lar seguro, alimentação adequada e muito amor.

**Para você:** Companhia incondicional, redução do estresse, aumento da atividade física e sensação de propósito.

**Para a sociedade:** Ao adotar, você combate o abandono animal e dá espaço para que outros cães sejam resgatados.

**Benefícios comprovados:** Estudos mostram que donos de cães têm menor pressão arterial, menos episódios de depressão e maior longevidade.

Visite nosso canil e descubra o companheiro que está esperando por você.`,
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&h=500&fit=crop",
    date: "5 de Julho, 2026",
    author: "Ana Costa",
    category: "Adoção",
  },
];
