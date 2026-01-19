import CommonBanner from "@/components/common/common-banner";
import PricingPlan from "@/components/pages/home/pricing-plan";
import TestimonialsSection from "@/components/pages/testimonials/testimonials-section";
import testimonialsBanner from "@/public/images/home/banner/banner-4.jpg";

export default function Testimonials() {
  return (
    <div>
      <CommonBanner
        title="Testimonials"
        backgroundSrc={testimonialsBanner}
        breadcrumbLabel="Testimonials"
        breadcrumbHref="/testimonials"
      />
      <TestimonialsSection />
      <PricingPlan />
    </div>
  );
}
