"use client";

import { useState } from "react";
import { Phone, Mail, Building2, User, MessageSquare, Send } from "lucide-react";
import { useLocale } from "./LocaleProvider";

export function CallbackForm() {
    const { t, tArray, locale } = useLocale();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        product: "",
        memberTier: "",
        message: ""
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
        console.log("Form submitted:", formData);
        alert(t("callback.form.success"));
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const memberTiers = tArray("callback.tiers");
    const productOptions = tArray("callback.products");
    const benefits = tArray("callback.benefits");

    return (
        <section id="callback" className="relative py-32 overflow-hidden bg-gradient-to-b from-white via-emerald-50/30 to-white">
            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-20 right-10 w-96 h-96 bg-emerald-200/30 blur-[120px] rounded-full animate-drift" />
                <div className="absolute bottom-20 left-10 w-96 h-96 bg-amber-200/30 blur-[120px] rounded-full animate-drift [animation-delay:-5s]" />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
                    {/* Left Side - Content */}
                    <div className="space-y-8">
                        <div>
                            <p className="animate-fade-in-up mb-4 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                                {t("callback.label")}
                            </p>
                            <h2 className="animate-fade-in-up [animation-delay:200ms] font-serif text-4xl font-bold text-slate-900 lg:text-6xl mb-8 leading-tight">
                                {locale === "am" ? (
                                    <>
                                        {t("callback.titlePart1")} <span className="text-emerald-700">{t("callback.titlePart2")}</span>
                                    </>
                                ) : (
                                    <>
                                        {t("callback.titlePart1")} <span className="text-emerald-700">{t("callback.titlePart2")}</span>
                                    </>
                                )}
                            </h2>
                            <p className="animate-fade-in-up [animation-delay:400ms] text-xl text-slate-600 leading-relaxed font-medium">
                                {t("callback.subtitle")}
                            </p>
                        </div>

                        {/* Benefits List */}
                        <div className="animate-fade-in-up [animation-delay:600ms] space-y-4">
                            {benefits.map((benefit, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-emerald-100 flex items-center justify-center">
                                        <div className="h-2 w-2 rounded-full bg-emerald-600" />
                                    </div>
                                    <span className="text-slate-700 font-medium">{benefit}</span>
                                </div>
                            ))}
                        </div>

                        {/* Contact Info */}
                        <div className="animate-fade-in-up [animation-delay:800ms] pt-8 border-t border-slate-200">
                            <p className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">
                                {t("callback.direct")}
                            </p>
                            <div className="space-y-3">
                                <a href="tel:+251911123456" className="flex items-center gap-3 text-slate-700 hover:text-emerald-700 transition-colors group">
                                    <Phone className="h-5 w-5 text-emerald-600 group-hover:scale-110 transition-transform" />
                                    <span className="font-medium">+251 911 123 456</span>
                                </a>
                                <a href="mailto:info@kofinance.com" className="flex items-center gap-3 text-slate-700 hover:text-emerald-700 transition-colors group">
                                    <Mail className="h-5 w-5 text-emerald-600 group-hover:scale-110 transition-transform" />
                                    <span className="font-medium">info@kofinance.com</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Form */}
                    <div className="animate-fade-in-up [animation-delay:400ms]">
                        <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-8 lg:p-12 border-emerald-500/20 shadow-2xl">
                            <div className="space-y-6">
                                {/* Name */}
                                <div>
                                    <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-2">
                                        {t("callback.form.nameLabel")}
                                    </label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all bg-white/50 backdrop-blur-sm"
                                            placeholder={t("callback.form.namePlaceholder")}
                                        />
                                    </div>
                                </div>

                                {/* Email */}
                                <div>
                                    <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">
                                        {t("callback.form.emailLabel")}
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all bg-white/50 backdrop-blur-sm"
                                            placeholder={t("callback.form.emailPlaceholder")}
                                        />
                                    </div>
                                </div>

                                {/* Phone */}
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-bold text-slate-700 mb-2">
                                        {t("callback.form.phoneLabel")}
                                    </label>
                                    <div className="relative">
                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            required
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all bg-white/50 backdrop-blur-sm"
                                            placeholder={t("callback.form.phonePlaceholder")}
                                        />
                                    </div>
                                </div>

                                {/* Company */}
                                <div>
                                    <label htmlFor="company" className="block text-sm font-bold text-slate-700 mb-2">
                                        {t("callback.form.companyLabel")}
                                    </label>
                                    <div className="relative">
                                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                                        <input
                                            type="text"
                                            id="company"
                                            name="company"
                                            required
                                            value={formData.company}
                                            onChange={handleChange}
                                            className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all bg-white/50 backdrop-blur-sm"
                                            placeholder={t("callback.form.companyPlaceholder")}
                                        />
                                    </div>
                                </div>

                                {/* Product Interest */}
                                <div>
                                    <label htmlFor="product" className="block text-sm font-bold text-slate-700 mb-2">
                                        {t("callback.form.productLabel")}
                                    </label>
                                    <select
                                        id="product"
                                        name="product"
                                        required
                                        value={formData.product}
                                        onChange={handleChange}
                                        className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all bg-white/50 backdrop-blur-sm"
                                    >
                                        <option value="">{t("callback.form.productPlaceholder")}</option>
                                        {productOptions.map((product) => (
                                            <option key={product} value={product}>
                                                {product}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Member Tier */}
                                <div>
                                    <label htmlFor="memberTier" className="block text-sm font-bold text-slate-700 mb-2">
                                        {t("callback.form.memberLabel")}
                                    </label>
                                    <select
                                        id="memberTier"
                                        name="memberTier"
                                        required
                                        value={formData.memberTier}
                                        onChange={handleChange}
                                        className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all bg-white/50 backdrop-blur-sm"
                                    >
                                        <option value="">{t("callback.form.memberPlaceholder")}</option>
                                        {memberTiers.map((tier) => (
                                            <option key={tier} value={tier}>
                                                {tier}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Message */}
                                <div>
                                    <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-2">
                                        {t("callback.form.messageLabel")}
                                    </label>
                                    <div className="relative">
                                        <MessageSquare className="absolute left-4 top-4 h-5 w-5 text-slate-400" />
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={4}
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all bg-white/50 backdrop-blur-sm resize-none"
                                            placeholder={t("callback.form.messagePlaceholder")}
                                        />
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="group relative w-full inline-flex h-16 items-center justify-center overflow-hidden rounded-2xl bg-emerald-600 px-8 font-bold text-white shadow-2xl shadow-emerald-600/30 transition-all hover:scale-[1.02] hover:bg-emerald-700 active:scale-95"
                                >
                                    <span className="relative z-10 flex items-center gap-3">
                                        {t("callback.form.submit")}
                                        <Send className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                                    </span>
                                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
