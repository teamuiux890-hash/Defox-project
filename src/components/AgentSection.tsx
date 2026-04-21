"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, ArrowRight, Users, User } from "lucide-react";

const AgentSection = () => {
    const agents = [
        {
            name: "Saeed Bin Ahmed",
            role: "Senior Investment Advisor",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800",
            stats: "250+ Successful Deals"
        },
        {
            name: "Sarah Al-Mansoori",
            role: "Luxury Property Specialist",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
            stats: "$1.2B Managed Portfolio"
        },
        {
            name: "Michael Chen",
            role: "Commercial Strategy Head",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=800",
            stats: "15+ Years UAE Market"
        }
    ];

    return (
        <section id="agents" className="py-32 bg-slate-50">
            <div className="section-container">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4 block">Our Team</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Discuss Your Strategy <br />With Our <span className="text-accent italic">Senior Consultants</span></h2>
                    <p className="text-slate-500">Our advisors don't just find houses; they engineer high-yield investment portfolios tailored to your financial objectives.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {agents.map((agent, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] mb-8 shadow-2xl">
                                <img src={agent.image} alt={agent.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                                    <div className="flex gap-3">
                                        <a href="#" className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-accent transition-colors">
                                            <Users size={18} />
                                        </a>
                                        <a href="#" className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-accent transition-colors">
                                            <Mail size={18} />
                                        </a>
                                    </div>
                                    <a href="#contact" className="px-6 py-2 rounded-xl bg-white text-primary text-xs font-bold hover:bg-accent hover:text-white transition-colors">
                                        Schedule Talk
                                    </a>
                                </div>
                            </div>

                            <div className="text-center px-4">
                                <h4 className="text-2xl font-bold text-primary group-hover:text-accent transition-colors mb-1">{agent.name}</h4>
                                <p className="text-sm text-slate-500 font-bold uppercase tracking-widest mb-4">{agent.role}</p>
                                <div className="inline-block px-4 py-1.5 rounded-full bg-white border border-slate-100 text-primary text-[10px] font-bold uppercase tracking-wider luxury-shadow">
                                    {agent.stats}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AgentSection;
