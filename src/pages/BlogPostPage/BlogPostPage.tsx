// 📦 LIBRARIES IMPORT
import { NavLink, useParams } from 'react-router';
import { twMerge } from 'tailwind-merge';

// 🧱 SECTIONS IMPORT
import ArticleSection from './sections/ArticleSection';

// 📰 DATA IMPORT
import { getBlogPostBySlug } from '../../shared/data/blogPosts';

/* ===================================================================== */
/*🧩 BLOG POST PAGE - Single blog article, selected by the URL slug*/

interface Props {
    className?: string;
}

const BlogPostPage: React.FC<Props> = ({ className }) => {
    const { slug } = useParams();
    const post = getBlogPostBySlug(slug);

    if (!post) {
        return (
            <div
                className={twMerge(
                    'flex min-h-[60svh] flex-col items-center justify-center gap-6 bg-white px-4 text-center',
                    className
                )}
            >
                <h1 className="text-3xl font-bold tracking-tight text-primary md:text-4xl">
                    Article Not Found
                </h1>
                <p className="text-base text-black/70">
                    The article you are looking for does not exist or may have been moved.
                </p>
                <NavLink
                    to="/blog"
                    className="border border-primary bg-primary px-9 py-3 text-sm font-semibold text-white uppercase transition-colors duration-300 hover:border-[#B39565] hover:bg-[#B39565] hover:text-primary"
                >
                    Back to Blog
                </NavLink>
            </div>
        );
    }

    return (
        <div className={twMerge('flex flex-col', className)}>
            <ArticleSection post={post} />
        </div>
    );
};

export default BlogPostPage;
