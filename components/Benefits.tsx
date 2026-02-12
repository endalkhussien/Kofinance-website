"use client";

import {
    Zap,
    TrendingUp,
    DollarSign,
    Wrench,
    Link2,
    Smile,
    Globe,
    MessageCircle,
    Shield,
    Upload,
    Headphones,
    FileCheck
} from "lucide-react";
import { useLocale } from "./LocaleProvider";

const benefits = [
    {
        icon: Zap,
        titleKey: "benefits.efficiencyTitle",
        descKey: "benefits.efficiencyDesc",
        gradient: "from-amber-500 to-orange-600"
    },
    {
        icon: TrendingUp,
        titleKey: "benefits.scalableTitle",
        descKey: "benefits.scalableDesc",
        gradient: "from-emerald-500 to-teal-600"
    },
    {
        icon: DollarSign,
        titleKey: "benefits.pricingTitle",
        descKey: "benefits.pricingDesc",
        gradient: "from-blue-500 to-indigo-600"
    },
    {
        icon: Wrench,
        titleKey: "benefits.customTitle",
        descKey: "benefits.customDesc",
        gradient: "from-purple-500 to-pink-600"
    },
    {
        icon: Link2,
        titleKey: "benefits.integrationTitle",
        descKey: "benefits.integrationDesc",
        gradient: "from-cyan-500 to-blue-600"
    },
    {
        icon: Smile,
        titleKey: "benefits.userTitle",
        descKey: "benefits.userDesc",
        gradient: "from-rose-500 to-red-600"
    },
    {
        icon: Globe,
        titleKey: "benefits.accessTitle",
        descKey: "benefits.accessDesc",
        gradient: "from-green-500 to-emerald-600"
    },
    {
        icon: MessageCircle,
        titleKey: "benefits.commTitle",
        descKey: "benefits.commDesc",
        gradient: "from-violet-500 to-purple-600"
    },
    {
        icon: Shield,
        titleKey: "benefits.securityTitle",
        descKey: "benefits.securityDesc",
        gradient: "from-slate-600 to-slate-800"
    },
    {
        icon: Upload,
        titleKey: "benefits.onboardingTitle",
        descKey: "benefits.onboardingDesc",
        gradient: "from-teal-500 to-cyan-600"
    },
    {
        icon: Headphones,
        titleKey: "benefits.supportTitle",
        descKey: "benefits.supportDesc",
        gradient: "from-orange-500 to-amber-600"
    },
    {
        icon: FileCheck,
        titleKey: "benefits.auditTitle",
        descKey: "benefits.auditDesc",
        gradient: "from-indigo-500 to-blue-600"
    }
];

export function Benefits() {
    const { t, locale } = useLocale();

    return (
        <section className="relative py-32 overflow-hidden bg-slate-950">
            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem]" />

                {/* Gradient Blobs */}
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full animate-drift" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 blur-[120px] rounded-full animate-drift [animation-delay:-7s]" />

                {/* Vignette */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-transparent to-slate-950/60" />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-20">
                    <p className="animate-fade-in-up mb-4 text-sm font-bold uppercase tracking-[0.2em] text-emerald-400">
                        {t("benefits.label")}
                    </p>
                    <h2 className="animate-fade-in-up [animation-delay:200ms] font-serif text-4xl font-bold text-white lg:text-6xl mb-8 leading-tight">
                        {locale === "am" ? (
                            <>
                                {t("benefits.titlePart1")} <span className="text-emerald-400">{t("benefits.titlePart2")}</span> {t("benefits.titlePart3")}
                            </>
                        ) : (
                            <>
                                {t("benefits.titlePart1")} <span className="text-emerald-400">{t("benefits.titlePart2")}</span>
                            </>
                        )}
                    </h2>
                    <p className="animate-fade-in-up [animation-delay:400ms] mx-auto max-w-3xl text-xl text-slate-400 leading-relaxed font-medium">
                        {t("benefits.subtitle")}
                    </p>
                </div>

                {/* Benefits Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {benefits.map((benefit, idx) => {
                        const Icon = benefit.icon;
                        return (
                            <div
                                key={idx}
                                className="animate-fade-in-up group relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 transition-all duration-500 hover:bg-white/10 hover:border-emerald-400/30 hover:scale-[1.02]"
                                style={{ animationDelay: `${200 + idx * 50}ms` }}
                            >
                                {/* Hover Gradient Effect */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                                {/* Icon */}
                                <div className={`relative mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${benefit.gradient} text-white shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:shadow-2xl`}>
                                    <Icon className="h-7 w-7" />
                                </div>

                                {/* Content */}
                                <div className="relative">
                                    <h3 className="text-xl font-bold mb-3 text-white group-hover:text-emerald-400 transition-colors">
                                        {t(benefit.titleKey)}
                                    </h3>
                                    <p className="text-slate-400 leading-relaxed font-medium">
                                        {t(benefit.descKey)}
                                    </p>
                                </div>

                                {/* Bottom Accent Line */}
                                <div className={`absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r ${benefit.gradient} transition-all duration-500 group-hover:w-full`} />
                            </div>
                        );
                    })}
                </div>

                {/* Bottom Stats */}
                <div className="mt-24 grid gap-8 md:grid-cols-3 animate-fade-in [animation-delay:1000ms]">
                    <div className="text-center">
                        <p className="text-5xl font-black text-white mb-2 font-serif">99.9%</p>
                        <p className="text-sm uppercase tracking-wider text-emerald-400 font-bold">{t("benefits.uptime")}</p>
                    </div>
                    <div className="text-center">
                        <p className="text-5xl font-black text-white mb-2 font-serif">24/7</p>
                        <p className="text-sm uppercase tracking-wider text-emerald-400 font-bold">{t("benefits.support")}</p>
                    </div>
                    <div className="text-center">
                        <p className="text-5xl font-black text-white mb-2 font-serif">500+</p>
                        <p className="text-sm uppercase tracking-wider text-emerald-400 font-bold">{t("benefits.trustCount")}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
