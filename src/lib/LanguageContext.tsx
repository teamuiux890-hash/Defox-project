"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ar";

interface Translations {
    [key: string]: {
        en: string;
        ar: string;
    };
}

const translations: Translations = {
    hero_title: {
        en: "Find Your Place Of Future.",
        ar: "ابحث عن منزل المستقبل."
    },
    hero_subtitle: {
        en: "We have more than 5,000 homes waiting for you. Browse our exclusive listings.",
        ar: "لدينا أكثر من 5000 منزل في انتظارك. تصفح قوائمنا الحصرية."
    },
    search_location: {
        en: "Location",
        ar: "الموقع"
    },
    search_type: {
        en: "Property Type",
        ar: "نوع العقار"
    },
    search_price: {
        en: "Price Range",
        ar: "نطاق السعر"
    },
    search_btn: {
        en: "Search",
        ar: "بحث"
    },
    nav_properties: {
        en: "Properties",
        ar: "العقارات"
    },
    nav_agents: {
        en: "Agents",
        ar: "الوكلاء"
    },
    nav_investment: {
        en: "Investment",
        ar: "الاستثمار"
    },
    nav_contact: {
        en: "Contact",
        ar: "اتصل بنا"
    },
    sign_in: {
        en: "Sign In",
        ar: "تسجيل الدخول"
    },
    list_property: {
        en: "List Property",
        ar: "أدرج عقارك"
    }
};

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguage] = useState<Language>("en");

    useEffect(() => {
        const savedLang = localStorage.getItem("lang") as Language;
        if (savedLang) setLanguage(savedLang);
    }, []);

    useEffect(() => {
        document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
        document.documentElement.lang = language;
        localStorage.setItem("lang", language);
    }, [language]);

    const t = (key: string) => {
        return translations[key]?.[language] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) throw new Error("useLanguage must be used within LanguageProvider");
    return context;
};
