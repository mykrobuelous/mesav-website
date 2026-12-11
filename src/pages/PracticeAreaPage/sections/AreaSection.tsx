// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';

// 📇 DATA IMPORT
import { PRACTICE_AREAS } from '../../../data/practiceAreaData';

/* ===================================================================== */
/* 🧩 PRACTICE AREAS SECTION - Legal services offered by the law firm */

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
                <span className="text-center text-sm font-semibold tracking-[0.25em] text-gold uppercase">
                    Our Services
                </span>

                <h2 className="text-center text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
                    Our Legal Expertise
                </h2>

                <div className="h-px w-full bg-gold" />

                <p className="max-w-5xl self-center text-center text-base leading-relaxed text-white/80 md:text-lg">
                    From diverse legal needs to complex cases, we provide comprehensive legal
                    services across a wide range of practice areas tailored to the needs of our
                    clients.
                </p>
            </div>

            {/* ⚖️ PRACTICE AREAS GRID */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {PRACTICE_AREAS.map(({ title, icon: Icon, description }) => (
                    <article
                        key={title}
                        className="group flex min-h-60 flex-col items-center gap-4 rounded-lg border border-gold/70 bg-white/[0.03] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-white/[0.07] hover:shadow-lg"
                    >
                        {/* ⚖️ PRACTICE AREA ICON */}
                        <Icon
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className="size-10 shrink-0 text-gold transition-transform duration-300 group-hover:scale-110"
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
