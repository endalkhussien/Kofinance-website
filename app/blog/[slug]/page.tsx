import Link from "next/link";
import { Metadata } from "next";
import { ReactNode } from "react";
import { POSTS_MAP } from "../../../lib/posts";
import { Header } from "../../../components/Header";
import { LandingFooter } from "../../../components/LandingFooter";
import { GridBackground } from "../../../components/ui/GridBackground";
import { ArrowLeft } from "lucide-react";

type Props = { params: { slug: string } };

export function generateMetadata({ params }: Props): Metadata {
  const post = POSTS_MAP[params.slug];
  return {
    title: post ? `${post.title} — KoFinance` : "Blog — KoFinance",
    description: post ? post.title : "Insights on SACCO challenges in Ethiopia and how digital systems can scale cooperative impact.",
  };
}

export default function PostPage({ params }: Props) {
  const post = POSTS_MAP[params.slug];

  if (!post) {
    return (
      <div className="min-h-screen bg-background text-slate-900">
        <Header />
        <main className="py-48 text-center">
          <h1 className="text-4xl font-serif font-bold mb-6">Post not found</h1>
          <Link href="/blog" className="text-emerald-700 font-bold hover:underline inline-flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to blog
          </Link>
        </main>
        <LandingFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-slate-900">
      <Header />

      <main className="relative pt-32 pb-24 overflow-hidden">
        <GridBackground />

        <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
          <Link
            href="/blog"
            className="animate-fade-in-up opacity-0 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 mb-12 hover:gap-3 transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Perspectives
          </Link>

          <article className="animate-fade-in-up opacity-0 [animation-delay:200ms] glass-card rounded-3xl p-8 lg:p-16 border-emerald-500/10">
            <time className="mb-4 block text-sm font-bold text-emerald-700 uppercase tracking-widest">{post.date}</time>
            <h1 className="mb-8 font-serif text-4xl font-bold text-slate-900 lg:text-6xl leading-[1.1]">{post.title}</h1>
            <div className="prose prose-emerald prose-lg max-w-none text-slate-600 font-medium leading-relaxed">
              {post.content as ReactNode}
            </div>
          </article>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
