"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Home, DollarSign } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const Hero = ({ onSearch }: { onSearch: (filters: any) => void }) => {
    const { t: translate, language } = useLanguage();
    const [location, setLocation] = useState("All Locations");
    const [propertyType, setPropertyType] = useState("Property Type");
    const [priceRange, setPriceRange] = useState("No Limit");

    const locations = ["All Locations", "Dubai Marina", "Palm Jumeirah", "Business Bay", "Downtown Dubai", "Emirates Hills"];
    const types = ["Property Type", "Apartment", "Villa", "Penthouse", "Townhouse"];
    const prices = ["No Limit", "$500k - $1M", "$1M - $3M", "$3M - $5M", "$5M+"];

    const handleSearch = () => {
        onSearch({ location, type: propertyType, price: priceRange });
    };

    return (
        <div className="relative h-[92vh] min-h-[700px] flex items-center overflow-hidden bg-primary">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=2000"
                    alt="Elite Architecture"
                    className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/70 to-primary/30"></div>
            </div>

            <div className="section-container relative z-10 w-full">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight drop-shadow-sm">
                            {language === "ar" ? "ابحث عن منزل" : "Find Your Place"} <br />
                            <span className="text-accent">
                                {language === "ar" ? "المستقبل." : "Of Future."}
                            </span>
                        </h1>
                        <p className="text-lg text-white/40 mb-14 max-w-lg leading-relaxed">
                            {translate("hero_subtitle")}
                        </p>
                    </motion.div>

                    {/* Search Bar Refined */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-white/10 backdrop-blur-xl p-3 rounded-3xl border border-white/20 shadow-2xl flex flex-col md:flex-row items-stretch gap-3 max-w-4xl"
                    >
                        {/* Location */}
                        <div className="flex-1 bg-white rounded-2xl flex items-center px-4 py-3 relative">
                            <MapPin className="text-slate-400 absolute left-4" size={18} />
                            <div className="w-full pl-8">
                                <label className="text-[9px] uppercase font-bold text-slate-400 tracking-[0.1em] block mb-0.5">{translate("search_location")}</label>
                                <select
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    className="bg-transparent text-sm font-bold text-slate-800 outline-none appearance-none w-full cursor-pointer h-full"
                                >
                                    {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                                </select>
                            </div>
                        </div>

                        {/* Type */}
                        <div className="flex-1 bg-white rounded-2xl flex items-center px-4 py-3 relative">
                            <Home className="text-slate-400 absolute left-4" size={18} />
                            <div className="w-full pl-8">
                                <label className="text-[9px] uppercase font-bold text-slate-400 tracking-[0.1em] block mb-0.5">{translate("search_type")}</label>
                                <select
                                    value={propertyType}
                                    onChange={(e) => setPropertyType(e.target.value)}
                                    className="bg-transparent text-sm font-bold text-slate-800 outline-none appearance-none w-full cursor-pointer"
                                >
                                    {types.map(typ => <option key={typ} value={typ}>{typ}</option>)}
                                </select>
                            </div>
                        </div>

                        {/* Price */}
                        <div className="flex-1 bg-white rounded-2xl flex items-center px-4 py-3 relative">
                            <DollarSign className="text-slate-400 absolute left-4" size={18} />
                            <div className="w-full pl-8">
                                <label className="text-[9px] uppercase font-bold text-slate-400 tracking-[0.1em] block mb-0.5">{translate("search_price")}</label>
                                <select
                                    value={priceRange}
                                    onChange={(e) => setPriceRange(e.target.value)}
                                    className="bg-transparent text-sm font-bold text-slate-800 outline-none appearance-none w-full cursor-pointer"
                                >
                                    {prices.map(pr => <option key={pr} value={pr}>{pr}</option>)}
                                </select>
                            </div>
                        </div>

                        {/* Search Button */}
                        <button
                            onClick={handleSearch}
                            className="px-8 py-4 rounded-2xl bg-primary text-white font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-xl active:scale-95 text-sm uppercase tracking-widest"
                        >
                            <Search size={18} />
                            <span className="hidden sm:inline">{translate("search_btn")}</span>
                        </button>
                    </motion.div>

                    {/* Trust badges */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="flex items-center gap-10 mt-12 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40"
                    >
                        <span>5,000+ Properties</span>
                        <span className="w-1 h-1 rounded-full bg-accent/40"></span>
                        <span>12 Markets</span>
                        <span className="w-1 h-1 rounded-full bg-accent/40"></span>
                        <span>$4.2B+ Volume</span>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
