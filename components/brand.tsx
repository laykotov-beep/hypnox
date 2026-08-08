import { siteConfig } from "@/data/site-config";
import Image from "next/image";
import Link from "next/link";

type BrandProps = {
    href?: string;
    className?: string;
    iconClassName?: string;
    nameClassName?: string;
};

export default function Brand({
    href = "/",
    className = "",
    iconClassName = "",
    nameClassName = "",
}: BrandProps) {
    return (
        <Link href={href} className={`inline-flex items-center gap-2 ${className}`.trim()}>
            <Image
                src={siteConfig.brand.iconPath}
                alt={siteConfig.brand.iconAlt}
                width={36}
                height={36}
                className={`size-9 rounded-lg object-cover ${iconClassName}`.trim()}
            />
            <span className={`text-xl font-semibold tracking-tight text-slate-800 ${nameClassName}`.trim()}>
                {siteConfig.brand.name}
            </span>
        </Link>
    );
}
