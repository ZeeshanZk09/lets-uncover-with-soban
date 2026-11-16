import type { Testimonial } from "@/types";

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Ahmed Raza",
    role: "Freelancer",
    quote:
      "Lets Uncover taught me how to hunt clients properly. I went from zero orders to consistent freelance income in three months.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    course: "Client Hunting Methodology",
    rating: 5,
    featured: true,
  },
  {
    id: "test-2",
    name: "Fatima Noor",
    role: "Digital Marketer",
    quote:
      "The SEO content strategy course gave me a repeatable process for ranking articles. My clients are seeing real results.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    course: "SEO Content Strategy 2026",
    rating: 5,
    featured: true,
  },
  {
    id: "test-3",
    name: "Ali Hassan",
    role: "YouTube Creator",
    quote:
      "I started my channel after the YouTube Business Course. The structure kept me from quitting when growth was slow.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    course: "YouTube Business Course",
    rating: 4,
    featured: true,
  },
  {
    id: "test-4",
    name: "Zara Khan",
    role: "E-commerce Owner",
    quote:
      "Shopify Website Creation helped me launch my store without a developer. Everything was explained step by step.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    course: "Shopify Website Creation",
    rating: 4,
    featured: false,
  },
  {
    id: "test-5",
    name: "Usman Tariq",
    role: "Fiverr Seller",
    quote:
      "Fiverr Methodology 2.0 fixed my gig ranking. I'm now a Top Rated Seller and earning more than before.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1272a8e396?w=400&q=80",
    course: "Fiverr Methodology 2.0",
    rating: 5,
    featured: false,
  },
  {
    id: "test-6",
    name: "Ayesha Malik",
    role: "AI Consultant",
    quote:
      "The AI and Automation course saved me hours every week. I now use automation in every client project.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
    course: "AI and Automation for Productivity",
    rating: 5,
    featured: false,
  },
];

export function getFeaturedTestimonials() {
  return TESTIMONIALS.filter((t) => t.featured);
}
