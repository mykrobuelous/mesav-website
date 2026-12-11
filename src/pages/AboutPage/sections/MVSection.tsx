// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';

// 🖼️ ASSETS IMPORT
import missionVisionImage from '../../../shared/assets/mission-vision.png';

// 📇 DATA IMPORT
import { ABOUT_MV_CONTENT } from '../../../data/missionVisionData';

/* ===================================================================== */
/* 🧩 MV SECTION - Mission and vision of the law firm */

interface Props {
    className?: string;
}

const MVSection: React.FC<Props> = ({ className }) => {
    return (
        <section
            className={twMerge(
                'grid w-full grid-cols-1 items-stretch gap-8 bg-navy',
                'lg:grid-cols-[3fr_2fr] lg:gap-12',
                className
            )}
        >
            {/* 📝 MISSION AND VISION CONTENT */}
            <div className="flex flex-col justify-center gap-8 px-4 py-6 lg:pl-12">
                {ABOUT_MV_CONTENT.map(({ title, description }) => (
                    <div key={title} className="flex flex-col gap-5">
                        {/* 🏷️ SECTION TITLE */}
                        <h2 className="text-3xl font-bold tracking-tight text-white uppercase md:text-4xl lg:text-5xl">
                            {title}
                        </h2>

                        {/* ➖ GOLD DIVIDER */}
                        <div className="h-px w-full bg-gold" />

                        {/* 📄 SECTION DESCRIPTION */}
                        <p className="text-justify text-base leading-relaxed text-white/80">
                            {description}
                        </p>
                    </div>
                ))}
            </div>

            {/* 🖼️ MISSION AND VISION IMAGE */}
            <div className="flex min-h-80 items-center justify-center bg-navy p-8 md:p-12 lg:min-h-112.5">
                <img
                    src={missionVisionImage}
                    alt="Scales of justice representing the firm's legal values"
                    loading="lazy"
                    className="aspect-3/2 w-full object-cover"
                />
            </div>
        </section>
    );
};

export default MVSection;
