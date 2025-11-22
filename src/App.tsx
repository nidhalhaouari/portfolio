import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import GameSection from "./sections/GameSection";
import LanguageSwitcher from "./components/LanguageSwitcher";
import ThemeGenerator from "./components/ThemeGenerator";
import Sandbox from "./components/Sandbox";
import Chatbot from "./components/Chatbot";
import CustomCursor from "./components/CustomCursor";
import ParticleBackground from "./components/ParticleBackground";
import ScrollProgress from "./components/ScrollProgress";
import FloatingDock from "./components/FloatingDock";
import { Menu, X, ChevronUp } from "lucide-react";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);

    // Set initial direction based on language
    document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = i18n.language;

    return () => window.removeEventListener("scroll", handleScroll);
  }, [i18n.language]);

  // Easter Eggs
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // CTRL + K -> Toggle Terminal Theme
      if (e.ctrlKey && e.key === "k") {
        e.preventDefault();
        document.documentElement.classList.remove('dark', 'light', 'cyberpunk', 'pastel');
        document.documentElement.classList.add('terminal');
        localStorage.setItem('theme', 'terminal');
        alert("Hacker Mode Activated! 🐱‍💻");
      }
    };

    let keySequence: string[] = [];
    const handleTyping = (e: KeyboardEvent) => {
      keySequence.push(e.key.toLowerCase());
      if (keySequence.length > 6) keySequence.shift();

      if (keySequence.join("") === "python") {
        alert("🐍 Python is awesome! But I also love TypeScript.");
        keySequence = [];
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keydown", handleTyping);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keydown", handleTyping);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navItems = [
    { label: t('nav.about'), href: "#about" },
    { label: t('nav.experience'), href: "#experience" },
    { label: t('nav.projects'), href: "#projects" },
    { label: t('nav.skills'), href: "#skills" },
    { label: t('nav.education'), href: "#education" },
    { label: t('nav.contact'), href: "#contact" },
  ];

  return (
    <div className={`min-h-screen bg-[color:var(--background)] text-[color:var(--foreground)] font-sans transition-colors duration-300 ${i18n.language === 'ar' ? 'font-arabic' : ''}`}>
      <CustomCursor />
      <ParticleBackground />
      <ScrollProgress />

      <FloatingDock />

      {/* Top Right Controls */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-4">
        <div className="bg-[color:var(--background)]/80 backdrop-blur-md rounded-full border border-[color:var(--border)] shadow-sm">
          <LanguageSwitcher />
        </div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 bg-[color:var(--background)]/80 backdrop-blur-md rounded-lg border border-[color:var(--border)] text-[color:var(--foreground)]"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[color:var(--background)]/95 backdrop-blur-xl flex items-center justify-center">
          <div className="flex flex-col items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-medium text-[color:var(--foreground)] hover:text-[color:var(--primary)] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <LanguageSwitcher />
          </div>
        </div>
      )}
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Sandbox />
        <GameSection />
        <Contact />
      </main>

      <footer className="bg-[color:var(--background)] py-8 text-center text-[color:var(--muted)] text-sm border-t border-[color:var(--border)]">
        <p>© {new Date().getFullYear()} Nidhal Haouari. {t('personalInfo.rights', { defaultValue: "Tous droits réservés." })}</p>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 rtl:right-auto rtl:left-8 p-3 bg-[color:var(--primary)] text-white rounded-full shadow-lg hover:opacity-90 transition-all duration-300 z-40 ${showScrollTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
          }`}
      >
        <ChevronUp size={24} />
      </button>

      <ThemeGenerator />
      <Chatbot />
    </div>
  );
}

export default App;
