'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { usePathname, useSelectedLayoutSegments } from 'next/navigation';
import { Cookie, Settings, SlidersHorizontal } from 'lucide-react';
import { Dialog, Heading, Modal, ModalOverlay } from 'react-aria-components';
import Link from '@/components/i18n/link';
import { useI18n } from '@/components/i18n/provider';
import { splitLocale } from '@/lib/i18n/config';
import { adFormat, bannerSizes, publicAdPath, type AdPlacement } from '@/lib/advertising';
import {
  getAdChoice,
  getPlacementChoice,
  loadAd,
  saveAdChoice,
  serverAdChoice,
  subscribeAdChoice,
} from '@/lib/advertising-client';
import styles from './ad-slot.module.css';

function useAdChoice(getSnapshot = getAdChoice) {
  return useSyncExternalStore(subscribeAdChoice, getSnapshot, serverAdChoice);
}

export function AdvertisingPreferences() {
  const { t } = useI18n();
  const choice = useAdChoice();
  const [failed, setFailed] = useState(false);
  if (choice === 'unavailable') return null;
  if (choice === 'blocked')
    return (
      <p>
        {t('Your browser’s privacy settings keep advertising cookies off.')}
      </p>
    );
  return (
    <>
      <div className={styles.actions}>
        <button
          type="button"
          className="button button-secondary"
          aria-pressed={choice === 'allow'}
          onClick={() => setFailed(!saveAdChoice('allow'))}
        >
          {t('Allow advertising cookies')}
        </button>
        <button
          type="button"
          className="button button-secondary"
          aria-pressed={choice === 'decline'}
          onClick={() => setFailed(!saveAdChoice('decline'))}
        >
          {t('Decline advertising cookies')}
        </button>
      </div>
      {failed && (
        <p role="status">{t('Your browser could not save this choice.')}</p>
      )}
    </>
  );
}

function CookiePopup({ declined }: { declined: boolean }) {
  const { t } = useI18n();
  const [view, setView] = useState<'automatic' | 'editing' | 'dismissed'>(
    'automatic',
  );
  const [failed, setFailed] = useState(false);
  const shortcut = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef(false);
  const open = view === 'editing' || (view === 'automatic' && !declined);

  useEffect(() => {
    if (!open && returnFocus.current) {
      shortcut.current?.focus({ preventScroll: true });
      returnFocus.current = false;
    }
  }, [open]);

  function cancel() {
    returnFocus.current = true;
    // Cancel also closes the dialog on browsers that cannot persist the refusal.
    const saved = declined || saveAdChoice('decline');
    setView(saved ? 'automatic' : 'dismissed');
    setFailed(false);
  }

  return (
    <>
      {(declined || !open) && (
        <div className={`${styles.dock} no-print`}>
          <button
            type="button"
            className={styles.shortcut}
            ref={shortcut}
            aria-haspopup="dialog"
            onClick={() => setView('editing')}
          >
            <SlidersHorizontal size={16} aria-hidden="true" />
            {t('Advertising settings')}
          </button>
        </div>
      )}
      {!open && (
        <ModalOverlay
          isOpen
          onOpenChange={(next) => {
            if (!next) cancel();
          }}
          className={`${styles.overlay} no-print`}
          data-testid="cookie-consent-backdrop"
        >
          <Modal className={styles.modal}>
            <Dialog
              className={styles.notice}
              aria-describedby="advertising-popup-copy"
            >
              <Cookie
                size={26}
                className={styles.cookieIcon}
                aria-hidden="true"
              />
              <Heading slot="title">{t('Cookies Consent')}</Heading>
              <p id="advertising-popup-copy">
                {t(
                  'This website use cookies to ensure you get the best experience on our website.',
                )}
              </p>
              <div className={styles.consentActions}>
                <button
                  type="button"
                  className="button button-primary"
                  onClick={() => setFailed(!saveAdChoice('allow'))}
                >
                  {t('I understand')}
                </button>
                <button
                  type="button"
                  className={`button button-secondary ${styles.compactAction}`}
                  // onClick={cancel}
                  onClick={() => setFailed(!saveAdChoice('allow'))}
                >
                  {t('cancel')}
                </button>
                <Link
                  href="/cookies#advertising"
                  className={`button button-secondary ${styles.compactAction}`}
                  aria-label={t('Settings')}
                  title={t('Settings')}
                >
                  <Settings size={18} aria-hidden="true" />
                </Link>
              </div>
              {failed && (
                <p role="status">
                  {t('Your browser could not save this choice.')}
                </p>
              )}
            </Dialog>
          </Modal>
        </ModalOverlay>
      )}
    </>
  );
}

export function AdvertisingNotice() {
  const choice = useAdChoice(getPlacementChoice);
  if (
    (choice !== 'undecided' && choice !== 'decline') ||
    splitLocale(location.pathname).path === '/cookies'
  )
    return null;
  return <CookiePopup declined={choice === 'decline'} />;
}

function Creative({ placement }: { placement: AdPlacement }) {
  const { t } = useI18n();
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = container.current;
    if (
      !element ||
      !publicAdPath(location.pathname) ||
      document.querySelector('main [data-system-page]')
    )
      return;
    let near = false;
    let current: ReturnType<typeof adFormat> = null;
    function update() {
      if (!element || !near) return;
      // A centered banner can use the page gutters when its reading column is narrower.
      const bounds = element.getBoundingClientRect();
      const center = bounds.left + bounds.width / 2;
      const viewport = document.documentElement.clientWidth;
      const availableWidth = Math.round(2 * Math.min(center, viewport - center));
      const next = bounds.width > 0 ? adFormat(availableWidth) : null;
      if (next === current) return;
      current = next;
      element.replaceChildren();
      if (!next) return;
      const host = document.createElement('div');
      host.className = styles.creative;
      host.dataset.adFormat = next;
      host.style.width = bannerSizes[next].width + 'px';
      element.append(host);
      void loadAd(host, placement, next);
    }
    const intersection = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        near = true;
        intersection.disconnect();
        update();
      },
      { rootMargin: '220px 0px' },
    );
    const resize = new ResizeObserver(update);
    intersection.observe(element);
    resize.observe(element);
    resize.observe(document.documentElement);
    return () => {
      intersection.disconnect();
      resize.disconnect();
      element.replaceChildren();
    };
  }, [placement]);
  // Only the provider inserts creative elements. Empty or blocked placements
  // never show a substitute link or an advertisement caption on their own.
  return (
    <div className={`${styles.slot} no-print`} data-ad-placement={placement}>
      <span className={styles.caption}>{t('Advertisement')}</span>
      <div ref={container} className={styles.space} />
    </div>
  );
}

export function SponsoredBanner({
  placement = 'content',
}: {
  placement?: AdPlacement;
}) {
  return useAdChoice(getPlacementChoice) === 'allow' ? (
    <Creative placement={placement} />
  ) : null;
}

export function SiteSponsoredBanner({
  placement,
}: {
  placement: Exclude<AdPlacement, 'content'>;
}) {
  const path = usePathname() || '/';
  const segments = useSelectedLayoutSegments();
  if (
    !publicAdPath(path) ||
    segments?.some(
      (segment) => segment === '/_not-found' || segment === '_not-found',
    )
  )
    return null;
  return <SponsoredBanner placement={placement} />;
}
