import { notFound } from "next/navigation";
import {
  getPortfolioBySlug,
  getAllPortfolioSlugs,
  portfolioItems,
} from "@/components/pages/portfolio/portfolio-section-data";
import type { Metadata } from "next";
import PortfolioDetail from "@/components/pages/portfolio/portfolio-detail";

interface PortfolioDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static params for all portfolio items
export async function generateStaticParams() {
  return getAllPortfolioSlugs().map((slug) => ({
    slug,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: PortfolioDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getPortfolioBySlug(slug);

  if (!item) {
    return {
      title: "Portfolio Not Found",
    };
  }

  return {
    title: `${item.title} - Flyger Tech Portfolio`,
    description: item.description || `Portfolio project: ${item.title}`,
  };
}

export default async function PortfolioDetailPage({
  params,
}: PortfolioDetailPageProps) {
  const { slug } = await params;
  const item = getPortfolioBySlug(slug);

  if (!item) {
    notFound();
  }

  // Find previous and next items
  const currentIndex = portfolioItems.findIndex((i) => i.id === item.id);
  const previousItem =
    currentIndex > 0 ? portfolioItems[currentIndex - 1] : null;
  const nextItem =
    currentIndex < portfolioItems.length - 1
      ? portfolioItems[currentIndex + 1]
      : null;

  return (
    <PortfolioDetail
      item={item}
      previousItem={previousItem}
      nextItem={nextItem}
    />
  );
}
