"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Clock, Users, Zap, CheckCircle2 } from "lucide-react";

const WhyChooseUs = () => {
    const reasons = [
        {
            icon: <Shield size={32} className="text-[#4F46E5]" />,
            title: "Wide Ranging Properties",
            desc: "From cozy condos to luxury villas, we have something for every lifestyle and budget."
        },
        {
            icon: <Users size={32} className="text-[#4F46E5]" />,
            title: "Trusted Agents",
            desc: "Our team of professionals is dedicated to finding you the best deal in the market."
        },
        {
            icon: <Clock size={32} className="text-[#4F46E5]" />,
            title: "Transparent Process",
            desc: "No hidden fees or surprises. We guide you through every step of the acquisition."
        }
    ];

    return (
        <section className="py-32 bg-white overflow-hidden">
            <div className="section-container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        {/* Styled Image - Inspired by Image 1 */}
                        <div className="relative rounded-[3rem] overflow-hidden aspect-square shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200"
                                alt="Luxury Interior"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-8 left-8 right-8 p-8 bg-white/90 backdrop-blur-xl rounded-3xl luxury-shadow border border-white/20">
                                <div className="flex gap-1 mb-4 text-accent">
                                    {[1, 2, 3, 4, 5].map(i => <motion.span key={i}>★</motion.span>)}
                                </div>
                                <p className="text-primary font-bold text-lg italic mb-2">"Best agency we've ever worked with."</p>
                                <p className="text-slate-500 text-sm">— The Andersons</p>
                            </div>
                        </div>
                        {/* Decorative blobs */}
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent/10 blur-[80px] rounded-full -z-10"></div>
                    </motion.div>

                    <div>
                        <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4 block">Excellence</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-12 leading-tight">
                            Why Choose <br /><span className="text-accent italic">EstateHorizon?</span>
                        </h2>

                        <div className="space-y-12">
                            {reasons.map((reason, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex gap-8 group"
                                >
                                    <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center transition-all group-hover:bg-primary group-hover:text-white">
                                        {reason.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-primary mb-2">{reason.title}</h4>
                                        <p className="text-slate-500 leading-relaxed max-w-md">{reason.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
