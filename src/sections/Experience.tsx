import Section from "../components/Section";
import { useTranslation } from "react-i18next";
import Timeline from "../components/Timeline";

const Experience = () => {
    const { t } = useTranslation();
    const experience = t('experience', { returnObjects: true }) as any[];

    return (
        <Section id="experience" title={t('sectionTitles.experience')}>
            <Timeline items={experience} />
        </Section>
    );
};

export default Experience;
