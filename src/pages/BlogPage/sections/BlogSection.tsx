// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';

// 🧱 COMPONENTS IMPORT
import BlogCard from '../../../shared/components/BlogCard';

// 📰 DATA IMPORT
import { BLOG_POSTS } from '../../../shared/data/blogPosts';

/* ===================================================================== */
/* 🧩 BLOG SECTION - List of all blog articles */

interface Props {
    className?: string;
}

const BlogSection: React.FC<Props> = ({ className }) => {
    return (
        <section
            className={twMerge(
                'flex w-full flex-col gap-10 bg-navy px-4 py-12',
                'md:px-8 lg:px-12 lg:py-16',
                className
            )}
        >
            {/* 🏷️ SECTION HEADER */}
            <div className="flex flex-col items-center gap-5 text-center">
                <span className="text-sm font-semibold tracking-[0.25em] text-[#B39565] uppercase">
                    Blog
                </span>

                <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
                    News & Updates
                </h1>

                <div className="h-px w-full bg-[#B39565]" />

                <p className="max-w-5xl text-base leading-relaxed text-white/80 md:text-lg">
                    Stay informed with our latest legal insights, articles, developments, and
                    updates. Discover perspectives on legal matters that affect individuals,
                    businesses, and communities.
                </p>
            </div>

            {/* 🗂️ BLOG ARTICLES */}
            <div className="flex flex-col gap-8">
                {BLOG_POSTS.map((post) => (
                    <BlogCard key={post.slug} post={post} variant="dark" />
                ))}
            </div>
        </section>
    );
};

export default BlogSection;
