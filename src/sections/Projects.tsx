import { useState } from "react";
import Section from "../components/Section";
import { useTranslation } from "react-i18next";
import { FolderGit2, ChevronDown, ChevronUp, Layers, Lightbulb, Activity } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SpotlightCard from "../components/SpotlightCard";

const ProjectCard = ({ project }: { project: any }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const getDifficultyColor = (level: number) => {
        if (level < 4) return "bg-green-500";
        if (level < 7) return "bg-yellow-500";
        return "bg-red-500";
    };

    return (
        <motion.div
            layout
            className="group h-full"
        >
            <SpotlightCard className="h-full hover:border-[color:var(--primary)] transition-all duration-300">
                <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                        <div className="p-3 rounded-lg bg-[color:var(--primary)]/10 text-[color:var(--primary)] group-hover:bg-[color:var(--primary)] group-hover:text-white transition-colors">
                            <FolderGit2 size={24} />
                        </div>
                        <div className="flex flex-col items-end gap-1">
                            <span className="text-sm font-mono text-[color:var(--muted)]">{project.year}</span>
                            <span className={`text-xs px-2 py-0.5 rounded-full bg-[color:var(--secondary)]/20 text-[color:var(--foreground)] border border-[color:var(--border)]`}>
                                {project.complexity}
                            </span>
                        </div>
                    </div>

                    <h3 className="text-xl font-bold text-[color:var(--foreground)] mb-2 group-hover:text-[color:var(--primary)] transition-colors">
                        {project.title}
                    </h3>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {project.techStack && project.techStack.map((tech: string, idx: number) => (
                            <span key={idx} className="text-xs px-2 py-1 rounded bg-[color:var(--background)] text-[color:var(--muted)] border border-[color:var(--border)]">
                                {tech}
                            </span>
                        ))}
                    </div>

                    {/* Difficulty Meter */}
                    <div className="mb-4">
                        <div className="flex justify-between text-xs text-[color:var(--muted)] mb-1">
                            <span>Difficulty</span>
                            <span>{project.difficulty}/10</span>
                        </div>
                        <div className="h-1.5 w-full bg-[color:var(--background)] rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${project.difficulty * 10}%` }}
                                transition={{ duration: 1, delay: 0.2 }}
                                className={`h-full rounded-full ${getDifficultyColor(project.difficulty)}`}
                            />
                        </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                        {project.details.map((detail: any, idx: number) => (
                            <li key={idx} className="text-[color:var(--muted)] text-sm leading-relaxed flex items-start gap-2">
                                <span className="mt-1.5 w-1 h-1 rounded-full bg-[color:var(--primary)] flex-shrink-0"></span>
                                <span>{detail}</span>
                            </li>
                        ))}
                    </ul>

                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="w-full py-2 flex items-center justify-center gap-2 text-sm font-medium text-[color:var(--primary)] hover:bg-[color:var(--primary)]/10 rounded-lg transition-colors"
                    >
                        {isExpanded ? (
                            <>
                                <ChevronUp size={16} /> Less Details
                            </>
                        ) : (
                            <>
                                <ChevronDown size={16} /> Behind the Scenes
                            </>
                        )}
                    </button>
                </div>

                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="bg-[color:var(--background)]/50 border-t border-[color:var(--border)]"
                        >
                            <div className="p-6 space-y-6">
                                {project.behindTheScenes && (
                                    <>
                                        <div>
                                            <h4 className="text-sm font-bold text-[color:var(--foreground)] mb-2 flex items-center gap-2">
                                                <Layers size={16} className="text-[color:var(--accent)]" />
                                                Architecture
                                            </h4>
                                            <p className="text-sm text-[color:var(--muted)] leading-relaxed">
                                                {project.behindTheScenes.architecture}
                                            </p>
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-[color:var(--foreground)] mb-2 flex items-center gap-2">
                                                <Activity size={16} className="text-red-400" />
                                                Challenges
                                            </h4>
                                            <p className="text-sm text-[color:var(--muted)] leading-relaxed">
                                                {project.behindTheScenes.challenges}
                                            </p>
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-[color:var(--foreground)] mb-2 flex items-center gap-2">
                                                <Lightbulb size={16} className="text-yellow-400" />
                                                Solutions
                                            </h4>
                                            <p className="text-sm text-[color:var(--muted)] leading-relaxed">
                                                {project.behindTheScenes.solutions}
                                            </p>
                                        </div>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </SpotlightCard>
        </motion.div>
    );
};

const Projects = () => {
    const { t } = useTranslation();
    const projects = t('projects', { returnObjects: true }) as any[];

    return (
        <Section id="projects" title={t('sectionTitles.projects')}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((project, index) => (
                    <ProjectCard key={index} project={project} />
                ))}
            </div>
        </Section>
    );
};

export default Projects;
