import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { notFound } from "next/navigation";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post não encontrado" };

  return {
    title: `${post.title} | Patas & Cia`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      {/* Hero */}
      <section className="relative py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center text-accent hover:text-accent-light mb-6 transition-colors"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Voltar ao Blog
          </Link>

          <span className="inline-block bg-primary text-white text-xs px-3 py-1 rounded-full font-medium mb-4">
            {post.category}
          </span>

          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            {post.title}
          </h1>

          <div className="flex items-center gap-2 text-sm text-foreground/50">
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.author}</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <article className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden shadow-lg mb-8">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="prose prose-lg max-w-none">
            {post.content.split("\n\n").map((paragraph, index) => (
              <p
                key={index}
                className="text-foreground/80 leading-relaxed mb-6"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-warm-light/30">
            <Link
              href="/adocao"
              className="inline-block bg-accent hover:bg-accent-light text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105"
            >
              Conheça Nossos Cães
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
