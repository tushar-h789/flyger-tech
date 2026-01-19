import HeroSection from "@/components/pages/home/HeroSection";
import BusinessSolutionsWeProvide from "@/components/pages/home/BusinessSolutionsWeProvide";
import AboutOurCompany from "@/components/pages/home/about-our-company";
import OurService from "@/components/pages/home/our-service";
import AboutUs from "@/components/pages/home/about-us/about-us";
import VideoSection from "@/components/pages/home/video-section";
import FaQSection from "@/components/pages/home/faq/faq-section";
import PricingPlan from "@/components/pages/home/pricing-plan";
import MdSpece from "@/components/pages/home/md-spece";
import BlogSection from "@/components/pages/home/blog-section/blog-section";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden w-full">
      <HeroSection />
      <BusinessSolutionsWeProvide />
      <AboutOurCompany />
      <OurService />
      <AboutUs />
      <VideoSection />
      <FaQSection />
      <PricingPlan />
      <MdSpece />
      <BlogSection />
    </div>
  );
}
