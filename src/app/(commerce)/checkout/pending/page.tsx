import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CheckoutPendingPage() {
  return (
    <div className="py-16">
      <div className="mx-auto max-w-md px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 mx-auto mb-6">
          <span className="text-2xl">⏳</span>
        </div>
        <h1 className="text-2xl font-bold mb-3">Payment Pending Verification</h1>
        <p className="text-muted-foreground mb-8">
          Your payment is awaiting manual verification by our operations team. You&apos;ll be
          notified once it&apos;s approved and your course access is activated.
        </p>
        <Link href="/student/courses">
          <Button>Go to My Courses &rarr;</Button>
        </Link>
      </div>
    </div>
  );
}
