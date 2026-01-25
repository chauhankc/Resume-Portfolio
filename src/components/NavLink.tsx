interface NavLinkProps {
    href: string;
    label: string;
    active?: boolean;
}

export const NavLink = ({ href, label, active }: NavLinkProps) => (
    <a
        href={href}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${active
                ? 'bg-white/20 text-white shadow-lg backdrop-blur-md'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
    >
        {label}
    </a>
);
