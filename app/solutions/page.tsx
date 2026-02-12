"use client";

import Link from "next/link";
import { Users, PiggyBank, Wallet, BarChart3, Shield, Phone, ArrowRight } from "lucide-react";
import { Header } from "../../components/Header";
import { LandingFooter } from "../../components/LandingFooter";
import { GridBackground } from "../../components/ui/GridBackground";
import { useLocale } from "../../components/LocaleProvider";

export default function SolutionsPage() {
  const { t } = useLocale();

  const SOLUTIONS = [
    {
      title: "Core Banking",
      icon: Users,
      desc: "Member management, accounts, and secure authentication designed for cooperatives.",
      color: "text-emerald-600",
      bgColor: "bg-emerald-600/10",
    },
    {
      title: "Savings & Deposits",
      icon: PiggyBank,
      desc: "Flexible savings products, mandatory savings, and interest calculation tools.",
      color: "text-emerald-700",
      bgColor: "bg-emerald-700/10",
    },
    {
      title: "Loan Management",
      icon: Wallet,
      desc: "Loan origination, repayment schedules, arrears tracking, and provisioning.",
      color: "text-amber-600",
      bgColor: "bg-amber-600/10",
    },
    {
      title: "Reporting & Analytics",
      icon: BarChart3,
      desc: "Pre-built regulatory reports, dashboards, and exportable data for auditors.",
      color: "text-indigo-600",
      bgColor: "bg-indigo-600/10",
    },
    {
      title: "Security & Compliance",
      icon: Shield,
      desc: "Role-based access, audit logs, encryption, and compliance-ready exports.",
      color: "text-emerald-800",
      bgColor: "bg-emerald-800/10",
    },
    {
      title: "Support & Services",
      icon: Phone,
      desc: "Onboarding, training and local support packages to keep operations running.",
      color: "text-slate-600",
      bgColor: "bg-slate-600/10",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-slate-900">
      <Header />

      <main className="relative pt-32 pb-24 overflow-hidden">
        <GridBackground />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto mb-20 max-w-3xl text-center">
            <p className="animate-fade-in-up opacity-0 mb-4 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
              {t("solutions.label") || "Our Solutions"}
            </p>
            <h1 className="animate-fade-in-up opacity-0 [animation-delay:200ms] font-serif text-5xl font-bold text-slate-900 lg:text-7xl mb-8 leading-[1.1]">
              Built for <span className="text-emerald-700">Modern Cooperatives</span>
            </h1>
            <p className="animate-fade-in-up opacity-0 [animation-delay:400ms] text-xl text-slate-600 leading-relaxed font-medium">
              A comprehensive platform designed to empower SACCOs with efficiency, security, and transparency.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((item, idx) => (
              <div
                key={item.title}
                className="animate-fade-in-up opacity-0 group glass-card rounded-3xl p-8 transition-all hover:scale-[1.02] hover:shadow-2xl hover:border-emerald-500/30"
                style={{ animationDelay: `${600 + idx * 100}ms` }}
              >
                <div className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl ${item.bgColor} ${item.color} transition-all duration-500 group-hover:scale-110 group-hover:bg-emerald-700 group-hover:text-white shadow-sm ring-1 ring-black/5`}>
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="mb-4 text-2xl font-bold text-slate-900 leading-tight">
                  {item.title}
                </h3>
                <p className="mb-8 text-base leading-relaxed text-slate-600 font-medium">
                  {item.desc}
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 transition-all hover:gap-3 group-hover:text-emerald-800"
                >
                  Contact sales
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-32">
            <div className="text-center mb-16">
              <p className="animate-fade-in-up opacity-0 mb-4 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                Partnership
              </p>
              <h2 className="animate-fade-in-up opacity-0 [animation-delay:200ms] font-serif text-4xl font-bold text-slate-900 lg:text-6xl mb-8 leading-tight">
                Our Implementation <span className="text-emerald-700">Process</span>
              </h2>
            </div>
            <div className="grid gap-12 lg:grid-cols-4">
              {[
                { step: "01", title: "Consultation", desc: "We analyze your SACCO's specific needs and legacy data structures." },
                { step: "02", title: "Migration", desc: "Securely migrating your existing records into the KoFinance cloud." },
                { step: "03", title: "Training", desc: "Hands-on training for your staff and board members on the new tools." },
                { step: "04", title: "Go-Live", desc: "Continuous support as you launch and scale your operations." }
              ].map((item, idx) => (
                <div key={idx} className="animate-fade-in-up opacity-0 relative" style={{ animationDelay: `${400 + idx * 200}ms` }}>
                  <div className="text-6xl font-black text-emerald-700/10 absolute -top-10 -left-4 select-none">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-slate-900 relative z-10">{item.title}</h3>
                  <p className="text-slate-600 font-medium leading-relaxed relative z-10">{item.desc}</p>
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
