// 📦 LIBRARIES IMPORT
import { useState } from 'react';
import { NavLink } from 'react-router';
import { twMerge } from 'tailwind-merge';

// 🖼️ ASSETS IMPORT
import logoImage from '../assets/logo.png';

/* ===================================================================== */
/* 🧩 NAVIGATION - Top navigation bar linking all pages */

const NAV_LINKS = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/practice-areas', label: 'Practice Areas' },
    { to: '/blog', label: 'Blog' },
    { to: '/contact', label: 'Contact' },
];

interface Props {
    className?: string;
}

const Navigation: React.FC<Props> = ({ className }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav
            className={twMerge(
                'sticky top-0 z-50 flex h-23.25 w-full items-center justify-between',
                'bg-primary-dark px-6 lg:px-11',
                className
            )}
        >
            {/* 🖼️ BRAND LOGO */}
            <NavLink to="/">
                <img
                    src={logoImage}
                    alt="Company Logo"
                    className="h-17.5 w-auto object-contain"
                />
            </NavLink>

            {/* 🧭 NAVIGATION LINKS */}
            <div className="flex items-center gap-10">
                <div className="hidden items-center gap-7.5 lg:flex">
                    {NAV_LINKS.map(({ to, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={to === '/'}
                            className={({ isActive }) =>
                                twMerge(
                                    'inline-block text-[15px] font-semibold tracking-wide uppercase motion-safe:hover:-translate-y-0.5',
                                    'transition duration-300',
                                    'hover:text-[#B39565]',
                                    isActive ? 'text-[#B39565]' : 'text-[#F1F5F9]'
                                )
                            }
                        >
                            {label}
                        </NavLink>
                    ))}
                </div>

                {/* ☰ MENU BUTTON */}
                <button
                    type="button"
                    aria-label="Toggle navigation menu"
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="text-[#F1F5F9] transition-colors duration-300 hover:text-[#B39565]"
                >
                    <svg
                        width="30"
                        height="24"
                        viewBox="0 0 30 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <rect x="2" y="4" width="26" height="16" rx="1" />
                        <path d="M7 4V20" />
                        <path d="M7 9H28" />
                        <path d="M11 14H16" />
                        <path d="M20 14H24" />
                    </svg>
                </button>
            </div>

            {/* 📱 DROPDOWN NAVIGATION */}
            {isMenuOpen && (
                <div className="absolute top-full right-0 z-50 flex w-full flex-col gap-5 border-t border-white/10 bg-primary-dark p-6 shadow-xl sm:w-72">
                    {NAV_LINKS.map(({ to, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={to === '/'}
                            onClick={() => setIsMenuOpen(false)}
                            className={({ isActive }) =>
                                twMerge(
                                    'inline-block text-[15px] font-semibold tracking-wide uppercase motion-safe:hover:-translate-y-0.5',
                                    'transition duration-300 hover:text-[#B39565]',
                                    isActive ? 'text-[#B39565]' : 'text-[#F1F5F9]'
                                )
                            }
                        >
                            {label}
                        </NavLink>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navigation;
