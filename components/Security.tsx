"use client";

import { Shield } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { GridBackground } from "./ui/GridBackground";

export function Security() {
    const { t, locale } = useLocale();

    return (
        <section id="security" className="relative overflow-hidden bg-slate-950 py-32 lg:py-48 text-white">
            <div className="absolute inset-0 opacity-[0.1] pointer-events-none">
                <GridBackground lineColor="white" />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center">
                <div className="flex justify-center mb-12 animate-pulse-glow">
                    <div className="relative">
                        <Shield className="h-24 w-24 text-emerald-400 drop-shadow-[0_0_30px_rgba(52,211,153,0.3)]" />
                        <div className="absolute inset-0 bg-emerald-400/20 blur-2xl rounded-full scale-110" />
                    </div>
                </div>

                <div className="mx-auto mb-32 max-w-4xl">
                    <p className="animate-fade-in-up mb-6 text-[10px] font-black uppercase tracking-[0.4em] text-emerald-400">
                        {t("security.label")}
                    </p>
                    <h2 className="animate-fade-in-up [animation-delay:200ms] font-serif text-5xl font-black lg:text-8xl mb-8 leading-[1.05]">
                        {locale === "am" ? (
                            <>
                                {t("security.titlePart1")} <span className="text-emerald-400 italic">{t("security.titlePart2")}</span>
                            </>
                        ) : (
                            <>
                                {t("security.titlePart1")} <span className="text-emerald-400 italic">{t("security.titlePart2")}</span>
                            </>
                        )}
                    </h2>
                    <p className="animate-fade-in-up [animation-delay:400ms] text-xl text-emerald-50/70 font-medium">
                        {t("security.subtitle")}
                    </p>
                </div>

                <div className="grid gap-12 md:grid-cols-3">
                    {[
                        { title: t("security.dataTitle"), desc: t("security.dataDesc"), delay: "300ms" },
                        { title: t("security.accessTitle"), desc: t("security.accessDesc"), delay: "400ms" },
                        { title: t("security.auditTitle"), desc: t("security.auditDesc"), delay: "500ms" },
                    ].map((item, idx) => (
                        <div
                            key={idx}
                            style={{ animationDelay: item.delay }}
                            className="animate-fade-in-up group rounded-[3rem] border border-white/5 bg-white/[0.02] p-12 backdrop-blur-3xl transition-all duration-700 hover:scale-105 hover:bg-white/[0.05] hover:border-emerald-400/20"
                        >
                            <h3 className="font-serif text-3xl font-black text-white mb-6 italic transition-colors group-hover:text-emerald-400">
                                {item.title}
                            </h3>
                            <p className="text-base text-emerald-50/60 leading-relaxed font-medium">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
