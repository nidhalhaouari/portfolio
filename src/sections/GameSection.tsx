import Section from "../components/Section";
import MemoryGame from "../components/Game/MemoryGame";
// import { useTranslation } from "react-i18next";

const GameSection = () => {
    // const { t } = useTranslation();

    return (
        <Section id="game" title="Neural Link">
            <div className="text-center mb-8">
                <p className="text-[color:var(--muted)] max-w-2xl mx-auto">
                    Test your memory and processing speed. Match the tech stacks to unlock the system.
                </p>
            </div>
            <MemoryGame />
        </Section>
    );
};

export default GameSection;
