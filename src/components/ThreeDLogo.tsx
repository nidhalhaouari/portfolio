import { motion } from "framer-motion";
import { useState } from "react";

const ThreeDLogo = () => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div className="perspective-1000 w-32 h-32 md:w-48 md:h-48 mx-auto mb-8 relative flex items-center justify-center">
            <motion.div
                className="w-full h-full relative preserve-3d"
                animate={{
                    rotateX: isHovered ? 180 : 360,
                    rotateY: isHovered ? 180 : 360
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear"
                }}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Front */}
                <div className="absolute inset-0 bg-[color:var(--primary)]/20 border-2 border-[color:var(--primary)] flex items-center justify-center text-4xl font-bold text-[color:var(--foreground)] translate-z-16 md:translate-z-24 backdrop-blur-sm">
                    NH
                </div>
                {/* Back */}
                <div className="absolute inset-0 bg-[color:var(--accent)]/20 border-2 border-[color:var(--accent)] flex items-center justify-center text-4xl font-bold text-[color:var(--foreground)] -translate-z-16 md:-translate-z-24 rotate-y-180 backdrop-blur-sm">
                    DEV
                </div>
                {/* Left */}
                <div className="absolute inset-0 bg-[color:var(--secondary)]/20 border-2 border-[color:var(--secondary)] flex items-center justify-center text-4xl font-bold text-[color:var(--foreground)] -rotate-y-90 translate-x-16 md:translate-x-24 origin-right backdrop-blur-sm">
                    JS
                </div>
                {/* Right */}
                <div className="absolute inset-0 bg-[color:var(--secondary)]/20 border-2 border-[color:var(--secondary)] flex items-center justify-center text-4xl font-bold text-[color:var(--foreground)] rotate-y-90 -translate-x-16 md:-translate-x-24 origin-left backdrop-blur-sm">
                    TS
                </div>
                {/* Top */}
                <div className="absolute inset-0 bg-[color:var(--primary)]/20 border-2 border-[color:var(--primary)] flex items-center justify-center text-4xl font-bold text-[color:var(--foreground)] rotate-x-90 translate-y-16 md:translate-y-24 origin-bottom backdrop-blur-sm">
                    AI
                </div>
                {/* Bottom */}
                <div className="absolute inset-0 bg-[color:var(--accent)]/20 border-2 border-[color:var(--accent)] flex items-center justify-center text-4xl font-bold text-[color:var(--foreground)] -rotate-x-90 -translate-y-16 md:-translate-y-24 origin-top backdrop-blur-sm">
                    UX
                </div>
            </motion.div>
        </div>
    );
};

export default ThreeDLogo;
