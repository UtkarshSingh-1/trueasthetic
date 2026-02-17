"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock, User } from "lucide-react";

interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  author: string;
  image: string;
}

const articles: Article[] = [
  {
    id: "1",
    title: "Botox vs Dermal Fillers: Understanding the Difference",
    excerpt: "Learn which treatment is right for your aesthetic goals and how they work differently to enhance your appearance.",
    category: "Injectables",
    readTime: "5 min read",
    author: "Dr. Sarah Mitchell",
    image: "/images/article-1.png",
  },
  {
    id: "2",
    title: "How Long Do Dermal Fillers Really Last?",
    excerpt: "A comprehensive guide to filler longevity, factors affecting results, and maintenance recommendations.",
    category: "Fillers",
    readTime: "4 min read",
    author: "Dr. Sarah Mitchell",
    image: "/images/article-2.png",
  },
  {
    id: "3",
    title: "Preventative Botox: When Should You Start?",
    excerpt: "Exploring the benefits of early intervention and what age is appropriate for preventative treatments.",
    category: "Botox",
    readTime: "6 min read",
    author: "Dr. Sarah Mitchell",
    image: "/images/article-3.png",
  },
  {
    id: "4",
    title: "The Complete Lip Filler Guide",
    excerpt: "Everything you need to know about lip enhancement, from technique options to aftercare.",
    category: "Lips",
    readTime: "7 min read",
    author: "Dr. Sarah Mitchell",
    image: "/images/article-4.png",
  },
  {
    id: "5",
    title: "PRP Therapy: The Natural Rejuvenation Solution",
    excerpt: "Discover how platelet-rich plasma can naturally restore your skin's youthful glow.",
    category: "PRP",
    readTime: "5 min read",
    author: "Dr. Sarah Mitchell",
    image: "/images/article-5.png",
  },
];

function ArticleCard({ article, index }: { article: Article; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-luxury transition-all duration-500"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] bg-gradient-to-br from-[#F5F0EB] to-[#E8DDD4] overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-6xl opacity-30">📚</span>
        </div>
        {/* Category badge */}
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-[#C9A86C]">
          {article.category}
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-[#C9A86C]/0 group-hover:bg-[#C9A86C]/10 transition-colors duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-serif text-xl text-[#2C2C2C] mb-3 group-hover:text-[#C9A86C] transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="text-[#6B6B6B] text-sm leading-relaxed mb-4 line-clamp-2">
          {article.excerpt}
        </p>

        {/* Meta */}
        <div className="flex items-center justify-between text-xs text-[#6B6B6B]">
          <div className="flex items-center gap-1">
            <User className="w-3 h-3" />
            <span>{article.author}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{article.readTime}</span>
          </div>
        </div>

        {/* Read more */}
        <div className="flex items-center gap-2 text-[#C9A86C] font-medium text-sm mt-4 group-hover:gap-3 transition-all">
          <span>Read Article</span>
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </motion.article>
  );
}

export function EducationSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#F5F0EB] rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#E8DDD4]/50 rounded-full blur-3xl translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#C9A86C]/10 text-[#C9A86C] text-sm font-medium mb-4">
            Knowledge Hub
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-4">
            Aesthetic Education
          </h2>
          <p className="max-w-2xl mx-auto text-[#6B6B6B] text-lg">
            Expert insights and guides from our medical team to help you make informed decisions about your aesthetic journey.
          </p>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Featured article - spans 2 columns */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 lg:col-span-2 lg:row-span-2"
          >
            <article className="group bg-gradient-to-br from-[#F5F0EB] to-white rounded-3xl overflow-hidden shadow-card hover:shadow-luxury transition-all duration-500 h-full">
              <div className="grid lg:grid-cols-2 h-full">
                {/* Image */}
                <div className="relative aspect-[16/10] lg:aspect-auto bg-gradient-to-br from-[#E8DDD4] to-[#F5F0EB]">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-8xl opacity-30">✨</span>
                  </div>
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-[#C9A86C]">
                    Featured
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 lg:p-10 flex flex-col justify-center">
                  <div className="inline-block px-3 py-1 rounded-full bg-[#C9A86C]/10 text-xs font-medium text-[#C9A86C] mb-4 self-start">
                    {articles[0].category}
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl text-[#2C2C2C] mb-4 group-hover:text-[#C9A86C] transition-colors">
                    {articles[0].title}
                  </h3>
                  <p className="text-[#6B6B6B] leading-relaxed mb-6">
                    {articles[0].excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-[#6B6B6B] mb-6">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>{articles[0].author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{articles[0].readTime}</span>
                    </div>
                  </div>
                  <button className="inline-flex items-center gap-2 text-[#C9A86C] font-medium hover:text-[#A8894F] transition-colors">
                    Read Full Article
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </article>
          </motion.div>

          {/* Other articles */}
          {articles.slice(1, 4).map((article, index) => (
            <ArticleCard key={article.id} article={article} index={index} />
          ))}
        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <button className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#C9A86C] text-[#C9A86C] rounded-full font-medium hover:bg-[#C9A86C] hover:text-white transition-colors">
            View All Articles
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
