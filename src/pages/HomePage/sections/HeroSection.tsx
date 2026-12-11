// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';

// 🖼️ ASSETS IMPORT
import heroImage from '../../../shared/assets/hero-section.png';

/* ===================================================================== */
/* 🧩 HERO SECTION - Main introduction of the home page */

interface Props {
    className?: string;
}

const HeroSection: React.FC<Props> = ({ className }) => {
    return (
        <section
            className={twMerge(
                'relative isolate flex h-[calc(100svh-5.8125rem)] w-full items-end overflow-hidden rounded-lg',
                className
            )}
        >
            {/* 🖼️ BACKGROUND IMAGE */}
            <img
                src={heroImage}
                alt=""
                fetchPriority="high"
                className="absolute inset-0 -z-20 size-full object-cover object-center"
            />

            {/* 🎨 BACKGROUND OVERLAY */}
            <div className="absolute inset-0 -z-10 bg-linear-to-r from-white/40 to-transparent" />

            {/* 📝 HERO CONTENT */}
            <div className="w-full px-6 py-8 md:px-10 md:py-12 lg:px-16 lg:py-14">
                <div className="flex max-w-2xl flex-col gap-4">
                    <h1 className="text-4xl leading-[1.05] font-bold tracking-tight text-charcoal md:text-6xl lg:text-7xl">
                        Legal Excellence.
                        <br />
                        Trusted Counsel.
                    </h1>

                    <p className="max-w-md text-sm leading-relaxed text-charcoal/80 md:text-base">
                        Providing thoughtful legal guidance and strategic solutions to individuals,
                        businesses, and organizations.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
