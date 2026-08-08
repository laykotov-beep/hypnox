import { siteConfig } from "@/data/site-config";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: siteConfig.brand.name,
        short_name: siteConfig.brand.name,
        description: siteConfig.brand.description,
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#ffffff",
        icons: [
            {
                src: siteConfig.brand.iconPath,
                sizes: "192x192",
                type: "image/png",
                purpose: "maskable",
            },
            {
                src: siteConfig.brand.iconPath,
                sizes: "512x512",
                type: "image/png",
                purpose: "maskable",
            },
        ],
    };
}
