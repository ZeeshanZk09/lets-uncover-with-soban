import type { Instructor } from "@/types";

export const INSTRUCTORS: Instructor[] = [
  {
    id: "inst-1",
    name: "Soban Tariq",
    slug: "soban-tariq",
    email: "soban@letsuncover.pk",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1272a8e396?w=400&q=80",
    headline: "Founder, Lets Uncover — Freelancing & Online Earning",
    bio:
      "Soban Tariq founded Lets Uncover with a mission to make online earning and freelancing education accessible. He has been teaching digital skills since 2018 and helps learners turn skills into income.",
    expertise: ["Freelancing", "Client Hunting", "Digital Marketing", "Fiverr", "Upwork"],
    rating: 4.96,
    reviewCount: 424,
    studentCount: 17120,
    courseCount: 8,
    joinedAt: "2018-01-15",
    social: {
      website: "https://letsuncover.pk/",
      linkedin: "https://pk.linkedin.com/company/lets-uncover",
      twitter: "https://x.com/letsuncover",
    },
  },
  {
    id: "inst-2",
    name: "Sidra Ahmed",
    slug: "sidra-ahmed",
    email: "sidra@letsuncover.pk",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    headline: "SEO & Content Marketing Strategist",
    bio:
      "Sidra specializes in search engine optimization and content strategy. She has helped brands improve organic visibility and build topic clusters that rank.",
    expertise: ["SEO", "Content Marketing", "Keyword Research", "Blogging"],
    rating: 4.89,
    reviewCount: 210,
    studentCount: 8450,
    courseCount: 5,
    joinedAt: "2020-03-10",
    social: {
      linkedin: "https://pk.linkedin.com/in/sidra-ahmed",
    },
  },
  {
    id: "inst-3",
    name: "Ali Raza",
    slug: "ali-raza",
    email: "ali@letsuncover.pk",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    headline: "Graphic Designer & Branding Specialist",
    bio:
      "Ali creates brand identities and UI designs. He teaches visual communication with a focus on practical, client-ready work.",
    expertise: ["Graphic Design", "Branding", "Figma", "Illustration"],
    rating: 4.82,
    reviewCount: 156,
    studentCount: 5230,
    courseCount: 4,
    joinedAt: "2021-06-01",
  },
  {
    id: "inst-4",
    name: "Fatima Khan",
    slug: "fatima-khan",
    email: "fatima@letsuncover.pk",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    headline: "E-commerce & Shopify Consultant",
    bio:
      "Fatima builds Shopify stores and advises on e-commerce operations, from product sourcing to fulfillment.",
    expertise: ["Shopify", "E-commerce", "Dropshipping", "Store Management"],
    rating: 4.75,
    reviewCount: 98,
    studentCount: 3120,
    courseCount: 3,
    joinedAt: "2021-11-12",
  },
  {
    id: "inst-5",
    name: "Usman Malik",
    slug: "usman-malik",
    email: "usman@letsuncover.pk",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    headline: "Paid Media Specialist — Google & Meta Ads",
    bio:
      "Usman manages advertising campaigns across search and social platforms with a focus on ROI and conversion.",
    expertise: ["Google Ads", "Meta Ads", "Paid Advertisement", "Analytics"],
    rating: 4.88,
    reviewCount: 134,
    studentCount: 4670,
    courseCount: 3,
    joinedAt: "2022-02-20",
  },
  {
    id: "inst-6",
    name: "Ayesha Siddiqui",
    slug: "aysha-siddiqui",
    email: "aysha@letsuncover.pk",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
    headline: "YouTube Creator & Video Strategist",
    bio:
      "Ayesha runs successful YouTube channels and teaches creators how to grow, monetize, and produce video content.",
    expertise: ["YouTube", "Video Production", "Content Strategy", "Monetization"],
    rating: 4.91,
    reviewCount: 87,
    studentCount: 3890,
    courseCount: 2,
    joinedAt: "2022-09-05",
  },
  {
    id: "inst-7",
    name: "Bilal Hassan",
    slug: "bilal-hassan",
    email: "bilal@letsuncover.pk",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1272a8e396?w=400&q=80",
    headline: "WordPress Developer",
    bio:
      "Bilal builds WordPress websites and teaches site setup, theme customization, and plugin management.",
    expertise: ["WordPress", "Web Development", "Theme Development"],
    rating: 4.79,
    reviewCount: 112,
    studentCount: 2950,
    courseCount: 3,
    joinedAt: "2022-12-10",
  },
  {
    id: "inst-8",
    name: "Zara Ali",
    slug: "zara-ali",
    email: "zara@letsuncover.pk",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    headline: "AI Tools & Automation Educator",
    bio:
      "Zara helps professionals adopt AI tools and automate repetitive workflows to improve productivity.",
    expertise: ["AI Tools", "Prompt Engineering", "Automation", "Productivity"],
    rating: 4.84,
    reviewCount: 64,
    studentCount: 1780,
    courseCount: 2,
    joinedAt: "2023-04-18",
  },
];

export function getInstructorBySlug(slug: string) {
  return INSTRUCTORS.find((i) => i.slug === slug) ?? null;
}

export function getInstructorById(id: string) {
  return INSTRUCTORS.find((i) => i.id === id);
}
