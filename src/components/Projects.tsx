import { motion } from 'framer-motion';
import { GlassCard } from './GlassCard';
import { projects } from '../data';
import { fadeIn } from '../utils/motion';
import { Github } from 'lucide-react';

export const Projects = () => {
    return (
        <section id="projects" className="py-20 relative">
            <div className="container mx-auto px-4">
                <motion.h2
                    variants={fadeIn('down', 0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="text-4xl font-bold mb-16 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-600"
                >
                    Projects
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            variants={fadeIn('up', 0.3 + index * 0.1)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                        >
                            <GlassCard hoverEffect className="h-full flex flex-col p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                                        <Github size={20} />
                                    </a>
                                </div>
                                <p className="text-white/70 mb-6 flex-grow">{project.description}</p>
                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tech.map((tech, i) => (
                                        <span key={i} className="px-3 py-1 bg-white/5 rounded-full text-xs text-white/90 border border-white/10">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
