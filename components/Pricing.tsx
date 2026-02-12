"use client";

import { useLocale } from "./LocaleProvider";
import { GridBackground } from "./ui/GridBackground";

const DEMO_URL = "/#demo";

export function Pricing() {
    const { t, tArray, locale } = useLocale();

    const plans = [
        {
            name: t("pricing.starter"),
            price: "1,500",
            bullets: tArray("pricing.starterBullets"),
            highlight: false,
            delay: "300ms"
        },
        {
            name: t("pricing.growth"),
            price: "3,500",
            bullets: tArray("pricing.growthBullets"),
            highlight: true,
            delay: "400ms"
        },
        {
            name: t("pricing.enterprise"),
            price: t("pricing.customPrice"),
            bullets: tArray("pricing.enterpriseBullets"),
            highlight: false,
            delay: "500ms"
        },
    ];

    return (
        <section id="pricing" className="relative overflow-hidden bg-white py-32 lg:py-48">
            <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
                <GridBackground />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto mb-32 max-w-4xl text-center">
                    <p className="animate-fade-in-up mb-6 text-[10px] font-black uppercase tracking-[0.3em] text-emerald-800">
                        {t("pricing.label")}
                    </p>
                    <h2 className="animate-fade-in-up font-serif text-5xl font-black text-slate-950 lg:text-8xl mb-8 leading-[1.05] [animation-delay:100ms]">
                        {locale === "am" ? (
                            <>
                                {t("pricing.titlePart1")} <span className="text-emerald-800 italic">{t("pricing.titlePart2")}</span>
                            </>
                        ) : (
                            <>
                                {t("pricing.titlePart1")} <span className="text-emerald-800 italic">{t("pricing.titlePart2")}</span>
                            </>
                        )}
                    </h2>
                    <p className="animate-fade-in-up text-xl text-slate-700 font-medium [animation-delay:200ms]">
                        {t("pricing.subtitle")}
                    </p>
                </div>

                <div className="grid gap-12 md:grid-cols-3">
                    {plans.map((plan, idx) => (
                        <div
                            key={idx}
                            className={`animate-fade-in-up group relative rounded-[3rem] p-12 text-center transition-all duration-700 hover:-translate-y-4 ${plan.highlight
                                ? 'bg-slate-950 text-white shadow-[0_80px_120px_-20px_rgba(0,0,0,0.2)] ring-4 ring-emerald-500/10'
                                : 'glass-card'
                                }`}
                            style={{ animationDelay: plan.delay }}
                        >
                            {plan.highlight && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-xl">
                                    {t("pricing.recommended")}
                                </div>
                            )}
                            <h3 className={`font-serif text-3xl font-black mb-6 italic ${plan.highlight ? 'text-emerald-400' : 'text-slate-950'}`}>
                                {plan.name}
                            </h3>
                            <div className="mb-10">
                                <span className="text-5xl font-black tracking-tighter italic">
                                    {plan.price !== t("pricing.customPrice") && <span className="text-2xl mr-1 not-italic opacity-60">{t("pricing.currency")}</span>}
                                    {plan.price}
                                </span>
                                {plan.price !== t("pricing.customPrice") && (
                                    <span className="text-sm font-bold opacity-60 ml-2">
                                        {t("pricing.priceMonthly")}
                                    </span>
                                )}
                            </div>
                            <ul className="mb-12 space-y-5">
                                {plan.bullets.map((b, i) => (
                                    <li key={i} className="flex items-center justify-center gap-3 text-sm font-bold opacity-80">
                                        <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                        {b}
                                    </li>
                                ))}
                            </ul>
                            <a
                                href={DEMO_URL}
                                className={`inline-flex w-full items-center justify-center rounded-2xl h-16 text-sm font-black uppercase tracking-widest transition-all ${plan.highlight
                                    ? 'bg-emerald-700 text-white hover:bg-emerald-600 shadow-2xl'
                                    : 'bg-slate-900 text-white hover:bg-black shadow-xl'
                                    }`}
                            >
                                {t("pricing.cta")}
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
