// 🖼️ ASSETS IMPORT
import lawyerImage from '../shared/assets/lawyer.png';

/* ===================================================================== */
/* 👔 LAWYERS - Attorney profiles and professional credentials */

export const LAWYERS = [
    {
        id: 1,
        name: 'Atty. Miguel Santos',
        position: 'Managing Partner',
        image: lawyerImage,
        description:
            'Atty. Santos is dedicated to providing strategic legal counsel and effective representation to individuals and businesses. His approach emphasizes integrity, professionalism, and practical solutions to complex legal matters.',
        education: ['Juris Doctor (J.D.)', 'Bachelor of Arts in Political Science'],
        credentials: [
            'Member of the Philippine Bar',
            'Member of the Integrated Bar of the Philippines',
        ],
        practiceAreas: ['Corporate Law', 'Civil Litigation', 'Commercial Law', 'Contract Law'],
    },
    {
        id: 2,
        name: 'Atty. Isabella Reyes',
        position: 'Senior Partner',
        image: lawyerImage,
        description:
            'Atty. Reyes provides thoughtful and comprehensive legal guidance to clients navigating personal and professional legal concerns. She is committed to protecting her clients’ rights through careful analysis and dedicated representation.',
        education: ['Juris Doctor (J.D.)', 'Bachelor of Science in Legal Management'],
        credentials: [
            'Member of the Philippine Bar',
            'Member of the Integrated Bar of the Philippines',
        ],
        practiceAreas: ['Family Law', 'Labor Law', 'Civil Law', 'Estate Planning'],
    },
    {
        id: 3,
        name: 'Atty. Gabriel Mendoza',
        position: 'Associate Lawyer',
        image: lawyerImage,
        description:
            'Atty. Mendoza focuses on delivering accessible and responsive legal services. He approaches every legal matter with diligence, attention to detail, and a strong commitment to protecting the interests of his clients.',
        education: ['Juris Doctor (J.D.)', 'Bachelor of Arts in Philosophy'],
        credentials: [
            'Member of the Philippine Bar',
            'Member of the Integrated Bar of the Philippines',
        ],
        practiceAreas: [
            'Criminal Law',
            'Administrative Law',
            'Real Estate Law',
            'Legal Consultancy',
        ],
    },
];
