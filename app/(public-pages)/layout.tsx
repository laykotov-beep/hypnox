import Banner from "@/components/banner";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { siteConfig } from "@/data/site-config";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: {
        default: siteConfig.seo.titleDefault,
        template: siteConfig.seo.titleTemplate,
    },
    description: siteConfig.brand.description,
    keywords: siteConfig.seo.keywords,
    authors: [{ name: siteConfig.brand.name }],
    creator: siteConfig.brand.name,
    publisher: siteConfig.brand.name,
    metadataBase: new URL(siteConfig.brand.domain),
    openGraph: {
        title: siteConfig.seo.titleDefault,
        description: siteConfig.brand.description,
        url: siteConfig.seo.canonical,
        siteName: siteConfig.brand.name,
        locale: siteConfig.seo.locale,
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: siteConfig.seo.titleDefault,
        description: siteConfig.brand.description,
        creator: siteConfig.brand.name,
    },
    robots: {
        index: true,
        follow: true,
    },
    alternates: {
        canonical: siteConfig.seo.canonical,
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Banner />
            <Navbar />
            <main id="main-content" className="min-h-screen" aria-label="Main content">
                {children}
            </main>
            <Footer />
        </>
    );
}
