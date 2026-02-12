"use client";

import { MessageCircle, ArrowRight } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { GridBackground } from "./ui/GridBackground";

export function Cta() {
    const { t } = useLocale();

    return (
        <section id="demo" className="relative overflow-hidden py-32 lg:py-48">
            <div className="absolute inset-0 bg-slate-950" />
            <div className="absolute inset-0 opacity-[0.1] pointer-events-none">
                <GridBackground lineColor="white" />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center text-white">
                <div className="mx-auto max-w-4xl space-y-12">
                    <div className="flex justify-center mb-16 animate-pulse-glow">
                        <div className="relative">
                            <MessageCircle className="h-24 w-24 text-emerald-400 drop-shadow-[0_0_30px_rgba(52,211,153,0.3)]" />
                            <div className="absolute inset-0 bg-emerald-400/20 blur-3xl rounded-full scale-110" />
                        </div>
                    </div>

                    <div className="space-y-8">
                        <p className="animate-fade-in-up text-[10px] font-black uppercase tracking-[0.5em] text-emerald-400">
                            {t("cta.label")}
                        </p>
                        <h2 className="animate-fade-in-up [animation-delay:200ms] font-serif text-5xl font-black lg:text-9xl leading-[1.05] italic">
                            {t("cta.title")}
                        </h2>
                        <p className="animate-fade-in-up [animation-delay:400ms] mx-auto max-w-2xl text-xl text-emerald-50/70 font-medium">
                            {t("cta.subtitle")}
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-8 pt-12 animate-fade-in [animation-delay:600ms]">
                        <a
                            href="#callback"
                            className="group relative inline-flex h-20 items-center justify-center overflow-hidden rounded-[2rem] bg-emerald-700 px-12 text-sm font-black uppercase tracking-widest text-white shadow-3xl transition-all hover:scale-105 hover:bg-emerald-600"
                        >
                            {t("cta.demo")}
                            <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-2" />
                        </a>
                        <a
                            href="tel:+251911123456"
                            className="inline-flex h-20 items-center justify-center rounded-[2rem] border-2 border-white/20 px-12 text-sm font-black uppercase tracking-widest text-white backdrop-blur-xl transition-all hover:scale-105 hover:bg-white/10"
                        >
                            {t("cta.support")}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
