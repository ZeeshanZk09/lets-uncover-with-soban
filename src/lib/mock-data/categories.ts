import type { Category } from "@/types";

export const CATEGORIES: Category[] = [
  {
    id: "cat-1",
    name: "Freelancing",
    slug: "freelancing",
    description:
      "Learn how to sell your skills online, build client relationships, and run a freelance business.",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80",
    courseCount: 6,
    color: "bg-brand-black/10 border-brand-black/20 text-brand-black",
  },
  {
    id: "cat-2",
    name: "Digital Marketing",
    slug: "digital-marketing",
    description:
      "SEO, social media, paid ads, email marketing, and content strategy for growing online audiences.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afc63bd292ca?w=800&q=80",
    courseCount: 5,
    color: "bg-brand-gold/15 border-brand-gold/30 text-brand-black",
  },
  {
    id: "cat-3",
    name: "Graphic Designing",
    slug: "graphic-designing",
    description:
      "Visual communication, branding, UI design, and illustration using industry-standard tools.",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
    courseCount: 4,
    color: "bg-brand-black/10 border-brand-black/20 text-brand-black",
  },
  {
    id: "cat-4",
    name: "Paid Advertisement",
    slug: "paid-advertisement",
    description:
      "Google Ads, Meta Ads, and campaign management to drive measurable traffic and conversions.",
    image:
      "https://images.unsplash.com/photo-1460353581041-429d8a291336?w=800&q=80",
    courseCount: 3,
    color: "bg-brand-gold/15 border-brand-gold/30 text-brand-black",
  },
  {
    id: "cat-5",
    name: "Client Hunting",
    slug: "client-hunting",
    description:
      "Strategies and systems to find, pitch, and close high-value clients across global platforms.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    courseCount: 4,
    color: "bg-brand-gold/15 border-brand-gold/30 text-brand-black",
  },
  {
    id: "cat-6",
    name: "SEO",
    slug: "seo",
    description:
      "Organic search optimization, technical SEO, content ranking strategies, and link building.",
    image:
      "https://images.unsplash.com/photo-1571786256017-aee7a0c009b6?w=800&q=80",
    courseCount: 3,
    color: "bg-brand-black/10 border-brand-black/20 text-brand-black",
  },
  {
    id: "cat-7",
    name: "YouTube",
    slug: "youtube",
    description:
      "Channel growth, video production, thumbnail design, and monetization strategies.",
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80",
    courseCount: 3,
    color: "bg-brand-gold/15 border-brand-gold/30 text-brand-black",
  },
  {
    id: "cat-8",
    name: "Video Editing",
    slug: "video-editing",
    description:
      "Master editing software, storytelling, motion graphics, and audio mixing for video creators.",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80",
    courseCount: 2,
    color: "bg-brand-black/10 border-brand-black/20 text-brand-black",
  },
  {
    id: "cat-9",
    name: "E-Commerce",
    slug: "e-commerce",
    description:
      "Online store setup, product sourcing, marketplace selling, and conversion optimization.",
    image:
      "https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=800&q=80",
    courseCount: 2,
    color: "bg-brand-black/10 border-brand-black/20 text-brand-black",
  },
  {
    id: "cat-10",
    name: "AI & Automation",
    slug: "ai-automation",
    description:
      "Leverage artificial intelligence, prompt engineering, and automated workflows to accelerate work.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&q=80",
    courseCount: 2,
    color: "bg-brand-gold/15 border-brand-gold/30 text-brand-black",
  },
  {
    id: "cat-11",
    name: "Copywriting",
    slug: "copywriting",
    description:
      "Persuasive writing for sales pages, emails, ads, and landing pages that convert readers into buyers.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80",
    courseCount: 2,
    color: "bg-brand-gold/15 border-brand-gold/30 text-brand-black",
  },
  {
    id: "cat-12",
    name: "Print on Demand",
    slug: "print-on-demand",
    description:
      "Design and sell custom products without holding inventory.",
    image:
      "https://images.unsplash.com/photo-1604056638613-85c907d27992?w=800&q=80",
    courseCount: 1,
    color: "bg-pink-50 border-pink-100 text-pink-700",
  },
];

export function getAllCategories(): Category[] {
  return CATEGORIES;
}

export function getCategoryBySlug(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getCategoryById(id: string) {
  return CATEGORIES.find((c) => c.id === id);
}
