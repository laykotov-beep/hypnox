import Link from "next/link";
import { siteConfig } from "@/data/site-config";

export default function CTASection() {
    return (
        <section className="border-y border-dashed border-slate-200 w-full max-w-5xl mx-auto px-8 sm:px-16 mt-40" aria-labelledby="cta-heading">
            <div className="flex flex-col md:flex-row text-center md:text-left items-center justify-between gap-8 px-3 md:px-10 border-x border-dashed border-slate-200 py-16 sm:py-20 -mt-10 -mb-10 w-full">
                <p id="cta-heading" className="text-xl font-medium max-w-md text-slate-800">
                    {siteConfig.ctaSection.text}
                </p>
                <Link
                    href={siteConfig.ctaSection.button.href}
                    className="inline-flex items-center gap-2 rounded-full py-3 px-8 bg-emerald-700 hover:bg-emerald-800 transition text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900 open-modal-btn"
                >
                    <span>{siteConfig.ctaSection.button.label}</span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="size-4"
                    >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                    </svg>
                </Link>
            </div>
        </section>
    );
}
