// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';

// 🧱 SECTIONS IMPORT
import ContactSection from './sections/ContactSection';

/* ===================================================================== */
/*🧩 CONTACT PAGE - Contact information*/

interface Props {
    className?: string;
}

const ContactPage: React.FC<Props> = ({ className }) => {
    return (
        <div className={twMerge('flex flex-col', className)}>
            <ContactSection />
        </div>
    );
};

export default ContactPage;
