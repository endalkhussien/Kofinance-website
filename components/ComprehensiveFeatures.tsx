"use client";

import {
    Settings,
    Users,
    Wallet,
    PiggyBank,
    ArrowRightLeft,
    Banknote,
    FileText,
    TrendingUp,
    Receipt,
    Building2,
    Smartphone,
    Landmark,
    Shield,
    MessageSquare,
    UserCog
} from "lucide-react";
import { useLocale } from "./LocaleProvider";

const featureCategories = [
    {
        icon: Settings,
        titleKey: "comprehensive.categories.admin",
        descKey: "comprehensive.categories.adminDesc",
        featuresKey: "comprehensive.features.admin"
    },
    {
        icon: Users,
        titleKey: "comprehensive.categories.member",
        descKey: "comprehensive.categories.memberDesc",
        featuresKey: "comprehensive.features.member"
    },
    {
        icon: Wallet,
        titleKey: "comprehensive.categories.accounts",
        descKey: "comprehensive.categories.accountsDesc",
        featuresKey: "comprehensive.features.accounts"
    },
    {
        icon: PiggyBank,
        titleKey: "comprehensive.categories.deposits",
        descKey: "comprehensive.categories.depositsDesc",
        featuresKey: "comprehensive.features.deposits"
    },
    {
        icon: ArrowRightLeft,
        titleKey: "comprehensive.categories.transactions",
        descKey: "comprehensive.categories.transactionsDesc",
        featuresKey: "comprehensive.features.transactions"
    },
    {
        icon: Banknote,
        titleKey: "comprehensive.categories.loans",
        descKey: "comprehensive.categories.loansDesc",
        featuresKey: "comprehensive.features.loans"
    },
    {
        icon: FileText,
        titleKey: "comprehensive.categories.loanMgmt",
        descKey: "comprehensive.categories.loanMgmtDesc",
        featuresKey: "comprehensive.features.loanMgmt"
    },
    {
        icon: TrendingUp,
        titleKey: "comprehensive.categories.shares",
        descKey: "comprehensive.categories.sharesDesc",
        featuresKey: "comprehensive.features.shares"
    },
    {
        icon: Receipt,
        titleKey: "comprehensive.categories.expenses",
        descKey: "comprehensive.categories.expensesDesc",
        featuresKey: "comprehensive.features.expenses"
    },
    {
        icon: Building2,
        titleKey: "comprehensive.categories.banking",
        descKey: "comprehensive.categories.bankingDesc",
        featuresKey: "comprehensive.features.banking"
    },
    {
        icon: Smartphone,
        titleKey: "comprehensive.categories.mobileApp",
        descKey: "comprehensive.categories.mobileAppDesc",
        featuresKey: "comprehensive.features.mobileApp"
    },
    {
        icon: Landmark,
        titleKey: "comprehensive.categories.bankIntegration",
        descKey: "comprehensive.categories.bankIntegrationDesc",
        featuresKey: "comprehensive.features.bankIntegration"
    },
    {
        icon: ArrowRightLeft,
        titleKey: "comprehensive.categories.mobile",
        descKey: "comprehensive.categories.mobileDesc",
        featuresKey: "comprehensive.features.mobile"
    },
    {
        icon: MessageSquare,
        titleKey: "comprehensive.categories.comm",
        descKey: "comprehensive.categories.commDesc",
        featuresKey: "comprehensive.features.comm"
    },
    {
        icon: UserCog,
        titleKey: "comprehensive.categories.reports",
        descKey: "comprehensive.categories.reportsDesc",
        featuresKey: "comprehensive.features.reports"
    },
    {
        icon: Shield,
        titleKey: "comprehensive.categories.audit",
        descKey: "comprehensive.categories.auditDesc",
        featuresKey: "comprehensive.features.audit"
    }
];

export function ComprehensiveFeatures() {
    const { t, tArray } = useLocale();

    return (
        <section id="solutions" className="relative py-32 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white">
            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-20 left-10 w-96 h-96 bg-emerald-200/20 blur-[120px] rounded-full animate-drift" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-200/20 blur-[120px] rounded-full animate-drift [animation-delay:-5s]" />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-20">
                    <p className="animate-fade-in-up mb-4 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                        {t("comprehensive.label")}
                    </p>
                    <h2 className="animate-fade-in-up [animation-delay:200ms] font-serif text-4xl font-bold text-slate-900 lg:text-6xl mb-8 leading-tight">
                        {t("comprehensive.titlePart1")} <span className="text-emerald-700">{t("comprehensive.titlePart2")}</span>
                    </h2>
                    <p className="animate-fade-in-up [animation-delay:400ms] mx-auto max-w-3xl text-xl text-slate-600 leading-relaxed font-medium">
                        {t("comprehensive.subtitle")}
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {featureCategories.map((category, idx) => {
                        const Icon = category.icon;
                        const features = tArray(category.featuresKey);
                        return (
                            <div
                                key={idx}
                                className="animate-fade-in-up glass-card rounded-3xl p-8 border-emerald-500/10 hover:border-emerald-500/30 transition-all duration-500 hover:scale-[1.02] group"
                                style={{ animationDelay: `${200 + idx * 50}ms` }}
                            >
                                {/* Icon */}
                                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/30 group-hover:shadow-emerald-500/50 transition-all duration-500 group-hover:scale-110">
                                    <Icon className="h-8 w-8" />
                                </div>

                                {/* Title & Description */}
                                <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-emerald-700 transition-colors">
                                    {t(category.titleKey)}
                                </h3>
                                <p className="text-slate-600 mb-6 font-medium leading-relaxed">
                                    {t(category.descKey)}
                                </p>

                                {/* Feature List */}
                                <ul className="space-y-2">
                                    {features.map((feature, featureIdx) => (
                                        <li key={featureIdx} className="flex items-start gap-2 text-sm text-slate-600">
                                            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-500" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <div className="mt-20 text-center animate-fade-in [animation-delay:1000ms]">
                    <p className="text-slate-600 font-medium mb-6">
                        {t("comprehensive.bottomText")}
                    </p>
                    <a
                        href="#demo"
                        className="inline-flex items-center gap-3 rounded-2xl bg-emerald-600 px-10 py-5 text-sm font-bold text-white shadow-2xl shadow-emerald-600/30 transition-all hover:scale-[1.05] hover:bg-emerald-700 active:scale-95"
                    >
                        {t("comprehensive.cta")}
                        <span className="h-[1px] w-6 bg-white/50" />
                    </a>
                </div>
            </div>
        </section>
    );
}
