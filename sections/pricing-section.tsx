"use client"

import SectionTitle from "@/components/section-title";
import { siteConfig, type PricingPlan } from "@/data/site-config";
import { CircleCheckIcon, CircleDollarSignIcon } from "lucide-react";
import { useState } from "react";

export default function PricingSection() {
    const pricingData = siteConfig.pricing.plans;

    return (
        <>
            <div id="pricing" className="flex flex-col items-center py-16 px-4 mt-20">
                <SectionTitle
                    icon={<CircleDollarSignIcon />}
                    badge={siteConfig.pricing.badge}
                    title={siteConfig.pricing.title}
                    description={siteConfig.pricing.description}
                />

                {/* Pricing Cards - Centered for 2 columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl w-full items-stretch mt-16">
                    {pricingData.map((plan: PricingPlan, index: number) => (
                        <div 
                            key={index} 
                            className={plan.mostPopular ? 'bg-linear-to-r from-emerald-500 to-green-300 rounded-3xl p-1.5 hover:shadow-lg transition-all flex flex-col' : 'flex flex-col'}
                        >
                            {plan.mostPopular && <p className='text-center text-emerald-800 text-xs font-semibold py-2 uppercase tracking-wider'>Выбор клиентов</p>}
                            <div className={`rounded-3xl p-8 bg-white flex-1 flex flex-col justify-between ${!plan.mostPopular ? 'border border-neutral-200 hover:shadow-lg transition-all' : ''}`}>
                                <div>
                                    <h3 className="text-neutral-900 font-semibold text-lg mb-4">
                                        {plan.name}
                                    </h3>
                                    <div className="flex items-baseline gap-1.5 mb-8">
                                        <span className="text-3xl font-bold text-neutral-900">
                                            {plan.monthlyPrice === 0 ? "Бесплатно" : `${plan.monthlyPrice.toLocaleString('ru-RU')} руб`}
                                        </span>
                                        {plan.monthlyPrice > 0 && <span className="text-neutral-500 text-xs">/ курс</span>}
                                    </div>
                                    <ul className="space-y-4 mb-8">
                                        {plan.features.map((feature: string, i: number) => (
                                            <li key={i} className="flex items-start gap-3 text-sm text-zinc-600">
                                                <CircleCheckIcon className="size-5 text-emerald-600 shrink-0 mt-0.5" />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <button className="w-full cursor-pointer py-3.5 rounded-xl bg-linear-to-r from-emerald-700 to-emerald-600 hover:from-emerald-800 hover:to-emerald-700 text-white text-sm font-medium transition-all shadow-xs open-modal-btn hover:scale-[1.01]">
                                    {plan.monthlyPrice === 0 ? "Записаться на разбор" : "Начать терапию"}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
