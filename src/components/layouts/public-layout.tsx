import { PublicHeader } from "@/components/navigation/public-header";
import { PublicFooter } from "@/components/navigation/public-footer";

export function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col">
      <PublicHeader />
      <main className="min-h-screen grow bg-background">{children}</main>

      <PublicFooter />
    </div>
  );
}
