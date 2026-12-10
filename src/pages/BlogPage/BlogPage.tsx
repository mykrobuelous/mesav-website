// 📦 LIBRARIES IMPORT
import { twMerge } from 'tailwind-merge';

// 🧱 SECTIONS IMPORT
import BlogSection from './sections/BlogSection';

/* ===================================================================== */
/*🧩 BLOG PAGE - Blog posts*/

interface Props {
    className?: string;
}

const BlogPage: React.FC<Props> = ({ className }) => {
    return (
        <div className={twMerge('flex flex-col', className)}>
            <BlogSection />
        </div>
    );
};

export default BlogPage;
