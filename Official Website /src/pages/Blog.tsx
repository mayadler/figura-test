import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";

const Blog = () => {
  const posts = [
    { title: "The Hidden Cost of Fashion Returns", date: "2026-03-15", excerpt: "How return rates are eroding profit margins across the fashion industry." },
    { title: "AI Virtual Try-On: A Technical Deep Dive", date: "2026-02-28", excerpt: "Under the hood of our photorealistic rendering engine." },
    { title: "Case Study: 60% Return Reduction", date: "2026-02-10", excerpt: "How a leading Nordic brand transformed their online shopping experience." },
  ];

  return (
    <section className="min-h-screen pt-24 md:pt-28 px-4 md:px-8 pb-16">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="space-y-4">
          <AnimatedSection>
            <span className="text-xs tracking-widest uppercase text-muted-foreground">Blog</span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-foreground">Insights & Updates</h1>
          </AnimatedSection>
        </div>

        <div className="space-y-6">
          {posts.map((post, i) => (
            <AnimatedSection key={post.title} delay={i * 0.12} scale>
              <motion.article
                className="p-6 rounded-lg border border-border bg-card/30 space-y-2 cursor-pointer interactive-glow"
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <time className="text-xs text-muted-foreground">{post.date}</time>
                <h3 className="text-foreground">{post.title}</h3>
                <p className="text-sm text-muted-foreground">{post.excerpt}</p>
                <motion.span
                  className="inline-block text-primary text-sm pt-1"
                  initial={{ x: 0 }}
                  whileHover={{ x: 6 }}
                >
                  Read more →
                </motion.span>
              </motion.article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
