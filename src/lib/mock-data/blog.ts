import type { BlogCategory, BlogArticle } from "@/types";

export const BLOG_CATEGORIES: BlogCategory[] = [
  { id: "blogcat-1", name: "Freelancing", slug: "freelancing", articleCount: 4 },
  { id: "blogcat-2", name: "SEO", slug: "seo", articleCount: 5 },
  { id: "blogcat-3", name: "Digital Marketing", slug: "digital-marketing", articleCount: 3 },
  { id: "blogcat-4", name: "YouTube", slug: "youtube", articleCount: 2 },
  { id: "blogcat-5", name: "E-commerce", slug: "ecommerce", articleCount: 2 },
  { id: "blogcat-6", name: "AI", slug: "ai", articleCount: 2 },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "art-1",
    title: "How to Create Helpful Content That Matches Search Intent",
    slug: "helpful-content-search-intent",
    excerpt:
      "Learn how to align your content with what searchers actually want, so your pages rank and convert.",
    content:
      `<p>Search intent is the foundation of modern SEO. When you understand why someone is searching, you can create content that satisfies their need — and earns a ranking.</p>
<h2>The four types of search intent</h2>
<p>Informational, navigational, commercial investigation, and transactional. Each requires a different content format and depth.</p>
<h2>How to match content to intent</h2>
<p>Start by analyzing the search results for your target keyword. The format, length, and angle of the top results tell you what Google believes the user wants.</p>
<p>Create an outline that covers the subtopics searchers expect, then write for clarity and usefulness rather than keyword repetition.</p>
<h2>Measuring success</h2>
<p>Track click-through rate, time on page, and conversions — not just rankings.</p>`,
    coverImage:
      "https://images.unsplash.com/photo-1460925895917-afc63bd292ca?w=1200&q=80",
    author: "Sidra Ahmed",
    authorAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    category: BLOG_CATEGORIES[1],
    tags: ["SEO", "content", "search intent"],
    publishedAt: "2026-10-20",
    readingTime: 6,
    featured: true,
  },
  {
    id: "art-2",
    title: "Keyword Research Strategies for Modern SEO Content",
    slug: "keyword-research-strategies-seo",
    excerpt:
      "Go beyond search volume. Find keywords your audience actually uses and group them into clusters that rank.",
    content:
      `<p>Keyword research in 2026 is about topics, not isolated terms. A single page should cover a cluster of related queries.</p>
<h2>Start with your audience</h2>
<p>List the problems your audience tries to solve, then turn those into seed keywords.</p>
<h2>Group into clusters</h2>
<p>Map related keywords to a pillar page and supporting articles. Internal linking between them builds topical authority.</p>`,
    coverImage:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80",
    author: "Sidra Ahmed",
    authorAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    category: BLOG_CATEGORIES[1],
    tags: ["SEO", "keyword research"],
    publishedAt: "2026-09-28",
    readingTime: 8,
    featured: true,
  },
  {
    id: "art-3",
    title: "On-Page SEO Content Optimization Techniques That Improve Rankings",
    slug: "on-page-seo-content-optimization",
    excerpt:
      "Practical on-page checks — titles, headings, images, and links — that help your content perform better in search.",
    content:
      `<p>On-page SEO is within your full control. Small, consistent improvements compound into meaningful ranking gains.</p>
<h2>Title tags and meta descriptions</h2>
<p>Write titles that include your primary keyword and compel a click. Meta descriptions don't directly rank, but they improve CTR.</p>
<h2>Heading structure</h2>
<p>Use one H1 per page and a logical H2/H3 hierarchy. Search engines and screen readers both rely on it.</p>`,
    coverImage:
      "https://images.unsplash.com/photo-1542744173-8e7e53315517?w=1200&q=80",
    author: "Sidra Ahmed",
    authorAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    category: BLOG_CATEGORIES[1],
    tags: ["SEO", "on-page"],
    publishedAt: "2026-09-12",
    readingTime: 7,
    featured: false,
  },
  {
    id: "art-4",
    title: "How to Build a Winning Topic Cluster Strategy",
    slug: "topic-cluster-strategy",
    excerpt:
      "Topic clusters organize your content around core subjects, helping search engines recognize your authority.",
    content:
      `<p>A topic cluster has a pillar page targeting a broad topic, supported by cluster articles on related subtopics, all interlinked.</p>
<h2>Pick your pillar</h2>
<p>Choose a topic broad enough to support 6–10 supporting articles but focused enough to serve one audience.</p>
<h2>Interlink intentionally</h2>
<p>Every cluster article links back to the pillar, and the pillar links to each cluster article.</p>`,
    coverImage:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&q=80",
    author: "Sidra Ahmed",
    authorAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    category: BLOG_CATEGORIES[1],
    tags: ["SEO", "topic clusters"],
    publishedAt: "2026-08-30",
    readingTime: 7,
    featured: false,
  },
  {
    id: "art-5",
    title: "Top SEO Content Trends in 2026",
    slug: "seo-content-trends-2026",
    excerpt:
      "What's changing in SEO content this year, from AI-assisted writing to experience signals and search behavior.",
    content:
      `<p>AI-generated content is everywhere, but search engines reward original experience and helpfulness. The winners in 2026 combine efficiency with genuine expertise.</p>
<h2>Experience and expertise</h2>
<p>Content that demonstrates real-world experience stands out. Share case studies, data, and firsthand lessons.</p>
<h2>AI as an assistant, not the author</h2>
<p>Use AI to draft and structure, then edit heavily with human judgment.</p>`,
    coverImage:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80",
    author: "Sidra Ahmed",
    authorAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    category: BLOG_CATEGORIES[5],
    tags: ["SEO", "AI", "trends"],
    publishedAt: "2026-01-15",
    readingTime: 6,
    featured: false,
  },
  {
    id: "art-6",
    title: "How to Build a 5-Star Upwork Profile from Scratch",
    slug: "5-star-upwork-profile",
    excerpt:
      "Your Upwork profile is your storefront. Learn the elements that make clients click hire.",
    content:
      `<p>A strong Upwork profile combines a clear niche, a results-focused overview, and proof of past work.</p>
<h2>Niche down</h2>
<p>Clients hire specialists. State exactly what you do and who you do it for.</p>
<h2>Portfolio over promises</h2>
<p>Upload work samples that match the services you sell. Specific wins beat general claims.</p>`,
    coverImage:
      "https://images.unsplash.com/photo-1556742502-ec7c0e98565f?w=1200&q=80",
    author: "Soban Tariq",
    authorAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1272a8e396?w=400&q=80",
    category: BLOG_CATEGORIES[0],
    tags: ["upwork", "freelancing", "profile"],
    publishedAt: "2026-07-10",
    readingTime: 5,
    featured: true,
  },
  {
    id: "art-7",
    title: "Top 7 Fiverr Niches Trending in Pakistan Right Now",
    slug: "top-fiverr-niches-pakistan",
    excerpt:
      "Which services are in demand on Fiverr from Pakistani sellers, and how to position yourself in them.",
    content:
      `<p>Fiverr demand shifts with global buyer trends. These seven niches are seeing consistent buyer activity from Pakistan-based sellers.</p>
<h2>1. Graphic design</h2>
<p>Logos, social media kits, and brand identity remain steady sellers.</p>
<h2>2. Digital marketing</h2>
<p>SEO setup, ad management, and email campaigns are frequently requested.</p>
<h2>3. Video editing</h2>
<p>Short-form video for Reels, TikTok, and YouTube Shorts is high demand.</p>`,
    coverImage:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&q=80",
    author: "Soban Tariq",
    authorAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1272a8e396?w=400&q=80",
    category: BLOG_CATEGORIES[0],
    tags: ["fiverr", "freelancing", "pakistan"],
    publishedAt: "2026-06-22",
    readingTime: 6,
    featured: false,
  },
  {
    id: "art-8",
    title: "How to Rank Fiverr Gig on Page 1",
    slug: "rank-fiverr-gig-page-1",
    excerpt:
      "Gig SEO tactics — keywords, images, pricing, and buyer experience — that improve your Fiverr search placement.",
    content:
      `<p>Fiverr's search considers relevance, performance, and buyer satisfaction. Optimize each element to improve your gig's position.</p>
<h2>Keywords in title and tags</h2>
<p>Use the words buyers actually search. Include them naturally in your gig title and all five tags.</p>
<h2>Images and video</h2>
<p>Gigs with a video introduction and clear gallery images convert better — and conversion affects ranking.</p>`,
    coverImage:
      "https://images.unsplash.com/photo-1556742502-ec7c0e98565f?w=1200&q=80",
    author: "Soban Tariq",
    authorAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1272a8e396?w=400&q=80",
    category: BLOG_CATEGORIES[0],
    tags: ["fiverr", "gig seo"],
    publishedAt: "2026-05-14",
    readingTime: 6,
    featured: false,
  },
  {
    id: "art-9",
    title: "How to Scale Freelancing Income from 50K to 2 Lakh/Month",
    slug: "scale-freelancing-income",
    excerpt:
      "Moving from side-hustle earnings to a full freelance income requires pricing, positioning, and repeat clients.",
    content:
      `<p>Scaling isn't about working more hours. It's about charging more for the same or less time, and building repeat client relationships.</p>
<h2>Raise your rates</h2>
<p>Increase prices with every new client once you have proof of results.</p>
<h2>Retainers over one-off gigs</h2>
<p>Monthly retainers create predictable income and reduce time spent finding new clients.</p>`,
    coverImage:
      "https://images.unsplash.com/photo-1556742502-ec7c0e98565f?w=1200&q=80",
    author: "Soban Tariq",
    authorAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1272a8e396?w=400&q=80",
    category: BLOG_CATEGORIES[0],
    tags: ["freelancing", "income", "scaling"],
    publishedAt: "2026-04-05",
    readingTime: 7,
    featured: false,
  },
  {
    id: "art-10",
    title: "Pinterest Ads: The Underrated Traffic Source for Pakistani Freelancers",
    slug: "pinterest-ads-traffic-pakistan",
    excerpt:
      "Pinterest Ads can drive affordable traffic to your services and products — here's how to get started.",
    content:
      `<p>Many Pakistani freelancers overlook Pinterest. It's a visual search engine where buyers actively plan purchases and projects.</p>
<h2>Set up a business account</h2>
<p>Claim your website and install the Pinterest tag to track conversions.</p>
<h2>Create idea pins and standard pins</h2>
<p>Use vertical images, clear text overlays, and destination links that match the pin's promise.</p>`,
    coverImage:
      "https://images.unsplash.com/photo-1542414217-30909b9e672f?w=1200&q=80",
    author: "Usman Malik",
    authorAvatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    category: BLOG_CATEGORIES[2],
    tags: ["pinterest", "paid ads", "traffic"],
    publishedAt: "2026-03-18",
    readingTime: 6,
    featured: false,
  },
  {
    id: "art-11",
    title: "Email Marketing 101",
    slug: "email-marketing-101",
    excerpt:
      "A beginner's guide to building an email list and sending campaigns that get opened.",
    content:
      `<p>Email marketing delivers one of the highest returns of any channel. Start with a list, a lead magnet, and a consistent send schedule.</p>
<h2>Lead magnets</h2>
<p>Offer something useful — a checklist, template, or guide — in exchange for an email address.</p>
<h2>Consistency beats perfection</h2>
<p>Send regularly. A simple monthly newsletter builds trust over time.</p>`,
    coverImage:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&q=80",
    author: "Sidra Ahmed",
    authorAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    category: BLOG_CATEGORIES[2],
    tags: ["email marketing", "beginner"],
    publishedAt: "2026-02-10",
    readingTime: 5,
    featured: false,
  },
  {
    id: "art-12",
    title: "WordPress for Beginners 2026",
    slug: "wordpress-for-beginners-2026",
    excerpt:
      "Install WordPress, choose a theme, add essential plugins, and launch your first site.",
    content:
      `<p>WordPress is still one of the fastest ways to launch a website. This guide walks through setup without assuming technical background.</p>
<h2>Installation</h2>
<p>Most hosts offer one-click WordPress installation. Note your admin credentials securely.</p>
<h2>Theme and plugins</h2>
<p>Start with a lightweight theme and install only essential plugins: SEO, security, and caching.</p>`,
    coverImage:
      "https://images.unsplash.com/photo-1579468118865-00c903399567?w=1200&q=80",
    author: "Bilal Hassan",
    authorAvatar: undefined,
    category: BLOG_CATEGORIES[4],
    tags: ["wordpress", "beginners"],
    publishedAt: "2026-01-20",
    readingTime: 8,
    featured: false,
  },
];

