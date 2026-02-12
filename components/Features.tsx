"use client";

import { TrendingUp, Users, Phone, Shield, CheckCircle2, Smartphone, Landmark } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { GridBackground } from "./ui/GridBackground";

export function Features() {
    const { t } = useLocale();

    return (
        <section className="relative overflow-hidden bg-white py-32 lg:py-48">
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
                <GridBackground />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto mb-32 max-w-4xl text-center">
                    <p className="magnetic-reveal mb-6 text-[10px] font-black uppercase tracking-[0.3em] text-emerald-800">
                        {t("features.label")}
                    </p>
                    <h2 className="magnetic-reveal font-serif text-5xl font-black text-slate-950 lg:text-8xl mb-8 leading-[1.05] [animation-delay:100ms]">
                        Built for <span className="text-emerald-800 italic">Efficiency</span>
                    </h2>
                    <p className="magnetic-reveal mx-auto max-w-2xl text-xl text-slate-700 font-medium [animation-delay:200ms]">
                        Everything your SACCO needs to scale and manage members with ease.
                    </p>
                </div>

                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
                    {[
                        {
                            icon: TrendingUp,
                            titleKey: "features.innovationTitle",
                            descKey: "features.innovationDesc",
                            delay: "300ms"
                        },
                        {
                            icon: Users,
                            titleKey: "features.experienceTitle",
                            descKey: "features.experienceDesc",
                            delay: "400ms"
                        },
                        {
                            icon: Phone,
                            titleKey: "features.supportTitle",
                            descKey: "features.supportDesc",
                            delay: "500ms"
                        },
                        {
                            icon: Shield,
                            titleKey: "features.securityTitle",
                            descKey: "features.securityDesc",
                            delay: "600ms"
                        },
                        {
                            icon: CheckCircle2,
                            titleKey: "features.complianceTitle",
                            descKey: "features.complianceDesc",
                            delay: "700ms"
                        },
                        {
                            icon: Smartphone,
                            titleKey: "features.appTitle",
                            descKey: "features.appDesc",
                            delay: "800ms"
                        },
                        {
                            icon: Landmark,
                            titleKey: "features.bankingTitle",
                            descKey: "features.bankingDesc",
                            delay: "900ms"
                        },
                    ].map((item, idx) => (
                        <div
                            key={idx}
                            style={{ animationDelay: item.delay }}
                            className="magnetic-reveal group glass-card rounded-[2.5rem] p-10 transition-all duration-700 hover:-translate-y-4 hover:shadow-[0_80px_120px_-20px_rgba(0,0,0,0.08)]"
                        >
                            <div className="mb-10 flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-950 text-white shadow-2xl transition-all duration-700 group-hover:scale-110 group-hover:-rotate-6">
                                <item.icon className="h-10 w-10" />
                            </div>
                            <h3 className="font-serif text-3xl font-black tracking-tight text-slate-950 mb-6 italic">
                                {t(item.titleKey)}
                            </h3>
                            <p className="text-base leading-relaxed text-slate-600 font-medium">
                                {t(item.descKey)}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
