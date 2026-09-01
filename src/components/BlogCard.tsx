import Image from "next/image";
import Link from "next/link";
import { BlogPost } from "@/data/blog";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  const categoryColors: Record<string, string> = {
    Dicas: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    Saúde: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
    Adoção: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  };

  return (
    <article className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-warm-light/20">
      <Link href={`/blog/${post.slug}`}>
        <div className="relative h-48 overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          <div className="absolute top-3 left-3">
            <span
              className={cn(
                "text-xs px-3 py-1 rounded-full font-medium",
                categoryColors[post.category] || "bg-primary/10 text-primary"
              )}
            >
              {post.category}
            </span>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-2 text-xs text-foreground/40 mb-3">
            <time dateTime={post.date}>{post.date}</time>
            <span>·</span>
            <span>{post.author}</span>
          </div>

          <h2 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors line-clamp-2">
            {post.title}
          </h2>

          <p className="text-sm text-foreground/60 leading-relaxed line-clamp-3 mb-4">
            {post.excerpt}
          </p>

          <span className="inline-flex items-center text-accent font-semibold text-sm group-hover:gap-2 gap-1 transition-all">
            Ler artigo
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      </Link>
    </article>
  );
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
