import Image from "next/image";
import Link from "next/link";
import { BlogPost } from "@/data/blog";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
      <Link href={`/blog/${post.slug}`}>
        <div className="relative h-48 overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-3 left-3">
            <span className="bg-primary text-white text-xs px-3 py-1 rounded-full font-medium">
              {post.category}
            </span>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-2 text-sm text-foreground/50 mb-2">
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.author}</span>
          </div>

          <h2 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors">
            {post.title}
          </h2>

          <p className="text-sm text-foreground/60 leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>

          <span className="inline-block mt-4 text-accent font-semibold text-sm group-hover:underline">
            Ler mais →
          </span>
        </div>
      </Link>
    </article>
  );
}
