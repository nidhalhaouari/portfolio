import { motion } from "framer-motion";
import { Star, GitCommit, Trophy, Code } from "lucide-react";

const stats = [
    { label: "GitHub Commits", value: "1,234", icon: GitCommit, color: "text-green-500" },
    { label: "Total Stars", value: "150+", icon: Star, color: "text-yellow-500" },
    { label: "Codewars Rank", value: "4 kyu", icon: Trophy, color: "text-red-500" },
    { label: "Projects", value: "25+", icon: Code, color: "text-blue-500" },
];

const Stats = () => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {stats.map((stat, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-[color:var(--secondary)]/10 p-4 rounded-xl border border-[color:var(--border)] text-center hover:border-[color:var(--primary)] transition-colors"
                >
                    <div className={`flex justify-center mb-2 ${stat.color}`}>
                        <stat.icon size={24} />
                    </div>
                    <h4 className="text-2xl font-bold text-[color:var(--foreground)] mb-1">
                        {stat.value}
                    </h4>
                    <p className="text-xs text-[color:var(--muted)] uppercase tracking-wider">
                        {stat.label}
                    </p>
                </motion.div>
            ))}
        </div>
    );
};

export default Stats;
