"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FAQs() {
    const [activeIndex, setActiveIndex] = useState<number | null>(0);

    const faqs = [
        {
            question: "How do I purchase exclusive property in Dubai?",
            answer: "The process begins with an in-depth consultation with our senior advisors. We identify your investment objectives, curate a selection of off-market and luxury properties, and handle all legal frameworks to ensure a seamless acquisition."
        },
        {
            question: "What are the typical ROI yields in the prime Gulf markets?",
            answer: "Institutional-grade real estate in prime locations typically yields between 6% and 10% annually, alongside consistent capital appreciation driven by economic diversification and global wealth migration."
        },
        {
            question: "Do you offer property management services post-purchase?",
            answer: "Yes, EstateHorizon provides an end-to-end luxury property management suite. From tenant acquisition and background checks to maintenance and bespoke concierge services, your asset is entirely passive."
        },
        {
            question: "Are non-residents eligible to buy property?",
            answer: "Absolutely. The UAE offers robust freehold ownership laws for foreign investors. Additionally, qualifying investments can secure long-term Golden Visas for you and your family."
        }
    ];

    const toggleFaq = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section id="faqs" className="py-32 bg-white border-t border-slate-50">
            <div className="section-container">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-4 block">Knowledge Base</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Frequently Asked <span className="text-slate-400">Questions</span></h2>
                    <p className="text-slate-500 font-medium">Clarity and transparency are the bedrocks of our institutional advisory services.</p>
                </div>

                <div className="max-w-4xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-slate-50/50"
                        >
                            <button
                                onClick={() => toggleFaq(index)}
                                className="w-full px-8 py-6 flex items-center justify-between text-left transition-colors"
                            >
                                <span className={`text-lg font-bold transition-colors ${activeIndex === index ? "text-accent" : "text-primary"}`}>
                                    {faq.question}
                                </span>
                                <span className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${activeIndex === index ? "bg-accent/10 text-accent" : "bg-white border border-slate-200 text-slate-400"}`}>
                                    {activeIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                </span>
                            </button>
                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-8 pb-8 pt-0 pr-24 text-slate-500 leading-relaxed font-medium">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
