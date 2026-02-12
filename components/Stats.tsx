"use client";

import { useLocale } from "./LocaleProvider";
import { GridBackground } from "./ui/GridBackground";

export function Stats() {
    const { t, locale } = useLocale();

    return (
        <section className="relative overflow-hidden bg-slate-950 py-32 lg:py-48 text-white">
            <div className="absolute inset-0 opacity-[0.1] pointer-events-none">
                <GridBackground lineColor="white" />
            </div>

            <div className="absolute top-0 right-0 w-[50%] h-[100%] bg-emerald-900/10 blur-[150px] animate-drift pointer-events-none" />

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto mb-32 max-w-4xl text-center">
                    <p className="animate-fade-in-up mb-6 text-[10px] font-black uppercase tracking-[0.4em] text-emerald-400">
                        {t("stats.label")}
                    </p>
                    <h2 className="animate-fade-in-up [animation-delay:200ms] font-serif text-5xl font-black lg:text-8xl mb-10 leading-[1.05]">
                        {locale === "am" ? (
                            <>
                                {t("stats.titlePart1")} <span className="text-emerald-400 italic">{t("stats.titlePart2")}</span> {t("stats.titlePart3")}
                            </>
                        ) : (
                            <>
                                {t("stats.titlePart1")} <span className="text-emerald-400 italic">{t("stats.titlePart2")}</span>
                            </>
                        )}
                    </h2>
                </div>

                <div className="grid grid-cols-2 gap-20 lg:grid-cols-4">
                    {[
                        { val: t("stats.partnersValue"), lab: t("stats.partnersLabel"), delay: "300ms" },
                        { val: t("stats.experienceValue"), lab: t("stats.experienceLabel"), delay: "400ms" },
                        { val: t("stats.transactionsValue"), lab: t("stats.transactionsLabel"), delay: "500ms" },
                        { val: t("stats.amountValue"), lab: t("stats.amountLabel"), delay: "600ms" },
                    ].map((stat, idx) => (
                        <div key={idx} className="animate-fade-in-up space-y-4" style={{ animationDelay: stat.delay }}>
                            <p className="font-serif text-5xl font-black text-white lg:text-7xl tracking-tighter italic">
                                {stat.val}
                            </p>
                            <div className="h-[2px] w-8 bg-emerald-500 transition-all duration-700 hover:w-full" />
                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400/60">
                                {stat.lab}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
