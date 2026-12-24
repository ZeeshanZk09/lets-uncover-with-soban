import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MessageCircle } from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { ROUTES } from "@/lib/constants";
import { FaXTwitter } from "react-icons/fa6";

const FOOTER_LINKS = {
  company: [
    { name: "Blog", href: ROUTES.public.blog },
    { name: "About", href: ROUTES.public.about },
    { name: "Contact", href: ROUTES.public.contact },
    { name: "Become an Instructor", href: ROUTES.public.becomeInstructor },
    { name: "Manual Payment", href: ROUTES.public.manualPayment },
  ],
  important: [
    { name: "FAQ", href: ROUTES.public.faq },
    { name: "Schedule a Call", href: ROUTES.public.scheduleCall },
    { name: "Success Stories", href: ROUTES.public.successStories },
  ],
};

async function CopyrightYear() {
  "use cache";
  cacheLife("days");

  return <>{new Date().getFullYear()}</>;
}

export function PublicFooter() {
  return (
    <footer className="mt-auto shrink-0 overflow-hidden rounded-t-[2.5rem] bg-black text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-16 lg:px-8">
        <div>
          <h3 className="mb-6 text-xl font-bold">Contact</h3>
          <div className="space-y-4 text-sm text-white/65">
            <a
              href="tel:+923361176620"
              className="flex items-start gap-3 transition-colors hover:text-brand-gold"
            >
              <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-white" />
              <span>
                +92 336 1176620
                <br />
                +1 307 2072771
              </span>
            </a>
            <a
              href="mailto:contact@letsuncover.pk"
              className="flex items-start gap-3 transition-colors hover:text-brand-gold"
            >
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-white" />
              <span>
                contact@letsuncover.pk
                <br />
                30 N Gould St, STE 4000
                <br />
                Sheridan, WY 82801
              </span>
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-6 text-xl font-bold">Company</h3>
          <ul className="space-y-3 text-sm text-white/65">
            {FOOTER_LINKS.company.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="transition-colors hover:text-brand-gold">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-6 text-xl font-bold">Important</h3>
          <ul className="space-y-3 text-sm text-white/65">
            {FOOTER_LINKS.important.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="transition-colors hover:text-brand-gold">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-6 text-xl font-bold">Support</h3>
          <div className="space-y-3">
            <a
              href="https://wa.me/923361176620"
              className="flex items-center justify-center gap-3 rounded-full border border-green-400 bg-green-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-500"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp
            </a>
            <a
              href="mailto:contact@letsuncover.pk"
              className="flex items-center justify-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-brand-gold"
            >
              <Mail className="h-5 w-5" />
              Email now
            </a>
          </div>
        </div>
      </div>

      <div className="bg-[#fdaf17] pb-16 text-black">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-6 sm:px-6 md:flex-row lg:px-8">
          <Image
            src="/letsuncover_logo.png"
            alt="Lets Uncover"
            width={140}
            height={40}
            className="h-10 w-auto"
            priority
            unoptimized
          />
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            <Link href={ROUTES.public.privacyPolicy} className="hover:underline">
              Privacy Policy
            </Link>
            <Link href={ROUTES.public.termsAndConditions} className="hover:underline">
              Terms of Use
            </Link>
            <Link href={ROUTES.public.dmca} className="hover:underline">
              DMCA
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.facebook.com/letsUncover/"
              aria-label="Facebook"
              className="hover:opacity-70"
            >
              <FaFacebookF className="h-4 w-4" />
            </a>
            <a
              href="https://mobile.twitter.com/Lets_Uncover"
              aria-label="Twitter"
              className="hover:opacity-70"
            >
              <FaXTwitter className="h-4 w-4" />
            </a>
            <a
              href="https://youtube.com/c/letsuncover"
              aria-label="YouTube"
              className="hover:opacity-70"
            >
              <FaYoutube className="h-4 w-4" />
            </a>
            <a
              href="https://www.instagram.com/theletsuncover"
              aria-label="Instagram"
              className="hover:opacity-70"
            >
              <FaInstagram className="h-4 w-4" />
            </a>
          </div>
        </div>
        <p className="pb-4 text-center text-xs opacity-70">
          © <CopyrightYear /> Lets Uncover. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
