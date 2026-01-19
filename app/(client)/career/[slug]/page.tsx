import { notFound } from "next/navigation";
import {
  getJobBySlug,
  getAllJobSlugs,
} from "@/components/pages/current-opening-job/opening-job-data";
import type { Metadata } from "next";
import JobDetail from "@/components/pages/current-opening-job/job-detail";

interface JobDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static params for all jobs
export async function generateStaticParams() {
  return getAllJobSlugs().map((slug) => ({
    slug,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: JobDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);

  if (!job) {
    return {
      title: "Job Not Found",
    };
  }

  return {
    title: `${job.title} - Flyger Tech Careers`,
    description: job.description || `Join Flyger Tech as a ${job.title}`,
  };
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { slug } = await params;
  const job = getJobBySlug(slug);

  if (!job) {
    notFound();
  }

  return <JobDetail job={job} />;
}
