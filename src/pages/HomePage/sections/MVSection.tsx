// 📦 LIBRARIES IMPORT
import { Target, Eye } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/* 🧩 MV SECTION - Mission and vision of the law firm */

const MV_CONTENT = [
    {
        title: 'Our Mission',
        icon: Target,
        description:
            'To provide exceptional legal services through integrity, professionalism, and dedication. We strive to protect the rights and interests of our clients by delivering practical, strategic, and effective legal solutions tailored to their individual needs.',
    },
    {
        title: 'Our Vision',
        icon: Eye,
        description:
            'To become a trusted and distinguished law firm recognized for legal excellence, unwavering ethical standards, and meaningful contributions to society. We aspire to build lasting relationships and promote justice through accessible and reliable legal services.',
    },
];

interface Props {
    className?: string;
}

const MVSection: React.FC<Props> = ({ className }) => {
    return (
        <section
            className={twMerge(
                'flex w-full flex-col gap-8 bg-primary px-4 py-12',
                'md:px-8 lg:px-12',
                className
            )}
        >
            {/* 🏷️ SECTION HEADER */}
            <div className="flex flex-col items-center gap-4 text-center">
                <span className="text-sm font-semibold tracking-[0.25em] text-[#B39565] uppercase">
                    Mission & Vision
                </span>

                <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
                    The Principles That Drive Us
                </h2>

                <div className="h-0.5 w-20 bg-[#B39565]" />

                <p className="max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
                    Guided by integrity, excellence, and a commitment to justice, our mission and
                    vision define our purpose and shape the way we serve our clients and community.
                </p>
            </div>

            {/* 🗂️ MISSION AND VISION CARDS */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-10">
                {MV_CONTENT.map(({ title, icon: Icon, description }) => (
                    <article
                        key={title}
                        className={twMerge(
                            'group flex flex-col items-center gap-5',
                            'rounded-xl border border-[#B39565]/40 bg-white/5 p-8 lg:p-10',
                            'transition-all duration-300 hover:-translate-y-1 hover:border-[#B39565] hover:shadow-xl hover:shadow-black/40'
                        )}
                    >
                        {/* 🎯 CARD ICON */}
                        <Icon
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className="size-14 text-[#B39565] transition-transform duration-300 group-hover:scale-110 lg:size-16"
                        />

                        {/* 📝 CARD CONTENT */}
                        <div className="flex flex-col gap-5">
                            <h3 className="text-center text-2xl font-semibold text-[#F1F5F9] md:text-3xl">
                                {title}
                            </h3>

                            <p className="text-base leading-relaxed text-[#F1F5F9]/70 md:text-lg">
                                {description}
                            </p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default MVSection;
