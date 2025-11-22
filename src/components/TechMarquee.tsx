import { motion } from "framer-motion";

const techs = [
    "React", "TypeScript", "Node.js", "Next.js", "TailwindCSS", "Framer Motion",
    "PostgreSQL", "MongoDB", "Docker", "AWS", "GraphQL", "Redux", "Vite", "Git"
];

const TechMarquee = () => {
    return (
        <div className="relative flex overflow-hidden py-8 bg-[color:var(--secondary)]/5 border-y border-[color:var(--border)]">
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[color:var(--background)] to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[color:var(--background)] to-transparent z-10" />

            <motion.div
                className="flex gap-12 whitespace-nowrap"
                animate={{ x: [0, -1000] }}
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 20,
                }}
            >
                {[...techs, ...techs, ...techs].map((tech, index) => (
                    <span
                        key={index}
                        className="text-2xl font-bold text-[color:var(--muted)]/50 uppercase tracking-widest hover:text-[color:var(--primary)] transition-colors cursor-default"
                    >
                        {tech}
                    </span>
                ))}
            </motion.div>
        </div>
    );
};

export default TechMarquee;
