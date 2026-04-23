"use client";

import React from "react";
import { motion } from "framer-motion";
import { Landmark, Building2, Key, BarChart3, Briefcase, ShieldCheck } from "lucide-react";

const CorporateServices = () => {
    const services = [
        {
            icon: <Building2 size={28} />,
            title: "Property Management",
            desc: "Full-cycle management including tenant acquisition, maintenance, and legal compliance for high-net-worth portfolios."
        },
        {
            icon: <BarChart3 size={28} />,
            title: "Investment Strategy",
            desc: "Data-driven advisory on capital appreciation and yield optimization across primary Gulf real estate markets."
        },
        {
            icon: <Key size={28} />,
            title: "Residency Support",
            desc: "Comprehensive assistance with Golden Visa applications and legal setup for property owners and their families."
        },
        {
            icon: <Landmark size={28} />,
            title: "Project Financing",
            desc: "Structured mortgage solutions and institutional financing for large-scale acquisitions and development projects."
        }
    ];

    return (
        <section className="py-32 bg-white overflow-hidden border-t border-slate-50">
            <div className="section-container">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div className="max-w-2xl">
                        <span className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-6 block">Services</span>
                        <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight text-primary">
                            Institutional Grade <br /><span className="text-slate-400">Real Estate Solutions</span>
                        </h2>
                    </div>
                    <p className="text-slate-500 text-lg max-w-sm mb-2 leading-relaxed font-medium">
                        Bridging the gap between ambitious investors and the Gulf's most prestigious developments.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 group"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-white border border-slate-100 text-accent flex items-center justify-center mb-8 transition-transform group-hover:scale-110 shadow-sm group-hover:bg-primary group-hover:text-white group-hover:border-primary">
                                {service.icon}
                            </div>
                            <h4 className="text-xl font-bold mb-4 text-primary group-hover:text-accent transition-colors">{service.title}</h4>
                            <p className="text-slate-500 text-sm leading-relaxed group-hover:text-slate-600 transition-colors">{service.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CorporateServices;
