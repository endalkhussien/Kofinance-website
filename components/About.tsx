"use client";

import { Clock, Award, CheckCircle2 } from "lucide-react";
import { useLocale } from "./LocaleProvider";

export function About() {
    const { t } = useLocale();

    return (
        <section id="about" className="relative overflow-hidden bg-white py-32 lg:py-48">
            {/* Atmospheric Transition Bridge */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-linear-to-b from-slate-100/50 to-transparent pointer-events-none" />

            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[50%] bg-emerald-950/2 blur-[120px] rounded-[100%] animate-drift pointer-events-none" />

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid items-center gap-24 lg:grid-cols-2">
                    <div className="space-y-12">
                        <div className="space-y-6">
                            <p className="magnetic-reveal text-[10px] font-black uppercase tracking-[0.3em] text-emerald-800">
                                {t("about.label")}
                            </p>
                            <h2 className="magnetic-reveal font-serif text-5xl font-black text-slate-950 lg:text-8xl leading-[1.05] [animation-delay:100ms]">
                                {t("about.titlePart1")} <span className="text-emerald-800 italic">{t("about.titlePart2")}</span> {t("about.titlePart3")}
                            </h2>
                            <p className="magnetic-reveal text-xl leading-relaxed text-slate-700 font-medium [animation-delay:200ms]">
                                {t("about.paragraph1")}
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-8 magnetic-reveal [animation-delay:300ms]">
                            <div className="glass-card rounded-4xl p-8 transition-transform hover:-translate-y-2">
                                <Clock className="mb-6 h-10 w-10 text-emerald-800" />
                                <p className="font-serif text-2xl font-black text-slate-950 italic">{t("about.years")}</p>
                                <p className="text-[10px] font-black uppercase tracking-widest text-emerald-800 opacity-60">
                                    {t("about.yearsLabel")}
                                </p>
                            </div>
                            <div className="glass-card rounded-4xl p-8 transition-transform hover:-translate-y-2">
                                <Award className="mb-6 h-10 w-10 text-emerald-800" />
                                <p className="font-serif text-2xl font-black text-slate-950 italic">
                                    {t("about.certified")}
                                </p>
                                <p className="text-[10px] font-black uppercase tracking-widest text-emerald-800 opacity-60">
                                    {t("about.certifiedLabel")}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="magnetic-reveal glass-card rounded-[3rem] p-12 lg:p-16 [animation-delay:400ms]">
                        <h3 className="font-serif text-3xl font-black text-slate-950 mb-10 italic">
                            {t("about.whyTitle")}
                        </h3>
                        <div className="grid gap-6 sm:grid-cols-2">
                            {[
                                t("about.why1"),
                                t("about.why2"),
                                t("about.why3"),
                                t("about.why4"),
                                t("about.why5"),
                                t("about.why6"),
                                t("about.why7"),
                                t("about.why8"),
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-4 group">
                                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-950 text-white transition-transform group-hover:scale-125">
                                        <CheckCircle2 className="h-3.5 w-3.5" />
                                    </div>
                                    <span className="text-sm font-bold text-slate-700 transition-colors group-hover:text-emerald-900">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
