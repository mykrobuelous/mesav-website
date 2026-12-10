// 📦 LIBRARIES IMPORT
import { createBrowserRouter, Outlet, RouterProvider, ScrollRestoration } from 'react-router';
import { twMerge } from 'tailwind-merge';

// 🧱 COMPONENTS IMPORT
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

// 📄 PAGES IMPORT
import HomePage from '../../pages/HomePage/HomePage';
import AboutPage from '../../pages/AboutPage/AboutPage';
import PracticeAreaPage from '../../pages/PracticeAreaPage/PracticeAreaPage';
import BlogPage from '../../pages/BlogPage/BlogPage';
import BlogPostPage from '../../pages/BlogPostPage/BlogPostPage';
import ContactPage from '../../pages/ContactPage/ContactPage';

/* ===================================================================== */
/*🧩 ROOT LAYOUT - Shared shell rendered around every page*/

const RootLayout = () => {
    return (
        <div className="flex min-h-screen w-full flex-col bg-background">
            <Navigation />
            <main className="flex-1">
                <Outlet />
            </main>
            <Footer />
            <ScrollRestoration />
        </div>
    );
};

/* ===================================================================== */
/*🗺️ ROUTER - Route definitions*/

const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,
        children: [
            { index: true, element: <HomePage /> },
            { path: 'about', element: <AboutPage /> },
            { path: 'practice-areas', element: <PracticeAreaPage /> },
            { path: 'blog', element: <BlogPage /> },
            { path: 'blog/:slug', element: <BlogPostPage /> },
            { path: 'contact', element: <ContactPage /> },
        ],
    },
]);

/* ===================================================================== */
/*🧩 APP LAYOUT - Main Router Area*/

interface Props {
    className?: string;
}

const AppLayout: React.FC<Props> = ({ className }) => {
    return (
        <div className={twMerge('', className)}>
            <RouterProvider router={router} />
        </div>
    );
};

export default AppLayout;
