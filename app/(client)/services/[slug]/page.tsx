import { notFound } from "next/navigation";
import ServiceBanner from "@/components/common/services/re-usable-service-banner";
import {
  getServiceBySlug,
  servicesCatalog,
} from "@/components/pages/services/data";
import type { Metadata } from "next";
import ReadyToReachMore from "@/components/pages/services/ready-to-reach-more/ready-to-reach-more";
import ServicesOfferings from "@/components/pages/services/services-offerings/services-offerings";
import ScrollShowcase from "@/components/pages/services/scroll-showcase/scroll-showcase";
import LeadingAgencyFAQ from "@/components/pages/services/leading-agency-faq/leading-agency-faq";
import WhyChoiceUs from "@/components/pages/services/why-choice-us/why-choice-us";
import ClientTestimonial from "@/components/pages/services/client-testimonial/client-testimonial";
import TeamMembers from "@/components/pages/services/team-members/team-members";
import FinalCTA from "@/components/pages/services/final-cta/final-cta";
import HaveQuestion from "@/components/pages/services/have-question/have-question";

interface ServiceDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static params for all services
export async function generateStaticParams() {
  return servicesCatalog.map((service) => ({
    slug: service.slug,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.seo.title,
    description: service.seo.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="w-full">
      {/* Banner Section */}
      <ServiceBanner
        title={service.banner.title}
        description={service.banner.subTitle}
        buttonText={service.banner.cta.label}
        buttonHref={service.banner.cta.href}
        backgroundImage={service.banner.image}
      />

      {/* Impact Section - Ready to Reach More */}
      <ReadyToReachMore
        title={service.impactSection.title}
        description={service.impactSection.description}
        highlights={service.impactSection.highlights}
        cta={service.impactSection.cta}
        image={service.impactSection.image}
      />

      {/* Services Offerings Section */}
      <ServicesOfferings
        title={service.offerings.title}
        subTitle={service.offerings.subTitle}
        cards={service.offerings.cards}
      />
      {/* Scroll Showcase Section */}
      {service.scrollShowcase.items.length > 0 && (
        <ScrollShowcase
          title={service.scrollShowcase.title}
          items={service.scrollShowcase.items}
        />
      )}
      {/* Leading Agency FAQ Section */}
      <LeadingAgencyFAQ
        title={service.leadingAgency.title}
        cta={service.leadingAgency.cta}
        image={service.leadingAgency.image}
        faqs={service.leadingAgency.faqs}
      />
      {/* - Why Us */}
      <WhyChoiceUs
        title={service.whyUs.title}
        subTitle={service.whyUs.subTitle}
        features={service.whyUs.features}
      />
      {/* - Testimonials */}
      <ClientTestimonial
        title={service.testimonials.title}
        subTitle={service.testimonials.subTitle}
        items={service.testimonials.items}
      />
      {/* - Team */}
      <TeamMembers
        title={service.team.title}
        subTitle={service.team.subTitle}
        members={service.team.members}
      />
      {/* - Final CTA */}
      <FinalCTA
        title={service.finalCTA.title}
        description={service.finalCTA.description}
        cta={service.finalCTA.cta}
        image={service.finalCTA.image}
      />
      {/* - Questions */}
      <HaveQuestion
        title={service.questions.title}
        image={service.questions.image}
        faqs={service.questions.faqs}
      />
    </div>
  );
}
