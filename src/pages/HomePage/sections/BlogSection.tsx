// 📦 LIBRARIES IMPORT
import { ArrowUpRight } from 'lucide-react';
import { NavLink } from 'react-router';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/* 🧩 BLOG SECTION - Latest legal insights, news, and updates */

const BLOG_POSTS = [
    {
        id: 1,
        slug: 'understanding-your-legal-rights',
        category: 'Legal Insights',
        title: 'Understanding Your Legal Rights in the Philippines',
        date: 'December 8, 2026',
        image: '/images/blog/legal-rights.jpg',
        description:
            'Understanding your legal rights is essential in making informed decisions. Explore the importance of legal awareness and how professional legal guidance can help protect your interests in everyday situations.',
    },
    {
        id: 2,
        slug: 'legal-guidance-for-businesses',
        category: 'Corporate Law',
        title: 'Building a Strong Legal Foundation for Your Business',
        date: 'December 4, 2026',
        image: '/images/blog/corporate-law.jpg',
        description:
            'From business registration to contracts and regulatory compliance, establishing a strong legal foundation is an important step toward protecting your business and supporting its long-term growth.',
    },
    {
        id: 3,
        slug: 'importance-of-legal-consultation',
        category: 'Legal Updates',
        title: 'The Importance of Seeking Professional Legal Advice',
        date: 'December 1, 2026',
        image: '/images/blog/legal-consultation.jpg',
        description:
            'Seeking legal advice early can help individuals and organizations navigate complex legal matters, understand their available options, and make more informed decisions.',
    },
];

interface Props {
    className?: string;
}

const BlogSection: React.FC<Props> = ({ className }) => {
    return (
        <section
            className={twMerge(
                'flex w-full flex-col gap-10 bg-white px-4 py-12',
                'md:px-8 lg:px-12 lg:py-16',
                className
            )}
        >
            {/* 🏷️ SECTION HEADER */}
            <div className="flex flex-col items-center gap-5 text-center">
                <span className="text-sm font-semibold tracking-[0.25em] text-[#B39565] uppercase">
                    News & Updates
                </span>

                <h2 className="text-3xl font-bold tracking-tight text-[#101424] md:text-4xl lg:text-5xl">
                    Law Bytes
                </h2>

                <div className="h-px w-full bg-[#B39565]" />

                <p className="max-w-5xl text-base leading-relaxed text-black/80 md:text-lg">
                    Stay informed with our latest legal insights, articles, developments, and
                    updates. Discover perspectives on legal matters that affect individuals,
                    businesses, and communities.
                </p>
            </div>

            {/* 🗂️ BLOG ARTICLES */}
            <div className="flex flex-col gap-8">
                {BLOG_POSTS.map(({ id, slug, category, title, date, image, description }) => (
                    <article
                        key={id}
                        className="group grid grid-cols-1 overflow-hidden rounded-xl border border-[#B39565]/40 bg-white transition-all duration-300 hover:border-[#B39565] hover:shadow-lg lg:grid-cols-[2fr_3fr]"
                    >
                        {/* 🖼️ BLOG IMAGE */}
                        <NavLink
                            to={`/blog/${slug}`}
                            tabIndex={-1}
                            aria-hidden="true"
                            className="relative min-h-60 overflow-hidden bg-[#101424] lg:min-h-75"
                        >
                            <img
                                src={image}
                                alt=""
                                loading="lazy"
                                className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-[#101424]/10" />
                        </NavLink>

                        {/* 📝 BLOG CONTENT */}
                        <div className="flex flex-col justify-center gap-5 p-6 md:p-8">
                            {/* 📅 BLOG METADATA */}
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B39565]/50 pb-3">
                                <span className="text-xs font-semibold tracking-[0.15em] text-[#B39565] uppercase">
                                    {category}
                                </span>

                                <span className="text-xs font-medium text-black/50">{date}</span>
                            </div>

                            {/* 🏷️ BLOG TITLE */}
                            <NavLink to={`/blog/${slug}`}>
                                <h3 className="text-2xl leading-tight font-bold tracking-tight text-[#101424] transition-colors duration-300 hover:text-[#B39565] md:text-3xl">
                                    {title}
                                </h3>
                            </NavLink>

                            {/* 📄 BLOG DESCRIPTION */}
                            <p className="line-clamp-3 text-base leading-relaxed text-black/70">
                                {description}
                            </p>

                            {/* 🔗 READ MORE LINK */}
                            <NavLink
                                to={`/blog/${slug}`}
                                aria-label={`Read more about ${title}`}
                                className="flex w-fit items-center gap-2 text-sm font-semibold text-[#101424] uppercase transition-colors duration-300 hover:text-[#B39565]"
                            >
                                Read More
                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="size-4 text-[#B39565] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </NavLink>
                        </div>
                    </article>
                ))}
            </div>

            {/* 🔗 VIEW ALL BLOG POSTS */}
            <div className="flex justify-center">
                <NavLink
                    to="/blog"
                    className="flex items-center gap-3 border border-[#101424] bg-[#101424] px-10 py-4 text-sm font-semibold tracking-wider text-white uppercase transition-colors duration-300 hover:border-[#B39565] hover:bg-[#B39565] hover:text-[#101424]"
                >
                    View All Articles
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                </NavLink>
            </div>
        </section>
    );
};

export default BlogSection;
