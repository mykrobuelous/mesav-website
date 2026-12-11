// 🖼️ ASSETS IMPORT
import blogImage1 from '../shared/assets/blog-1.png';
import blogImage2 from '../shared/assets/blog-2.png';
import blogImage3 from '../shared/assets/blog-3.png';

/* ===================================================================== */
/* 📰 BLOG POSTS - Single source of truth for all blog articles */

export interface BlogContentBlock {
    heading?: string;
    paragraphs: string[];
}

export interface BlogPost {
    slug: string;
    category: string;
    title: string;
    date: string;
    author: string;
    readTime: string;
    image: string;
    description: string;
    content: BlogContentBlock[];
}

export const BLOG_POSTS: BlogPost[] = [
    {
        slug: 'understanding-your-legal-rights',
        category: 'Legal Insights',
        title: 'Understanding Your Legal Rights in the Philippines',
        date: 'December 8, 2026',
        author: 'MESAV Law Firm',
        readTime: '5 min read',
        image: blogImage1,
        description:
            'Understanding your legal rights is essential in making informed decisions. Explore the importance of legal awareness and how professional legal guidance can help protect your interests in everyday situations.',
        content: [
            {
                paragraphs: [
                    'Every day, people enter into agreements, sign documents, and make decisions that carry legal consequences, often without realizing it. Renting a home, accepting a job offer, buying a vehicle, or lending money to a friend all involve rights and obligations recognized by law. Knowing what those rights are is the first step toward protecting them.',
                    'Legal awareness is not only for lawyers. A basic understanding of your rights helps you recognize when something is wrong, ask the right questions, and seek help before a small problem becomes a costly dispute.',
                ],
            },
            {
                heading: 'Your Rights Under the Constitution',
                paragraphs: [
                    'The 1987 Philippine Constitution contains a Bill of Rights that protects every person against abuse of government power. These include the right to due process and equal protection of the laws, the right against unreasonable searches and seizures, freedom of speech and expression, and the right to privacy of communication.',
                    'Persons under investigation also have specific protections, including the right to remain silent and the right to competent and independent counsel. Understanding these rights can make a significant difference in how a situation unfolds.',
                ],
            },
            {
                heading: 'Rights in Everyday Transactions',
                paragraphs: [
                    'Beyond the Constitution, many laws govern ordinary dealings. Contracts, leases, employment arrangements, and consumer purchases each come with rights and remedies. For example, a contract generally binds only those who agreed to it, and its terms should be clear and freely accepted by both sides.',
                    'Before signing any document, take time to read it carefully. If a clause is unclear or seems one-sided, it is reasonable to ask for an explanation or for changes. Keep copies of everything you sign and any receipts or correspondence related to the transaction.',
                ],
            },
            {
                heading: 'When to Seek Legal Guidance',
                paragraphs: [
                    'Not every concern requires going to court, but many benefit from early legal advice. If you are being asked to sign an important agreement, are facing a demand letter, have been involved in an accident, or believe your rights have been violated, speaking with a lawyer can help you understand your options.',
                    'A lawyer can explain how the law applies to your specific situation, identify risks you may not have considered, and help you choose a course of action that protects your interests.',
                ],
            },
        ],
    },
    {
        slug: 'legal-guidance-for-businesses',
        category: 'Corporate Law',
        title: 'Building a Strong Legal Foundation for Your Business',
        date: 'December 4, 2026',
        author: 'MESAV Law Firm',
        readTime: '6 min read',
        image: blogImage2,
        description:
            'From business registration to contracts and regulatory compliance, establishing a strong legal foundation is an important step toward protecting your business and supporting its long-term growth.',
        content: [
            {
                paragraphs: [
                    'Starting a business is exciting, but the decisions made in its early days can shape its future for years. Choosing the right structure, registering properly, and putting clear agreements in place help prevent disputes and give your business room to grow.',
                ],
            },
            {
                heading: 'Choosing the Right Business Structure',
                paragraphs: [
                    'In the Philippines, common forms of business include the sole proprietorship, the partnership, and the corporation, including the one person corporation. Each carries different implications for liability, taxation, management, and the ability to raise capital.',
                    'A sole proprietorship is simple to set up, but the owner is personally liable for business debts. Partnerships and corporations involve more formal requirements, yet they can offer clearer rules for ownership and, in the case of corporations, limited liability for shareholders.',
                ],
            },
            {
                heading: 'Registration and Permits',
                paragraphs: [
                    'Depending on the structure, a business is generally registered with the Department of Trade and Industry for sole proprietorships or with the Securities and Exchange Commission for partnerships and corporations. Registration with the Bureau of Internal Revenue and securing the necessary local permits, such as a mayor’s or business permit, are also typically required.',
                    'Certain industries need additional licenses or approvals. Confirming these requirements early helps you avoid penalties and interruptions to your operations.',
                ],
            },
            {
                heading: 'Contracts That Protect You',
                paragraphs: [
                    'Well-drafted contracts are among the most valuable tools a business can have. Agreements with co-founders, suppliers, clients, and employees should clearly set out each party’s responsibilities, payment terms, timelines, and what happens if something goes wrong.',
                    'Relying on verbal understandings or generic templates may save time at first, but it can lead to costly misunderstandings later. Tailored contracts reflect how your business actually operates.',
                ],
            },
            {
                heading: 'Staying Compliant as You Grow',
                paragraphs: [
                    'Legal obligations continue after registration. Annual filings, tax returns, permit renewals, and employment law requirements all need ongoing attention. As your business expands, new regulations may apply.',
                    'Regular legal check-ups help ensure that your business remains compliant and that your contracts and policies keep pace with your growth.',
                ],
            },
        ],
    },
    {
        slug: 'importance-of-legal-consultation',
        category: 'Legal Updates',
        title: 'The Importance of Seeking Professional Legal Advice',
        date: 'December 1, 2026',
        author: 'MESAV Law Firm',
        readTime: '4 min read',
        image: blogImage3,
        description:
            'Seeking legal advice early can help individuals and organizations navigate complex legal matters, understand their available options, and make more informed decisions.',
        content: [
            {
                paragraphs: [
                    'Many people only think of consulting a lawyer when a problem has already escalated. Yet some of the most effective legal help happens much earlier, before documents are signed, before deadlines pass, and before a disagreement turns into a dispute.',
                ],
            },
            {
                heading: 'Why Early Advice Matters',
                paragraphs: [
                    'Legal matters often involve deadlines, procedural requirements, and documentation that can affect the outcome. Missing a filing period or signing an unfavorable agreement can limit your options later.',
                    'Consulting a lawyer early allows you to understand where you stand, what risks you face, and which steps can prevent complications down the road.',
                ],
            },
            {
                heading: 'What to Expect During a Consultation',
                paragraphs: [
                    'A legal consultation is an opportunity to explain your situation and receive guidance on how the law applies to it. Your lawyer will typically ask questions, review relevant documents, and outline possible courses of action along with their advantages and drawbacks.',
                    'To make the most of your consultation, bring copies of important documents, a timeline of events, and a list of questions. Being open and complete in sharing information helps your lawyer give accurate advice.',
                ],
            },
            {
                heading: 'Confidentiality and Trust',
                paragraphs: [
                    'Communications between a client and their lawyer made for the purpose of seeking legal advice are generally protected by attorney-client privilege. This allows you to speak candidly about your concerns.',
                    'Choosing a lawyer you trust, who communicates clearly and keeps you informed, makes the process far more manageable, especially during stressful situations.',
                ],
            },
        ],
    },
];

export const getBlogPostBySlug = (slug: string | undefined): BlogPost | undefined =>
    BLOG_POSTS.find((post) => post.slug === slug);
