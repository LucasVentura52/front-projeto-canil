import Image from "next/image";
import { Dog } from "@/data/dogs";

interface DogCardProps {
  dog: Dog;
}

export default function DogCard({ dog }: DogCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
      <div className="relative h-56 overflow-hidden">
        <Image
          src={dog.image}
          alt={`Foto de ${dog.name}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 right-3 flex gap-2">
          {dog.vaccinated && (
            <span className="bg-accent text-white text-xs px-2 py-1 rounded-full font-medium">
              Vacinado
            </span>
          )}
          {dog.neutered && (
            <span className="bg-primary text-white text-xs px-2 py-1 rounded-full font-medium">
              Castrado
            </span>
          )}
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-bold text-primary">{dog.name}</h3>
          <span className="text-sm text-foreground/50">{dog.gender}</span>
        </div>

        <p className="text-sm text-foreground/60 mb-3">
          {dog.breed} • {dog.age}
        </p>

        <div className="flex gap-2 mb-4">
          <span className="text-xs bg-cream text-primary px-3 py-1 rounded-full font-medium">
            {dog.size}
          </span>
        </div>

        <p className="text-sm text-foreground/70 leading-relaxed mb-4 line-clamp-3">
          {dog.description}
        </p>

        <a
          href={`https://wa.me/5511999999999?text=${encodeURIComponent(`Olá! Tenho interesse em adotar o ${dog.name}.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-accent hover:bg-accent-light text-white py-3 rounded-xl font-semibold transition-colors"
        >
          Quero Adotar
        </a>
      </div>
    </div>
  );
}
