export interface Dog {
  id: number;
  name: string;
  breed: string;
  age: string;
  size: "Pequeno" | "Médio" | "Grande";
  gender: "Macho" | "Fêmea";
  description: string;
  image: string;
  vaccinated: boolean;
  neutered: boolean;
}

export const dogs: Dog[] = [
  {
    id: 1,
    name: "Thor",
    breed: "Vira-lata",
    age: "2 anos",
    size: "Grande",
    gender: "Macho",
    description:
      "Thor é um cão energético e carinhoso. Adora brincar ao ar livre e é muito bom com crianças. Encontrado abandonado, agora está pronto para um lar amoroso.",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=400&fit=crop",
    vaccinated: true,
    neutered: true,
  },
  {
    id: 2,
    name: "Luna",
    breed: "Labrador",
    age: "1 ano",
    size: "Grande",
    gender: "Fêmea",
    description:
      "Luna é uma cadela doce e tranquila. Ama nadar e é perfeita para famílias ativas. Já está vacinada e castrada.",
    image: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?w=600&h=400&fit=crop",
    vaccinated: true,
    neutered: true,
  },
  {
    id: 3,
    name: "Max",
    breed: "Poodle",
    age: "3 anos",
    size: "Pequeno",
    gender: "Macho",
    description:
      "Max é um cãozinho inteligente e gentil. Perfeito para apartamentos, é dócil e se dá bem com outros animais.",
    image: "https://images.unsplash.com/photo-1616149638969-77712f894a50?w=600&h=400&fit=crop",
    vaccinated: true,
    neutered: false,
  },
  {
    id: 4,
    name: "Bella",
    breed: "Golden Retriever",
    age: "4 anos",
    size: "Grande",
    gender: "Fêmea",
    description:
      "Bella é uma companheira leal e amorosa. Adora passeios no parque e é excelente com crianças pequenas.",
    image: "https://images.unsplash.com/photo-1633722715463-d30f4f3d0432?w=600&h=400&fit=crop",
    vaccinated: true,
    neutered: true,
  },
  {
    id: 5,
    name: "Rex",
    breed: "Pastor Alemão",
    age: "5 anos",
    size: "Grande",
    gender: "Macho",
    description:
      "Rex é protetor e leal. Precisa de um lar com espaço e dedicação. É treinado e obedece comandos básicos.",
    image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=600&h=400&fit=crop",
    vaccinated: true,
    neutered: true,
  },
  {
    id: 6,
    name: "Nina",
    breed: "Beagle",
    age: "2 anos",
    size: "Médio",
    gender: "Fêmea",
    description:
      "Nina é curiosa e alegre. Adora farejar e explorar. Perfeita para quem gosta de passeios ao ar livre.",
    image: "https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=600&h=400&fit=crop",
    vaccinated: true,
    neutered: true,
  },
  {
    id: 7,
    name: "Bob",
    breed: "Bulldog Francês",
    age: "3 anos",
    size: "Pequeno",
    gender: "Macho",
    description:
      "Bob é divertido e amoroso. Adora colo e é perfeito para apartamentos. Pequeno, mas cheio de personalidade.",
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&h=400&fit=crop",
    vaccinated: true,
    neutered: false,
  },
  {
    id: 8,
    name: "Mel",
    breed: "Shih Tzu",
    age: "6 anos",
    size: "Pequeno",
    gender: "Fêmea",
    description:
      "Mel é uma senhora calma e gentil. Adora ser acariciada e é ideal para idosos ou famílias tranquilas.",
    image: "https://images.unsplash.com/photo-1588943211346-0908a1fb0b01?w=600&h=400&fit=crop",
    vaccinated: true,
    neutered: true,
  },
];
