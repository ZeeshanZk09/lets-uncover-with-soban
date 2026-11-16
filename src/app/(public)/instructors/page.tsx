import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import { INSTRUCTORS } from "@/lib/mock-data";
import { ROUTES } from "@/lib/constants";

export default function InstructorsPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight mb-6">Our Instructors</h1>
        <p className="text-muted-foreground mb-10">
          Learn from experienced practitioners who have built real careers and businesses online.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {INSTRUCTORS.map((inst) => (
            <Link
              key={inst.id}
              href={ROUTES.public.instructor(inst.slug)}
              className="flex flex-col gap-4 group"
            >
              <div className="relative h-32 w-32 rounded-full overflow-hidden border border-border bg-surface">
                <Image
                  src={
                    inst.avatar ??
                    "https://images.unsplash.com/photo-1535713875002-d1d0cf378f37?w=400&q=80"
                  }
                  alt={inst.name}
                  className="h-full w-full object-cover"
                  fill
                  priority
                />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-base font-semibold group-hover:text-primary transition-colors">
                  {inst.name}
                </h3>
                <p className="text-sm text-muted-foreground">{inst.headline}</p>
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-brand-gold text-brand-gold" />
                <span className="text-sm font-medium">{inst.rating}</span>
                <span className="text-xs text-muted-foreground ml-1">({inst.reviewCount})</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
