import GoogleAnalytics from "@/components/google-analytics";
import Analytics from "@/components/analytics";
import LenisScroll from "@/components/lenis";
import ModalForm from "@/components/modal-form";
import CursorDot from "@/components/cursor-dot";
import ParticlesBackground from "@/components/particles-background";
import ProgressBar from "@/components/progress-bar";
import CookieBanner from "@/components/cookie-banner";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
    subsets: ["latin"],
    variable: "--font-serif",
    display: "swap",
});

const inter = Inter({
    subsets: ["cyrillic", "latin"],
    variable: "--font-sans",
    display: "swap",
});

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ru" className="scroll-smooth">
            <body className={`${fraunces.variable} ${inter.variable} antialiased min-h-screen`} style={{backgroundColor: 'transparent'}}>
                <GoogleAnalytics />
                <Analytics />
                <LenisScroll />
                <ModalForm />
                <CursorDot />
                <ParticlesBackground />
                <ProgressBar />
                <CookieBanner />
                {children}
            </body>
        </html>
    );
}
