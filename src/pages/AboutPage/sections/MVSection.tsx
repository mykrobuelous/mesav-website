// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';

// 🖼️ ASSETS IMPORT
import missionVisionImage from '../../../shared/assets/mission-vision.png';

/* ===================================================================== */
/* 🧩 MV SECTION - Mission and vision of the law firm */

const MV_CONTENT = [
    {
        title: 'Our Mission',
        description:
            'To provide comprehensive and effective legal services grounded in integrity, professionalism, and excellence. We are committed to protecting the rights and interests of our clients through personalized legal guidance, strategic solutions, and dedicated representation.',
    },
    {
        title: 'Our Vision',
        description:
            'To become a trusted and distinguished law firm recognized for legal excellence, ethical practice, and unwavering commitment to justice. We aspire to build lasting relationships with our clients and contribute to the development of a fair and just society.',
    },
];

interface Props {
    className?: string;
}

const MVSection: React.FC<Props> = ({ className }) => {
    return (
        <section
            className={twMerge(
                'grid w-full grid-cols-1 items-stretch gap-8 bg-primary',
                'lg:grid-cols-[3fr_2fr] lg:gap-12',
                className
            )}
        >
            {/* 📝 MISSION AND VISION CONTENT */}
            <div className="flex flex-col justify-center gap-8 px-4 py-6 lg:pl-12">
                {MV_CONTENT.map(({ title, description }) => (
                    <div key={title} className="flex flex-col gap-5">
                        {/* 🏷️ SECTION TITLE */}
                        <h2 className="text-3xl font-bold tracking-tight text-white uppercase md:text-4xl lg:text-5xl">
                            {title}
                        </h2>

                        {/* ➖ GOLD DIVIDER */}
                        <div className="h-px w-full bg-[#B39565]" />

                        {/* 📄 SECTION DESCRIPTION */}
                        <p className="text-justify text-base leading-relaxed text-white/80">
                            {description}
                        </p>
                    </div>
                ))}
            </div>

            {/* 🖼️ MISSION AND VISION IMAGE */}
            <div className="flex min-h-[320px] items-center justify-center bg-primary p-8 md:p-12 lg:min-h-[450px]">
                <img
                    src={missionVisionImage}
                    alt="Scales of justice representing the firm's legal values"
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover"
                />
            </div>
        </section>
    );
};

export default MVSection;
