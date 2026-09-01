import BlogCard from "@/components/BlogCard";
import { blogPosts } from "@/data/blog";

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-16 md:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-2">
              Dicas e notícias
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Blog
            </h1>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Dicas, notícias e informações sobre cuidados com cães e adoção
              responsável.
            </p>
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
