import { motion } from 'framer-motion';
import { GlassCard } from './GlassCard';
import { personalInfo } from '../data';
import { fadeIn } from '../utils/motion';
import { Github, Linkedin, Mail, Phone, Download } from 'lucide-react';
import profileImage from '../assets/profile.jpg';
import resumePdf from '../assets/Kanchan Chauhan.pdf';

export const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-10">
            <div className="container mx-auto px-4 flex justify-center">
                <motion.div
                    variants={fadeIn('up', 0.2)}
                    initial="hidden"
                    animate="show"
                    className="w-full max-w-2xl"
                >
                    <GlassCard className="p-8 md:p-12 flex flex-col items-center text-center bg-cyan-500/10 border-cyan-400/20 checkbox-shadow">
                        {/* Profile Picture */}
                        <motion.div
                            whileHover={{ scale: 1.2, rotate: 5 }}
                            transition={{ type: "spring", stiffness: 300, damping: 15 }}
                            className="w-32 h-32 md:w-40 md:h-40 rounded-full p-1 bg-gradient-to-tr from-gray-700 to-gray-900 mb-6 cursor-pointer"
                        >
                            <img
                                src={profileImage}
                                alt={personalInfo.name}
                                className="w-full h-full rounded-full object-cover border-2 border-white/10"
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                                }}
                            />
                            {/* Fallback to Initials */}
                            <div className="hidden w-full h-full rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-3xl md:text-4xl font-bold text-white/80">
                                KC
                            </div>
                        </motion.div>

                        {/* Name with specific hover pop-up */}
                        <motion.h1
                            whileHover={{ scale: 1.1, textShadow: "0px 0px 8px rgb(255,255,255)" }}
                            className="text-4xl md:text-5xl font-bold text-white mb-2 cursor-default"
                        >
                            {personalInfo.name}
                        </motion.h1>

                        <p className="text-xl md:text-2xl text-gray-400 mb-6 font-light">
                            {personalInfo.title}
                        </p>

                        <p className="text-gray-400 mb-8 max-w-lg leading-relaxed text-sm md:text-base">
                            {personalInfo.about}
                        </p>

                        {/* Social Icons */}
                        <div className="flex gap-4 mb-8">
                            <a href={`mailto:${personalInfo.email}`} className="p-3 bg-white/5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-all">
                                <Mail size={20} />
                            </a>
                            <a href={`tel:${personalInfo.phone}`} className="p-3 bg-white/5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-all">
                                <Phone size={20} />
                            </a>
                            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-all">
                                <Linkedin size={20} />
                            </a>
                            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-all">
                                <Github size={20} />
                            </a>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4 mb-10 w-full justify-center">
                            <a
                                href={resumePdf}
                                download="Kanchan_Chauhan_Resume.pdf"
                                className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors"
                            >
                                <Download size={18} />
                                Download Resume
                            </a>
                        </div>


                    </GlassCard>
                </motion.div>
            </div>
        </section>
    );
};
