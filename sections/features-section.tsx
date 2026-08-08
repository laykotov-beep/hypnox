import SectionTitle from "@/components/section-title";
import { siteConfig, type FeatureItem } from "@/data/site-config";
import Image from "next/image";
import { ZapIcon } from "lucide-react";

const FEATURE_TONES: Record<FeatureItem["icon"], { card: string; iconWrap: string }> = {
    automation: {
        card: "border-violet-200/80 bg-violet-50/60 hover:border-violet-300 hover:bg-violet-100/90",
        iconWrap: "text-violet-600 bg-violet-50",
    },
    security: {
        card: "border-green-200/80 bg-green-50/60 hover:border-green-300 hover:bg-green-100/90",
        iconWrap: "text-green-600 bg-green-50",
    },
    customization: {
        card: "border-orange-200/80 bg-orange-50/60 hover:border-orange-300 hover:bg-orange-100/90",
        iconWrap: "text-orange-600 bg-orange-50",
    },
};

function FeatureIcon({ icon }: { icon: FeatureItem["icon"] }) {
    if (icon === "automation") {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6">
                <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
                <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
            </svg>
        );
    }

    if (icon === "security") {
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6">
                <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />
            </svg>
        );
    }

    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6">
            <path d="M12 15V3" />
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <path d="m7 10 5 5 5-5" />
        </svg>
    );
}

export default function FeaturesSection() {
    return (
        <section id="features" className="scroll-m-48 px-4 py-20">
            <div className="max-w-4xl mx-auto text-center">
                <SectionTitle
                    icon={<ZapIcon className="size-4 stroke-green-600" />}
                    badge={siteConfig.features.badge}
                    title={siteConfig.features.title}
                    description={siteConfig.features.description}
                />
            </div>

            <div className="mt-14 flex flex-col-reverse gap-8 lg:flex-row lg:items-center">
                <div className="space-y-5 lg:w-1/2">
                    {siteConfig.features.items.map((feature) => {
                        const tone = FEATURE_TONES[feature.icon];
                        return (
                            <article
                                key={`${feature.title}-${feature.icon}`}
                                className={`flex max-w-xl gap-4 rounded-2xl border p-5 transition-colors ${tone.card}`}
                            >
                                <span className={`inline-flex items-center justify-center rounded-2xl p-3 ring-1 ring-black/5 ${tone.iconWrap}`} aria-hidden="true">
                                    <FeatureIcon icon={feature.icon} />
                                </span>
                                <div className="space-y-2">
                                    <h3 className="text-base font-semibold text-slate-800">{feature.title}</h3>
                                    <p className="text-sm text-slate-600">{feature.description}</p>
                                </div>
                            </article>
                        );
                    })}
                </div>

                <div className="lg:w-1/2">
                    <div className="overflow-hidden rounded-[var(--radius-xl)] border border-slate-200/70 bg-white shadow-sm">
                        <Image
                            src={siteConfig.features.image}
                            alt="Illustration of SaaSia's workflow"
                            width={960}
                            height={720}
                            sizes="(min-width: 1024px) 640px, 100vw"
                            className="w-full h-auto"
                            priority={false}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
