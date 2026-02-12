"use client";
import React from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import { POSTS_ARRAY } from "../lib/posts";
import { useLocale } from "./LocaleProvider";

export default function BlogListClient({ limit }: { limit?: number }) {
  const { t } = useLocale();
  const posts = typeof limit === "number" ? POSTS_ARRAY.slice(0, limit) : POSTS_ARRAY;

  return (
    <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post, idx) => (
        <div
          key={post.slug}
          className="magnetic-reveal group flex flex-col h-full"
          style={{ animationDelay: `${idx * 150}ms` }}
        >
          <Link href={`/blog/${post.slug}`} className="block h-full">
            <div className="glass-card relative flex flex-1 flex-col overflow-hidden rounded-[3rem] p-10 transition-all duration-700 hover:-translate-y-4 hover:shadow-[0_80px_120px_-20px_rgba(0,0,0,0.08)] h-full">
              <div className="mb-10 flex items-center justify-between">
                <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-800">
                  <Calendar className="h-3.5 w-3.5" />
                  {post.date}
                </div>
                <div className="rounded-2xl bg-slate-950 p-3 text-white transition-all duration-700 group-hover:rotate-45 group-hover:bg-emerald-700">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
              </div>

              <div className="space-y-6 flex flex-col flex-1">
                <h3 className="font-serif text-3xl font-black leading-[1.2] text-slate-950 transition-colors group-hover:text-emerald-900">
                  {post.title}
                </h3>

                <p className="flex-1 text-base font-medium leading-relaxed text-slate-600 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="pt-6 flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-950 mt-auto">
                  <span className="h-[2px] w-6 bg-emerald-800 transition-all duration-700 group-hover:w-16" />
                  {t("blog.readInsights")}
                </div>
              </div>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}