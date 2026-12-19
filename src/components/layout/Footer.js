import Link from "next/link";
import Image from "next/image";
import { FiArrowUpRight, FiMail, FiMapPin } from "react-icons/fi";
import SocialLinks from "@/components/ui/SocialLinks";
import IconGlyph from "@/components/ui/IconGlyph";
import { SITE_CONTACT } from "@/lib/constants";
import styles from "./Footer.module.css";

const navigation = [
  {
    title: "Explore",
    links: [
      ["/about", "About Us"],
      ["/events", "Events"],
      ["/community", "Community"],
      ["/insights", "Insights"],
    ],
  },
  {
    title: "Get involved",
    links: [
      ["/join", "Join Us"],
      ["/partners", "Partners"],
      ["/executives", "Executives"],
      ["/dashboard", "Dashboard"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.panorama}>
        <div className={styles.brand}>
          <Link href="/" className="inline-flex items-center gap-3">
            <Image src="/logo.svg" alt="" width={64} height={45} className="w-14 sm:w-16" />
            <span className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              FinTech <span className="text-violet-300">Calgary</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-base text-white/70">
            Connecting students and industry leaders through fintech at the University of Calgary.
          </p>
        </div>

        <div className={styles.skyline}>
          <Image
            src="/calgary-outline.svg"
            alt=""
            fill
            unoptimized
            className="object-cover"
          />
        </div>

        <nav aria-label="Footer" className={styles.navigation}>
          {navigation.map(({ title, links }) => (
            <div key={title}>
              <h2 className={styles.heading}>{title}</h2>
              <ul>
                {links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className={styles.link}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className={styles.contact}>
          <Link href="/contact" className={`${styles.heading} gap-2 hover:text-white`}>
            Contact <FiArrowUpRight aria-hidden className="size-4" />
          </Link>
          <div className="flex items-start gap-3">
            <IconGlyph icon={FiMapPin} iconClassName="size-4" className="mt-1 shrink-0" />
            <address className="not-italic leading-relaxed">
              {SITE_CONTACT.addressName}
              <span className="block text-balance text-sm text-violet-100/85 lg:max-w-[16rem]">
                {SITE_CONTACT.addressLine}
              </span>
            </address>
          </div>
          <a href={SITE_CONTACT.mailto} className={`${styles.link} mt-1 gap-3`}>
            <IconGlyph icon={FiMail} iconClassName="size-4" className="shrink-0" />
            {SITE_CONTACT.email}
          </a>
        </div>
      </div>

      <div className={styles.base}>
        <p className="text-sm text-white/60">
          &copy; {new Date().getFullYear()} FinTech Calgary. All rights reserved.
        </p>
        <div className="flex flex-wrap justify-center gap-x-6 text-sm">
          <Link href="/privacy" className={styles.link}>Privacy Policy</Link>
          <Link href="/terms" className={styles.link}>Terms of Service</Link>
        </div>
        <SocialLinks compact className="order-first min-[880px]:order-last" />
      </div>
    </footer>
  );
}
