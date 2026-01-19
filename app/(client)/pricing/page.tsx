"use client";

import { useState } from "react";
import CommonBanner from '@/components/common/common-banner'
import pricingBanner from "@/public/images/home/banner/banner-1.webp"
import PricingPlan from '@/components/pages/home/pricing-plan'
import { ecommercePlans, lmsPlans, otaPlans } from '@/components/pages/home/pricing-plan/data'
import ItService from '@/components/pages/pricing/it-service'
import QuoteModal from '@/components/pages/pricing/QuoteModal'

export default function Pricing() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    return (
        <div>
            <CommonBanner title="Pricing" backgroundSrc={pricingBanner} breadcrumbLabel="Pricing" />

            <PricingPlan
                title="E-commerce Pricing"
                subtitle="Online Store Plans"
                plans={ecommercePlans}
                onGetStarted={openModal}
            />

            <PricingPlan
                title="Learning Management System (LMS) Pricing"
                subtitle="Learning Management Plans"
                plans={lmsPlans}
                onGetStarted={openModal}
            />

            <PricingPlan
                title="Online Travel Agency (OTA) Pricing"
                subtitle="Travel Agency Plans"
                plans={otaPlans}
                onGetStarted={openModal}
            />

            <ItService onOpenModal={openModal} />

            {/* Shared Quote Modal */}
            <QuoteModal isOpen={isModalOpen} onClose={closeModal} />
        </div>
    )
}
