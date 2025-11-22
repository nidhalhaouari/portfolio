import Section from "../components/Section";
import { useTranslation } from "react-i18next";

const About = () => {
    const { t } = useTranslation();

    return (
        <Section id="about" title={t('sectionTitles.about')}>
            <div className="bg-[color:var(--secondary)]/10 p-8 rounded-2xl border border-[color:var(--border)] backdrop-blur-sm">
                <p className="text-lg text-[color:var(--foreground)] leading-relaxed">
                    {t('personalInfo.about')}
                </p>
            </div>
        </Section>
    );
};

export default About;
