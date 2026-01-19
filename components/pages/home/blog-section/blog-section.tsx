"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import webDesignBlog from "@/public/images/home/blog/web-design-blog.jpg";
import uiUxBlog from "@/public/images/home/blog/ui-ux-blog.jpg";
import digitalMarketingBlog from "@/public/images/home/blog/blog-1.jpg";

import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

type BlogPost = {
  slug: string;
  category: string;
  date: string;
  title: string;
  image: string; // put images in /public/blog/...
};

const POSTS: BlogPost[] = [
  {
    slug: "creating-innovative-strategies",
    category: "Branding",
    date: "May 15, 2025",
    title: "Creating innovative strategies for exceptional future outcomes.",
    image: webDesignBlog.src,
  },
  {
    slug: "stratify-agency-ai",
    category: "Design Trends",
    date: "May 25, 2025",
    title:
      "Stratify Agency transforms the way we work through the power of AI-driven innovation.",
    image: uiUxBlog.src,
  },
  {
    slug: "common-ux-pinpoints",
    category: "Marketing",
    date: "May 30, 2025",
    title: "Common UX pinpoints in Dashboard-related projects.",
    image: digitalMarketingBlog.src,
  },
];

function categoryColor(category: string) {
  switch (category) {
    case "Branding":
      return "text-violet-600";
    case "Marketing":
      return "text-orange-600";
    default:
      return "text-slate-700";
  }
}

function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: false, margin: "-10% 0px -10% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        y: 50,
        scale: 0.85,
        filter: "blur(10px)",
      }}
      animate={
        inView
          ? {
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
            }
          : {
              opacity: 0,
              y: 50,
              scale: 0.85,
              filter: "blur(10px)",
            }
      }
      transition={{
        type: "spring",
        stiffness: 60,
        damping: 25,
        mass: 0.8,
        delay,
        opacity: {
          duration: 1.2,
          ease: [0.16, 1, 0.3, 1] as const,
        },
        scale: {
          duration: 1.2,
          ease: [0.16, 1, 0.3, 1] as const,
        },
        y: {
          duration: 1.2,
          ease: [0.16, 1, 0.3, 1] as const,
        },
        filter: {
          duration: 1.0,
          ease: [0.16, 1, 0.3, 1] as const,
        },
      }}
    >
      {children}
    </motion.div>
  );
}

function BlogCard({ post }: { post: BlogPost }) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = React.useState(false);
  const boxRef = React.useRef<HTMLDivElement | null>(null);

  // mouse-parallax values (smooth spring)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 26, mass: 0.35 });
  const y = useSpring(my, { stiffness: 220, damping: 26, mass: 0.35 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const el = boxRef.current;
    if (!el) return;

    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5; // -0.5..0.5
    const py = (e.clientY - r.top) / r.height - 0.5;

    // pan + a little left-bias on hover (ভিডিওতে shift দেখা যায়)
    const biasX = hovered ? -14 : 0;
    mx.set(px * 22 + biasX);
    my.set(py * 14);
  };

  const onEnter = () => {
    setHovered(true);
    if (!reduce) {
      mx.set(-14);
      my.set(0);
    }
  };

  const onLeave = () => {
    setHovered(false);
    mx.set(0);
    my.set(0);
  };

  const imageVariants = {
    rest: {
      scale: 1,
      filter: "blur(0px)",
      transition: { type: "spring" as const, stiffness: 180, damping: 22 },
    },
    hover: {
      scale: 1.085,
      // hover শুরুতে blur kick -> sharp (ভিডিওর vibe)
      filter: ["blur(10px)", "blur(0px)"] as [string, string],
      transition: {
        duration: 0.55,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="border-0 shadow-none bg-transparent">
        <Link href={`/blog/${post.slug}`} className="group block">
          {/* Image Box */}
          <div
            ref={boxRef}
            onMouseEnter={onEnter}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            className="relative overflow-hidden rounded-md bg-muted"
          >
            <div className="relative aspect-[4/3]">
              <motion.div
                className="absolute inset-0 will-change-transform"
                variants={imageVariants}
                initial="rest"
                animate={hovered ? "hover" : "rest"}
                style={{
                  x: reduce ? 0 : x,
                  y: reduce ? 0 : y,
                }}
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  priority={false}
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </motion.div>

              {/* soft overlay on hover */}
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-t from-black/20 via-black/0 to-black/0" />

              {/* subtle corner icon (optional) */}
              <div className="pointer-events-none absolute right-4 top-4 opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur">
                  <ArrowUpRight className="h-4 w-4 text-slate-900" />
                </div>
              </div>
            </div>
          </div>

          {/* Meta + Title */}
          <div className="mt-5">
            <div className="flex items-center gap-3 text-sm">
              <span className={cn("font-medium", categoryColor(post.category))}>
                {post.category}
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <time className="text-slate-500">{post.date}</time>
            </div>

            <h3 className="mt-3 text-[22px] leading-snug tracking-tight text-slate-900 transition-transform duration-300 group-hover:-translate-y-0.5">
              {post.title}
            </h3>

            <div className="mt-2 h-px w-0 bg-slate-900 transition-all duration-300 group-hover:w-10" />
          </div>
        </Link>
      </Card>
    </motion.div>
  );
}

export default function BlogSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-slate-900">
            Check Latest Blog Post
            <br className="hidden md:block" />
            from Blog List
          </h2>
        </div>

        <motion.div
          className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-10% 0px -10% 0px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2,
                delayChildren: 0.2,
                ease: [0.16, 1, 0.3, 1] as const,
              },
            },
          }}
        >
          {POSTS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.15}>
              <BlogCard post={p} />
            </Reveal>
          ))}
        </motion.div>

        {/* View All Button */}
        <Reveal delay={0.32}>
          <div className="mt-6 md:mt-8 flex justify-center">
            <Link href="/blog">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-gradient-primary text-white font-semibold rounded-lg md:rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span>View All</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
