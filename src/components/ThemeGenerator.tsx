import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, X, Check } from 'lucide-react';
import { useTheme, Theme } from '../context/ThemeContext';

const themes: { id: Theme; name: string; color: string }[] = [
    { id: 'dark', name: 'Dark', color: '#0f172a' },
    { id: 'light', name: 'Light', color: '#ffffff' },
    { id: 'cyberpunk', name: 'Cyberpunk', color: '#000000' },
    { id: 'terminal', name: 'Terminal', color: '#0c0c0c' },
    { id: 'pastel', name: 'Pastel', color: '#fdf2f8' },
];

const ThemeGenerator = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { theme, setTheme } = useTheme();

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="absolute bottom-16 right-0 bg-[color:var(--background)] border border-[color:var(--border)] p-4 rounded-xl shadow-2xl min-w-[200px]"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-[color:var(--foreground)]">Select Theme</h3>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-[color:var(--muted)] hover:text-[color:var(--primary)]"
                            >
                                <X size={18} />
                            </button>
                        </div>
                        <div className="space-y-2">
                            {themes.map((t) => (
                                <button
                                    key={t.id}
                                    onClick={() => setTheme(t.id)}
                                    className={`w-full flex items-center justify-between p-2 rounded-lg transition-colors ${theme === t.id
                                            ? 'bg-[color:var(--primary)] text-white'
                                            : 'hover:bg-[color:var(--secondary)]/10 text-[color:var(--foreground)]'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="w-4 h-4 rounded-full border border-gray-500"
                                            style={{ backgroundColor: t.color }}
                                        ></div>
                                        <span className="text-sm">{t.name}</span>
                                    </div>
                                    {theme === t.id && <Check size={14} />}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="p-4 bg-[color:var(--primary)] text-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
            >
                <Palette size={24} />
            </motion.button>
        </div>
    );
};

export default ThemeGenerator;
