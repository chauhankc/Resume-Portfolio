import { motion } from 'framer-motion';
import { NavLink } from './NavLink';

export const Navbar = () => {
    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 flex justify-center py-6 pointer-events-none"
        >
            <div className="bg-black/30 backdrop-blur-xl border border-white/10 rounded-full px-2 py-2 flex items-center gap-2 shadow-2xl pointer-events-auto">
                <NavLink href="#home" label="Home" active />
                <NavLink href="#about" label="About" />
                <NavLink href="#projects" label="Projects" />
                <NavLink href="#skills" label="Skills" />
                <NavLink href="#contact" label="Contact" />
            </div>
        </motion.nav>
    );
};
