"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header() {
    const { t } = useLocale();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: t("nav.solutions"), href: "#solutions" },
        { name: t("nav.about"), href: "#about" },
        { name: t("nav.blog"), href: "#blog" },
        { name: t("nav.contact"), href: "#demo" },
    ];

    return (
        <header
            className={`fixed left-0 right-0 top-0 z-50 transition-all duration-700 pointer-events-none px-6 lg:px-8 pt-6`}
        >
            <nav
                className={`mx-auto flex max-w-7xl items-center justify-between transition-all duration-700 pointer-events-auto ${isScrolled
                    ? "bg-white/60 px-8 py-3 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] backdrop-blur-3xl rounded-[2rem] border border-white/40 ring-1 ring-black/5"
                    : "bg-transparent py-4 px-0"
                    }`}
            >
                {/* Logo Section */}
                <div className="flex items-center gap-8">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-950 text-white shadow-2xl transition-all duration-700 group-hover:scale-110 group-hover:rotate-12">
                            <span className="text-xl font-black">K</span>
                        </div>
                        <span className={`text-xl font-black tracking-tighter transition-colors duration-700 ${isScrolled ? "text-slate-950" : "text-white"}`}>
                            KoFinance
                        </span>
                    </Link>

                    {/* Live Indicator (Trust Signal) */}
                    <div className={`hidden lg:flex items-center gap-2 border-l border-slate-200 pl-8 transition-opacity duration-700 ${isScrolled ? "opacity-100" : "opacity-0"}`}>
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-emerald-800">
                            {t("nav.systemsLive")}
                        </span>
                    </div>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex lg:items-center lg:gap-10">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`relative text-[10px] font-black uppercase tracking-widest transition-all duration-700 hover:text-emerald-400 group ${isScrolled ? "text-slate-600" : "text-slate-200"
                                }`}
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-emerald-800 transition-all duration-500 group-hover:w-full" />
                        </Link>
                    ))}

                    <LanguageSwitcher />

                    <Link
                        href="#demo"
                        className="group relative inline-flex h-11 items-center justify-center overflow-hidden rounded-xl bg-emerald-950 px-8 text-[10px] font-black uppercase tracking-widest text-white shadow-xl transition-all hover:scale-105 active:scale-95"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            {t("nav.tryDemo")}
                            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                        </span>
                        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <div className="flex items-center gap-4 lg:hidden">
                    <LanguageSwitcher />
                    <button
                        className={`p-2 transition-transform active:scale-90 ${isScrolled ? "text-slate-900" : "text-white"}`}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Navigation */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-40 bg-white/95 backdrop-blur-2xl pt-32 lg:hidden animate-fade-in pointer-events-auto">
                    <div className="flex flex-col items-center gap-10 px-6">
                        {navLinks.map((link, idx) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-4xl font-serif font-black text-slate-950 text-center italic"
                                style={{ animationDelay: `${idx * 100}ms` }}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="#demo"
                            className="w-full flex items-center justify-center rounded-3xl bg-emerald-950 py-6 text-xl font-black uppercase tracking-widest text-white shadow-2xl mt-8"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {t("nav.tryDemo")}
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
