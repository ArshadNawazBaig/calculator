"use client";
import {useI18n} from "@/components/i18n/provider";
import Link from "@/components/i18n/link";
import {AdvertisingNotice, SiteSponsoredBanner} from '@/components/ui/ad-slot';
import {Logo} from "@/components/ui/logo";
import {SocialLinks} from "@/components/ui/social-links";
import {site} from "@/lib/site";

export function Footer() {
  const {t} = useI18n();

  return (
    <><SiteSponsoredBanner placement="after-content"/>
    <footer className="site-footer" data-theme-surface="dark">
      <div className="container footer-top">
        <div>
          <Logo/>
          <p>{t("Clarity in every calculation.")}</p>
        </div>
        <nav aria-label={t("Footer navigation")}>
          <Link href="/time">{t("Time & clocks")}</Link>
          <Link href="/spin-wheels">{t("Spin wheels")}</Link>
          <Link href="/guides">{t("Guides")}</Link>
          <Link href="/blog">{t("Blog")}</Link>
          <Link href="/faq">{t("FAQs")}</Link>
          <Link href="/about">{t("About")}</Link>
          <Link href="/contact">{t("Contact")}</Link>
          <Link href="/privacy">{t("Privacy")}</Link>
          <Link href="/terms">{t("Terms")}</Link>
          <Link href="/editorial-policy">{t("Editorial policy")}</Link>
        </nav>
      </div>
      <SocialLinks headingId="footer-social-title" className="container footer-social" t={t}/>
      <SiteSponsoredBanner placement="footer"/>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {site.websiteName}. {t("All rights reserved.")}</span>
        <div>
          <Link href="/accessibility">{t("Accessibility")}</Link>
          <Link href="/sitemap">{t("Sitemap")}</Link>
          <Link href="/disclaimer">{t("Disclaimer")}</Link>
          <Link href="/cookies">{t("Cookies")}</Link>
        </div>
        <span>{t("Made for everyday decisions.")}</span>
      </div>
    </footer><AdvertisingNotice/></>
  );
}
