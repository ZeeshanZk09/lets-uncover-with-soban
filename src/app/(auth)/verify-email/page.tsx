export const metadata = {
  title: "Verify email — Lets Uncover",
  description: "Verify your Lets Uncover email address.",
};

export default function VerifyEmailPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 mb-6 text-blue-600">
        <span className="text-2xl">✉️</span>
      </div>
      <h1 className="text-2xl font-bold mb-3">Verify your email</h1>
      <p className="text-muted-foreground mb-6">
        This is a frontend demonstration — no real verification email was sent. In production,
        you&rsquo;d click a verification link sent to your inbox.
      </p>
      <a href="/login" className="text-primary font-medium hover:underline">
        Go to sign in →
      </a>
    </div>
  );
}
