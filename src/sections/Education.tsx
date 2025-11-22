import Section from "../components/Section";
import { useTranslation } from "react-i18next";
import { GraduationCap, Award } from "lucide-react";

const Education = () => {
    const { t } = useTranslation();
    const education = t('education', { returnObjects: true }) as any[];
    const certifications = t('certifications', { returnObjects: true }) as any[];
    const associative = t('associative', { returnObjects: true }) as any[];

    return (
        <Section id="education" title={t('sectionTitles.education')}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Education */}
                <div>
                    <h3 className="text-2xl font-bold text-[color:var(--foreground)] mb-8 flex items-center gap-3">
                        <GraduationCap className="text-[color:var(--primary)]" size={32} />
                        Education
                    </h3>
                    <div className="space-y-8">
                        {education.map((edu, index) => (
                            <div key={index} className="relative pl-6 border-l-2 border-[color:var(--border)] rtl:pl-0 rtl:pr-6 rtl:border-l-0 rtl:border-r-2">
                                <div className="absolute -left-[9px] rtl:-right-[9px] top-0 w-4 h-4 rounded-full bg-[color:var(--primary)]"></div>
                                <div className="mb-1 flex justify-between items-start">
                                    <h4 className="text-lg font-bold text-[color:var(--foreground)]">{edu.title}</h4>
                                    <span className="text-sm text-[color:var(--primary)] font-mono bg-[color:var(--primary)]/10 px-2 py-0.5 rounded">
                                        {edu.year}
                                    </span>
                                </div>
                                <p className="text-[color:var(--muted)] mb-2">{edu.institution}</p>
                                {edu.details && <p className="text-[color:var(--secondary)] text-sm italic">{edu.details}</p>}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Certifications & Associative */}
                <div className="space-y-12">
                    {/* Certifications */}
                    <div>
                        <h3 className="text-2xl font-bold text-[color:var(--foreground)] mb-8 flex items-center gap-3">
                            <Award className="text-yellow-500" size={32} />
                            {t('sectionTitles.certifications')}
                        </h3>
                        <div className="space-y-6">
                            {certifications.map((cert, index) => (
                                <div key={index} className="bg-[color:var(--secondary)]/10 p-4 rounded-lg border border-[color:var(--border)]">
                                    <h4 className="font-bold text-[color:var(--foreground)]">{cert.title}</h4>
                                    <div className="flex justify-between text-sm text-[color:var(--muted)] mt-2">
                                        <span>{cert.issuer}</span>
                                        <span>{cert.year}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Vie Associative */}
                    <div>
                        <h3 className="text-2xl font-bold text-[color:var(--foreground)] mb-8">{t('sectionTitles.associative')}</h3>
                        <div className="space-y-6">
                            {associative.map((assoc, index) => (
                                <div key={index} className="bg-[color:var(--secondary)]/10 p-4 rounded-lg border border-[color:var(--border)]">
                                    <div className="flex justify-between items-center mb-2">
                                        <h4 className="font-bold text-[color:var(--foreground)]">{assoc.title}</h4>
                                        <span className="text-xs text-[color:var(--muted)]">{assoc.year}</span>
                                    </div>
                                    <p className="text-sm text-[color:var(--secondary)]">{assoc.details}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default Education;
