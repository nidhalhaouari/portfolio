import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";
import HackerText from "../components/HackerText";
import MagneticButton from "../components/MagneticButton";

const Hero = () => {
    const { t } = useTranslation();
    const { name, title, email, phone, linkedinUrl, location } = t('personalInfo', { returnObjects: true }) as any;

    return (
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="mb-8 relative"
            >
                <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto">
                    <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--primary)] to-[color:var(--accent)] rounded-full blur-lg opacity-50 animate-pulse"></div>
                    <img
                        src="/profile.jpg"
                        alt="Nidhal Haouari"
                        className="relative w-full h-full object-cover rounded-full border-4 border-[color:var(--background)] shadow-2xl"
                    />
                </div>
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-5xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[color:var(--primary)] to-[color:var(--accent)]"
            >
                {name}
            </motion.h1>

            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-2xl md:text-3xl text-[color:var(--muted)] mb-8"
            >
                <HackerText text={title} />
            </motion.h2>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-wrap justify-center gap-6 text-[color:var(--secondary)] mb-12"
            >
                <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-[color:var(--primary)] transition-colors">
                    <Mail size={20} />
                    <span>{email}</span>
                </a>
                <a href={`tel:${phone}`} className="flex items-center gap-2 hover:text-[color:var(--primary)] transition-colors">
                    <Phone size={20} />
                    <span dir="ltr">{phone}</span>
                </a>
                <div className="flex items-center gap-2">
                    <MapPin size={20} />
                    <span>{location}</span>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex gap-6"
            >
                <MagneticButton>
                    <a
                        href={linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block p-3 rounded-full bg-[color:var(--secondary)]/10 hover:bg-[color:var(--primary)] hover:text-white transition-all duration-300"
                    >
                        <Linkedin size={24} />
                    </a>
                </MagneticButton>

                <MagneticButton>
                    <a
                        href="#"
                        className="block p-3 rounded-full bg-[color:var(--secondary)]/10 hover:bg-[color:var(--secondary)]/30 transition-all duration-300"
                    >
                        <Github size={24} />
                    </a>
                </MagneticButton>
            </motion.div>
        </section>
    );
};

export default Hero;
