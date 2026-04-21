"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calculator, DollarSign, Percent, TrendingUp, ChevronRight } from "lucide-react";

const ROIPredictor = () => {
    const [price, setPrice] = useState(1200000);
    const [rent, setRent] = useState(90000);
    const [roi, setRoi] = useState(0);

    useEffect(() => {
        const calculatedRoi = (rent / price) * 100;
        setRoi(calculatedRoi);
    }, [price, rent]);

    return (
        <section id="investment" className="py-32 bg-white border-t border-slate-50">
            <div className="section-container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-xs font-bold uppercase tracking-[0.4em] text-accent mb-6 block">Intelligence</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8 leading-tight">
                            Predict Your <br /><span className="text-accent italic">Investment Yield</span>
                        </h2>
                        <p className="text-lg text-slate-500 leading-relaxed mb-12">
                            Our advanced ROI calculator provides precise estimates for Gulf real estate investments. Calculate annual returns, monthly rental income, and capital growth potential.
                        </p>

                        <div className="space-y-10 p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Property Price</label>
                                    <span className="text-primary font-bold text-lg">${price.toLocaleString()}</span>
                                </div>
                                <input
                                    type="range"
                                    min="200000"
                                    max="20000000"
                                    step="100000"
                                    value={price}
                                    onChange={(e) => setPrice(Number(e.target.value))}
                                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-accent"
                                />
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Annual Rent</label>
                                    <span className="text-primary font-bold text-lg">${rent.toLocaleString()}</span>
                                </div>
                                <input
                                    type="range"
                                    min="20000"
                                    max="2000000"
                                    step="10000"
                                    value={rent}
                                    onChange={(e) => setRent(Number(e.target.value))}
                                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-accent"
                                />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="bg-primary p-12 md:p-16 rounded-[3rem] text-center shadow-2xl relative z-10 overflow-hidden">
                            {/* Decorative Pattern */}
                            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                                <div className="absolute top-[-20%] right-[-20%] w-[60%] h-[60%] rounded-full bg-accent blur-[100px]"></div>
                            </div>

                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white/10 mb-8 backdrop-blur-md">
                                <Percent size={40} className="text-accent" />
                            </div>

                            <h3 className="text-7xl font-bold mb-4 text-white">{roi.toFixed(1)}%</h3>
                            <p className="text-white/50 font-bold uppercase tracking-[0.2em] mb-12 text-xs">Estimated Annual ROI</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                                <div className="text-left p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-2">Monthly Income</p>
                                    <p className="text-2xl font-bold text-white">${(rent / 12).toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                                </div>
                                <div className="text-left p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                                    <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-2">5-Year Return</p>
                                    <p className="text-2xl font-bold text-white">${(rent * 5).toLocaleString()}</p>
                                </div>
                            </div>

                            <button
                                onClick={() => window.location.href = '#contact'}
                                className="w-full py-5 rounded-2xl bg-white text-primary font-bold flex items-center justify-center gap-3 hover:bg-accent hover:text-white transition-all shadow-xl"
                            >
                                Get Investment Plan <ChevronRight size={20} />
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ROIPredictor;
