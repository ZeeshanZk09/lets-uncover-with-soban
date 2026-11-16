import { PublicHeader } from "@/components/navigation/public-header";
import { PublicFooter } from "@/components/navigation/public-footer";

export function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-dvh flex-col bg-black">
      <PublicHeader />
      <main className="min-h-0 grow bg-background">{children}</main>
      <PublicFooter />
    </div>
  );
}
