import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface CardProps {
    id: number;
    icon: LucideIcon;
    isFlipped: boolean;
    isMatched: boolean;
    onClick: () => void;
}

const Card = ({ icon: Icon, isFlipped, isMatched, onClick }: CardProps) => {
    return (
        <div className="relative w-full aspect-square cursor-pointer perspective-1000" onClick={onClick}>
            <motion.div
                className="w-full h-full relative preserve-3d"
                animate={{ rotateY: isFlipped || isMatched ? 180 : 0 }}
                transition={{ duration: 0.4, type: "spring", stiffness: 260, damping: 20 }}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Front (Hidden) */}
                <div className="absolute inset-0 w-full h-full bg-[color:var(--secondary)]/20 border border-[color:var(--border)] rounded-xl backdrop-blur-sm flex items-center justify-center backface-hidden group hover:border-[color:var(--primary)] transition-colors">
                    <div className="w-8 h-8 rounded-full bg-[color:var(--primary)]/20 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-[color:var(--primary)] animate-pulse" />
                    </div>
                </div>

                {/* Back (Revealed) */}
                <div
                    className={`absolute inset-0 w-full h-full rounded-xl flex items-center justify-center backface-hidden border-2 ${isMatched
                            ? "bg-[color:var(--primary)]/20 border-[color:var(--primary)] shadow-[0_0_15px_rgba(var(--primary-rgb),0.5)]"
                            : "bg-[color:var(--secondary)]/40 border-[color:var(--accent)]"
                        }`}
                    style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
                >
                    <Icon
                        size={32}
                        className={isMatched ? "text-[color:var(--primary)]" : "text-[color:var(--foreground)]"}
                    />
                </div>
            </motion.div>
        </div>
    );
};

export default Card;
