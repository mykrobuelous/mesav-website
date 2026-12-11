// 📦 LIBRARIES IMPORT
import { Mail, MapPin, Phone } from 'lucide-react';

// 📇 DATA IMPORT
import { PRACTICE_AREAS } from './practiceAreaData';

/* ===================================================================== */
/* 📇 CONTACT INFO - Firm contact details shared by the footer and contact page */

export const CONTACT_INFO = [
    {
        icon: Phone,
        label: 'Phone Number',
        value: '+63 900 000 0000',
        href: 'tel:+639000000000',
    },
    {
        icon: Mail,
        label: 'Email Address',
        value: 'contact@example.com',
        href: 'mailto:contact@example.com',
    },
    {
        icon: MapPin,
        label: 'Office Address',
        value: 'Cagayan de Oro City, Misamis Oriental, Philippines, 9000',
        href: null,
    },
];

export const FACEBOOK_PAGE = {
    label: 'MESAV Law Firm',
    url: 'https://www.facebook.com/',
};

// ✉️ Subject options for the contact form
export const SUBJECT_OPTIONS = ['General Inquiry', ...PRACTICE_AREAS.map(({ title }) => title)];
