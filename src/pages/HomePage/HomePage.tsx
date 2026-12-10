// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';

// 🧱 SECTIONS IMPORT
import HeroSection from './sections/HeroSection';
import AboutUsSection from './sections/AboutUsSection';
import MVSection from './sections/MVSection';
import TestimonySection from './sections/TestimonySection';
import BlogSection from './sections/BlogSection';

/* ===================================================================== */
/*🧩 HOME PAGE - Main home page*/

interface Props {
    className?: string;
}

const HomePage: React.FC<Props> = ({ className }) => {
    return (
        <div className={twMerge('flex flex-col', className)}>
            <HeroSection />
            <AboutUsSection />
            <MVSection />
            <TestimonySection />
            <BlogSection />
        </div>
    );
};

export default HomePage;
