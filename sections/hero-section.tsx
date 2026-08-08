import { siteConfig } from "@/data/site-config";
import { ArrowRightIcon, StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function HeroSection() {
    return (
        <section className="min-h-screen pt-32 pb-20 px-6 md:px-16 lg:px-24 xl:px-40 flex items-center relative overflow-hidden bg-[#FFFBF5]">
            {/* Background Glow Blobs */}
            <div className="absolute top-28 right-10 -z-50 size-96 bg-amber-100 blur-[130px] opacity-45 rounded-full"></div>
            <div className="absolute bottom-10 left-10 -z-50 size-96 bg-emerald-100/50 blur-[130px] opacity-35 rounded-full"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full max-w-7xl mx-auto">
                {/* Left Column: Text Content */}
                <div className="lg:col-span-7 flex flex-col items-start text-left order-2 lg:order-1">
                    {/* Stars and Rating Text */}
                    <div className="flex items-center gap-3 mb-6 bg-white/60 border border-neutral-200/50 px-4 py-2 rounded-full backdrop-blur-xs">
                        <div className="flex gap-0.5">
                            {Array(5).fill(0).map((_, i) => (
                                <StarIcon key={i} className="size-4 text-amber-500 fill-amber-500" />
                            ))}
                        </div>
                        <span className="text-xs md:text-sm font-semibold text-neutral-800 tracking-wide font-sans">
                            {siteConfig.hero.ratingText}
                        </span>
                    </div>

                    {/* Headline */}
                    <h1 className="text-4xl md:text-5xl lg:text-6.5xl font-semibold tracking-tight text-neutral-900 leading-tight lg:leading-18">
                        {siteConfig.hero.titlePrefix}{" "}
                        <span className="font-serif italic font-normal text-emerald-700 block mt-2">
                            {siteConfig.hero.titleHighlight}
                        </span>{" "}
                        {siteConfig.hero.titleSuffix}
                    </h1>

                    {/* Description */}
                    <p className="text-neutral-600 text-base md:text-lg max-w-xl my-6 leading-relaxed">
                        {siteConfig.hero.description}
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
                        <Link 
                            href={siteConfig.hero.primaryCta.href} 
                            className="bg-emerald-700 hover:bg-emerald-800 text-white rounded-full px-8 h-12 flex items-center justify-center font-medium transition-all hover:scale-[1.01] shadow-md ring-offset-2 ring-1 ring-emerald-950 gap-2 open-modal-btn cursor-pointer text-sm"
                        >
                            {siteConfig.hero.primaryCta.label}
                            <ArrowRightIcon className="size-4 shrink-0" />
                        </Link>
                        <Link 
                            href={siteConfig.hero.secondaryCta.href} 
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center border border-neutral-300 hover:bg-white/60 transition rounded-full px-7 h-12 text-neutral-700 font-medium text-sm cursor-pointer"
                        >
                            <span>{siteConfig.hero.secondaryCta.label}</span>
                        </Link>
                    </div>

                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mt-10">
                        {siteConfig.hero.trustedByText}
                    </p>
                </div>

                {/* Right Column: Portrait Photo */}
                <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
                    <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-full aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl border border-neutral-200/50 group bg-neutral-100">
                        {/* Soft overlay gradient as shown in screenshot */}
                        <div className="absolute inset-0 bg-linear-to-t from-neutral-950/40 via-transparent to-transparent z-10 pointer-events-none" />
                        <div className="absolute inset-0 bg-radial-to-r from-transparent to-[#FFFBF5]/10 z-10 pointer-events-none" />

                        <Image
                            src="/assets/images/danil-hero.jpg"
                            alt={siteConfig.brand.name}
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover object-top hover:scale-[1.02] transition-transform duration-700"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
