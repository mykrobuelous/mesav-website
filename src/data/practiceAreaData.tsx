// 📦 LIBRARIES IMPORT
import { BriefcaseBusiness, Calculator, HandCoins, LandPlot, Scale, Stamp } from 'lucide-react';

/* ===================================================================== */
/* ⚖️ PRACTICE AREAS - Legal services offered by the law firm */

export const PRACTICE_AREAS = [
    {
        code: 'BR',
        title: 'Business Registration',
        icon: BriefcaseBusiness,
        description:
            'We help entrepreneurs and companies establish, register, and organize their businesses on a strong legal foundation.',
    },
    {
        code: 'TAC',
        title: 'Tax and Audit / Corporate Compliance',
        icon: Calculator,
        description:
            'We guide clients through taxation, audits, and corporate requirements to stay compliant and reduce legal risk.',
    },
    {
        code: 'LDR',
        title: 'Litigation and Dispute Resolution',
        icon: Scale,
        description:
            'We represent clients in court, negotiation, and mediation, protecting their rights through diligent preparation.',
    },
    {
        code: 'LR',
        title: 'Land Registration',
        icon: LandPlot,
        description:
            'We assist with land registration, title transfers, and property transactions to secure our clients’ property rights.',
    },
    {
        code: 'DN',
        title: 'Documentation and Notarial Services',
        icon: Stamp,
        description:
            'We draft and review contracts, affidavits, deeds, and other legal documents, and provide notarial services.',
    },
    {
        code: 'CC',
        title: 'Collection Cases',
        icon: HandCoins,
        description:
            'We help recover unpaid debts and financial claims through demand letters, negotiation, settlement, and legal action.',
    },
];
