'use client';

import {ArrowUpRight} from 'lucide-react';
import {usePathname, useSelectedLayoutSegments} from 'next/navigation';
import {useI18n} from '@/components/i18n/provider';
import {splitLocale} from '@/lib/i18n/config';
import {sponsoredOfferUrl, type AdPlacement} from '@/lib/advertising';
import styles from './ad-slot.module.css';

export function SponsoredBanner({placement = 'content'}: {placement?: AdPlacement}) {
  const {t} = useI18n();
  if (process.env.NEXT_PUBLIC_INDEXABLE !== 'true') return null;

  const label = placement === 'masthead' ? t('Advertisement below navigation') :
    placement === 'after-content' ? t('Advertisement after the main content') : undefined;
  const Container = label ? 'aside' : 'div';
  const labelId = `sponsor-label-${placement}`;
  return <Container aria-label={label} data-ad-placement={placement} className={`${styles.banner} no-print`}>
    <span id={labelId} className={styles.label}>{t('Advertisement')}</span>
    <a href={sponsoredOfferUrl(placement)} rel="sponsored nofollow noopener" target="_blank"
      referrerPolicy="strict-origin" aria-describedby={labelId} className={styles.offer}>
      {t('View sponsored offer')}<ArrowUpRight aria-hidden="true" size={16}/>
    </a>
  </Container>;
}

export function SiteSponsoredBanner({placement}: {placement: Exclude<AdPlacement, 'content'>}) {
  const path = splitLocale(usePathname() || '/').path;
  const segments = useSelectedLayoutSegments();
  if (/^\/(admin|offline|maintenance|network-error|_not-found)(\/|$)/.test(path) ||
      segments?.some(segment => segment === '/_not-found' || segment === '_not-found')) return null;
  return <SponsoredBanner placement={placement}/>;
}
