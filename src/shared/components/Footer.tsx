// 📦 LIBRARIES IMPORT
import { NavLink } from 'react-router';
import { twMerge } from 'tailwind-merge';

// 🖼️ ASSETS IMPORT
import logoImage from '../assets/logo.png';

// 📇 DATA IMPORT
import { CONTACT_INFO } from '../data/contactInfo';

/* ===================================================================== */
/* 🧩 FOOTER - Law firm information and contact details */

const CURRENT_YEAR = new Date().getFullYear();

interface Props {
    className?: string;
}

const Footer: React.FC<Props> = ({ className }) => {
    return (
        <footer
            className={twMerge(
                'flex w-full flex-col gap-12 bg-primary-dark px-6 pt-12',
                'md:px-10 lg:px-16 lg:pt-16',
                className
            )}
        >
            {/* 🖼️ BRAND LOGO */}
            <div className="flex justify-center">
                <NavLink to="/">
                    <img
                        src={logoImage}
                        alt="MESAV Law Firm"
                        loading="lazy"
                        className="size-28 object-contain"
                    />
                </NavLink>
            </div>

            {/* ➖ SECTION DIVIDER */}
            <div className="h-px w-full bg-[#B39565]/30" />

            {/* 🗂️ FOOTER CONTENT */}
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-24">
                {/* 🏛️ LAW FIRM INFORMATION */}
                <div className="flex flex-col gap-5">
                    <h2 className="text-lg font-semibold tracking-wider text-[#B39565] uppercase">
                        MESAV Law Firm
                    </h2>

                    <p className="max-w-xl text-base leading-loose text-white/75">
                        Navigating the complexities of the legal landscape requires trusted guidance
                        and professional expertise. At MESAV, we are committed to providing
                        comprehensive legal solutions tailored to the unique needs of our clients.
                    </p>

                    <p className="max-w-xl text-base leading-loose text-white/75">
                        Guided by integrity, excellence, and dedication, we strive to protect our
                        clients' interests and deliver meaningful legal solutions.
                    </p>
                </div>

                {/* 📞 CONTACT INFORMATION */}
                <div className="flex flex-col gap-5">
                    <h2 className="text-lg font-semibold tracking-wider text-[#B39565] uppercase">
                        Contact Information
                    </h2>

                    <address className="flex flex-col gap-6 not-italic">
                        {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                            <div key={label} className="flex items-start gap-4">
                                {/* 📍 CONTACT ICON */}
                                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-[#B39565]/30 bg-[#B39565]/10">
                                    <Icon
                                        aria-hidden="true"
                                        strokeWidth={1.5}
                                        className="size-5 text-[#B39565]"
                                    />
                                </div>

                                {/* 📝 CONTACT DETAILS */}
                                <div className="flex flex-col gap-1">
                                    <span className="text-sm text-white/50">{label}</span>

                                    {href ? (
                                        <a
                                            href={href}
                                            className="text-base text-white/80 transition-colors duration-300 hover:text-[#B39565]"
                                        >
                                            {value}
                                        </a>
                                    ) : (
                                        <p className="max-w-sm text-base leading-relaxed text-white/80">
                                            {value}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </address>
                </div>
            </div>

            {/* ©️ COPYRIGHT SECTION */}
            <div className="flex flex-col items-center justify-between gap-4 border-t border-[#B39565]/30 py-6 md:flex-row">
                <p className="text-center text-sm text-white/50">
                    &copy; {CURRENT_YEAR} MESAV Law Firm. All Rights Reserved.
                </p>

                <div className="flex flex-wrap justify-center gap-6">
                    <NavLink
                        to="/privacy-policy"
                        className="text-sm text-white/50 transition-colors duration-300 hover:text-[#B39565]"
                    >
                        Privacy Policy
                    </NavLink>

                    <NavLink
                        to="/terms-and-conditions"
                        className="text-sm text-white/50 transition-colors duration-300 hover:text-[#B39565]"
                    >
                        Terms & Conditions
                    </NavLink>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
