// 📦 LIBRARIES IMPORT
import { ArrowUpRight } from 'lucide-react';
import { NavLink } from 'react-router';
import { twMerge } from 'tailwind-merge';

// 🧱 COMPONENTS IMPORT
import BlogCard from '../../../shared/components/BlogCard';

// 📰 DATA IMPORT
import { BLOG_POSTS } from '../../../shared/data/blogPosts';

/* ===================================================================== */
/* 🧩 BLOG SECTION - Latest legal insights, news, and updates */

const LATEST_POSTS_COUNT = 3;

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
                    Blog
                </span>

                <h2 className="text-3xl font-bold tracking-tight text-navy md:text-4xl lg:text-5xl">
                    News & Updates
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
                {BLOG_POSTS.slice(0, LATEST_POSTS_COUNT).map((post) => (
                    <BlogCard key={post.slug} post={post} />
                ))}
            </div>

            {/* 🔗 VIEW ALL BLOG POSTS */}
            <div className="flex justify-center">
                <NavLink
                    to="/blog"
                    className="flex items-center gap-3 border border-navy bg-navy px-10 py-4 text-sm font-semibold tracking-wider text-white uppercase transition-colors duration-300 hover:border-[#B39565] hover:bg-[#B39565] hover:text-navy"
                >
                    View All Articles
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                </NavLink>
            </div>
        </section>
    );
};

export default BlogSection;
