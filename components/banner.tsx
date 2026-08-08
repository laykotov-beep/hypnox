import { siteConfig } from "@/data/site-config";

export default function Banner() {
    if (!siteConfig.banner.enabled) {
        return null;
    }

    return (
        <div className="w-full py-2.5 font-medium text-sm text-emerald-900 text-center bg-linear-to-r from-[#ABFF7E] to-[#FDFEFF]">
            <p>
                <span className="px-3 py-1 rounded-lg text-white bg-emerald-800 mr-2">
                    {siteConfig.banner.badge}
                </span>
                {siteConfig.banner.text}
            </p>
        </div>
    );
};
