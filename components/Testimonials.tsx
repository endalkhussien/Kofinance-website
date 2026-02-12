"use client";

import { useLocale } from "./LocaleProvider";

export function Testimonials() {
    const { t } = useLocale();

    return (
        <>
            <section className="bg-white py-20 border-b border-slate-100">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <p className="text-center text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-12">
                        Powering Ethiopian Financial Inclusion
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-20 opacity-30 grayscale transition-all hover:grayscale-0 hover:opacity-100 duration-1000">
                        <img src="/logos/fca.png" alt="FCA" className="h-12 w-auto" />
                        <img src="/logos/cbe.png" alt="CBE" className="h-12 w-auto" />
                        <img src="/logos/coop.png" alt="Coop" className="h-12 w-auto" />
                    </div>
                </div>
            </section>

            <section id="testimonials" className="relative overflow-hidden bg-white py-32 lg:py-48">
                <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto mb-32 max-w-4xl text-center">
                        <p className="magnetic-reveal mb-6 text-[10px] font-black uppercase tracking-[0.3em] text-emerald-800">
                            Success Stories
                        </p>
                        <h2 className="magnetic-reveal font-serif text-5xl font-black text-slate-950 lg:text-8xl mb-8 leading-[1.05] [animation-delay:100ms]">
                            Voice of Our <span className="text-emerald-800 italic">Partners</span>
                        </h2>
                    </div>

                    <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className="magnetic-reveal glass-card flex flex-col justify-between rounded-[3rem] p-12 transition-all duration-700 hover:-translate-y-4 hover:shadow-[0_80px_120px_-20px_rgba(0,0,0,0.08)]"
                                style={{ animationDelay: `${200 + i * 150}ms` }}
                            >
                                <div>
                                    <div className="mb-10 flex items-center justify-between">
                                        <div className="flex gap-1.5">
                                            {[...Array(5)].map((_, i) => (
                                                <svg key={i} className="h-4 w-4 text-emerald-600 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                            ))}
                                        </div>
                                        <span className="font-serif text-6xl text-emerald-900/10 h-10 leading-none">"</span>
                                    </div>
                                    <p className="mb-12 font-serif text-2xl font-black italic leading-relaxed text-slate-900 tracking-tight">
                                        "{t(`testimonials.quote${i}`)}"
                                    </p>
                                </div>
                                <div className="flex items-center gap-5">
                                    <div className="h-16 w-16 rounded-3xl bg-emerald-950 flex items-center justify-center font-bold text-emerald-400 transform rotate-6 shadow-2xl">
                                        {t(`testimonials.author${i}`)[0]}
                                    </div>
                                    <div>
                                        <p className="font-black text-slate-950 uppercase tracking-widest text-xs border-b border-emerald-900/10 pb-1 mb-1">{t(`testimonials.author${i}`)}</p>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-emerald-800 opacity-60">{t(`testimonials.role${i}`)}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
