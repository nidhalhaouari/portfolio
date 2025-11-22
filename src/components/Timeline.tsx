import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

interface TimelineItem {
    year: string;
    title: string;
    company: string;
    description: string;
    details: string[];
}

interface TimelineProps {
    items: TimelineItem[];
}

const Timeline = ({ items }: TimelineProps) => {
    return (
        <div className="relative container mx-auto px-4 py-12">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-[color:var(--border)] transform md:-translate-x-1/2"></div>

            <div className="space-y-12">
                {items.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                            }`}
                    >
                        {/* Timeline Dot */}
                        <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-[color:var(--primary)] rounded-full border-4 border-[color:var(--background)] transform -translate-x-1/2 z-10 flex items-center justify-center shadow-[0_0_15px_rgba(var(--primary),0.5)]">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>

                        {/* Content Card */}
                        <div className="ml-12 md:ml-0 md:w-[calc(50%-2rem)]">
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="bg-[color:var(--secondary)]/10 p-6 rounded-xl border border-[color:var(--border)] hover:border-[color:var(--primary)] transition-all duration-300 shadow-lg backdrop-blur-sm"
                            >
                                <div className="flex flex-col gap-2 mb-4">
                                    <div className="flex items-center justify-between flex-wrap gap-2">
                                        <h3 className="text-xl font-bold text-[color:var(--foreground)]">
                                            {item.title}
                                        </h3>
                                        <span className="px-3 py-1 rounded-full bg-[color:var(--primary)]/10 text-[color:var(--primary)] text-sm font-mono font-bold flex items-center gap-2">
                                            <Calendar size={14} />
                                            {item.year}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-[color:var(--muted)] font-medium">
                                        <Briefcase size={16} />
                                        <span>{item.company}</span>
                                    </div>
                                </div>

                                <p className="text-[color:var(--secondary)] mb-4 italic leading-relaxed">
                                    {item.description}
                                </p>

                                <ul className="space-y-2 mt-4">
                                    {item.details.map((detail, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-start gap-2 text-[color:var(--muted)] text-sm"
                                        >
                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[color:var(--primary)] flex-shrink-0"></span>
                                            <span>{detail}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        </div>

                        {/* Empty space for the other side */}
                        <div className="hidden md:block md:w-[calc(50%-2rem)]"></div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Timeline;
