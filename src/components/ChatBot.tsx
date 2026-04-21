"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, User, Bot } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GoogleGenerativeAI } from "@google/generative-ai";

const ChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: "assistant", content: "Welcome to EstateHorizon. I'm your senior investment advisor. How may I assist you with Gulf real estate today?" },
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = async () => {
        if (!input.trim() || isTyping) return;

        if (!apiKey) {
            setMessages((prev) => [...prev, { role: "user", content: input }, { role: "assistant", content: "API key not configured. Please set NEXT_PUBLIC_GEMINI_API_KEY." }]);
            setInput("");
            return;
        }

        const userMessage = { role: "user", content: input };
        setMessages((prev) => [...prev, userMessage]);
        const currentInput = input;
        setInput("");
        setIsTyping(true);

        try {
            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

            const prompt = `You are a professional Real Estate Investment Advisor for EstateHorizon, a luxury Gulf agency. 
Your tone is authoritative and professional. Help with property investment, ROI, and Gulf market trends.
Keep responses concise (2-3 sentences max). User says: ${currentInput}`;

            const result = await model.generateContent(prompt);
            const text = result.response.text();
            setMessages((prev) => [...prev, { role: "assistant", content: text }]);
        } catch (error: any) {
            console.error("ChatBot Error:", error);
            setMessages((prev) => [...prev, { role: "assistant", content: `Service temporarily unavailable. Error: ${error?.message || "Unknown"}` }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <>
            {!isOpen && (
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-8 right-8 z-[100] w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-2xl transition-all border border-white/10"
                >
                    <MessageSquare size={24} />
                </motion.button>
            )}

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 40, scale: 0.95 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="fixed bottom-8 right-8 z-[100] w-[380px] max-w-[calc(100vw-2rem)] h-[520px] bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-primary px-6 py-5 text-white flex items-center justify-between flex-shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
                                    <Bot size={18} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm">Senior Advisor</h3>
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                                        <span className="text-[9px] uppercase font-bold text-white/30 tracking-widest">Online</span>
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
                                <X size={18} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/50">
                            {messages.map((msg, i) => (
                                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                                    <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-[13px] leading-relaxed ${msg.role === "user"
                                            ? "bg-primary text-white rounded-br-md"
                                            : "bg-white text-slate-700 rounded-bl-md shadow-sm border border-slate-100"
                                        }`}>
                                        {msg.content}
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-md shadow-sm border border-slate-100 flex gap-1.5">
                                        <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></span>
                                        <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:150ms]"></span>
                                        <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:300ms]"></span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input */}
                        <div className="px-5 py-4 bg-white border-t border-slate-50 flex-shrink-0">
                            <div className="flex items-center gap-2 bg-slate-50 rounded-2xl px-4 py-2">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                                    placeholder="Ask about ROI, market trends..."
                                    className="flex-1 bg-transparent outline-none text-sm font-medium text-primary placeholder:text-slate-300 py-2"
                                />
                                <button
                                    onClick={handleSendMessage}
                                    disabled={isTyping || !input.trim()}
                                    className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-all disabled:opacity-40 flex-shrink-0"
                                >
                                    <Send size={14} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default ChatBot;
