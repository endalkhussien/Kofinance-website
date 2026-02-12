"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Users, PiggyBank, Wallet, BarChart3, ShieldCheck, Landmark, Globe, ArrowRight, X, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { GridBackground } from "./ui/GridBackground";

export function Solutions() {
    const { t, tArray, locale } = useLocale();
    const [selectedSolution, setSelectedSolution] = useState<number | null>(null);

    const SOLUTIONS_DATA = [
        {
            icon: Users,
            titleKey: "solutions.memberTitle",
            descKey: "solutions.memberDesc",
            highlightKey: "solutions.memberHighlight",
            delay: "100ms",
            details: {
                challengeKey: "solutions.memberChallenge",
                challengeItemsKey: "solutions.memberChallengeItems",
                howItHelpsKey: "solutions.memberHowItHelps",
                resultKey: "solutions.memberResult"
            }
        },
        {
            icon: PiggyBank,
            titleKey: "solutions.savingsTitle",
            descKey: "solutions.savingsDesc",
            highlightKey: "solutions.savingsHighlight",
            delay: "200ms",
            details: {
                challengeKey: "solutions.savingsChallenge",
                challengeItemsKey: "solutions.savingsChallengeItems",
                howItHelpsKey: "solutions.savingsHowItHelps",
                resultKey: "solutions.savingsResult"
            }
        },
        {
            icon: Wallet,
            titleKey: "solutions.loansTitle",
            descKey: "solutions.loansDesc",
            highlightKey: "solutions.loansHighlight",
            delay: "300ms",
            details: {
                challengeKey: "solutions.loansChallenge",
                challengeItemsKey: "solutions.loansChallengeItems",
                howItHelpsKey: "solutions.loansHowItHelps",
                resultKey: "solutions.loansResult"
            }
        },
        {
            icon: BarChart3,
            titleKey: "solutions.reportsTitle",
            descKey: "solutions.reportsDesc",
            highlightKey: "solutions.reportsHighlight",
            delay: "400ms",
            details: {
                challengeKey: "solutions.reportsChallenge",
                challengeItemsKey: "solutions.reportsChallengeItems",
                howItHelpsKey: "solutions.reportsHowItHelps",
                resultKey: "solutions.reportsResult"
            }
        },
        {
            icon: ShieldCheck,
            titleKey: "solutions.securityTitle",
            descKey: "solutions.securityDesc",
            highlightKey: "solutions.securityHighlight",
            delay: "500ms",
            details: {
                challengeKey: "solutions.securityChallenge",
                challengeItemsKey: "solutions.securityChallengeItems",
                howItHelpsKey: "solutions.securityHowItHelps",
                resultKey: "solutions.securityResult"
            }
        },
        {
            icon: Landmark,
            titleKey: "solutions.unionTitle",
            descKey: "solutions.unionDesc",
            highlightKey: "solutions.unionHighlight",
            delay: "600ms",
            details: {
                challengeKey: "solutions.unionChallenge",
                challengeItemsKey: "solutions.unionChallengeItems",
                howItHelpsKey: "solutions.unionHowItHelps",
                resultKey: "solutions.unionResult"
            }
        },
        {
            icon: Globe,
            titleKey: "solutions.digitalTitle",
            descKey: "solutions.digitalDesc",
            highlightKey: "solutions.digitalHighlight",
            delay: "700ms",
            details: {
                challengeKey: "solutions.digitalChallenge",
                challengeItemsKey: "solutions.digitalChallengeItems",
                howItHelpsKey: "solutions.digitalHowItHelps",
                resultKey: "solutions.digitalResult"
            }
        },
    ];

    return (
        <section id="solutions" className="relative overflow-hidden bg-white py-32 lg:py-48">
            <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
                <GridBackground />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                <div className="relative z-10 mx-auto max-w-4xl text-center mb-32">
                    <div className="inline-flex items-center gap-3 rounded-full border border-emerald-500/10 bg-emerald-50/50 px-5 py-2 text-[10px] font-black uppercase tracking-[0.3em] text-emerald-800 backdrop-blur-sm mb-10 animate-fade-in-up">
                        <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        {t("solutions.label")}
                    </div>
                    <h2 className="animate-fade-in-up font-serif text-5xl font-black text-slate-950 lg:text-8xl mb-10 leading-[1.05] [animation-delay:100ms]">
                        {locale === "am" ? (
                            <>
                                {t("about.titlePart1")} <span className="text-emerald-800 italic">{t("about.titlePart2")}</span> {t("about.titlePart3")}
                            </>
                        ) : (
                            <>
                                {t("about.titlePart1")} <span className="text-emerald-800 italic">{t("about.titlePart2")}</span>
                            </>
                        )}
                    </h2>
                    <p className="animate-fade-in-up mx-auto max-w-2xl text-xl text-slate-700 font-medium [animation-delay:200ms]">
                        {t("about.subtitle")}
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {SOLUTIONS_DATA.map((item, idx) => (
                        <div
                            key={idx}
                            className="animate-fade-in-up group glass-card relative flex flex-col rounded-[3rem] p-12 transition-all duration-700 hover:-translate-y-4 hover:shadow-[0_80px_120px_-20px_rgba(0,0,0,0.08)] cursor-pointer overflow-hidden"
                            style={{ animationDelay: `${300 + idx * 50}ms` }}
                            onClick={() => setSelectedSolution(idx)}
                        >
                            <div className="mb-10 flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-950 text-white shadow-2xl transition-all duration-700 group-hover:scale-110 group-hover:rotate-6">
                                <item.icon className="h-10 w-10" />
                            </div>

                            <div className="space-y-6">
                                <div className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-emerald-800">
                                    {t(item.highlightKey)}
                                </div>
                                <h3 className="font-serif text-3xl font-black tracking-tight text-slate-950">
                                    {t(item.titleKey)}
                                </h3>
                                <p className="text-base leading-relaxed text-slate-600 font-medium">
                                    {t(item.descKey)}
                                </p>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedSolution(idx);
                                    }}
                                    className="light-sweep relative inline-flex items-center gap-3 py-2 text-sm font-black uppercase tracking-widest text-emerald-900 group-hover:text-emerald-950"
                                >
                                    {t("solutions.learnMore")}
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Learn More Modal */}
                {selectedSolution !== null && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 lg:p-12">
                        <div
                            className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl animate-fade-in"
                            onClick={() => setSelectedSolution(null)}
                        />

                        <div className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[3.5rem] bg-white shadow-[0_100px_150px_-30px_rgba(0,0,0,0.3)] animate-scale-up border border-slate-200">
                            {/* Modal Header */}
                            <div className="sticky top-0 z-10 flex items-center justify-between bg-white/80 backdrop-blur-md px-12 py-8 border-b border-slate-100">
                                <div className="flex items-center gap-6">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-950 text-white">
                                        {React.createElement(SOLUTIONS_DATA[selectedSolution].icon, { className: "h-8 w-8" })}
                                    </div>
                                    <h3 className="font-serif text-4xl font-black text-slate-950">
                                        {t(SOLUTIONS_DATA[selectedSolution].titleKey)}
                                    </h3>
                                </div>
                                <button
                                    onClick={() => setSelectedSolution(null)}
                                    className="p-4 rounded-full bg-slate-100 text-slate-500 hover:bg-emerald-950 hover:text-white transition-all transform hover:rotate-90"
                                >
                                    <X className="h-6 w-6" />
                                </button>
                            </div>

                            {/* Modal Content */}
                            <div className="p-12 lg:p-20 space-y-20">
                                {/* The Challenge */}
                                <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
                                    <div className="space-y-6">
                                        <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-amber-700">
                                            <AlertCircle className="h-4 w-4" />
                                            {t("solutions.challengeTitle")}
                                        </div>
                                        <h4 className="text-2xl font-black text-slate-900 leading-tight">
                                            {t("solutions.challengeSubtitle")}
                                        </h4>
                                    </div>
                                    <div className="space-y-8">
                                        <p className="text-xl text-slate-600 leading-relaxed font-medium">
                                            {t(SOLUTIONS_DATA[selectedSolution].details.challengeKey)}
                                        </p>
                                        <ul className="space-y-4">
                                            {tArray(SOLUTIONS_DATA[selectedSolution].details.challengeItemsKey).map((item, i) => (
                                                <li key={i} className="flex items-start gap-4 text-slate-700 font-medium">
                                                    <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-slate-100 to-transparent" />

                                {/* How KoFinance Helps */}
                                <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
                                    <div className="space-y-6">
                                        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-emerald-800">
                                            <Sparkles className="h-4 w-4" />
                                            {t("solutions.howItHelpsTitle")}
                                        </div>
                                        <h4 className="text-2xl font-black text-slate-900 leading-tight">
                                            {t("solutions.howItHelpsSubtitle")}
                                        </h4>
                                    </div>
                                    <div className="grid gap-6">
                                        {tArray(SOLUTIONS_DATA[selectedSolution].details.howItHelpsKey).map((item, i) => (
                                            <div key={i} className="flex items-center gap-6 rounded-3xl border border-emerald-100 bg-emerald-50/30 p-8 transition-transform hover:scale-105">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-emerald-600 shadow-sm">
                                                    <CheckCircle2 className="h-6 w-6" />
                                                </div>
                                                <p className="text-lg font-bold text-slate-800">{item}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-slate-100 to-transparent" />

                                {/* The Result */}
                                <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">
                                    <div className="space-y-6">
                                        <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-white">
                                            {t("solutions.resultTitle")}
                                        </div>
                                        <h4 className="text-2xl font-black text-slate-900 leading-tight">
                                            {t("solutions.resultSubtitle")}
                                        </h4>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        {tArray(SOLUTIONS_DATA[selectedSolution].details.resultKey).map((item, i) => (
                                            <div key={i} className="space-y-3">
                                                <p className="text-3xl font-black text-emerald-900 italic">✓</p>
                                                <p className="text-lg font-bold text-slate-700">{item}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Modal CTA */}
                                <div className="pt-20 text-center">
                                    <Link
                                        href="#demo"
                                        onClick={() => setSelectedSolution(null)}
                                        className="inline-flex h-20 items-center justify-center rounded-3xl bg-slate-950 px-16 text-xl font-black uppercase tracking-widest text-white shadow-2xl transition-all hover:scale-110 hover:bg-emerald-950"
                                    >
                                        {t("solutions.cta")}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <div className="mt-28 text-center animate-fade-in [animation-delay:800ms]">
                    <div className="mb-8 p-6 glass-card rounded-3xl inline-block max-w-xl mx-auto">
                        <p className="text-slate-700 font-bold text-lg leading-relaxed">
                            {t("solutions.bottomTagline")}
                        </p>
                    </div>
                    <br />
                    <Link
                        href="#demo"
                        className="group relative inline-flex h-20 items-center justify-center overflow-hidden rounded-2xl bg-emerald-950 px-16 font-black uppercase tracking-widest text-white shadow-[0_30px_60px_-15px_rgba(6,78,59,0.3)] transition-all hover:scale-[1.05] hover:bg-black active:scale-95"
                    >
                        <span className="relative z-10 flex items-center gap-4">
                            {t("solutions.cta")}
                            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
                        </span>
                        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
