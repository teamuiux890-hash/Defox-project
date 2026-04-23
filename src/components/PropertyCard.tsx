"use client";

import React from "react";
import { motion } from "framer-motion";
import { BedDouble, Bath, Move, ArrowRight, Heart } from "lucide-react";

interface PropertyCardProps {
    title: string;
    price: string;
    location: string;
    beds: number;
    baths: number;
    sqft: string;
    image: string;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ title, price, location, beds, baths, sqft, image }) => {
    return (
        <motion.div
            whileHover={{ y: -8 }}
            className="bg-white rounded-[2rem] overflow-hidden luxury-shadow border border-slate-100 group"
        >
            <div className="relative h-64 overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                    <span className="px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-primary text-[9px] font-bold uppercase tracking-widest shadow-sm">
                        Signature Edition
                    </span>
                </div>
                <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-primary hover:text-red-500 transition-colors shadow-sm">
                    <Heart size={18} />
                </button>
            </div>

            <div className="p-8">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">{title}</h3>
                </div>
                <p className="text-sm text-slate-400 mb-6 flex items-center gap-2 font-medium">
                    <MapPin size={14} className="text-accent" /> {location}
                </p>

                <div className="grid grid-cols-3 gap-4 py-6 border-y border-slate-50 mb-6">
                    <div className="flex items-center gap-2">
                        <BedDouble size={16} className="text-accent" />
                        <span className="text-xs font-bold text-primary">{beds} Beds</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Bath size={16} className="text-accent" />
                        <span className="text-xs font-bold text-primary">{baths} Baths</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Move size={16} className="text-accent" />
                        <span className="text-xs font-bold text-primary">{sqft}</span>
                    </div>
                </div>

                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Price</p>
                        <p className="text-2xl font-bold text-primary">{price}</p>
                    </div>
                    <button className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-all">
                        <ArrowRight size={20} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

// Mock Helper for MapPin (not imported in props)
const MapPin = ({ size, className }: { size: number; className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
        <circle cx="12" cy="10" r="3"></circle>
    </svg>
);

export default PropertyCard;
