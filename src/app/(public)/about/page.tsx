export const metadata = {
  title: "About Us — Lets Uncover",
  description: "Learn about Lets Uncover, our mission to make digital-skills education accessible, and our story.",
};

export default function AboutPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight mb-6">About Lets Uncover</h1>
        <div className="prose prose-lg text-muted-foreground max-w-none">
          <p className="mb-4">
            Lets Uncover began from a simple observation in 2018: people found
            online earning difficult, and experienced earners were not readily
            sharing knowledge. We created this platform to provide practical,
            career-focused digital-skills education that helps learners turn
            skills into income.
          </p>
          <p className="mb-4">
            Today, we offer courses in freelancing, digital marketing, graphic
            design, e-commerce, YouTube, WordPress, Shopify, AI and automation,
            and more. Every course is taught by instructors who have built real
            businesses and careers online.
          </p>
          <h2 className="text-2xl font-bold mt-8 mb-4">Our mission</h2>
          <p className="mb-4">
            Create value and build an equal, accessible learning environment.
            Help reduce poverty through online earning and freelancing education
            by teaching skills — and how to sell them.
          </p>
          <h2 className="text-2xl font-bold mt-8 mb-4">Skills we teach</h2>
          <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
            <li>Freelancing and client hunting</li>
            <li>Digital marketing and SEO</li>
            <li>Graphic design and branding</li>
            <li>E-commerce and dropshipping</li>
            <li>YouTube channel building</li>
            <li>WordPress and Shopify store creation</li>
            <li>AI tools and automation</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
