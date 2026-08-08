import { siteConfig } from "@/data/site-config";
import Script from "next/script";

export default function GoogleAnalytics() {
    const trackingId = siteConfig.analytics.googleAnalyticsId.trim();
    const isValidGa4Id = /^G-[A-Z0-9]+$/i.test(trackingId);

    if (!trackingId || !isValidGa4Id) {
        return null;
    }

    return (
        <>
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${trackingId}`}
                strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
                {`
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${trackingId}');
                `}
            </Script>
        </>
    );
}
