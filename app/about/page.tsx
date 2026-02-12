"use client";

import { Header } from "../../components/Header";
import { LandingFooter } from "../../components/LandingFooter";
import { GridBackground } from "../../components/ui/GridBackground";
import { useLocale } from "../../components/LocaleProvider";
import { Target, Users, Shield } from "lucide-react";

export default function AboutPage() {
  const { t } = useLocale();

  return (
    <div className="min-h-screen bg-background text-slate-900">
      <Header />

      <main className="relative pt-32 pb-24 overflow-hidden">
        <GridBackground />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-20">
            <p className="animate-fade-in-up opacity-0 mb-4 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
              {t("about.label") || "Our Story"}
            </p>
            <h1 className="animate-fade-in-up opacity-0 [animation-delay:200ms] font-serif text-5xl font-bold lg:text-7xl mb-8 leading-[1.1]">
              Empowering SACCOs with <span className="text-emerald-700">Modern Tooling</span>
            </h1>
            <p className="animate-fade-in-up opacity-0 [animation-delay:400ms] text-xl text-slate-600 leading-relaxed font-medium">
              KoFinance is built to simplify the complex world of cooperative management, bringing security and transparency to every member transaction.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="animate-fade-in-up opacity-0 [animation-delay:600ms] glass-card rounded-3xl p-10 lg:p-16 border-emerald-500/10">
              <h2 className="font-serif text-3xl font-bold mb-6 text-slate-950">Our Mission</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8 font-medium">
                Our mission is to democratize high-end financial technology for SACCOs across the region. We believe that every cooperative, regardless of size, deserves access to secure, efficient, and transparent management tools.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
                    <Shield className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Uncompromising Security</h4>
                    <p className="text-slate-500">Bank-grade encryption for every member record.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Member-Centric Design</h4>
                    <p className="text-slate-500">Built for the people who manage cooperatives daily.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-8">
              <div className="animate-fade-in-up opacity-0 [animation-delay:800ms] glass-card rounded-3xl p-8 border-emerald-500/10">
                <Target className="h-10 w-10 text-emerald-700 mb-4" />
                <h3 className="text-xl font-bold mb-2">Transparency</h3>
                <p className="text-slate-600 font-medium">Real-time reporting and audit logs that build trust among members and management.</p>
              </div>
              <div className="animate-fade-in-up opacity-0 [animation-delay:1000ms] glass-card rounded-3xl p-8 border-emerald-500/10">
                <Users className="h-10 w-10 text-emerald-700 mb-4" />
                <h3 className="text-xl font-bold mb-2">Accessibility</h3>
                <p className="text-slate-600 font-medium">Simple, multi-device access that ensures management is never out of reach.</p>
              </div>
            </div>
          </div>

          <div className="mt-32">
            <div className="text-center mb-16">
              <p className="animate-fade-in-up opacity-0 mb-4 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                Foundations
              </p>
              <h2 className="animate-fade-in-up opacity-0 [animation-delay:200ms] font-serif text-4xl font-bold text-slate-900 lg:text-6xl mb-8 leading-tight">
                Our Core <span className="text-emerald-700">Values</span>
              </h2>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {[
                { title: "Integrity", desc: "We maintain the highest standards of honesty and transparency in every transaction." },
                { title: "Innovation", desc: "Constantly evolving our technology to meet the modern needs of cooperatives." },
                { title: "Impact", desc: "Dedicated to the financial growth and stability of every member in the ecosystem." }
              ].map((val, idx) => (
                <div key={idx} className="animate-fade-in-up opacity-0 glass-card rounded-3xl p-8 border-emerald-500/10" style={{ animationDelay: `${400 + idx * 200}ms` }}>
                  <h3 className="text-xl font-bold mb-4 text-slate-900">{val.title}</h3>
                  <p className="text-slate-600 font-medium leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
