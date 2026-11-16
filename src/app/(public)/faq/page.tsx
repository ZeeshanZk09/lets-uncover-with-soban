const FAQS = [
  {
    q: "What is Lets Uncover?",
    a: "Lets Uncover is an online learning platform focused on practical digital skills — freelancing, digital marketing, design, e-commerce, and online earning — taught by experienced practitioners.",
  },
  {
    q: "How do I enroll in a course?",
    a: "Browse the course catalogue, open a course detail page, and complete the checkout process. After payment is confirmed, you'll get access to the course.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept local payment methods including bank transfer, EasyPaisa, and JazzCash. All amounts are displayed in Pakistani Rupees (PKR).",
  },
  {
    q: "Can I try a course before buying?",
    a: "Yes. Many courses include free preview lessons so you can evaluate the teaching style before enrolling.",
  },
  {
    q: "Do I get a certificate?",
    a: "Yes. Eligible courses issue a certificate of completion that you can download and share with clients or employers.",
  },
  {
    q: "Can I learn on mobile?",
    a: "Absolutely. The platform is fully responsive so you can continue learning from your phone or tablet.",
  },
  {
    q: "Is there a refund policy?",
    a: "Refund requests are reviewed on a case-by-case basis. Please contact support within 7 days of purchase.",
  },
  {
    q: "How do I become an instructor?",
    a: "Visit our Become an Instructor page and submit an application. Our team reviews applications and approves qualified instructors.",
  },
];

export default function FAQPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Frequently asked questions</h1>
        <p className="text-muted-foreground mb-10">Everything you need to know before you start.</p>
        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <details key={i} className="group rounded-xl border border-input bg-background p-4">
              <summary className="flex items-center justify-between text-sm font-semibold list-none cursor-pointer">
                <span>{faq.q}</span>
                <span className="h-4 w-4 transition-transform group-open:rotate-180">▾</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
