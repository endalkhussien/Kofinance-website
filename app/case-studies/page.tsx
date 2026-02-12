"use client";

import { Header } from "../../components/Header";
import { LandingFooter } from "../../components/LandingFooter";
import { GridBackground } from "../../components/ui/GridBackground";
import { useLocale } from "../../components/LocaleProvider";
import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";

const CASES = [
  {
    title: "Mekele Cooperative",
    subtitle: "Scaling member services",
    summary: "Reduced loan processing time by 40% and improved reporting accuracy using KoFinance's automated workflows.",
    pdf: "/brochure.pdf",
    impact: "40% faster processing",
  },
  {
    title: "Addis Savings",
    subtitle: "Digital collections",
    summary: "Introduced mobile collections and increased savings participation by 25% within the first six months.",
    pdf: "/brochure.pdf",
    impact: "25% savings growth",
  },
];

export default function CaseStudies() {
  const { t } = useLocale();

  return (
    <div className="min-h-screen bg-background text-slate-900">
      <Header />

      <main className="relative pt-32 pb-24 overflow-hidden">
        <GridBackground />

        <div className="relative mx-auto max-w-5xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="animate-fade-in-up opacity-0 mb-4 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
              Success Stories
            </p>
            <h1 className="animate-fade-in-up opacity-0 [animation-delay:200ms] font-serif text-5xl font-bold text-slate-900 lg:text-7xl mb-8 leading-[1.1]">
              Real Results for <span className="text-emerald-700">Local Cooperatives</span>
            </h1>
          </div>

          <div className="grid gap-12">
            {CASES.map((c, idx) => (
              <article
                key={c.title}
                className="animate-fade-in-up opacity-0 glass-card rounded-3xl p-8 lg:p-12 border-emerald-500/10 flex flex-col lg:flex-row gap-8 items-start"
                style={{ animationDelay: `${400 + idx * 200}ms` }}
              >
                <div className="flex-1">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700 uppercase tracking-wider">
                    {c.impact}
                  </div>
                  <h2 className="mb-4 text-3xl font-bold text-slate-900 leading-tight">{c.title}</h2>
                  <p className="mb-2 text-xl font-serif text-emerald-800 italic">{c.subtitle}</p>
                  <p className="mb-8 text-lg text-slate-600 font-medium leading-relaxed">{c.summary}</p>
                  <Link
                    href={c.pdf}
                    className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:gap-3 transition-all"
                  >
                    Download full case study
                    <FileText className="h-4 w-4" />
                  </Link>
                </div>
                <div className="w-full lg:w-64 h-48 rounded-2xl bg-emerald-700/5 border border-emerald-500/10 flex items-center justify-center">
                  <FileText className="h-16 w-16 text-emerald-700/20" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
