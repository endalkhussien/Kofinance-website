"use client";

import React from "react";
import { Award, ArrowRight } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { GridBackground } from "./ui/GridBackground";
import Link from "next/link";

export function Hero() {
  const { t } = useLocale();

  return (
    <section className="relative min-h-[100vh] flex items-center overflow-hidden bg-slate-950 pb-20 pt-32 lg:pb-32 lg:pt-48">
      {/* 1. NOISE FILTER (Hidden SVG) */}
      <svg className="hidden">
        <filter id="noiseFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" stitchTiles="stitch" />
        </filter>
      </svg>

      {/* 2. SUPER-PREMIUM BACKGROUND SYSTEM */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <GridBackground className="bg-slate-950" lineColor="rgba(255, 255, 255, 0.08)">
          {/* Cinematic Light Beams */}
          <div className="animate-beam absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] opacity-[0.05] rotate-45">
            <div className="absolute top-0 left-1/2 w-[2px] h-full bg-gradient-to-b from-transparent via-emerald-400 to-transparent" />
            <div className="absolute top-1/2 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />
          </div>

          {/* Ambient Drift Blobs - High Contrast Depth */}
          <div className="animate-drift absolute top-[-10%] left-[-10%] w-[80%] h-[80%] bg-emerald-600/[0.12] blur-[160px] rounded-full" />
          <div className="animate-drift absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] bg-emerald-500/[0.1] blur-[140px] rounded-full [animation-delay:-7s]" />
          <div className="animate-drift absolute top-[30%] left-[10%] w-[50%] h-[50%] bg-amber-400/[0.08] blur-[120px] rounded-full [animation-delay:-3s]" />
          <div className="animate-drift absolute bottom-[20%] left-[30%] w-[40%] h-[40%] bg-emerald-400/[0.06] blur-[100px] rounded-full [animation-delay:-12s]" />

          {/* Texture Overlay */}
          <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{ filter: 'url(#noiseFilter)' }} />

          {/* Readability Vignette & Atmospheric Depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-transparent to-white/10" />

          {/* Section Transition Fade (Organic Blend to White) */}
          <div className="absolute bottom-0 left-0 right-0 h-[30%] bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none" />
        </GridBackground>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-32">
          {/* Left Side: Editorial Content */}
          <div className="space-y-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400 backdrop-blur-sm shadow-sm magnetic-reveal">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {t("hero.badge")}
            </div>

            <div className="space-y-8">
              <h1 className="magnetic-reveal font-serif text-5xl font-black leading-[1.1] text-white lg:text-[4.5rem] tracking-[-0.04em] [animation-delay:100ms] drop-shadow-sm">
                {t("hero.titlePart1")}<br />
                <span className="text-emerald-400 italic relative inline-block">
                  {t("hero.titlePart2")}
                  <span className="absolute -bottom-2 left-0 h-1.5 w-full bg-amber-400/30 rounded-full" />
                </span>
              </h1>

              <p className="magnetic-reveal max-w-xl text-xl leading-relaxed text-slate-400 font-medium [animation-delay:200ms]">
                {t("hero.subtitle")}
              </p>
            </div>

            <div className="magnetic-reveal flex flex-wrap gap-6 [animation-delay:300ms]">
              <Link
                href="#demo"
                className="group relative inline-flex h-20 items-center justify-center overflow-hidden rounded-2xl bg-emerald-500 px-12 font-black uppercase tracking-widest text-slate-950 shadow-[0_30px_60px_-15px_rgba(16,185,129,0.3)] transition-all hover:scale-[1.05] hover:bg-emerald-400 active:scale-95"
              >
                <span className="relative z-10 flex items-center gap-4">
                  {t("hero.cta")}
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
                </span>
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
              </Link>
            </div>

            <div className="magnetic-reveal flex items-center gap-16 pt-12 [animation-delay:400ms]">
              <div className="group cursor-default">
                <p className="text-5xl font-black tracking-tighter text-white italic transition-transform group-hover:scale-110 duration-500">10k+</p>
                <p className="text-[11px] uppercase tracking-[0.2em] font-black text-emerald-400 opacity-60">{t("hero.stats.members")}</p>
              </div>
              <div className="h-12 w-[1px] bg-slate-800" />
              <div className="group cursor-default">
                <p className="text-5xl font-black tracking-tighter text-white italic transition-transform group-hover:scale-110 duration-500">ETB 2.4B</p>
                <p className="text-[11px] uppercase tracking-[0.2em] font-black text-emerald-400 opacity-60">{t("hero.stats.portfolio")}</p>
              </div>
            </div>


          </div>

          {/* Right Side: Professional Visual Heritage */}
          <div className="relative magnetic-reveal lg:-mt-32 [animation-delay:500ms]">
            {/* Dynamic Backlight System (Moving Color Contrast) */}
            <div className="absolute -inset-20 pointer-events-none opacity-40">
              <div className="animate-drift absolute top-0 left-0 w-full h-full bg-emerald-500/20 blur-[120px] rounded-full" />
              <div className="animate-drift absolute bottom-0 right-0 w-full h-full bg-amber-400/20 blur-[120px] rounded-full [animation-delay:-5s]" />
              <div className="animate-pulse-glow absolute inset-0 bg-emerald-400/10 blur-[100px] rounded-full" />
            </div>

            <div
              className="relative transform-gpu transition-all duration-1000 will-change-transform group"
              style={{ perspective: '2000px' }}
            >
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-emerald-400 opacity-20 blur-3xl animate-pulse" />
              <div className="relative transition-transform duration-1000 ease-out group-hover:[transform:rotateX(4deg)_rotateY(-6deg)_translateZ(30px)_scale(1.02)]">
                {/* Visual Image Contrast Polish */}
                <div className="relative overflow-hidden rounded-[3rem] shadow-[0_80px_160px_-40px_rgba(16,185,129,0.25)] ring-1 ring-white/10">
                  <img
                    src="/dashboard-mockup.png"
                    alt="KoFinance Financial Dashboard"
                    className="relative w-full h-auto"
                  />
                  {/* Image Overlays for Contextual Contrast */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/20 via-transparent to-white/5 mix-blend-overlay pointer-events-none" />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950/40 to-transparent pointer-events-none" />
                </div>

                {/* Glass Surface Polish */}
                <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-tr from-white/20 via-transparent to-white/10 opacity-0 transition-opacity duration-1000 group-hover:opacity-100 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
        <span className="text-[9px] font-black uppercase tracking-[0.5em] text-emerald-400">Scale Excellence</span>
        <div className="h-16 w-[1px] bg-gradient-to-b from-emerald-400 to-transparent relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-amber-400 animate-scroll-tip" />
        </div>
      </div>
    </section>
  );
}
