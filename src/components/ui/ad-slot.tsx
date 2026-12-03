'use client';

import {useEffect, useRef, useState, useSyncExternalStore} from 'react';
import Link from '@/components/i18n/link';
import {useI18n} from '@/components/i18n/provider';
import {adChoiceCookie, bannerOrigin, banners, publisherOrigin, type BannerSize} from '@/lib/advertising';
import styles from './ad-slot.module.css';

type Choice = 'allow' | 'decline';
const changeEvent = 'finflo-ad-choice';
const serverSnapshot = () => 'unavailable' as const;

function snapshot() {
  if (process.env.NEXT_PUBLIC_INDEXABLE !== 'true' || location.origin !== publisherOrigin) return 'unavailable';
  const browser = navigator as Navigator & {globalPrivacyControl?: boolean};
  if (browser.globalPrivacyControl || browser.doNotTrack === '1') return 'blocked';
  try {
    const entry = document.cookie.split('; ').find(item => item.startsWith(adChoiceCookie + '='));
    const value = entry?.slice(adChoiceCookie.length + 1);
    if (value === 'allow' || value === 'decline') return value;
    return 'undecided';
  } catch {
    return 'blocked';
  }
}

function subscribe(onChange: () => void) {
  let channel: BroadcastChannel | undefined;
  try {
    channel = new BroadcastChannel(changeEvent);
    channel.onmessage = onChange;
  } catch { /* Restricted browsers still update on focus and navigation. */ }
  window.addEventListener(changeEvent, onChange);
  window.addEventListener('focus', onChange);
  window.addEventListener('pageshow', onChange);
  return () => {
    channel?.close();
    window.removeEventListener(changeEvent, onChange);
    window.removeEventListener('focus', onChange);
    window.removeEventListener('pageshow', onChange);
  };
}

function saveChoice(choice: Choice) {
  try {
    document.cookie = `${adChoiceCookie}=${choice}; Path=/; Max-Age=15552000; Secure; SameSite=Lax`;
  } catch { return false; }
  window.dispatchEvent(new Event(changeEvent));
  try {
    const channel = new BroadcastChannel(changeEvent);
    channel.postMessage(choice);
    channel.close();
  } catch { /* The current document has already received the change. */ }
  return snapshot() === choice;
}

function ChoiceButtons({choice}: {choice: ReturnType<typeof snapshot>}) {
  const {t} = useI18n();
  const [failed, setFailed] = useState(false);
  return <>
    <div className={styles.actions}>
      <button type="button" className="button button-secondary" aria-pressed={choice === 'allow'} onClick={() => setFailed(!saveChoice('allow'))}>{t('Allow ads')}</button>
      <button type="button" className="button button-secondary" aria-pressed={choice === 'decline'} onClick={() => setFailed(!saveChoice('decline'))}>{t('Decline ads')}</button>
    </div>
    {failed && <p role="status">{t('Your browser could not save this choice.')}</p>}
  </>;
}

export function AdvertisingPreferences() {
  const {t} = useI18n();
  const choice = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  if (choice === 'unavailable') return null;
  if (choice === 'blocked') return <p>{t('Your browser’s privacy settings keep ads off.')}</p>;
  return <ChoiceButtons choice={choice}/>;
}

type Placement = 'horizontal' | 'article' | 'sidebar';
function bannerForWidth(placement: Placement, width: number): BannerSize | 'native' | null {
  if (placement === 'article' && width >= 728) return 'native';
  if (placement === 'horizontal' && width >= 728) return '728x90';
  if (placement === 'horizontal' && width >= 320) return '320x50';
  if (width >= 300) return '300x250';
  if (width >= 160) return '160x300';
  return null;
}

function Banner({placement}: {placement: Placement}) {
  const {t} = useI18n();
  const container = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [size, setSize] = useState<BannerSize | 'native' | null>(null);
  const [nativeHeight, setNativeHeight] = useState(200);
  useEffect(() => {
    if (size !== 'native') return;
    const resize = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || event.origin !== bannerOrigin ||
          event.data?.type !== 'finflo-native-height') return;
      const height = event.data.height;
      if (Number.isFinite(height) && height > 0) setNativeHeight(Math.min(640, Math.ceil(height)));
    };
    window.addEventListener('message', resize);
    return () => window.removeEventListener('message', resize);
  }, [size]);
  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      setSize(bannerForWidth(placement, entry.contentRect.width));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [placement]);
  return <div ref={container} className={styles.space} data-placement={placement}>
    {size && <iframe key={size} ref={frame} title={t('Advertisement')}
      width={size === 'native' ? '100%' : banners[size].width} height={size === 'native' ? nativeHeight : banners[size].height}
      src={`/api/advertising/${size}`} loading="lazy" referrerPolicy="strict-origin"
      sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"/>}
  </div>;
}

export function AdSlot({placement = 'horizontal'}: {placement?: Placement}) {
  const {t} = useI18n();
  const choice = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  if (choice !== 'undecided' && choice !== 'allow') return null;
  return <aside aria-label={t('Advertisement')} className={`${styles.slot} no-print`}>
    {choice === 'undecided' ? <>
      <p>{t('Adsterra and its partners may use cookies, your IP address and device data to select and measure ads.')}</p>
      <ChoiceButtons choice={choice}/>
      <Link className={styles.link} href="/cookies#advertising">{t('Advertising preferences')}</Link>
    </> : <>
      <div className={styles.caption}><span>{t('Advertisement')}</span><Link className={styles.link} href="/cookies#advertising">{t('Advertising preferences')}</Link></div>
      <Banner placement={placement}/>
    </>}
  </aside>;
}
