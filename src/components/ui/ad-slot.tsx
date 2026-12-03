'use client';

import {useEffect, useRef, useState, useSyncExternalStore} from 'react';
import {usePathname, useSelectedLayoutSegments} from 'next/navigation';
import {Cookie, SlidersHorizontal} from 'lucide-react';
import Link from '@/components/i18n/link';
import {useI18n} from '@/components/i18n/provider';
import {splitLocale} from '@/lib/i18n/config';
import {adFormat, publicAdPath, type AdPlacement} from '@/lib/advertising';
import {getAdChoice, getPlacementChoice, loadAd, saveAdChoice, serverAdChoice, subscribeAdChoice} from '@/lib/advertising-client';
import styles from './ad-slot.module.css';

function useAdChoice(getSnapshot = getAdChoice) {
  return useSyncExternalStore(subscribeAdChoice, getSnapshot, serverAdChoice);
}

type CookieDecision = 'allow' | 'decline';

function ChoiceButtons({compact = false, onDeclined}: {compact?: boolean; onDeclined?: () => void}) {
  const {t} = useI18n();
  const choice = useAdChoice();
  const [failed, setFailed] = useState(false);
  function choose(decision: CookieDecision) {
    const saved = saveAdChoice(decision);
    setFailed(!saved);
    if (saved && decision === 'decline') onDeclined?.();
  }
  return <>
    <div className={styles.actions}>
      <button type="button" className="button button-secondary"
        aria-pressed={choice === 'allow'} onClick={() => choose('allow')}>{compact ? t('Allow') : t('Allow advertising cookies')}</button>
      <button type="button" className="button button-secondary"
        aria-pressed={choice === 'decline'} onClick={() => choose('decline')}>{compact ? t('Decline') : t('Decline advertising cookies')}</button>
    </div>
    {failed && <p role="status">{t('Your browser could not save this choice.')}</p>}
  </>;
}

export function AdvertisingPreferences() {
  const {t} = useI18n();
  const choice = useAdChoice();
  if (choice === 'unavailable') return null;
  if (choice === 'blocked') return <p>{t('Your browser’s privacy settings keep advertising cookies off.')}</p>;
  return <ChoiceButtons/>;
}

function CookiePopup({declined}: {declined: boolean}) {
  const {t} = useI18n();
  const [editing, setEditing] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const shortcut = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef(false);
  const expanded = !declined || editing;

  useEffect(() => {
    if (editing) title.current?.focus({preventScroll: true});
    if (!expanded && returnFocus.current) {
      shortcut.current?.focus({preventScroll: true});
      returnFocus.current = false;
    }
  }, [expanded, editing]);

  function collapse() {
    returnFocus.current = true;
    setEditing(false);
  }

  return <div className={`${styles.dock} no-print`}>
    {expanded ? <section className={styles.notice} role="dialog" aria-labelledby="advertising-popup-title"
      aria-describedby="advertising-popup-copy" onKeyDown={event => {
        if (declined && event.key === 'Escape') collapse();
      }}>
      <h2 id="advertising-popup-title" ref={title} tabIndex={-1}>
        <Cookie size={21} aria-hidden="true"/>{t('Advertising cookies')}
      </h2>
      <p id="advertising-popup-copy">{t('Adsterra and its partners use cookies and device information to select and measure ads. You can use Finflo with either choice.')}{' '}
        <Link href="/cookies#advertising">{t('Advertising settings')}</Link></p>
      <ChoiceButtons compact onDeclined={collapse}/>
    </section> : <button type="button" className={styles.shortcut} ref={shortcut} aria-haspopup="dialog"
      onClick={() => setEditing(true)}>
      <SlidersHorizontal size={16} aria-hidden="true"/>{t('Advertising settings')}
    </button>}
  </div>;
}

export function AdvertisingNotice() {
  const choice = useAdChoice(getPlacementChoice);
  if ((choice !== 'undecided' && choice !== 'decline') || splitLocale(location.pathname).path === '/cookies') return null;
  return <CookiePopup declined={choice === 'decline'}/>;
}

function Creative({placement}: {placement: AdPlacement}) {
  const {t} = useI18n();
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = container.current;
    if (!element || !publicAdPath(location.pathname) || document.querySelector('main [data-system-page]')) return;
    let near = false;
    let current: ReturnType<typeof adFormat> = null;
    function update() {
      if (!element || !near) return;
      const next = adFormat(placement, element.clientWidth);
      if (next === current) return;
      current = next;
      element.replaceChildren();
      if (!next) return;
      const host = document.createElement('div');
      host.className = styles.creative;
      host.dataset.adFormat = next;
      element.append(host);
      void loadAd(host, next);
    }
    const intersection = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      near = true;
      intersection.disconnect();
      update();
    }, {rootMargin: '220px 0px'});
    const resize = new ResizeObserver(update);
    intersection.observe(element);
    resize.observe(element);
    return () => {
      intersection.disconnect();
      resize.disconnect();
      element.replaceChildren();
    };
  }, [placement]);
  // Only the provider inserts creative elements. Empty or blocked placements
  // never show a substitute link or an advertisement caption on their own.
  return <div className={`${styles.slot} no-print`} data-ad-placement={placement}>
    <span className={styles.caption}>{t('Advertisement')}</span>
    <div ref={container} className={styles.space}/>
  </div>;
}

export function SponsoredBanner({placement = 'content'}: {placement?: AdPlacement}) {
  return useAdChoice(getPlacementChoice) === 'allow' ? <Creative placement={placement}/> : null;
}

export function SiteSponsoredBanner({placement}: {placement: Exclude<AdPlacement, 'content'>}) {
  const path = usePathname() || '/';
  const segments = useSelectedLayoutSegments();
  if (!publicAdPath(path) || segments?.some(segment => segment === '/_not-found' || segment === '_not-found')) return null;
  return <SponsoredBanner placement={placement}/>;
}
