import { PublicLayout } from "@/components/layouts/public-layout";

export default function PublicLayoutWrapper({ children }: Readonly<{ children: React.ReactNode }>) {
  return <PublicLayout>{children}</PublicLayout>;
}
