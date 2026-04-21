"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CorporateServices from "@/components/CorporateServices";
import ROIPredictor from "@/components/ROIPredictor";
import AgentSection from "@/components/AgentSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Contact from "@/components/Contact";
import ChatBot from "@/components/ChatBot";
import FAQs from "@/components/FAQs";
import Reviews from "@/components/Reviews";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Globe, Users, Link as LinkIcon, CheckCircle2 } from "lucide-react";

export default function Home() {
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get("success") === "true") {
        setShowSuccessToast(true);
        // Clean up URL
        window.history.replaceState(null, "", window.location.pathname);
        setTimeout(() => setShowSuccessToast(false), 5000);
      }
    }
  }, []);

  const [searchFilters, setSearchFilters] = useState({
    location: "All Locations",
    type: "Property Type",
    price: "No Limit"
  });

  const allProperties = [
    {
      id: 1,
      title: "The Glass Pavilion",
      price: "$2,500,000",
      location: "Palm Jumeirah, Dubai",
      beds: 4,
      baths: 3,
      sqft: "3,200 sqft",
      type: "Villa",
      image: "/images/prop1.png",
    },
    {
      id: 2,
      title: "Sky Loft Penthouse",
      price: "$1,850,000",
      location: "Dubai Marina, UAE",
      beds: 3,
      baths: 2,
      sqft: "2,400 sqft",
      type: "Penthouse",
      image: "/images/prop2.png",
    },
    {
      id: 3,
      title: "The Minimalist Estate",
      price: "$4,200,000",
      location: "Emirates Hills, Dubai",
      beds: 6,
      baths: 5,
      sqft: "7,500 sqft",
      type: "Villa",
      image: "/images/prop3.png",
    }
  ];

  const filteredProperties = allProperties.filter(p => {
    const locMatch = searchFilters.location === "All Locations" || p.location.toLowerCase().includes(searchFilters.location.toLowerCase());
    const typeMatch = searchFilters.type === "Property Type" || p.type.toLowerCase() === searchFilters.type.toLowerCase();

    let priceMatch = true;
    if (searchFilters.price !== "No Limit") {
      const numPrice = parseInt(p.price.replace(/[^0-9]/g, ''));
      if (searchFilters.price === "$500k - $1M") priceMatch = numPrice >= 500000 && numPrice <= 1000000;
      if (searchFilters.price === "$1M - $3M") priceMatch = numPrice >= 1000000 && numPrice <= 3000000;
      if (searchFilters.price === "$3M - $5M") priceMatch = numPrice >= 3000000 && numPrice <= 5000000;
      if (searchFilters.price === "$5M+") priceMatch = numPrice > 5000000;
    }

    return locMatch && typeMatch && priceMatch;
  });

  return (
    <main className="bg-white">
      <AnimatePresence>
        {showSuccessToast && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] bg-white border border-slate-100 px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 font-bold text-sm"
          >
            <CheckCircle2 className="text-accent" size={20} />
            <span className="text-primary">Authentication Successful. Welcome cleanly.</span>
          </motion.div>
        )}
      </AnimatePresence>
      <Navbar />
      <Hero onSearch={setSearchFilters} />

      <section id="properties" className="py-32 bg-slate-50/50">
        <div className="section-container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <span className="text-accent font-bold text-[10px] uppercase tracking-[0.4em] mb-4 block">Curated Listings</span>
              <h2 className="text-4xl md:text-5xl font-bold text-primary">Signature Properties</h2>
            </div>
            <button className="px-8 py-3 bg-white border border-slate-200 text-xs font-bold uppercase tracking-widest text-primary hover:border-primary transition-all rounded-full shadow-sm">
              View Global Portfolio
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.length > 0 ? filteredProperties.map((prop, index) => (
              <div
                key={prop.id}
                className="group cursor-pointer bg-white rounded-3xl p-4 shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 flex flex-col"
                onClick={() => window.location.href = `/properties/${prop.id}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-6">
                  <img
                    src={prop.image}
                    alt={prop.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-4 py-1.5 bg-white/95 backdrop-blur-md rounded-full text-[9px] font-bold text-primary uppercase tracking-widest shadow-sm">
                      {prop.type}
                    </span>
                  </div>
                </div>
                <div className="px-2 flex-grow flex flex-col">
                  <p className="text-2xl font-bold text-primary mb-1">{prop.price}</p>
                  <h3 className="text-lg font-bold text-slate-700 mb-2 group-hover:text-accent transition-colors">{prop.title}</h3>
                  <p className="text-slate-400 font-medium flex items-center gap-2 text-sm mb-6 mt-1">
                    <Globe size={14} className="text-slate-300" /> {prop.location}
                  </p>
                  <div className="mt-auto flex items-center justify-between border-t border-slate-50 pt-5">
                    <div className="flex gap-6">
                      <span className="flex items-center gap-2 text-sm text-slate-500 font-medium"><span className="font-bold text-primary">{prop.beds}</span> Beds</span>
                      <span className="flex items-center gap-2 text-sm text-slate-500 font-medium"><span className="font-bold text-primary">{prop.baths}</span> Baths</span>
                    </div>
                    <span className="text-sm text-slate-500 font-medium">{prop.sqft}</span>
                  </div>
                </div>
              </div>
            )) : (
              <div className="col-span-full py-32 text-center bg-white rounded-3xl border border-slate-100 shadow-sm">
                <p className="text-xl font-medium text-slate-400 italic mb-4">No properties match your exact criteria.</p>
                <button
                  onClick={() => setSearchFilters({ location: "All Locations", type: "Property Type", price: "No Limit" })}
                  className="text-accent font-bold hover:underline"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <CorporateServices />
      <ROIPredictor />
      <AgentSection />
      <WhyChooseUs />
      <Reviews />
      <FAQs />
      <Contact />

      {/* Footer */}
      <footer className="bg-primary pt-32 pb-12 text-white/50">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24">
            <div className="col-span-1 md:col-span-2">
              <span className="text-2xl font-bold text-white tracking-tight mb-8 block">
                Estate<span className="text-accent">Horizon</span>.
              </span>
              <p className="text-white/30 max-w-sm mb-12 leading-relaxed font-medium">
                Connecting you with the most exclusive properties worldwide. We don't just sell houses; we help you find your legacy.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-xl bg-white/5 hover:bg-accent hover:text-primary flex items-center justify-center transition-all"><Globe size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-xl bg-white/5 hover:bg-accent hover:text-primary flex items-center justify-center transition-all"><Users size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-xl bg-white/5 hover:bg-accent hover:text-primary flex items-center justify-center transition-all"><LinkIcon size={18} /></a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold text-[10px] uppercase tracking-[0.3em] mb-8">Navigation</h4>
              <ul className="space-y-4">
                <li><a href="#properties" className="text-xs font-bold hover:text-white transition-colors">Properties</a></li>
                <li><a href="#investment" className="text-xs font-bold hover:text-white transition-colors">Investment Analysis</a></li>
                <li><a href="#agents" className="text-xs font-bold hover:text-white transition-colors">Senior Consultants</a></li>
                <li><a href="#contact" className="text-xs font-bold hover:text-white transition-colors">Contact Corporate</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold text-[10px] uppercase tracking-[0.3em] mb-8">Corporate</h4>
              <ul className="space-y-4">
                <li className="text-xs font-bold hover:text-white transition-colors">Dubai, UAE</li>
                <li className="text-xs font-bold hover:text-white transition-colors">London, UK</li>
                <li className="text-xs font-bold hover:text-white transition-colors">New York, USA</li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/20">© 2024 EstateHorizon Global Operations</p>
            <div className="flex gap-12 text-[10px] font-bold uppercase tracking-widest text-white/20">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>

      <ChatBot />
    </main>
  );
}
