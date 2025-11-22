import { useState } from "react";
import { Globe, Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";

const LanguageSwitcher = () => {
    const { i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);

    const languages = [
        { code: "fr", name: "Français", flag: "🇫🇷" },
        { code: "en", name: "English", flag: "🇬🇧" },
        { code: "ar", name: "العربية", flag: "🇹🇳" },
    ];

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
        setIsOpen(false);
        // Handle RTL for Arabic
        document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
        document.documentElement.lang = lng;
    };

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-full hover:bg-[color:var(--secondary)]/10 transition-colors text-[color:var(--muted)] hover:text-[color:var(--foreground)]"
                aria-label="Change language"
            >
                <Globe size={20} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-2 w-48 bg-[color:var(--background)] rounded-xl shadow-xl border border-[color:var(--border)] overflow-hidden z-50"
                    >
                        <div className="py-1">
                            {languages.map((lang) => (
                                <button
                                    key={lang.code}
                                    onClick={() => changeLanguage(lang.code)}
                                    className={`w-full px-4 py-2 text-left flex items-center justify-between hover:bg-[color:var(--secondary)]/10 transition-colors ${i18n.language === lang.code ? "text-[color:var(--primary)] font-medium" : "text-[color:var(--foreground)]"
                                        }`}
                                >
                                    <span className="flex items-center gap-2">
                                        <span className="text-lg">{lang.flag}</span>
                                        <span>{lang.name}</span>
                                    </span>
                                    {i18n.language === lang.code && <Check size={16} />}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default LanguageSwitcher;
