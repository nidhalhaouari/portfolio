import Section from "../components/Section";
import { useTranslation } from "react-i18next";
import SkillHeatmap from "../components/SkillHeatmap";
import Stats from "../components/Stats";
import TechMarquee from "../components/TechMarquee";

const Skills = () => {
    const { t } = useTranslation();
    const skills = t('skills', { returnObjects: true }) as any;
    const languages = t('spokenLanguages', { returnObjects: true }) as any[];

    return (
        <Section id="skills" title={t('sectionTitles.skills')}>
            <Stats />

            <div className="mb-12">
                <TechMarquee />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Skills List (Left 2/3) */}
                <div className="lg:col-span-2 space-y-8">
                    <div>
                        <h3 className="text-xl font-bold text-[color:var(--foreground)] mb-4 flex items-center gap-2">
                            <span className="w-2 h-8 bg-[color:var(--primary)] rounded-full"></span>
                            {skills.titles.languages}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.languages.map((skill: any, index: number) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 bg-[color:var(--secondary)]/10 text-[color:var(--foreground)] rounded-full text-sm border border-[color:var(--border)] hover:border-[color:var(--primary)] transition-colors"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold text-[color:var(--foreground)] mb-4 flex items-center gap-2">
                            <span className="w-2 h-8 bg-[color:var(--accent)] rounded-full"></span>
                            {skills.titles.frameworks}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.frameworks.map((skill: any, index: number) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 bg-[color:var(--secondary)]/10 text-[color:var(--foreground)] rounded-full text-sm border border-[color:var(--border)] hover:border-[color:var(--accent)] transition-colors"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold text-[color:var(--foreground)] mb-4 flex items-center gap-2">
                            <span className="w-2 h-8 bg-green-500 rounded-full"></span>
                            {skills.titles.others}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {skills.os.concat(skills.others).map((skill: any, index: number) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 bg-[color:var(--secondary)]/10 text-[color:var(--foreground)] rounded-full text-sm border border-[color:var(--border)] hover:border-green-500 transition-colors"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Heatmap & Languages (Right 1/3) */}
                <div className="space-y-8">
                    <SkillHeatmap />

                    <div>
                        <h3 className="text-xl font-bold text-[color:var(--foreground)] mb-6 flex items-center gap-2">
                            <span className="w-2 h-8 bg-yellow-500 rounded-full"></span>
                            {skills.titles.spoken}
                        </h3>
                        <div className="space-y-4">
                            {languages.map((lang, index) => (
                                <div key={index} className="bg-[color:var(--secondary)]/10 p-4 rounded-lg border border-[color:var(--border)] flex justify-between items-center">
                                    <span className="font-medium text-[color:var(--foreground)]">{lang.name}</span>
                                    <span className="text-[color:var(--muted)] text-sm">{lang.level}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default Skills;
