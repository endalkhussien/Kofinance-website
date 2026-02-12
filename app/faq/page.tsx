"use client";

import { Header } from "../../components/Header";
import { LandingFooter } from "../../components/LandingFooter";
import { GridBackground } from "../../components/ui/GridBackground";
import { useLocale } from "../../components/LocaleProvider";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const FAQ = [
  {
    q: "How long does onboarding take?",
    a: "Typical onboarding is 2-4 weeks depending on data migration and training needs. We provide dedicated support during this period to ensure a smooth transition.",
  },
  {
    q: "Do you provide local support?",
    a: "Yes — we offer local onboarding and remote support with SLAs for Enterprise plans. Our team is based locally to provide relevant and timely assistance.",
  },
  {
    q: "Can I export regulatory reports?",
    a: "Built-in reports include regulatory statements and CSV export for auditors. Our platform is designed to stay compliant with local cooperative regulations.",
  },
  {
    q: "Is my data secure?",
    a: "We use bank-grade encryption and host your data on secure, redundant servers. Regular backups and role-based access control ensure your data remains protected.",
  },
];

export default function FAQPage() {
  const { t } = useLocale();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-background text-slate-900">
      <Header />

      <main className="relative pt-32 pb-24 overflow-hidden">
        <GridBackground />

        <div className="relative mx-auto max-w-3xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="animate-fade-in-up opacity-0 mb-4 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
              Support
            </p>
            <h1 className="animate-fade-in-up opacity-0 [animation-delay:200ms] font-serif text-5xl font-bold text-slate-900 lg:text-7xl mb-8 leading-[1.1]">
              Frequently Asked <span className="text-emerald-700">Questions</span>
            </h1>
          </div>

          <div className="animate-fade-in-up opacity-0 [animation-delay:400ms] space-y-4">
            {FAQ.map((f, idx) => (
              <div
                key={idx}
                className="glass-card rounded-2xl overflow-hidden border-emerald-500/10 transition-all"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <span className="text-lg font-bold text-slate-900">{f.q}</span>
                  {openIndex === idx ? (
                    <Minus className="h-5 w-5 text-emerald-700" />
                  ) : (
                    <Plus className="h-5 w-5 text-emerald-700" />
                  )}
                </button>
                {openIndex === idx && (
                  <div className="px-6 pb-6 animate-fade-in">
                    <p className="text-slate-600 font-medium leading-relaxed">
                      {f.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
