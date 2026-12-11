'use client';
import {themeInitScript} from '@/lib/theme';
import {PageHero} from '@/components/content/page-hero';
import Link from '@/components/document-link';
import {Button} from '@/components/ui/button';
import {siteFont} from "@/lib/fonts";
import './globals.css';

export default function GlobalError({retry}:{error:Error&{digest?:string};retry:()=>void}){
  return <html suppressHydrationWarning lang="en" className={siteFont.variable}><head><title>Something didn’t add up. | Finflo</title><meta name="robots" content="noindex, follow"/></head><body><script id="finflo-theme-init" dangerouslySetInnerHTML={{__html:themeInitScript}}/><main id="main">
    <PageHero variant="system" showBreadcrumbs={false} eyebrow="FINFLO" title="Something didn’t add up." description="This page hit an unexpected problem. Try loading it again, or return to the calculator directory."><Button onClick={retry}>Try again</Button><Link className="button button-secondary" href="/calculators">Browse calculators</Link><Link className="button button-ghost" href="/">Go home</Link></PageHero>
  </main></body></html>;
}
