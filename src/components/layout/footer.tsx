"use client";
import socialIcons from "@/assets/social-icons.svg";
import {useI18n} from "@/components/i18n/provider";
import Link from "@/components/i18n/link";
import {Logo} from "@/components/ui/logo";
import {SpriteIcon} from "@/components/ui/tool-icon";
import {site} from "@/lib/site";

const socialAccounts = [
  {name: "Facebook", href: "https://www.facebook.com/share/1Hm5NHEAMX/?mibextid=wwXIfr"},
  {name: "Instagram", href: "https://www.instagram.com/finflo.official?dmpr=MXgyZmlpMWV6Z2tiaQ%3D%3D&utm_source=qr"},
  {name: "Pinterest", href: "https://www.pinterest.com/finfloofficial/_profile/"},
  {name: "Quora", href: "https://www.quora.com/profile/Finflo"},
];

export function Footer() {
  const {t} = useI18n();

  return (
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
      <nav className="container footer-social" aria-labelledby="footer-social-title">
        <strong id="footer-social-title">{t("Follow Finflo")}</strong>
        <ul>
          {socialAccounts.map(({name, href}) => (
            <li key={name}>
              <a href={href} target="_blank" rel="me noopener noreferrer">
                <SpriteIcon sprite={socialIcons} symbol={name.toLowerCase()} size={18}
                  viewBox="0 0 16 16" fill="currentColor" stroke="none"/>
                {name}<span className="sr-only"> {t("(opens in a new tab)")}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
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
    </footer>
  );
}
