// 📦 LIBRARIES IMPORT
import {
    Landmark,
    Scale,
    BriefcaseBusiness,
    UsersRound,
    Building2,
    FileText,
    ShieldCheck,
    Handshake,
} from 'lucide-react';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/* 🧩 PRACTICE AREAS SECTION - Legal services offered by the law firm */

const PRACTICE_AREAS = [
    {
        title: 'Administrative Law',
        icon: Landmark,
        description:
            'We assist clients in navigating government regulations, administrative proceedings, and matters involving government agencies.',
    },
    {
        title: 'Litigation',
        icon: Scale,
        description:
            'We provide strategic legal representation in resolving disputes and protecting our clients’ rights before courts and tribunals.',
    },
    {
        title: 'Corporate Law',
        icon: BriefcaseBusiness,
        description:
            'We provide comprehensive legal guidance on business formation, corporate governance, and regulatory compliance.',
    },
    {
        title: 'Family Law',
        icon: UsersRound,
        description:
            'We offer compassionate legal assistance in family-related matters, including marriage, custody, and family disputes.',
    },
    {
        title: 'Real Estate Law',
        icon: Building2,
        description:
            'We assist clients with property transactions, land ownership, lease agreements, and real estate disputes.',
    },
    {
        title: 'Contract Law',
        icon: FileText,
        description:
            'We provide professional assistance in drafting, reviewing, and negotiating contracts to protect our clients’ interests.',
    },
    {
        title: 'Criminal Law',
        icon: ShieldCheck,
        description:
            'We offer dedicated legal representation and defense while safeguarding our clients’ constitutional and legal rights.',
    },
    {
        title: 'Labor & Employment Law',
        icon: Handshake,
        description:
            'We assist employers and employees in addressing workplace disputes, employment agreements, and labor compliance.',
    },
];

interface Props {
    className?: string;
}

const PracticeAreasSection: React.FC<Props> = ({ className }) => {
    return (
        <section
            className={twMerge(
                'flex w-full flex-col gap-10 bg-navy px-4 py-12',
                'md:px-8 lg:px-12 lg:py-16',
                className
            )}
        >
            {/* 🏷️ SECTION HEADER */}
            <div className="flex flex-col gap-5">
                <span className="text-center text-sm font-semibold tracking-[0.25em] text-[#B39565] uppercase">
                    Our Services
                </span>

                <h2 className="text-center text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
                    Our Legal Expertise
                </h2>

                <div className="h-px w-full bg-[#B39565]" />

                <p className="max-w-5xl self-center text-center text-base leading-relaxed text-white/80 md:text-lg">
                    From diverse legal needs to complex cases, we provide comprehensive legal
                    services across a wide range of practice areas tailored to the needs of our
                    clients.
                </p>
            </div>

            {/* ⚖️ PRACTICE AREAS GRID */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {PRACTICE_AREAS.map(({ title, icon: Icon, description }) => (
                    <article
                        key={title}
                        className="group flex min-h-[240px] flex-col items-center gap-4 rounded-lg border border-[#B39565]/70 bg-white/[0.03] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#B39565] hover:bg-white/[0.07] hover:shadow-lg"
                    >
                        {/* ⚖️ PRACTICE AREA ICON */}
                        <Icon
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className="size-10 shrink-0 text-[#B39565] transition-transform duration-300 group-hover:scale-110"
                        />

                        {/* 🏷️ PRACTICE AREA TITLE */}
                        <h3 className="text-xl font-semibold text-white">{title}</h3>

                        {/* 📝 PRACTICE AREA DESCRIPTION */}
                        <p className="text-sm leading-relaxed text-white/75">{description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default PracticeAreasSection;
