// 📦 LIBRARIES IMPORT
import { ArrowUpRight } from 'lucide-react';
import { NavLink } from 'react-router';
import { twMerge } from 'tailwind-merge';

// 📰 DATA IMPORT
import type { BlogPost } from '../data/blogPosts';

/* ===================================================================== */
/* 🧩 BLOG CARD - Preview card linking to a single blog article */

const VARIANT_STYLES = {
    light: {
        card: 'border-[#B39565]/40 bg-white hover:border-[#B39565] hover:shadow-lg',
        date: 'text-black/50',
        title: 'text-primary',
        description: 'text-black/70',
        link: 'text-primary',
    },
    dark: {
        card: 'border-[#B39565]/70 bg-white/3 hover:-translate-y-1 hover:border-[#B39565] hover:bg-white/7 hover:shadow-lg',
        date: 'text-white/50',
        title: 'text-white',
        description: 'text-white/75',
        link: 'text-white',
    },
};

interface Props {
    post: BlogPost;
    variant?: keyof typeof VARIANT_STYLES;
    className?: string;
}

const BlogCard: React.FC<Props> = ({ post, variant = 'light', className }) => {
    const { slug, category, title, date, image, description } = post;
    const postUrl = `/blog/${slug}`;
    const styles = VARIANT_STYLES[variant];

    return (
        <article
            className={twMerge(
                'group grid grid-cols-1 overflow-hidden rounded-xl border lg:grid-cols-[2fr_3fr]',
                'transition-all duration-300',
                styles.card,
                className
            )}
        >
            {/* 🖼️ BLOG IMAGE */}
            <NavLink
                to={postUrl}
                tabIndex={-1}
                aria-hidden="true"
                className="relative min-h-60 overflow-hidden bg-primary lg:min-h-75"
            >
                <img
                    src={image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-primary/10" />
            </NavLink>

            {/* 📝 BLOG CONTENT */}
            <div className="flex flex-col justify-center gap-5 p-6 md:p-8">
                {/* 📅 BLOG METADATA */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B39565]/50 pb-3">
                    <span className="text-xs font-semibold tracking-[0.15em] text-[#B39565] uppercase">
                        {category}
                    </span>

                    <span className={twMerge('text-xs font-medium', styles.date)}>{date}</span>
                </div>

                {/* 🏷️ BLOG TITLE */}
                <NavLink to={postUrl}>
                    <h3
                        className={twMerge(
                            'text-2xl leading-tight font-bold tracking-tight md:text-3xl',
                            'transition-colors duration-300 hover:text-[#B39565]',
                            styles.title
                        )}
                    >
                        {title}
                    </h3>
                </NavLink>

                {/* 📄 BLOG DESCRIPTION */}
                <p
                    className={twMerge(
                        'line-clamp-3 text-base leading-relaxed',
                        styles.description
                    )}
                >
                    {description}
                </p>

                {/* 🔗 READ MORE LINK */}
                <NavLink
                    to={postUrl}
                    aria-label={`Read more about ${title}`}
                    className={twMerge(
                        'flex w-fit items-center gap-2 text-sm font-semibold uppercase',
                        'transition-colors duration-300 hover:text-[#B39565]',
                        styles.link
                    )}
                >
                    Read More
                    <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 text-[#B39565] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                </NavLink>
            </div>
        </article>
    );
};

export default BlogCard;
