export const metadata = {
  title: "Manual Payment — Lets Uncover",
  description: "Manual payment instructions for course enrollment on Lets Uncover.",
};

export default function ManualPaymentPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Manual Payment</h1>
        <p className="text-muted-foreground mb-10">
          Pay for your course using a manual payment method and submit your reference for
          verification.
        </p>
        <div className="rounded-xl border border-input bg-background p-8">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Payment methods
              </h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Bank transfer</li>
                <li>• EasyPaisa</li>
                <li>• JazzCash</li>
              </ul>
            </div>
            <div className="p-4 rounded-lg border border-input bg-surface-muted">
              <h4 className="text-sm font-semibold mb-2">Instructions</h4>
              <p className="text-sm text-muted-foreground">
                After checkout, transfer the amount to the provided account and submit your
                transaction reference on the checkout page. An administrator will review and verify
                your payment.
              </p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-6">
            Sample instructions only. Verified payment details will be provided at checkout after
            business confirmation.
          </p>
        </div>
      </div>
    </div>
  );
}