export function getAllArticles(): BlogArticle[] {
  return BLOG_ARTICLES;
}

export function getPublishedArticles(): BlogArticle[] {
  return BLOG_ARTICLES.filter((a) => a.featured || true); // all are treated published
}

export function getArticleBySlug(slug: string): BlogArticle | null {
  return BLOG_ARTICLES.find((a) => a.slug === slug) ?? null;
}

export function getFeaturedArticles(): BlogArticle[] {
  return BLOG_ARTICLES.filter((a) => a.featured);
}

export function getArticlesByCategory(categorySlug: string): BlogArticle[] {
  return BLOG_ARTICLES.filter((a) => a.category.slug === categorySlug);
}

export function getBlogCategoryBySlug(slug: string) {
  return BLOG_CATEGORIES.find((c) => c.slug === slug) ?? null;
}

export function getAllBlogCategories(): BlogCategory[] {
  return BLOG_CATEGORIES;
}

export function getArticlesByTag(tag: string): BlogArticle[] {
  return BLOG_ARTICLES.filter((a) => a.tags.includes(tag));
}

export function getRecentArticles(count = 5): BlogArticle[] {
  return [...BLOG_ARTICLES]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, count);
}

export function getRelatedArticles(article: BlogArticle, count = 3): BlogArticle[] {
  return BLOG_ARTICLES.filter(
    (a) => a.id !== article.id && a.category.slug === article.category.slug,
  ).slice(0, count);
}
