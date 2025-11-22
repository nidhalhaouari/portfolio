import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionProps {
    id: string;
    title: string;
    children: ReactNode;
    className?: string;
}

const Section = ({ id, title, children, className = "" }: SectionProps) => {
    return (
        <section id={id} className={`py-20 px-6 ${className}`}>
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-[color:var(--primary)] to-[color:var(--accent)]">
                            {title}
                        </span>
                        <div className="w-24 h-1 bg-[color:var(--primary)] mx-auto mt-4 rounded-full"></div>
                    </h2>
                    {children}
                </motion.div>
            </div>
        </section>
    );
};

export default Section;
