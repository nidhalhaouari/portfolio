import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Database, Globe, Server, Wifi, Code2, Terminal, Shield, Play, RotateCcw, Trophy } from "lucide-react";
import Card from "./Card";
import confetti from "canvas-confetti";

const ICONS = [Cpu, Database, Globe, Server, Wifi, Code2, Terminal, Shield];

interface CardType {
    id: number;
    icon: any;
    isMatched: boolean;
}

const MemoryGame = () => {
    const [cards, setCards] = useState<CardType[]>([]);
    const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
    const [moves, setMoves] = useState(0);
    const [timer, setTimer] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isWon, setIsWon] = useState(false);

    // Initialize Game
    const startGame = () => {
        const shuffled = [...ICONS, ...ICONS]
            .sort(() => Math.random() - 0.5)
            .map((icon, index) => ({ id: index, icon, isMatched: false }));

        setCards(shuffled);
        setFlippedIndices([]);
        setMoves(0);
        setTimer(0);
        setIsPlaying(true);
        setIsWon(false);
    };

    // Timer
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isPlaying && !isWon) {
            interval = setInterval(() => setTimer((t) => t + 1), 1000);
        }
        return () => clearInterval(interval);
    }, [isPlaying, isWon]);

    // Check Match
    useEffect(() => {
        if (flippedIndices.length === 2) {
            const [first, second] = flippedIndices;
            if (cards[first].icon === cards[second].icon) {
                setCards((prev) =>
                    prev.map((card, index) =>
                        index === first || index === second ? { ...card, isMatched: true } : card
                    )
                );
                setFlippedIndices([]);
            } else {
                setTimeout(() => setFlippedIndices([]), 1000);
            }
            setMoves((m) => m + 1);
        }
    }, [flippedIndices]);

    // Check Win
    useEffect(() => {
        if (cards.length > 0 && cards.every((card) => card.isMatched)) {
            setIsWon(true);
            setIsPlaying(false);
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#3b82f6', '#8b5cf6', '#10b981']
            });
        }
    }, [cards]);

    const handleCardClick = (index: number) => {
        if (!isPlaying || flippedIndices.length >= 2 || flippedIndices.includes(index) || cards[index].isMatched) return;
        setFlippedIndices((prev) => [...prev, index]);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, "0")}`;
    };

    return (
        <div className="w-full max-w-2xl mx-auto p-6 bg-[color:var(--secondary)]/5 rounded-2xl border border-[color:var(--border)] backdrop-blur-sm">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div className="flex gap-6">
                    <div className="text-center">
                        <p className="text-xs text-[color:var(--muted)] uppercase tracking-wider">Moves</p>
                        <p className="text-2xl font-bold font-mono text-[color:var(--primary)]">{moves}</p>
                    </div>
                    <div className="text-center">
                        <p className="text-xs text-[color:var(--muted)] uppercase tracking-wider">Time</p>
                        <p className="text-2xl font-bold font-mono text-[color:var(--accent)]">{formatTime(timer)}</p>
                    </div>
                </div>

                <button
                    onClick={startGame}
                    className="flex items-center gap-2 px-4 py-2 bg-[color:var(--primary)] text-white rounded-lg hover:bg-[color:var(--primary)]/90 transition-colors font-medium shadow-lg shadow-[color:var(--primary)]/20"
                >
                    {isPlaying ? <RotateCcw size={18} /> : <Play size={18} />}
                    {isPlaying ? "Restart" : "Start Game"}
                </button>
            </div>

            {/* Game Grid */}
            {!isPlaying && !isWon && moves === 0 ? (
                <div className="h-64 flex flex-col items-center justify-center text-center space-y-4">
                    <Cpu size={48} className="text-[color:var(--muted)] animate-pulse" />
                    <div>
                        <h3 className="text-xl font-bold text-[color:var(--foreground)]">System Locked</h3>
                        <p className="text-[color:var(--muted)]">Initialize sequence to bypass security.</p>
                    </div>
                    <button onClick={startGame} className="text-[color:var(--primary)] hover:underline">
                        Click Start to Begin
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-4 gap-3 md:gap-4">
                    <AnimatePresence>
                        {cards.map((card, index) => (
                            <Card
                                key={card.id}
                                id={card.id}
                                icon={card.icon}
                                isFlipped={flippedIndices.includes(index)}
                                isMatched={card.isMatched}
                                onClick={() => handleCardClick(index)}
                            />
                        ))}
                    </AnimatePresence>
                </div>
            )}

            {/* Win State Overlay */}
            {isWon && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[color:var(--background)]/90 backdrop-blur-md rounded-2xl"
                >
                    <Trophy size={64} className="text-yellow-400 mb-4 drop-shadow-lg" />
                    <h2 className="text-3xl font-bold text-[color:var(--foreground)] mb-2">System Breached!</h2>
                    <p className="text-[color:var(--muted)] mb-6">Access Granted in {moves} moves</p>
                    <button
                        onClick={startGame}
                        className="px-6 py-3 bg-[color:var(--primary)] text-white rounded-xl font-bold hover:scale-105 transition-transform shadow-xl"
                    >
                        Play Again
                    </button>
                </motion.div>
            )}
        </div>
    );
};

export default MemoryGame;
