import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Home, User, Briefcase, FolderGit2, Cpu, GraduationCap, Mail, Gamepad2 } from "lucide-react";
import { useTranslation } from "react-i18next";

const DockIcon = ({ mouseX, icon: Icon, href, label }: { mouseX: any, icon: any, href: string, label: string }) => {
    const ref = useRef<HTMLAnchorElement>(null);

    const distance = useTransform(mouseX, (val: number) => {
        const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
        return val - bounds.x - bounds.width / 2;
    });

    const widthSync = useTransform(distance, [-150, 0, 150], [40, 80, 40]);
    const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

    return (
        <motion.a
            ref={ref}
            href={href}
            style={{ width }}
            className="aspect-square rounded-full bg-[color:var(--secondary)]/20 border border-[color:var(--border)] flex items-center justify-center relative group backdrop-blur-md hover:bg-[color:var(--primary)]/20 transition-colors"
        >
            <Icon className="w-1/2 h-1/2 text-[color:var(--foreground)] group-hover:text-[color:var(--primary)] transition-colors" />
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-[color:var(--background)] border border-[color:var(--border)] rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {label}
            </span>
        </motion.a>
    );
};

const FloatingDock = () => {
    const mouseX = useMotionValue(Infinity);
    const { t } = useTranslation();

    const links = [
        { icon: Home, href: "#", label: "Home" },
        { icon: User, href: "#about", label: t('nav.about') },
        { icon: Briefcase, href: "#experience", label: t('nav.experience') },
        { icon: FolderGit2, href: "#projects", label: t('nav.projects') },
        { icon: Cpu, href: "#skills", label: t('nav.skills') },
        { icon: GraduationCap, href: "#education", label: t('nav.education') },
        { icon: Gamepad2, href: "#game", label: "Game" },
        { icon: Mail, href: "#contact", label: t('nav.contact') },
    ];

    return (
        <motion.div
            onMouseMove={(e) => mouseX.set(e.pageX)}
            onMouseLeave={() => mouseX.set(Infinity)}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 flex h-16 items-end gap-4 rounded-2xl bg-[color:var(--background)]/80 border border-[color:var(--border)] px-4 pb-3 backdrop-blur-xl z-50 shadow-2xl"
        >
            {links.map((link, index) => (
                <DockIcon key={index} mouseX={mouseX} {...link} />
            ))}
        </motion.div>
    );
};

export default FloatingDock;
