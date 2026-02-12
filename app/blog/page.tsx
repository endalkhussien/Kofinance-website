"use client";

import { Header } from "../../components/Header";
import { LandingFooter } from "../../components/LandingFooter";
import { GridBackground } from "../../components/ui/GridBackground";
import BlogListClient from "../../components/BlogListClient";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background text-slate-900">
      <Header />

      <main className="relative pt-32 pb-24 overflow-hidden">
        <GridBackground />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto mb-20 max-w-3xl text-center">
            <p className="animate-fade-in-up opacity-0 mb-4 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
              Perspectives
            </p>
            <h1 className="animate-fade-in-up opacity-0 [animation-delay:200ms] font-serif text-5xl font-bold text-slate-900 lg:text-7xl mb-8 leading-[1.1]">
              Real Problems. <span className="text-emerald-700">Practical Solutions.</span>
            </h1>
            <p className="animate-fade-in-up opacity-0 [animation-delay:400ms] text-xl text-slate-600 leading-relaxed font-medium">
              Insights drawn from real SACCO operations across Ethiopia — focused on growth, organization, and sustainability.
            </p>
          </div>

          <div className="animate-fade-in opacity-0 [animation-delay:600ms]">
            <BlogListClient />
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
