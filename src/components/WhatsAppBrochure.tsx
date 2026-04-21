"use client";

import React, { useState } from "react";
import { MessageCircle, FileText, CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const WhatsAppBrochure = () => {
    const [isGenerating, setIsGenerating] = useState(false);
    const [isDone, setIsDone] = useState(false);

    const handleBrochureRequest = () => {
        setIsGenerating(true);
        setTimeout(() => {
            setIsGenerating(false);
            setIsDone(true);

            const message = encodeURIComponent("Hello EstateHorizon. I am interested in your luxury property portfolios and current ROI reports. Please share the institutional investor guide.");
            const phone = "971000000000";
            window.open(`https://wa.me/${phone}?text=${message}`, "_blank");

            setTimeout(() => setIsDone(false), 3000);
        }, 1500);
    };

    return (
        <section id="contact" className="py-32 bg-slate-50">
            <div className="section-container">
                <div className="bg-primary rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl">
                    {/* Subtle World Map Background - Inspired by Image 3 */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none grayscale invert border-primary">
                        <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=2000" alt="Map" className="w-full h-full object-cover" />
                    </div>

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-6 block">Institutional Access</span>
                            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                                Download Our <br /><span className="text-accent italic">Luxury Portfolios</span>
                            </h2>
                            <p className="text-xl text-white/50 mb-12 max-w-lg leading-relaxed">
                                Receive curated property collections and exclusive off-market opportunities directly to your mobile device.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                                {[
                                    "Verified Floor Plans",
                                    "Institutional ROI Analysis",
                                    "Legal Framework Guides",
                                    "Quarterly Market Reports"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <CheckCircle2 size={18} className="text-accent" />
                                        <span className="text-sm font-bold text-white/80">{item}</span>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={handleBrochureRequest}
                                disabled={isGenerating}
                                className="group relative px-10 py-5 rounded-2xl bg-[#25D366] text-white font-bold flex items-center justify-center gap-4 transition-all hover:scale-105 active:scale-95 shadow-xl disabled:opacity-70"
                            >
                                {isGenerating ? (
                                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                                        <FileText size={22} />
                                    </motion.div>
                                ) : (
                                    <MessageCircle size={22} />
                                )}
                                {isGenerating ? "Preparing Documents..." : "Get PDF via WhatsApp"}
                                <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-3 group-hover:translate-x-0" />
                            </button>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="hidden lg:block relative"
                        >
                            <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl skew-y-[-2deg] border border-slate-100">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center text-accent font-bold">EH</div>
                                    <div>
                                        <p className="text-sm font-bold text-primary">EstateHorizon Advisor</p>
                                        <p className="text-[10px] uppercase font-bold text-slate-400">Corporate Strategy</p>
                                    </div>
                                </div>
                                <div className="bg-slate-50 p-6 rounded-2xl rounded-tl-none mb-4">
                                    <p className="text-sm text-primary leading-relaxed">
                                        Hello! I’ve curated a specialized portfolio for institutional investors in the Dubai Creek area. Would you like to receive the PDF report?
                                    </p>
                                </div>
                                <div className="bg-accent/10 border border-accent/20 p-6 rounded-2xl rounded-tr-none ml-12 text-right">
                                    <p className="text-sm text-accent font-bold">
                                        Yes, please send the ROI analysis.
                                    </p>
                                </div>
                            </div>
                            {/* Decorative Elements */}
                            <div className="absolute -z-10 -bottom-10 -right-10 w-40 h-40 bg-accent blur-[100px] opacity-20"></div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhatsAppBrochure;
