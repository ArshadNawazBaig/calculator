'use client';

import Image, {type StaticImageData} from 'next/image';
import {useEffect, useRef, useState, useSyncExternalStore, type TouchEvent} from 'react';
import styles from './publisher-listings.module.css';

const motionQuery = '(prefers-reduced-motion: no-preference)';
const pixelsPerSecond = 35;
const motionAllowed = () => window.matchMedia(motionQuery).matches;
const staticOnServer = () => false;

function subscribeToMotion(onChange: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

type Listing = {name: string; href: string; logo: StaticImageData; darkBackground?: boolean};

export function PublisherCarousel({listings}: {listings: Listing[]}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const animate = useSyncExternalStore(subscribeToMotion, motionAllowed, staticOnServer);
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [touch, setTouch] = useState<'idle' | 'dragging' | 'settling'>('idle');

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || touch !== 'settling') return;
    // Let native swipe momentum finish before autoplay takes over.
    let timer: number;
    const resumeWhenStill = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setTouch('idle'), 150);
    };
    resumeWhenStill();
    viewport.addEventListener('scroll', resumeWhenStill);
    return () => {
      viewport.removeEventListener('scroll', resumeWhenStill);
      window.clearTimeout(timer);
    };
  }, [touch]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || !animate || focused || hovered || touch !== 'idle') return;
    const direction = getComputedStyle(viewport).direction === 'rtl' ? -1 : 1;
    let frame = 0;
    let lastTime = 0;
    let offset = 0;
    const advance = (now: number) => {
      // Both copies have the same width, so wrapping keeps the visible logos in place.
      const elapsed = Math.min(now - lastTime, 64);
      offset = (offset + elapsed * pixelsPerSecond / 1000) % (viewport.scrollWidth / 2);
      viewport.scrollLeft = direction * offset;
      lastTime = now;
      frame = requestAnimationFrame(advance);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        lastTime = performance.now();
        offset = Math.abs(viewport.scrollLeft);
        frame = requestAnimationFrame(advance);
      }
    });
    observer.observe(viewport);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [animate, focused, hovered, touch]);

  function finishTouch(event: TouchEvent<HTMLDivElement>) {
    if (event.targetTouches.length === 0) setTouch('settling');
  }

  return (
    <div
      className={styles.viewport}
      id="publisher-logos"
      ref={viewportRef}
      onPointerEnter={event => setHovered(event.pointerType === 'mouse')}
      onPointerLeave={() => setHovered(false)}
      onTouchStart={() => setTouch('dragging')}
      onTouchEnd={finishTouch}
      onTouchCancel={finishTouch}
      onFocus={() => setFocused(true)}
      onBlur={event => setFocused(event.currentTarget.contains(event.relatedTarget))}
    >
      {(animate ? [false, true] : [false]).map(repeated => (
        <ul className={styles.list} role="list" key={String(repeated)} aria-hidden={repeated || undefined}>
          {listings.map(({name, href, logo, darkBackground}) => (
            <li key={name}>
              <a className={styles.link} data-dark-logo-background={darkBackground || undefined}
                href={href} tabIndex={repeated ? -1 : undefined}>
                <span className={styles.logoFrame}>
                  <Image className={styles.logo} src={logo} alt={name} fill unoptimized />
                </span>
              </a>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
