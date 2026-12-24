import { HeroSection } from "@/components/sections/hero";
import { TrustStrip } from "@/components/sections/trust-strip";
import { FeaturedCategories } from "@/components/sections/featured-categories";
import { FeaturedCourses } from "@/components/sections/featured-courses";
import { WhyLearnSection } from "@/components/sections/why-learn";
import { LearningProcessSection } from "@/components/sections/learning-process";
import { FeaturedInstructors } from "@/components/sections/featured-instructors";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { LatestArticlesSection } from "@/components/sections/latest-articles";
import { FAQPreviewSection } from "@/components/sections/faq-preview";
import { CTASection } from "@/components/sections/cta";
import { PushNotificationManager } from "@/components/pwa/push-notification-manager";
import { InstallPrompt } from "@/components/pwa/push-notification-manager";

export const metadata = {
  title: "Lets Uncover — Learn Digital Skills & Freelancing",
  description:
    "Practical digital-skills education for freelancing, digital marketing, design, and online earning. Job-ready courses in PKR.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <FeaturedCategories />
      <FeaturedCourses />
      <WhyLearnSection />
      <LearningProcessSection />
      <FeaturedInstructors />
      <TestimonialsSection />
      <LatestArticlesSection />
      <FAQPreviewSection />
      <CTASection />
      <PushNotificationManager />
      <InstallPrompt />
    </>
  );
}
