import { motion } from 'framer-motion';
import { GlassCard } from './GlassCard';
import { skills } from '../data';
import { fadeIn } from '../utils/motion';

export const Skills = () => {
    return (
        <section id="skills" className="py-20 relative">
            <div className="container mx-auto px-4">
                <motion.h2
                    variants={fadeIn('down', 0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="text-4xl font-bold mb-16 text-center bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-600"
                >
                    Skills
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {skills.map((skillGroup, index) => (
                        <motion.div
                            key={index}
                            variants={fadeIn('left', 0.2 + index * 0.1)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                        >
                            <GlassCard className="p-6 h-full">
                                <h3 className="text-xl font-bold mb-4 text-white/90 border-b border-white/10 pb-2">
                                    {skillGroup.category}
                                </h3>
                                <div className="flex flex-wrap gap-3">
                                    {skillGroup.items.map((skill, i) => (
                                        <span key={i} className="px-4 py-2 bg-white/10 hover:bg-white/20 transition-colors rounded-lg text-sm text-white border border-white/5 cursor-default">
                                            {skill}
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
