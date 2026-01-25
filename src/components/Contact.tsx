import { motion } from 'framer-motion';
import { personalInfo } from '../data';
import { fadeIn } from '../utils/motion';
import { Mail, Phone, Linkedin, Github } from 'lucide-react';

export const Contact = () => {
    const currentYear = new Date().getFullYear();

    return (
        <section id="contact" className="py-20 relative bg-[#0d1117]"> {/* Darker background for footer area */}
            <div className="container mx-auto px-4">
                <motion.div
                    variants={fadeIn('up', 0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto text-center"
                >
                    <h2 className="text-4xl font-bold mb-6 text-white">
                        Let's Connect
                    </h2>

                    <p className="text-gray-400 mb-12 text-lg max-w-2xl mx-auto">
                        I am currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <div className="flex justify-center gap-8 md:gap-12 mb-16 flex-wrap">
                        {/* Email */}
                        <div className="flex flex-col items-center gap-3 group">
                            <a href={`mailto:${personalInfo.email}`} className="p-4 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-all border border-white/5 group-hover:scale-110">
                                <Mail size={24} />
                            </a>
                            <span className="text-sm text-gray-400 group-hover:text-white transition-colors">Email</span>
                        </div>

                        {/* Phone */}
                        <div className="flex flex-col items-center gap-3 group">
                            <a href={`tel:${personalInfo.phone.replace(/ /g, '')}`} className="p-4 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-all border border-white/5 group-hover:scale-110">
                                <Phone size={24} />
                            </a>
                            <span className="text-sm text-gray-400 group-hover:text-white transition-colors">Phone</span>
                        </div>

                        {/* LinkedIn */}
                        <div className="flex flex-col items-center gap-3 group">
                            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-all border border-white/5 group-hover:scale-110">
                                <Linkedin size={24} />
                            </a>
                            <span className="text-sm text-gray-400 group-hover:text-white transition-colors">LinkedIn</span>
                        </div>

                        {/* GitHub */}
                        <div className="flex flex-col items-center gap-3 group">
                            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-all border border-white/5 group-hover:scale-110">
                                <Github size={24} />
                            </a>
                            <span className="text-sm text-gray-400 group-hover:text-white transition-colors">GitHub</span>
                        </div>
                    </div>

                    <div className="text-gray-500 text-sm">
                        © {currentYear} {personalInfo.name}. All rights reserved.
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
