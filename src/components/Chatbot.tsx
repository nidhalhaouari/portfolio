import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
    id: number;
    text: string;
    sender: "bot" | "user";
}

const qaData = [
    { q: "skills", a: "I am proficient in React, TypeScript, Node.js, Python, and various other technologies. Check out my Skills section!" },
    { q: "contact", a: "You can reach me via email at [email protected] or through the contact form below." },
    { q: "experience", a: "I have experience working on full-stack applications, including e-commerce platforms and AI-powered tools." },
    { q: "projects", a: "I've built several projects including a Football Analysis System and a Travel Agency Chatbot. See the Projects section for more." },
    { q: "hello", a: "Hello! How can I help you today? Ask me about my skills, experience, or projects." },
    { q: "hi", a: "Hi there! Feel free to ask me anything about my professional background." },
];

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, text: "Hi! I'm Nidhal's AI Assistant. Ask me anything about his work!", sender: "bot" },
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg: Message = { id: Date.now(), text: input, sender: "user" };
        setMessages((prev) => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        // Simulate AI processing
        setTimeout(() => {
            const lowerInput = userMsg.text.toLowerCase();
            let responseText = "I'm not sure about that. Try asking about my skills, projects, or experience.";

            const match = qaData.find(item => lowerInput.includes(item.q));
            if (match) {
                responseText = match.a;
            }

            const botMsg: Message = { id: Date.now() + 1, text: responseText, sender: "bot" };
            setMessages((prev) => [...prev, botMsg]);
            setIsTyping(false);
        }, 1000);
    };

    return (
        <div className="fixed bottom-24 right-6 z-50">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="absolute bottom-16 right-0 w-80 h-96 bg-[color:var(--background)] border border-[color:var(--border)] rounded-xl shadow-2xl flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-[color:var(--primary)] p-4 flex justify-between items-center text-white">
                            <div className="flex items-center gap-2">
                                <Bot size={20} />
                                <span className="font-bold">AI Assistant</span>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="hover:text-slate-200">
                                <X size={18} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 p-4 overflow-y-auto bg-[color:var(--secondary)]/5 space-y-4">
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                                >
                                    <div
                                        className={`max-w-[80%] p-3 rounded-lg text-sm ${msg.sender === "user"
                                            ? "bg-[color:var(--primary)] text-white rounded-br-none"
                                            : "bg-[color:var(--secondary)]/10 text-[color:var(--foreground)] border border-[color:var(--border)] rounded-bl-none"
                                            }`}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-[color:var(--secondary)]/10 p-3 rounded-lg rounded-bl-none border border-[color:var(--border)] flex gap-1">
                                        <motion.div
                                            animate={{ y: [0, -5, 0] }}
                                            transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                                            className="w-2 h-2 bg-[color:var(--muted)] rounded-full"
                                        />
                                        <motion.div
                                            animate={{ y: [0, -5, 0] }}
                                            transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                                            className="w-2 h-2 bg-[color:var(--muted)] rounded-full"
                                        />
                                        <motion.div
                                            animate={{ y: [0, -5, 0] }}
                                            transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                                            className="w-2 h-2 bg-[color:var(--muted)] rounded-full"
                                        />
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <div className="p-3 border-t border-[color:var(--border)] bg-[color:var(--background)] flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                                placeholder="Ask me anything..."
                                className="flex-1 bg-[color:var(--secondary)]/10 border border-[color:var(--border)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[color:var(--primary)] text-[color:var(--foreground)]"
                            />
                            <button
                                onClick={handleSend}
                                className="p-2 bg-[color:var(--primary)] text-white rounded-lg hover:opacity-90 transition-opacity"
                            >
                                <Send size={18} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="p-4 bg-[color:var(--accent)] text-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
            >
                <MessageSquare size={24} />
            </motion.button>
        </div>
    );
};

export default Chatbot;
