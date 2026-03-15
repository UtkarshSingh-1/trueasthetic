"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock, User } from "lucide-react";
import { memo } from "react";
import Link from "next/link";

interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  author: string;
}

const articles: Article[] = [
  {
    id: "1",
    title: "How to Choose the Right Facial for Your Skin Type",
    excerpt: "A quick guide to matching facial treatments with oily, dry, combination, and sensitive skin concerns.",
    category: "Facial Care",
    readTime: "5 min read",
    author: "Skin Solutions Team",
  },
  {
    id: "2",
    title: "What to Expect Before Your Chemical Peel",
    excerpt: "Understand consultation steps, skin preparation, and recovery basics before booking a peel session.",
    category: "Peels",
    readTime: "4 min read",
    author: "Skin Solutions Team",
  },
  {
    id: "3",
    title: "Laser Hair Reduction: How Many Sessions Are Usually Needed?",
    excerpt: "Learn why repeated sessions matter and how treatment plans are spaced for better long-term reduction.",
    category: "Laser",
    readTime: "6 min read",
    author: "Skin Solutions Team",
  },
  {
    id: "4",
    title: "Stretch Mark Treatment Planning Explained",
    excerpt: "Why progressive plans matter, what improvements to expect, and how follow-up reviews help.",
    category: "Stretch Marks",
    readTime: "5 min read",
    author: "Skin Solutions Team",
  },
];

const ArticleCard = memo(({ article, index }: { article: Article; index: number }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-luxury transition-all duration-500"
    >
      <div className="relative aspect-[16/10] bg-gradient-to-br from-[#F5F0EB] to-[#E8DDD4] overflow-hidden">
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-[#C9A86C] z-10">
          {article.category}
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-serif text-xl text-[#2C2C2C] mb-3 group-hover:text-[#C9A86C] transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="text-[#6B6B6B] text-sm leading-relaxed mb-4 line-clamp-3">{article.excerpt}</p>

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

        <Link href="/articles" className="flex items-center gap-2 text-[#C9A86C] font-medium text-sm mt-4 group-hover:gap-3 transition-all">
          <span>Read Article</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.article>
  );
});

ArticleCard.displayName = "ArticleCard";

export function EducationSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#F5F0EB] rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#E8DDD4]/50 rounded-full blur-3xl translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative">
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
          <h2 className="text-4xl md:text-5xl font-serif text-[#2C2C2C] mb-4">Skin Care Education</h2>
          <p className="max-w-2xl mx-auto text-[#6B6B6B] text-lg">
            Helpful reads for visitors who want to understand the consultation and treatment process before booking.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {articles.map((article, index) => (
            <ArticleCard key={article.id} article={article} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link href="/articles" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#C9A86C] text-[#C9A86C] rounded-full font-medium hover:bg-[#C9A86C] hover:text-white transition-colors">
            View All Articles
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
