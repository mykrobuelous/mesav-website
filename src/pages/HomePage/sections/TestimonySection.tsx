// 📦 LIBRARIES IMPORT
import { Quote } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

/* ===================================================================== */
/* 🧩 TESTIMONY SECTION - Client experiences and feedback */

const TESTIMONIALS = [
    {
        name: 'Maria S.',
        role: 'Individual Client',
        initials: 'MS',
        testimony:
            'The team provided clear and professional guidance throughout my legal concerns. They took the time to understand my situation and made every step of the process easier to understand.',
    },
    {
        name: 'John D.',
        role: 'Business Client',
        initials: 'JD',
        testimony:
            'Their professionalism, attention to detail, and dedication gave us confidence in handling our business legal matters. We truly appreciated their practical and thoughtful approach.',
    },
    {
        name: 'Angela R.',
        role: 'Individual Client',
        initials: 'AR',
        testimony:
            'I appreciated how approachable and responsive the legal team was. Their commitment to keeping me informed throughout the process made a difficult situation much more manageable.',
    },
];

interface Props {
    className?: string;
}

const TestimonySection: React.FC<Props> = ({ className }) => {
    return (
        <section
            className={twMerge(
                'flex w-full flex-col gap-10 bg-navy px-6 py-16',
                'md:px-10 lg:px-16 lg:py-20',
                className
            )}
        >
            {/* 🏷️ SECTION HEADER */}
            <div className="flex flex-col items-center gap-4 text-center">
                <span className="text-sm font-semibold tracking-[0.25em] text-[#B39565] uppercase">
                    Testimonials
                </span>

                <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
                    What Our Clients Say
                </h2>

                <div className="h-0.5 w-20 bg-[#B39565]" />

                <p className="max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
                    Trust, professionalism, and dedication are at the heart of our commitment to
                    every client we serve.
                </p>

                {/* SAMPLE CONTENT NOTICE */}
                <span className="text-xs text-white/60">
                    Illustrative testimonials — not actual client feedback.
                </span>
            </div>

            {/* 🗂️ TESTIMONIAL CARDS */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {TESTIMONIALS.map(({ name, role, initials, testimony }) => (
                    <article
                        key={name}
                        className="group flex min-h-80 flex-col gap-6 rounded-xl border border-[#B39565]/40 bg-white/5 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#B39565] hover:bg-white/10"
                    >
                        {/* 💬 QUOTATION ICON */}
                        <Quote
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className="size-6 rotate-180 text-[#B39565] transition-transform duration-300 group-hover:scale-110 md:size-10"
                        />

                        {/* 📝 CLIENT TESTIMONY */}
                        <blockquote className="flex-1">
                            <p className="text-base leading-relaxed text-white/80 italic">
                                &ldquo;{testimony}&rdquo;
                            </p>
                        </blockquote>

                        {/* ➖ CARD DIVIDER */}
                        <div className="h-px w-full bg-[#B39565]/30" />

                        {/* 👤 CLIENT INFORMATION */}
                        <div className="flex items-center gap-4">
                            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#B39565]/15 font-semibold text-[#B39565]">
                                {initials}
                            </div>

                            <div className="flex flex-col gap-1">
                                <h3 className="font-semibold text-white">{name}</h3>

                                <span className="text-sm text-white/50">{role}</span>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};

export default TestimonySection;
