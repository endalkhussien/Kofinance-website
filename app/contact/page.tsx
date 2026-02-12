"use client";

import { Header } from "../../components/Header";
import { LandingFooter } from "../../components/LandingFooter";
import { GridBackground } from "../../components/ui/GridBackground";
import { useLocale } from "../../components/LocaleProvider";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  const { t } = useLocale();

  return (
    <div className="min-h-screen bg-background text-slate-900">
      <Header />

      <main className="relative pt-32 pb-24 overflow-hidden">
        <GridBackground />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <p className="animate-fade-in-up opacity-0 mb-4 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                Contact Us
              </p>
              <h1 className="animate-fade-in-up opacity-0 [animation-delay:200ms] font-serif text-5xl font-bold text-slate-900 lg:text-7xl mb-8 leading-[1.1]">
                Let&apos;s build <span className="text-emerald-700">together</span>
              </h1>
              <p className="animate-fade-in-up opacity-0 [animation-delay:400ms] text-xl text-slate-600 leading-relaxed font-medium mb-12">
                Have questions about KoFinance? Our team is here to help you modernize your cooperative operations.
              </p>

              <div className="animate-fade-in-up opacity-0 [animation-delay:600ms] space-y-8">
                <div className="flex gap-6">
                  <div className="flex-shrink-0 h-14 w-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-700">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">Email Us</h4>
                    <p className="text-slate-500 font-medium">hello@kofinance.com</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 h-14 w-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-700">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">Call Us</h4>
                    <p className="text-slate-500 font-medium">+251 900 000 000</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 h-14 w-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-700">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">Visit Us</h4>
                    <p className="text-slate-500 font-medium">Addis Ababa, Ethiopia</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="animate-fade-in-up opacity-0 [animation-delay:800ms]">
              <div className="glass-card rounded-3xl p-8 lg:p-12 border-emerald-500/10">
                <form className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-bold text-slate-700">First Name</label>
                      <input className="w-full rounded-xl border border-slate-200 bg-white/50 px-4 py-3 text-slate-900 shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all" placeholder="John" />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-bold text-slate-700">Last Name</label>
                      <input className="w-full rounded-xl border border-slate-200 bg-white/50 px-4 py-3 text-slate-900 shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all" placeholder="Doe" />
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">Email Address</label>
                    <input className="w-full rounded-xl border border-slate-200 bg-white/50 px-4 py-3 text-slate-900 shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">Message</label>
                    <textarea className="w-full rounded-xl border border-slate-200 bg-white/50 px-4 py-3 text-slate-900 shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all" rows={4} placeholder="How can we help?" />
                  </div>
                  <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 py-4 text-lg font-bold text-white shadow-xl shadow-emerald-900/20 transition-all hover:scale-[1.02] hover:bg-emerald-800">
                    Send Message
                    <Send className="h-5 w-5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
