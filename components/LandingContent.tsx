"use client";

import Link from "next/link";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { About } from "./About";
import { ComprehensiveFeatures } from "./ComprehensiveFeatures";
import { Solutions } from "./Solutions";
import { Benefits } from "./Benefits";
import { Features } from "./Features";
import { Pricing } from "./Pricing";
import { Stats } from "./Stats";
import { Testimonials } from "./Testimonials";
import { Security } from "./Security";
import { Cta } from "./Cta";
import { CallbackForm } from "./CallbackForm";
import { Contact } from "./Contact";
import { LandingFooter } from "./LandingFooter";
import BlogListClient from "./BlogListClient";
import { useLocale } from "./LocaleProvider";

export function LandingContent() {
  const { t, locale } = useLocale();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <About />
      <ComprehensiveFeatures />
      <Solutions />
      <Benefits />
      <Features />
      <Pricing />
      <Stats />
      <Testimonials />
      <Security />

      {/* Blog Section */}
      <section className="relative py-28 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 to-transparent pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-20">
            <p className="animate-fade-in-up mb-4 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
              {t("blog.label")}
            </p>
            <h2 className="animate-fade-in-up [animation-delay:200ms] font-serif text-4xl font-bold text-slate-900 lg:text-6xl mb-8 leading-tight">
              {locale === "am" ? (
                <>
                  {t("blog.titlePart1")} <span className="text-emerald-700">{t("blog.titlePart2")}</span> {t("blog.titlePart3")}
                </>
              ) : (
                <>
                  {t("blog.titlePart1")} <span className="text-emerald-700">{t("blog.titlePart2")}</span>
                </>
              )}
            </h2>
          </div>

          <BlogListClient limit={3} />

          <div className="mt-20 text-center animate-fade-in [animation-delay:1000ms]">
            <Link
              href="/blog"
              className="inline-flex items-center gap-3 rounded-2xl bg-slate-900 px-10 py-5 text-sm font-bold text-white shadow-2xl transition-all hover:scale-[1.05] hover:bg-emerald-700 active:scale-95"
            >
              {t("blog.cta")}
              <span className="h-[1px] w-6 bg-emerald-400 group-hover:w-10 transition-all" />
            </Link>
          </div>
        </div>
      </section>

      <Cta />
      <CallbackForm />
      <Contact />
      <LandingFooter />
    </div>
  );
}
