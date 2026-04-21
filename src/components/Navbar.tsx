"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Globe, Phone, MapPin, ChevronDown, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const Navbar = () => {
    const { language, setLanguage, t } = useLanguage();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [user, setUser] = useState<any>(null);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        handleScroll(); // Call immediately to fix back-navigation bug
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        import("@/lib/supabase").then(({ createClient }) => {
            const supabase = createClient();
            supabase.auth.getSession().then(({ data }) => {
                setUser(data.session?.user || null);
            });
            const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
                setUser(session?.user || null);
            });
            return () => subscription.unsubscribe();
        });
    }, []);

    const navItems = [
        { name: t("nav_properties"), href: "#properties" },
        { name: t("nav_agents"), href: "#agents" },
        { name: t("nav_investment"), href: "#investment" },
        { name: t("nav_contact"), href: "#contact" },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500">
            <div className={`bg-primary py-2 px-4 transition-all duration-500 ${isScrolled ? "h-0 opacity-0 overflow-hidden" : "h-10 opacity-100"}`}>
                <div className="section-container flex justify-between items-center text-white/50 text-[10px] font-bold uppercase tracking-[0.3em]">
                    <div className="flex gap-8">
                        <span className="flex items-center gap-2"><MapPin size={12} /> Dubai, UAE</span>
                        <span className="flex items-center gap-2"><Phone size={12} /> +971 4 000 0000</span>
                    </div>
                    <div className="flex gap-6">
                        <button
                            onClick={() => setLanguage(language === "en" ? "ar" : "en")}
                            className="hover:text-accent transition-colors flex items-center gap-2"
                        >
                            <Globe size={12} /> {language === "en" ? "العربية" : "English"}
                        </button>
                        <a href="#" className="hover:text-accent transition-colors">Support</a>
                    </div>
                </div>
            </div>

            <nav
                className={`transition-all duration-500 ${isScrolled
                    ? "bg-white/95 backdrop-blur-md py-4 shadow-xl border-b border-slate-100"
                    : "bg-transparent py-8"
                    }`}
            >
                <div className="section-container">
                    <div className="flex justify-between items-center">
                        <a href="/" className="flex items-center">
                            <span className={`text-2xl font-bold tracking-tight font-heading ${isScrolled ? "text-primary" : "text-white"}`}>
                                Estate<span className="text-accent">Horizon</span>.
                            </span>
                        </a>

                        <div className="hidden lg:flex items-center space-x-12">
                            {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className={`text-xs font-bold uppercase tracking-[0.2em] transition-colors hover:text-accent ${isScrolled ? "text-primary/60" : "text-white/70"
                                        }`}
                                >
                                    {item.name}
                                </a>
                            ))}
                        </div>

                        <div className="hidden md:flex items-center space-x-8">
                            <button
                                onClick={() => setLanguage(language === "en" ? "ar" : "en")}
                                className={`flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${isScrolled ? "text-primary" : "text-white"}`}
                            >
                                <Globe size={14} />
                                {language === "ar" ? "English" : "Arabic"}
                            </button>

                            {user ? (
                                <div className="relative">
                                    <button
                                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                                        className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${isScrolled ? "border-primary text-primary hover:bg-slate-50" : "border-white/50 text-white hover:bg-white/10"}`}
                                    >
                                        <span className="font-bold">{user.email?.[0].toUpperCase() || "U"}</span>
                                    </button>
                                    <AnimatePresence>
                                        {isProfileOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 10 }}
                                                className="absolute right-0 mt-4 w-48 bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden py-2"
                                            >
                                                <div className="px-4 py-3 border-b border-slate-50 mb-2">
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Signed In As</p>
                                                    <p className="text-xs font-bold text-primary truncate">{user.email}</p>
                                                </div>
                                                <button
                                                    onClick={() => {
                                                        import("@/lib/supabase").then(({ createClient }) => {
                                                            createClient().auth.signOut().then(() => {
                                                                window.location.reload();
                                                            });
                                                        });
                                                    }}
                                                    className="w-full text-left px-4 py-2 text-sm font-bold text-red-500 hover:bg-red-50 transition-colors"
                                                >
                                                    Log Out
                                                </button>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ) : (
                                <>
                                    <a
                                        href="/login"
                                        className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${isScrolled ? "border-primary text-primary hover:bg-slate-50" : "border-white/50 text-white hover:bg-white/10"
                                            }`}
                                        title="Sign In"
                                    >
                                        <User size={18} />
                                    </a>
                                    <a
                                        href="/signup"
                                        className="px-8 py-3.5 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-primary/90 transition-all shadow-xl active:scale-95 whitespace-nowrap"
                                    >
                                        {t("list_property")}
                                    </a>
                                </>
                            )}
                        </div>

                        <div className="lg:hidden flex items-center">
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className={isScrolled ? "text-primary" : "text-white"}
                            >
                                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="absolute top-full left-0 right-0 bg-white border-b border-slate-200 py-10 px-8 lg:hidden shadow-2xl overflow-hidden"
                        >
                            <div className="flex flex-col space-y-8">
                                {navItems.map((item) => (
                                    <a key={item.name} href={item.href} className="text-2xl font-bold text-primary hover:text-accent">
                                        {item.name}
                                    </a>
                                ))}
                                <div className="pt-8 border-t border-slate-100 flex flex-col gap-6">
                                    <button onClick={() => setLanguage(language === "en" ? "ar" : "en")} className="text-left text-xl font-bold text-primary">
                                        {language === "ar" ? "Switch to English" : "اللغة العربية"}
                                    </button>

                                    {user ? (
                                        <>
                                            <div className="py-3 px-4 bg-slate-50 border border-slate-100 rounded-2xl">
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Signed In As</p>
                                                <p className="text-sm font-bold text-primary truncate">{user.email}</p>
                                            </div>
                                            <button
                                                onClick={() => {
                                                    import("@/lib/supabase").then(({ createClient }) => {
                                                        createClient().auth.signOut().then(() => {
                                                            window.location.reload();
                                                        });
                                                    });
                                                }}
                                                className="text-center py-5 bg-red-50 text-red-500 rounded-2xl font-bold border border-red-100 hover:bg-red-100 transition-colors"
                                            >
                                                Log Out
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <a href="/login" className="text-center py-5 text-primary font-bold border border-slate-200 rounded-2xl">
                                                {t("sign_in")}
                                            </a>
                                            <a href="/signup" className="text-center py-5 bg-primary text-white rounded-2xl font-bold shadow-xl">
                                                {t("list_property")}
                                            </a>
                                        </>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    );
};

export default Navbar;
