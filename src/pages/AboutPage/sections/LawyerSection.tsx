// 📦 LIBRARIES IMPORT
import { GraduationCap, Scale, Award } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

// 🖼️ ASSETS IMPORT
import lawyerImage from '../../../shared/assets/lawyer.png';

/* ===================================================================== */
/* 🧩 LAWYERS PAGE - Attorney profiles and professional credentials */

const LAWYERS = [
    {
        id: 1,
        name: 'Atty. Miguel Santos',
        position: 'Managing Partner',
        image: lawyerImage,
        description:
            'Atty. Santos is dedicated to providing strategic legal counsel and effective representation to individuals and businesses. His approach emphasizes integrity, professionalism, and practical solutions to complex legal matters.',
        education: ['Juris Doctor (J.D.)', 'Bachelor of Arts in Political Science'],
        credentials: [
            'Member of the Philippine Bar',
            'Member of the Integrated Bar of the Philippines',
        ],
        practiceAreas: ['Corporate Law', 'Civil Litigation', 'Commercial Law', 'Contract Law'],
    },
    {
        id: 2,
        name: 'Atty. Isabella Reyes',
        position: 'Senior Partner',
        image: lawyerImage,
        description:
            'Atty. Reyes provides thoughtful and comprehensive legal guidance to clients navigating personal and professional legal concerns. She is committed to protecting her clients’ rights through careful analysis and dedicated representation.',
        education: ['Juris Doctor (J.D.)', 'Bachelor of Science in Legal Management'],
        credentials: [
            'Member of the Philippine Bar',
            'Member of the Integrated Bar of the Philippines',
        ],
        practiceAreas: ['Family Law', 'Labor Law', 'Civil Law', 'Estate Planning'],
    },
    {
        id: 3,
        name: 'Atty. Gabriel Mendoza',
        position: 'Associate Lawyer',
        image: lawyerImage,
        description:
            'Atty. Mendoza focuses on delivering accessible and responsive legal services. He approaches every legal matter with diligence, attention to detail, and a strong commitment to protecting the interests of his clients.',
        education: ['Juris Doctor (J.D.)', 'Bachelor of Arts in Philosophy'],
        credentials: [
            'Member of the Philippine Bar',
            'Member of the Integrated Bar of the Philippines',
        ],
        practiceAreas: [
            'Criminal Law',
            'Administrative Law',
            'Real Estate Law',
            'Legal Consultancy',
        ],
    },
];

interface Props {
    className?: string;
}

const Lawyers: React.FC<Props> = ({ className }) => {
    return (
        <div
            className={twMerge(
                'flex w-full flex-col gap-16 bg-white px-4 py-12',
                'md:px-8 lg:px-16 lg:py-20',
                className
            )}
        >
            {/* 🏷️ PAGE HEADER */}
            <div className="flex flex-col gap-5">
                <span className="text-sm font-semibold tracking-[0.25em] text-[#B39565] uppercase">
                    Meet Our Team
                </span>

                <h1 className="text-4xl font-bold tracking-tight text-primary md:text-5xl lg:text-6xl">
                    Our Lawyers
                </h1>

                <div className="h-px w-full bg-[#B39565]" />

                <p className="max-w-5xl text-base leading-relaxed text-black/80 md:text-lg">
                    Meet our team of dedicated legal professionals committed to delivering
                    exceptional legal services through integrity, expertise, and a shared commitment
                    to justice.
                </p>

                <span className="text-sm text-black/60">
                    Sample profiles for demonstration purposes only.
                </span>
            </div>

            {/* ⚖️ LAWYER PROFILES */}
            <div className="flex flex-col gap-16 lg:gap-24">
                {LAWYERS.map(
                    (
                        {
                            id,
                            name,
                            position,
                            image,
                            description,
                            education,
                            credentials,
                            practiceAreas,
                        },
                        index
                    ) => (
                        <article
                            key={id}
                            className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-5 lg:gap-12"
                        >
                            {/* 🖼️ LAWYER PORTRAIT */}
                            <div
                                className={twMerge(
                                    'group flex items-center justify-center',
                                    'overflow-hidden bg-primary p-8',
                                    'md:p-10 lg:col-span-2',
                                    index % 2 !== 0 && 'lg:order-last'
                                )}
                            >
                                <div className="relative w-full overflow-hidden">
                                    <img
                                        src={image}
                                        alt={name}
                                        loading="lazy"
                                        className="aspect-3/4 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                    />

                                    {/* 🎨 GOLD IMAGE FRAME */}
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-3 border border-[#B39565]/70"
                                    />
                                </div>
                            </div>

                            {/* 📝 LAWYER INFORMATION */}
                            <div className="flex flex-col justify-center gap-6 px-2 py-4 lg:col-span-3">
                                {/* 👤 NAME AND POSITION */}
                                <div className="flex flex-col gap-2">
                                    <span className="text-sm font-semibold tracking-[0.2em] text-[#B39565] uppercase">
                                        {position}
                                    </span>

                                    <h2 className="text-3xl font-bold tracking-tight text-primary md:text-4xl lg:text-5xl">
                                        {name}
                                    </h2>
                                </div>

                                <div className="h-px w-full bg-[#B39565]" />

                                {/* 📄 PROFESSIONAL BIOGRAPHY */}
                                <p className="text-justify text-base leading-relaxed text-black/80">
                                    {description}
                                </p>

                                {/* 🎓 EDUCATIONAL BACKGROUND */}
                                <div className="flex flex-col gap-3">
                                    <div className="flex items-center gap-3">
                                        <GraduationCap
                                            aria-hidden="true"
                                            strokeWidth={1.5}
                                            className="size-6 text-[#B39565]"
                                        />

                                        <h3 className="text-lg font-semibold text-primary">
                                            Educational Background
                                        </h3>
                                    </div>

                                    <ul className="ml-9 flex list-disc flex-col gap-2 text-sm leading-relaxed text-black/70 marker:text-[#B39565] md:text-base">
                                        {education.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </div>

                                {/* 🏅 PROFESSIONAL CREDENTIALS */}
                                <div className="flex flex-col gap-3">
                                    <div className="flex items-center gap-3">
                                        <Award
                                            aria-hidden="true"
                                            strokeWidth={1.5}
                                            className="size-6 text-[#B39565]"
                                        />

                                        <h3 className="text-lg font-semibold text-primary">
                                            Professional Credentials
                                        </h3>
                                    </div>

                                    <ul className="ml-9 flex list-disc flex-col gap-2 text-sm leading-relaxed text-black/70 marker:text-[#B39565] md:text-base">
                                        {credentials.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </div>

                                {/* ⚖️ AREAS OF PRACTICE */}
                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center gap-3">
                                        <Scale
                                            aria-hidden="true"
                                            strokeWidth={1.5}
                                            className="size-6 text-[#B39565]"
                                        />

                                        <h3 className="text-lg font-semibold text-primary">
                                            Areas of Practice
                                        </h3>
                                    </div>

                                    <div className="flex flex-wrap gap-3">
                                        {practiceAreas.map((area) => (
                                            <span
                                                key={area}
                                                className="rounded-sm border border-[#B39565]/50 bg-[#B39565]/5 px-4 py-2 text-sm font-medium text-primary"
                                            >
                                                {area}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </article>
                    )
                )}
            </div>
        </div>
    );
};

export default Lawyers;
