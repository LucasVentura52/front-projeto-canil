import Image from "next/image";
import Link from "next/link";
import { Dog } from "@/data/dogs";
import { site } from "@/config/site";

interface DogCardProps {
  dog: Dog;
}

export default function DogCard({ dog }: DogCardProps) {
  const whatsappText = encodeURIComponent(
    `Olá! Tenho interesse em adotar o ${dog.name}.`
  );

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-warm-light/20">
      <div className="relative h-56 overflow-hidden">
        <Image
          src={dog.image}
          alt={`Foto de ${dog.name}`}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span
            className={cn(
              "text-xs px-2.5 py-1 rounded-full font-semibold",
              dog.size === "Pequeno" && "bg-blue-500/90 text-white",
              dog.size === "Médio" && "bg-amber-500/90 text-white",
              dog.size === "Grande" && "bg-purple-500/90 text-white",
            )}
          >
            {dog.size}
          </span>
        </div>

        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          {dog.vaccinated && (
            <span className="bg-accent/90 text-white text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Vacinado
            </span>
          )}
          {dog.neutered && (
            <span className="bg-primary/90 text-white text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Castrado
            </span>
          )}
        </div>

        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="bg-white/90 backdrop-blur text-primary text-xs px-3 py-1.5 rounded-full font-medium">
            {dog.gender}
          </span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">
              {dog.name}
            </h3>
            <p className="text-sm text-foreground/50">{dog.breed}</p>
          </div>
          <span className="text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
            {dog.age}
          </span>
        </div>

        <p className="text-sm text-foreground/60 leading-relaxed mb-4 line-clamp-2">
          {dog.description}
        </p>

        <Link
          href={`https://wa.me/${site.phoneRaw}?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-accent hover:bg-accent-light text-white py-3 rounded-xl font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          Quero Adotar
        </Link>
      </div>
    </div>
  );
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
