import { motion } from 'framer-motion';
import { GlassCard } from './GlassCard';
import { personalInfo } from '../data';
import { fadeIn } from '../utils/motion';

export const About = () => {
    return (
        <section id="about" className="py-20 relative">
            <div className="container mx-auto px-4">
                <motion.div
                    variants={fadeIn('up', 0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">About Me</h2>
                    <GlassCard className="p-8 md:p-12">
                        <p className="text-lg md:text-xl leading-relaxed text-white/80 text-center">
                            {personalInfo.about}
                        </p>
                    </GlassCard>
                </motion.div>
            </div>
        </section>
    );
};
