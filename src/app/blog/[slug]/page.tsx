import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/data/blog";
import { notFound } from "next/navigation";
import { renderMarkdown } from "@/lib/markdown";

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
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
      type: "article",
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const contentHtml = await renderMarkdown(post.content);

  const categoryColors: Record<string, string> = {
    Dicas: "bg-blue-100 text-blue-700",
    Saúde: "bg-green-100 text-green-700",
    Adoção: "bg-amber-100 text-amber-700",
  };

  return (
    <>
      {/* Hero */}
      <section className="relative py-16 md:py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center text-accent hover:text-accent-light mb-6 transition-colors text-sm font-medium"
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

          <span
            className={cn(
              "inline-block text-xs px-3 py-1 rounded-full font-medium mb-4",
              categoryColors[post.category] || "bg-primary/10 text-primary"
            )}
          >
            {post.category}
          </span>

          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4 leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-3 text-sm text-foreground/50">
            <time dateTime={post.date}>{post.date}</time>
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

          <div
            className="prose prose-lg max-w-none prose-headings:text-primary prose-strong:text-primary prose-p:text-foreground/80 prose-p:leading-relaxed"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />

          <div className="mt-12 pt-8 border-t border-warm-light/30">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/adocao"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-light text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-105"
              >
                Conheça Nossos Cães
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/blog"
                className="text-accent hover:text-accent-light font-medium transition-colors"
              >
                ← Ver todos os artigos
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
