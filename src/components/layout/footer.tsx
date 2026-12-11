import Link from "@/components/document-link";
import {PageControls} from './page-controls';
import {Logo} from "@/components/ui/logo";
import {SocialLinks} from "@/components/ui/social-links";
import {site} from "@/lib/site";

export function Footer() {
  return (
    <>
    <footer className="site-footer" data-theme-surface="dark">
      <div className="container footer-top">
        <div>
          <Logo/>
          <p>Clarity in every calculation.</p>
        </div>
        <nav aria-label="Footer navigation">
          <Link href="/time">Time &amp; clocks</Link>
          <Link href="/spin-wheels">Spin wheels</Link>
          <Link href="/guides">Guides</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/faq">FAQs</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/editorial-policy">Editorial policy</Link>
        </nav>
      </div>
      <SocialLinks headingId="footer-social-title" className="container footer-social"/>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {site.websiteName}. All rights reserved.</span>
        <div>
          <Link href="/accessibility">Accessibility</Link>
          <Link href="/sitemap">Sitemap</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/cookies">Cookies</Link>
        </div>
        <span>Made for everyday decisions.</span>
      </div>
    </footer><PageControls/></>
  );
}
