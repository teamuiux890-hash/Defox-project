"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { MapPin, Home, Bath, BedDouble, Move, DollarSign, Phone, Mail, ChevronLeft, ShieldCheck, TrendingUp } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const PropertyDetail = () => {
    const { id } = useParams();
    const router = useRouter();
    const { t } = useLanguage();

    // In a real app, fetch this from Supabase
    const property = {
        title: "The Glass Pavilion",
        price: "$2,500,000",
        location: "Palm Jumeirah, Dubai",
        beds: 4,
        baths: 3.5,
        sqft: "3,200 sqft",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2000",
        description: "A masterpiece of modern architecture located in the most prestigious area of Dubai. This glass-walled pavilion offers panoramic views of the Arabian Gulf, featuring bespoke Italian finishes and a private infinity pool.",
        features: ["Infinity Pool", "Private Beach Access", "Smart Home System", "Wine Cellar", "24/7 Concierge"],
        agent: {
            name: "Saeed Bin Ahmed",
            role: "Senior Consultant",
            phone: "+971 4 000 0000",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
        }
    };

    return (
        <main className="bg-white min-h-screen pb-20">
            <Navbar />

            {/* Hero Gallery */}
            <div className="relative h-[60vh] overflow-hidden">
                <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40"></div>

                {/* Clean Back Button */}
                <div className="absolute top-32 left-8 md:left-24 z-20">
                    <button
                        onClick={() => router.push("/#properties")}
                        className="group flex items-center gap-3 px-6 py-3.5 rounded-full bg-white text-primary hover:bg-slate-50 transition-all font-bold text-xs uppercase tracking-[0.2em] shadow-2xl"
                    >
                        <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:-translate-x-1 transition-transform">
                            <ChevronLeft size={16} />
                        </span>
                        Back to Listings
                    </button>
                </div>

                <div className="absolute bottom-12 left-8 md:left-24 z-20 text-white">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-primary font-bold text-[10px] uppercase tracking-widest mb-4 shadow-xl">
                        Institutional Grade
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">{property.title}</h1>
                    <div className="flex items-center gap-6 text-white/90 font-medium">
                        <span className="flex items-center gap-2"><MapPin size={18} className="text-accent" /> {property.location}</span>
                    </div>
                </div>
            </div>

            <div className="section-container mt-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    {/* Details Content */}
                    <div className="lg:col-span-2">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100 mb-16">
                            <div className="text-center md:text-left">
                                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-2">Beds</p>
                                <div className="flex items-center justify-center md:justify-start gap-3">
                                    <BedDouble className="text-accent" size={24} />
                                    <span className="text-2xl font-bold text-primary">{property.beds}</span>
                                </div>
                            </div>
                            <div className="text-center md:text-left">
                                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-2">Baths</p>
                                <div className="flex items-center justify-center md:justify-start gap-3">
                                    <Bath className="text-accent" size={24} />
                                    <span className="text-2xl font-bold text-primary">{property.baths}</span>
                                </div>
                            </div>
                            <div className="text-center md:text-left">
                                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-2">Area</p>
                                <div className="flex items-center justify-center md:justify-start gap-3">
                                    <Move className="text-accent" size={24} />
                                    <span className="text-2xl font-bold text-primary">{property.sqft}</span>
                                </div>
                            </div>
                            <div className="text-center md:text-left">
                                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-2">Type</p>
                                <div className="flex items-center justify-center md:justify-start gap-3">
                                    <Home className="text-accent" size={24} />
                                    <span className="text-2xl font-bold text-primary">Villa</span>
                                </div>
                            </div>
                        </div>

                        <div className="mb-16">
                            <h3 className="text-3xl font-bold text-primary mb-8">Investment Narrative</h3>
                            <p className="text-lg text-slate-600 leading-relaxed mb-10">
                                {property.description}
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                {property.features.map(f => (
                                    <div key={f} className="flex items-center gap-3 text-sm font-bold text-primary group">
                                        <ShieldCheck className="text-accent opacity-50 group-hover:opacity-100 transition-opacity" size={20} />
                                        {f}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Performance */}
                        <div className="p-12 rounded-[2.5rem] bg-primary text-white overflow-hidden relative">
                            <div className="absolute top-0 right-0 p-8 opacity-10"><TrendingUp size={120} /></div>
                            <h4 className="text-2xl font-bold mb-8 relative z-10">Historical Performance</h4>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 relative z-10">
                                <div>
                                    <p className="text-[10px] uppercase font-bold text-white/40 tracking-widest mb-2">Annual Yield</p>
                                    <p className="text-3xl font-bold text-accent">8.4%</p>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-bold text-white/40 tracking-widest mb-2">Avg. Appreciation</p>
                                    <p className="text-3xl font-bold text-white">12.2%</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Agent CTA */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-32 space-y-8">
                            <div className="p-8 bg-white border border-slate-100 rounded-[2.5rem] luxury-shadow">
                                <div className="mb-8">
                                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-2">Investment Price</p>
                                    <p className="text-4xl font-bold text-primary">{property.price}</p>
                                </div>

                                <div className="space-y-4 mb-8">
                                    <button className="w-full py-5 rounded-2xl bg-indigo-600 text-white font-bold text-sm uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100">
                                        Acquire Perspective
                                    </button>
                                    <button className="w-full py-5 rounded-2xl bg-white border border-slate-100 text-primary font-bold text-sm uppercase tracking-widest hover:bg-slate-50 transition-all">
                                        Download Documents
                                    </button>
                                </div>

                                <div className="pt-8 border-t border-slate-50">
                                    <div className="flex items-center gap-4 mb-8">
                                        <img src={property.agent.image} className="w-14 h-14 rounded-2xl object-cover" />
                                        <div>
                                            <p className="text-sm font-bold text-primary">{property.agent.name}</p>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{property.agent.role}</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <button className="flex flex-col items-center gap-2 p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-all">
                                            <Phone size={18} className="text-accent" />
                                            <span className="text-[10px] font-bold uppercase tracking-widest">Call</span>
                                        </button>
                                        <button className="flex flex-col items-center gap-2 p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-all">
                                            <Mail size={18} className="text-accent" />
                                            <span className="text-[10px] font-bold uppercase tracking-widest">Email</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default PropertyDetail;
