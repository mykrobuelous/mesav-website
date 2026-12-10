// 📦 LIBRARIES IMPORT
import { NavLink } from 'react-router';
import { twMerge } from 'tailwind-merge';

// 🖼️ ASSETS IMPORT
import aboutOfficeImage from '../../../shared/assets/about-us-office.png';

/* ===================================================================== */
/* 🧩 ABOUT SECTION - Introduction to the law firm */

interface Props {
    className?: string;
}

const AboutSection: React.FC<Props> = ({ className }) => {
    return (
        <section
            className={twMerge(
                'grid w-full grid-cols-1 items-stretch gap-8 bg-white',
                'lg:grid-cols-[2fr_3fr] lg:gap-12',
                className
            )}
        >
            {/* 🖼️ ABOUT IMAGE */}
            <div className="flex min-h-80 items-center justify-center bg-primary p-8 md:p-12 lg:min-h-112.5">
                <img
                    src={aboutOfficeImage}
                    alt="MESAV Law Firm Office"
                    loading="lazy"
                    className="aspect-3/2 w-full object-cover"
                />
            </div>

            {/* 📝 ABOUT CONTENT */}
            <div className="flex flex-col justify-center gap-6 px-4 py-6 lg:pr-12">
                {/* 🏷️ SECTION TITLE */}
                <div className="flex flex-col gap-4">
                    <span className="text-sm font-semibold tracking-[0.25em] text-[#B39565] uppercase">
                        About Us
                    </span>

                    <h2 className="text-3xl font-bold tracking-tight text-primary md:text-4xl lg:text-5xl">
                        Trusted Counsel, Personal Commitment
                    </h2>

                    <div className="h-0.5 w-20 bg-[#B39565]" />
                </div>

                {/* 📄 SECTION DESCRIPTION */}
                <div className="flex flex-col gap-4 text-justify text-base leading-relaxed text-black/80">
                    <p>
                        MESAV is a law firm dedicated to providing comprehensive legal services and
                        practical solutions to individuals, businesses, and organizations. Our
                        commitment is to deliver professional legal counsel with integrity,
                        excellence, and dedication.
                    </p>

                    <p>
                        We believe that every client deserves personalized attention and a clear
                        understanding of their legal options. Through careful analysis, strategic
                        guidance, and a client-centered approach, we strive to protect our clients'
                        interests and achieve meaningful results.
                    </p>
                </div>

                {/* 🔗 LEARN MORE BUTTON */}
                <NavLink
                    to="/about"
                    className="w-fit border border-primary bg-primary px-9 py-3 text-sm font-semibold text-white uppercase transition-colors duration-300 hover:border-[#B39565] hover:bg-[#B39565] hover:text-primary"
                >
                    Learn More
                </NavLink>
            </div>
        </section>
    );
};

export default AboutSection;
