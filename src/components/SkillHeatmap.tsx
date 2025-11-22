import { motion } from "framer-motion";
import { useState } from "react";

interface SkillLevel {
    name: string;
    level: 1 | 2 | 3 | 4; // 1: Beginner, 2: Intermediate, 3: Advanced, 4: Expert
    category: string;
}

const skillsData: SkillLevel[] = [
    { name: "React", level: 4, category: "Frontend" },
    { name: "TypeScript", level: 4, category: "Frontend" },
    { name: "Node.js", level: 3, category: "Backend" },
    { name: "TailwindCSS", level: 4, category: "Frontend" },
    { name: "Next.js", level: 3, category: "Frontend" },
    { name: "Python", level: 3, category: "Backend" },
    { name: "Docker", level: 2, category: "DevOps" },
    { name: "AWS", level: 2, category: "DevOps" },
    { name: "GraphQL", level: 3, category: "Backend" },
    { name: "PostgreSQL", level: 3, category: "Backend" },
    { name: "Figma", level: 2, category: "Design" },
    { name: "Git", level: 4, category: "Tools" },
    // Add more to fill the grid
    { name: "Redux", level: 3, category: "Frontend" },
    { name: "MongoDB", level: 3, category: "Backend" },
    { name: "Jest", level: 2, category: "Testing" },
    { name: "CI/CD", level: 2, category: "DevOps" },
];

const SkillHeatmap = () => {
    const [hoveredSkill, setHoveredSkill] = useState<SkillLevel | null>(null);

    const getColor = (level: number) => {
        switch (level) {
            case 1: return "bg-[color:var(--primary)]/20";
            case 2: return "bg-[color:var(--primary)]/40";
            case 3: return "bg-[color:var(--primary)]/70";
            case 4: return "bg-[color:var(--primary)]";
            default: return "bg-[color:var(--secondary)]/10";
        }
    };

    return (
        <div className="p-6 bg-[color:var(--secondary)]/5 rounded-xl border border-[color:var(--border)]">
            <h3 className="text-xl font-bold mb-6 text-[color:var(--foreground)]">Skill Proficiency Heatmap</h3>

            <div className="flex flex-wrap gap-2 justify-center max-w-md mx-auto">
                {skillsData.map((skill, index) => (
                    <motion.div
                        key={index}
                        whileHover={{ scale: 1.2 }}
                        onHoverStart={() => setHoveredSkill(skill)}
                        onHoverEnd={() => setHoveredSkill(null)}
                        className={`w-8 h-8 rounded-sm cursor-pointer transition-colors duration-300 ${getColor(skill.level)}`}
                    />
                ))}
            </div>

            <div className="h-8 mt-4 text-center">
                {hoveredSkill ? (
                    <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-sm font-medium text-[color:var(--foreground)]"
                    >
                        <span className="font-bold text-[color:var(--primary)]">{hoveredSkill.name}</span>
                        <span className="text-[color:var(--muted)]"> • {hoveredSkill.category}</span>
                    </motion.div>
                ) : (
                    <span className="text-xs text-[color:var(--muted)]">Hover over a block to see details</span>
                )}
            </div>

            <div className="flex items-center justify-end gap-2 mt-4 text-xs text-[color:var(--muted)]">
                <span>Less</span>
                <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-sm bg-[color:var(--primary)]/20"></div>
                    <div className="w-3 h-3 rounded-sm bg-[color:var(--primary)]/40"></div>
                    <div className="w-3 h-3 rounded-sm bg-[color:var(--primary)]/70"></div>
                    <div className="w-3 h-3 rounded-sm bg-[color:var(--primary)]"></div>
                </div>
                <span>More</span>
            </div>
        </div>
    );
};

export default SkillHeatmap;
