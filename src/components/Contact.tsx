"use client";

import React from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Contact() {
    const { t } = useLanguage();

    return (
        <section id="contact" className="py-32 bg-white border-t border-slate-50 relative overflow-hidden">
            {/* Background Map Graphic or minimal mesh */}
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
                <svg viewBox="0 0 100 100" className="w-full h-full fill-current text-primary" preserveAspectRatio="none">
                    <path d="M0 100 C 20 0 50 0 100 100 Z"></path>
                </svg>
            </div>

            <div className="section-container relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-6 block">Concierge</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8 leading-tight">
                            Connect With Our <br /><span className="text-slate-400">Senior Partners</span>
                        </h2>
                        <p className="text-slate-500 text-lg mb-12 max-w-md leading-relaxed font-medium">
                            Whether you're acquiring a flagship penthouse or structuring a commercial portfolio, our board-level advisors provide absolute discretion.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-primary shadow-sm hover:scale-105 transition-transform">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">Direct Line</p>
                                    <p className="text-xl font-bold text-primary">+971 4 000 0000</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-primary shadow-sm hover:scale-105 transition-transform">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">Corporate Email</p>
                                    <p className="text-xl font-bold text-primary">partners@estatehorizon.com</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-primary shadow-sm hover:scale-105 transition-transform">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">Global Headquarters</p>
                                    <p className="text-xl font-bold text-primary">Boulevard Plaza, Downtown Dubai</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-slate-50 p-10 md:p-14 rounded-[3rem] border border-slate-100 shadow-xl relative">
                        <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent/10 rounded-full blur-3xl"></div>

                        <h3 className="text-2xl font-bold text-primary mb-8 relative z-10">Request Private Consultation</h3>
                        <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-1">Full Name</label>
                                    <input type="text" placeholder="John Doe" className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 focus:ring-1 focus:ring-accent outline-none font-medium transition-all text-sm shadow-sm" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-1">Phone Number</label>
                                    <input type="tel" placeholder="+971 50 000 0000" className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 focus:ring-1 focus:ring-accent outline-none font-medium transition-all text-sm shadow-sm" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-1">Email Address</label>
                                <input type="email" placeholder="john@company.com" className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 focus:ring-1 focus:ring-accent outline-none font-medium transition-all text-sm shadow-sm" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-1">Preferred Date</label>
                                    <input type="date" className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 focus:ring-1 focus:ring-accent outline-none font-medium transition-all text-sm shadow-sm" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-1">Preferred Time</label>
                                    <input type="time" className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 focus:ring-1 focus:ring-accent outline-none font-medium transition-all text-sm shadow-sm" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] ml-1">Investment Objectives</label>
                                <textarea rows={2} placeholder="Tell us about your portfolio goals..." className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 focus:ring-1 focus:ring-accent outline-none font-medium transition-all text-sm shadow-sm resize-none"></textarea>
                            </div>

                            <button type="submit" className="w-full px-8 py-5 rounded-2xl bg-primary text-white font-bold text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-primary/90 transition-all shadow-xl active:scale-95">
                                Send Inquiry <Send size={16} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
