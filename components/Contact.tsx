"use client";

import { MapPin, Mail, Phone, Send } from "lucide-react";
import { useLocale } from "./LocaleProvider";

export function Contact() {
    const { t } = useLocale();

    return (
        <section id="contact" className="relative bg-slate-50 py-32 overflow-hidden">
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/50 blur-[120px] rounded-full animate-drift" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-100/30 blur-[120px] rounded-full animate-drift [animation-delay:-8s]" />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid gap-20 lg:grid-cols-2 items-start">
                    {/* Left: Info */}
                    <div className="space-y-12">
                        <div>
                            <p className="animate-fade-in-up mb-4 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                                {t("contact.label")}
                            </p>
                            <h2 className="animate-fade-in-up [animation-delay:200ms] font-serif text-5xl font-bold text-slate-900 lg:text-6xl mb-8">
                                {t("contact.title")}
                            </h2>
                            <p className="animate-fade-in-up [animation-delay:400ms] text-xl text-slate-600 leading-relaxed font-medium">
                                {t("contact.intro")}
                            </p>
                        </div>

                        <div className="animate-fade-in-up [animation-delay:600ms] space-y-8">
                            <div className="group flex items-start gap-6">
                                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-white shadow-xl text-emerald-600 transition-all group-hover:bg-emerald-600 group-hover:text-white group-hover:scale-110">
                                    <MapPin className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">
                                        {t("contact.office")}
                                    </p>
                                    <p className="text-lg font-bold text-slate-900">
                                        {t("contact.officeValue")}
                                    </p>
                                    <p className="text-slate-500 font-medium">{t("contact.address")}</p>
                                </div>
                            </div>

                            <div className="group flex items-start gap-6">
                                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-white shadow-xl text-emerald-600 transition-all group-hover:bg-emerald-600 group-hover:text-white group-hover:scale-110">
                                    <Mail className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">
                                        {t("contact.email")}
                                    </p>
                                    <a href={`mailto:${t("contact.emailValue")}`} className="text-lg font-bold text-slate-900 hover:text-emerald-700 transition-colors">
                                        {t("contact.emailValue")}
                                    </a>
                                </div>
                            </div>

                            <div className="group flex items-start gap-6">
                                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-white shadow-xl text-emerald-600 transition-all group-hover:bg-emerald-600 group-hover:text-white group-hover:scale-110">
                                    <Phone className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">
                                        {t("contact.phone")}
                                    </p>
                                    <a href={`tel:${t("contact.phoneValue")}`} className="text-lg font-bold text-slate-900 hover:text-emerald-700 transition-colors">
                                        {t("contact.phoneValue")}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Form */}
                    <div className="animate-fade-in-up opacity-0 [animation-delay:400ms]">
                        <div className="glass-card rounded-[2.5rem] p-10 shadow-2xl border-white/50">
                            <h3 className="font-serif text-3xl font-black mb-10 italic text-slate-950">
                                {t("contact.formTitle")}
                            </h3>
                            <form className="space-y-6">
                                <div className="grid gap-6 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-500 px-1">
                                            {t("contact.firstName")}
                                        </label>
                                        <input
                                            type="text"
                                            className="w-full rounded-2xl border border-slate-100 bg-white/50 px-6 py-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-500 px-1">
                                            {t("contact.lastName")}
                                        </label>
                                        <input
                                            type="text"
                                            className="w-full rounded-2xl border border-slate-100 bg-white/50 px-6 py-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-500 px-1">
                                        {t("contact.saccoName")}
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full rounded-2xl border border-slate-100 bg-white/50 px-6 py-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-500 px-1">
                                        {t("contact.message")}
                                    </label>
                                    <textarea
                                        rows={4}
                                        className="w-full resize-none rounded-2xl border border-slate-100 bg-white/50 px-6 py-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="group relative w-full inline-flex h-16 items-center justify-center overflow-hidden rounded-2xl bg-slate-950 px-8 font-black uppercase tracking-[0.2em] text-white shadow-2xl transition-all hover:scale-[1.02] hover:bg-emerald-700 active:scale-95"
                                >
                                    <span className="relative z-10 flex items-center gap-3">
                                        {t("contact.send")}
                                        <Send className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                                    </span>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
