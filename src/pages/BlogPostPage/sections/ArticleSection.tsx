// 📦 LIBRARIES IMPORT
import { ArrowLeft, CalendarDays, Clock, UserRound } from 'lucide-react';
import { NavLink } from 'react-router';
import { twMerge } from 'tailwind-merge';

// 📰 DATA IMPORT
import type { BlogPost } from '../../../shared/data/blogPosts';

/* ===================================================================== */
/* 🧩 ARTICLE SECTION - Full content of a single blog article */

interface Props {
    post: BlogPost;
    className?: string;
}

const ArticleSection: React.FC<Props> = ({ post, className }) => {
    const { category, title, date, author, readTime, image, content } = post;

    return (
        <article className={twMerge('flex w-full flex-col bg-white', className)}>
            {/* 🖼️ ARTICLE HERO */}
            <header className="relative isolate flex min-h-100 w-full items-end overflow-hidden bg-primary lg:min-h-130">
                <img
                    src={image}
                    alt=""
                    fetchPriority="high"
                    className="absolute inset-0 -z-20 size-full object-cover"
                />

                <div className="absolute inset-0 -z-10 bg-linear-to-t from-primary-dark via-primary-dark/70 to-transparent" />

                <div className="mx-auto flex w-full max-w-4xl flex-col gap-5 px-4 py-10 md:px-8 lg:py-14">
                    <span className="text-sm font-semibold tracking-[0.25em] text-[#B39565] uppercase">
                        {category}
                    </span>

                    <h1 className="text-3xl leading-tight font-bold tracking-tight text-white md:text-5xl">
                        {title}
                    </h1>

                    {/* 📅 ARTICLE METADATA */}
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/75">
                        <span className="flex items-center gap-2">
                            <UserRound aria-hidden="true" className="size-4 text-[#B39565]" />
                            {author}
                        </span>
                        <span className="flex items-center gap-2">
                            <CalendarDays aria-hidden="true" className="size-4 text-[#B39565]" />
                            {date}
                        </span>
                        <span className="flex items-center gap-2">
                            <Clock aria-hidden="true" className="size-4 text-[#B39565]" />
                            {readTime}
                        </span>
                    </div>
                </div>
            </header>

            {/* 📄 ARTICLE BODY */}
            <div className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 py-12 md:px-8 lg:py-16">
                {content.map(({ heading, paragraphs }, index) => (
                    <section key={heading ?? index} className="flex flex-col gap-4">
                        {heading && (
                            <h2 className="text-2xl font-bold tracking-tight text-primary md:text-3xl">
                                {heading}
                            </h2>
                        )}

                        {paragraphs.map((paragraph) => (
                            <p
                                key={paragraph.slice(0, 40)}
                                className="text-base leading-loose text-black/80 md:text-lg"
                            >
                                {paragraph}
                            </p>
                        ))}
                    </section>
                ))}

                {/* ⚠️ DISCLAIMER */}
                <p className="border-l-2 border-[#B39565] bg-[#B39565]/5 px-5 py-4 text-sm leading-relaxed text-black/60">
                    This article is for general information only and does not constitute legal
                    advice. For guidance on your specific situation, please consult a lawyer.
                </p>

                {/* 🔙 BACK TO BLOG */}
                <NavLink
                    to="/blog"
                    className="flex w-fit items-center gap-2 border-t border-[#B39565]/40 pt-8 text-sm font-semibold text-primary uppercase transition-colors duration-300 hover:text-[#B39565]"
                >
                    <ArrowLeft aria-hidden="true" className="size-4 text-[#B39565]" />
                    Back to All Articles
                </NavLink>
            </div>
        </article>
    );
};

export default ArticleSection;
