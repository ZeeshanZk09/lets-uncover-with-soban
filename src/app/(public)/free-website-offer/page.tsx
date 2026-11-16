export const metadata = {
  title: "Free Website Offer — Lets Uncover",
  description: "Learn about the free website promotional offer from Lets Uncover.",
};

export default function FreeWebsiteOfferPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Get Your Free Website</h1>
        <p className="text-muted-foreground mb-10">
          Promotional offer details. This page is preserved from the existing platform for
          reference.
        </p>
        <div className="rounded-xl border border-input bg-background p-8">
          <p className="text-sm text-muted-foreground mb-4">
            This is a frontend demonstration. Offer terms, eligibility, and the lead form would be
            implemented after business confirmation.
          </p>
          <p className="text-sm text-muted-foreground">
            Visit our{" "}
            <a href="/contact" className="text-primary hover:underline">
              Contact page
            </a>{" "}
            to inquire about current offers.
          </p>
        </div>
      </div>
    </div>
  );
}
