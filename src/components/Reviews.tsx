"use client";

import React from "react";

export default function Reviews() {
    const reviews = [
        {
            name: "John Andersons",
            role: "Private Investor, UK",
            text: "EstateHorizon secured an off-market penthouse that exceeded our portfolio expectations. The execution was flawless.",
            rating: 5
        },
        {
            name: "Fatima Al-Rashid",
            role: "Family Office Director",
            text: "Their market intelligence is unparalleled. Not just agents, but true strategic partners in Gulf real estate.",
            rating: 5
        },
        {
            name: "Wei Chen",
            role: "Global Wealth Manager",
            text: "The institutional-grade analysis provided by Saeed's team made our acquisition seamless and highly profitable.",
            rating: 5
        },
        {
            name: "Marcus Sterling",
            role: "Real Estate Developer",
            text: "A truly elite network. They connect the right capital with the right assets faster than any traditional brokerage.",
            rating: 5
        },
        {
            name: "Elena Rostova",
            role: "High Net Worth Individual",
            text: "The concierge and property management services ensure my investments in Dubai are entirely passive and secure.",
            rating: 5
        }
    ];

    return (
        <section id="reviews" className="py-32 bg-primary text-white overflow-hidden relative border-t border-primary">
            {/* Background elements */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>

            <div className="relative z-10 w-full">
                <div className="text-center max-w-3xl mx-auto mb-20 px-6">
                    <span className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-4 block">Testimonials</span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Global <span className="text-white/40">Reputation</span></h2>
                    <p className="text-white/50 font-medium">Trusted by the world's most discerning investors and family offices.</p>
                </div>

                {/* Horizontal Scroll Effect (Marquee) */}
                <div className="relative w-full overflow-hidden flex items-center masked-overflow-x pb-8">
                    <div className="flex gap-8 animate-marquee-horizontal hover:pause whitespace-nowrap min-w-full">
                        {/* Duplicate the array to create seamless loop */}
                        {[...reviews, ...reviews, ...reviews].map((review, index) => (
                            <div
                                key={index}
                                className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2rem] hover:bg-white/10 transition-colors w-[400px] flex-shrink-0 flex flex-col whitespace-normal"
                            >
                                <div className="flex text-accent mb-4">
                                    {[...Array(review.rating)].map((_, i) => (
                                        <span key={i} className="text-lg">★</span>
                                    ))}
                                </div>
                                <p className="text-lg leading-relaxed text-white/90 mb-8 italic flex-grow">"{review.text}"</p>
                                <div className="flex items-center gap-4 border-t border-white/10 pt-6 mt-auto">
                                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-accent font-bold text-xl flex-shrink-0">
                                        {review.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white tracking-widest uppercase text-xs mb-1">{review.name}</h4>
                                        <p className="text-[10px] text-white/40 uppercase tracking-[0.2em]">{review.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
                .masked-overflow-x {
                    -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                    mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                }
                .animate-marquee-horizontal {
                    animation: marquee-horizontal 50s linear infinite;
                }
                .animate-marquee-horizontal:hover {
                    animation-play-state: paused;
                }
                @keyframes marquee-horizontal {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-33.33%); }
                }
            `}</style>
        </section>
    );
}
