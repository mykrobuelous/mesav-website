// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';

// 🧱 SECTIONS IMPORT
import AreaSection from './sections/AreaSection';

/* ===================================================================== */
/*🧩 PRACTICE AREA PAGE - Practice areas*/

interface Props {
    className?: string;
}

const PracticeAreaPage: React.FC<Props> = ({ className }) => {
    return (
        <div className={twMerge('flex flex-col', className)}>
            <AreaSection />
        </div>
    );
};

export default PracticeAreaPage;
