// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';

// 🧱 SECTIONS IMPORT
import LawyerSection from './sections/LawyerSection';
import MVSection from './sections/MVSection';

/* ===================================================================== */
/*🧩 ABOUT PAGE - About the firm*/

interface Props {
    className?: string;
}

const AboutPage: React.FC<Props> = ({ className }) => {
    return (
        <div className={twMerge('flex flex-col', className)}>
            <MVSection />
            <LawyerSection />
        </div>
    );
};

export default AboutPage;
