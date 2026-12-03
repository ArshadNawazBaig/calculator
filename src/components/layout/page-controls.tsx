'use client';

import {useSyncExternalStore} from 'react';
import {ArrowUp} from 'lucide-react';
import {useI18n} from '@/components/i18n/provider';
import {AdvertisingNotice} from '@/components/ui/ad-slot';
import {Button} from '@/components/ui/button';
import styles from './page-controls.module.css';

function subscribeToViewport(update: () => void) {
  window.addEventListener('scroll', update, {passive: true});
  window.addEventListener('resize', update);
  return () => {
    window.removeEventListener('scroll', update);
    window.removeEventListener('resize', update);
  };
}

function pastHalfScreen() {
  return window.scrollY > window.innerHeight / 2;
}

function scrollToTop() {
  document.querySelector<HTMLAnchorElement>('.site-header .logo')?.focus({preventScroll: true});
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({top: 0, behavior: reducedMotion ? 'instant' : 'smooth'});
}

export function PageControls() {
  const {t} = useI18n();
  const showArrow = useSyncExternalStore(subscribeToViewport, pastHalfScreen, () => false);
  const label = t('Back to top');
  return <div className={`${styles.controls} no-print`}>
    <AdvertisingNotice/>
    {showArrow && <Button type="button" className={styles.backToTop} aria-label={label} title={label} onClick={scrollToTop}>
      <ArrowUp size={21} aria-hidden="true"/>
    </Button>}
  </div>;
}
