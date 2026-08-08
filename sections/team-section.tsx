import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/site-config";

export default function TeamSection() {
    return (
        <section className="px-4 mt-20 mb-40">
            <div className="w-full max-w-5xl bg-linear-to-b from-violet-100 to-[#FFE8E9] rounded-3xl px-6 pt-20 md:p-18 mx-auto flex flex-col md:flex-row justify-between items-center relative overflow-hidden">
                <div className="flex-1 px-2 md:pl-5 mb-8 md:mb-0 md:mt-4 text-center md:text-left">
                    <h2 className="text-3xl md:text-4xl/12 font-medium text-gray-900 text-balance">
                        {siteConfig.team.titleLine1}
                        <br />
                        {siteConfig.team.titleLine2}
                    </h2>
                    <p className="text-sm/6 text-gray-700 max-w-full md:max-w-sm mt-3 mx-auto md:mx-0">
                        {siteConfig.team.description}
                    </p>
                    <Link
                        href={siteConfig.team.button.href}
                        className="inline-flex items-center justify-center bg-white hover:bg-gray-50 px-6 md:px-8 py-2.5 md:py-3 rounded-full text-sm text-gray-700 mt-6 md:mt-8"
                    >
                        {siteConfig.team.button.label}
                    </Link>
                </div>

                <div className="shrink-0 md:-mr-18 -mb-6 md:-mb-23 md:mt-4 w-full md:w-auto">
                    <Image
                        className="w-full md:w-122.5 h-auto rounded-tr-3xl md:rounded-tr-none rounded-br-none md:rounded-br-3xl"
                        src={siteConfig.team.image}
                        alt="Team collaboration"
                        width={640}
                        height={520}
                        loading="lazy"
                    />
                </div>
            </div>
        </section>
    );
}
