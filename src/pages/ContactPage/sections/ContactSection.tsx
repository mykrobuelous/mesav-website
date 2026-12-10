// 📦 LIBRARIES IMPORT
import { useState } from 'react';
import { CircleCheck, Send } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

// 🧱 COMPONENTS IMPORT
import FacebookIcon from '../../../shared/components/icons/FacebookIcon';

// 📇 DATA IMPORT
import { CONTACT_INFO, FACEBOOK_PAGE } from '../../../shared/data/contactInfo';

/* ===================================================================== */
/* 🧩 CONTACT SECTION - Inquiry form and firm contact details */

const SUBJECT_OPTIONS = [
    'General Inquiry',
    'Administrative Law',
    'Litigation',
    'Corporate Law',
    'Family Law',
    'Real Estate Law',
    'Contract Law',
    'Criminal Law',
    'Labor & Employment Law',
];

const LABEL_STYLES = 'text-sm font-medium text-white/80';
const FIELD_STYLES = twMerge(
    'w-full rounded-md border border-white/20 bg-white/5 px-4 py-3 text-base text-white',
    'placeholder:text-white/40 transition-colors duration-300',
    'focus:border-[#B39565] focus:bg-white/10 focus:outline-none'
);

interface Props {
    className?: string;
}

const ContactSection: React.FC<Props> = ({ className }) => {
    const [isSubmitted, setIsSubmitted] = useState(false);

    // TODO: send the form data to a backend or form service (e.g. Formspree, EmailJS)
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitted(true);
    };

    return (
        <section
            className={twMerge(
                'flex w-full flex-col gap-12 bg-navy px-4 py-12',
                'md:px-8 lg:px-12 lg:py-16',
                className
            )}
        >
            {/* 🏷️ SECTION HEADER */}
            <div className="flex flex-col items-center gap-5 text-center">
                <span className="text-sm font-semibold tracking-[0.25em] text-[#B39565] uppercase">
                    Contact Us
                </span>

                <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
                    Let&apos;s Discuss Your Legal Needs
                </h1>

                <div className="h-px w-full bg-[#B39565]" />

                <p className="max-w-3xl text-base leading-relaxed text-white/80 md:text-lg">
                    Have a question or need legal assistance? Send us a message and our team will
                    get back to you as soon as possible.
                </p>
            </div>

            {/* 🗂️ CONTACT CONTENT */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
                {/* 📝 CONTACT FORM */}
                <div className="rounded-xl border border-[#B39565]/70 bg-white/3 p-6 md:p-10">
                    {isSubmitted ? (
                        <div
                            role="status"
                            className="flex h-full min-h-80 flex-col items-center justify-center gap-5 text-center"
                        >
                            <CircleCheck
                                aria-hidden="true"
                                strokeWidth={1.5}
                                className="size-16 text-[#B39565]"
                            />
                            <h2 className="text-2xl font-semibold text-white md:text-3xl">
                                Thank You for Reaching Out
                            </h2>
                            <p className="max-w-md text-base leading-relaxed text-white/75">
                                Your message has been received. A member of our team will contact
                                you shortly.
                            </p>
                            <button
                                type="button"
                                onClick={() => setIsSubmitted(false)}
                                className="text-sm font-semibold text-[#B39565] uppercase underline-offset-4 hover:underline"
                            >
                                Send Another Message
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                            <h2 className="text-2xl font-semibold text-white md:text-3xl">
                                Send Us a Message
                            </h2>

                            {/* 👤 NAME AND EMAIL */}
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <label className="flex flex-col gap-2">
                                    <span className={LABEL_STYLES}>
                                        Full Name <span className="text-[#B39565]">*</span>
                                    </span>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        autoComplete="name"
                                        placeholder="Juan Dela Cruz"
                                        className={FIELD_STYLES}
                                    />
                                </label>

                                <label className="flex flex-col gap-2">
                                    <span className={LABEL_STYLES}>
                                        Email Address <span className="text-[#B39565]">*</span>
                                    </span>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        autoComplete="email"
                                        placeholder="you@example.com"
                                        className={FIELD_STYLES}
                                    />
                                </label>
                            </div>

                            {/* 📞 PHONE AND SUBJECT */}
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <label className="flex flex-col gap-2">
                                    <span className={LABEL_STYLES}>Phone Number</span>
                                    <input
                                        type="tel"
                                        name="phone"
                                        autoComplete="tel"
                                        placeholder="+63 900 000 0000"
                                        className={FIELD_STYLES}
                                    />
                                </label>

                                <label className="flex flex-col gap-2">
                                    <span className={LABEL_STYLES}>
                                        Subject <span className="text-[#B39565]">*</span>
                                    </span>
                                    <select
                                        name="subject"
                                        required
                                        defaultValue=""
                                        className={twMerge(FIELD_STYLES, '[&>option]:text-black')}
                                    >
                                        <option value="" disabled>
                                            Select a subject
                                        </option>
                                        {SUBJECT_OPTIONS.map((option) => (
                                            <option key={option} value={option}>
                                                {option}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            </div>

                            {/* 💬 MESSAGE */}
                            <label className="flex flex-col gap-2">
                                <span className={LABEL_STYLES}>
                                    Message <span className="text-[#B39565]">*</span>
                                </span>
                                <textarea
                                    name="message"
                                    required
                                    rows={6}
                                    placeholder="Briefly describe your legal concern..."
                                    className={twMerge(FIELD_STYLES, 'resize-y')}
                                />
                            </label>

                            {/* 🚀 SUBMIT BUTTON */}
                            <button
                                type="submit"
                                className="flex w-fit items-center gap-3 border border-[#B39565] bg-[#B39565] px-10 py-4 text-sm font-semibold tracking-wider text-navy uppercase transition-colors duration-300 hover:bg-transparent hover:text-[#B39565]"
                            >
                                Send Message
                                <Send aria-hidden="true" className="size-4" />
                            </button>
                        </form>
                    )}
                </div>

                {/* 📇 CONTACT DETAILS */}
                <aside className="flex flex-col gap-6">
                    {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                        <div
                            key={label}
                            className="flex items-start gap-4 rounded-xl border border-[#B39565]/70 bg-white/3 p-6"
                        >
                            <div className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-[#B39565]/40 bg-[#B39565]/10">
                                <Icon
                                    aria-hidden="true"
                                    strokeWidth={1.5}
                                    className="size-6 text-[#B39565]"
                                />
                            </div>

                            <div className="flex flex-col gap-1">
                                <span className="text-sm text-white/60">{label}</span>
                                {href ? (
                                    <a
                                        href={href}
                                        className="text-lg font-semibold text-white transition-colors duration-300 hover:text-[#B39565]"
                                    >
                                        {value}
                                    </a>
                                ) : (
                                    <p className="text-base leading-relaxed text-white">{value}</p>
                                )}
                            </div>
                        </div>
                    ))}

                    {/* 📘 FACEBOOK */}
                    <a
                        href={FACEBOOK_PAGE.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-4 rounded-xl border border-[#B39565]/70 bg-white/3 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B39565] hover:bg-white/7"
                    >
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-[#1877F2]">
                            <FacebookIcon className="size-7 text-white" />
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="text-sm text-white/60">Follow us on Facebook</span>
                            <span className="text-lg font-semibold text-white transition-colors duration-300 group-hover:text-[#B39565]">
                                {FACEBOOK_PAGE.label}
                            </span>
                        </div>
                    </a>
                </aside>
            </div>
        </section>
    );
};

export default ContactSection;
