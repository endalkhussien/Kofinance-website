"use client";

import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { useLocale } from "./LocaleProvider";

export function LandingFooter() {
    const { t } = useLocale();

    return (
        <footer className="bg-white pt-32 pb-16 text-slate-950 overflow-hidden relative border-t border-slate-100">
            <div className="absolute top-0 right-0 w-[40%] h-[100%] bg-emerald-950/[0.02] blur-[150px] rounded-full animate-drift pointer-events-none" />

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid gap-20 lg:grid-cols-4">
                    {/* Brand Section */}
                    <div className="space-y-10">
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-950 text-white shadow-2xl transition-all duration-700 group-hover:rotate-12 group-hover:scale-110">
                                <span className="text-2xl font-black">K</span>
                            </div>
                            <span className="text-2xl font-black tracking-tighter">KoFinance</span>
                        </Link>
                        <p className="text-base text-slate-600 leading-relaxed font-medium max-w-xs">
                            {t("footer.description")}
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                                <a key={i} href="#" className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 text-slate-400 transition-all hover:bg-emerald-950 hover:text-white shadow-sm ring-1 ring-black/5 hover:-translate-y-2">
                                    <Icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-10">
                        <h3 className="font-serif text-xl font-black italic">{t("footer.links")}</h3>
                        <ul className="space-y-5">
                            {[
                                { name: t("footer.solutions"), href: "#solutions" },
                                { name: t("footer.about"), href: "#about" },
                                { name: t("footer.pricing"), href: "#pricing" },
                                { name: t("footer.security"), href: "#solutions" },
                                { name: t("footer.caseStudies"), href: "#blog" }
                            ].map((item) => (
                                <li key={item.name}>
                                    <Link href={item.href} className="text-sm font-bold text-slate-500 transition-all hover:text-emerald-800 flex items-center gap-3 group">
                                        <span className="h-[2px] w-0 bg-emerald-800 transition-all duration-700 group-hover:w-4" />
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-10">
                        <h3 className="font-serif text-xl font-black italic">{t("footer.connect")}</h3>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-4 text-sm font-bold text-slate-500">
                                <MapPin className="h-5 w-5 text-emerald-800 shrink-0" />
                                <span className="leading-relaxed">
                                    {t("contact.officeValue")}
                                    <br />
                                    {t("contact.address")}
                                </span>
                            </li>
                            <li className="flex items-center gap-4 text-sm font-bold text-slate-500">
                                <Phone className="h-5 w-5 text-emerald-800" />
                                <span>{t("contact.phoneValue")}</span>
                            </li>
                            <li className="flex items-center gap-4 text-sm font-bold text-slate-500">
                                <Mail className="h-5 w-5 text-emerald-800" />
                                <span>{t("contact.emailValue")}</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="space-y-10">
                        <h3 className="font-serif text-xl font-black italic">{t("footer.join")}</h3>
                        <p className="text-sm text-slate-500 font-bold leading-relaxed">
                            {t("footer.newsletter")}
                        </p>
                        <form className="relative group" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder={t("footer.emailPlaceholder")}
                                className="w-full rounded-2xl bg-slate-50 border border-slate-100 px-6 py-5 pr-14 text-sm font-bold focus:outline-none focus:border-emerald-800 focus:bg-white transition-all shadow-sm"
                            />
                            <button className="absolute right-2.5 top-2.5 h-11 w-11 flex items-center justify-center rounded-xl bg-emerald-950 text-white transition-all hover:scale-110">
                                <ArrowRight className="h-5 w-5" />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="mt-24 border-t border-slate-100 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                    <p>© {new Date().getFullYear()} KoFinance. {t("footer.rights")}</p>
                    <p>{t("footer.heritage")}</p>
                </div>
            </div>
        </footer>
    );
}
