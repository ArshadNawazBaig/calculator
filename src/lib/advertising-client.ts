'use client';

import {adChoiceCookie, displayConsent, displayUnits, nativeKey, publicAdPath, publisherOrigin, tagOrigin, type AdFormat} from './advertising';
import {parseWorkspace, workspaceKey} from './workspace/model';

export type AdChoice = 'allow' | 'decline' | 'undecided' | 'blocked' | 'unavailable';
const choiceEvent = 'finflo-ad-choice';
export const serverAdChoice = (): AdChoice => 'unavailable';
let permission: Promise<boolean> | undefined;
let displayQueue = Promise.resolve();
let loadedProvider = false;
const listeners = new Set<() => void>();
const events = [choiceEvent, 'focus', 'pageshow', 'hashchange', 'finflo-workspace-change', 'storage'];
let updates: BroadcastChannel | undefined;

export function getAdChoice(): AdChoice {
  if (process.env.NEXT_PUBLIC_INDEXABLE !== 'true' || location.origin !== publisherOrigin) return 'unavailable';
  const privacy = navigator as Navigator & {globalPrivacyControl?: boolean};
  if (privacy.globalPrivacyControl || navigator.doNotTrack === '1') return 'blocked';
  try {
    const value = document.cookie.split('; ').find(part => part.startsWith(adChoiceCookie + '='))?.slice(adChoiceCookie.length + 1);
    if (value === displayConsent) return 'allow';
    return value === 'decline' ? 'decline' : 'undecided';
  } catch {
    return 'blocked';
  }
}

function eligibleDocument(): boolean {
  if (!publicAdPath(location.pathname) || location.hash.startsWith('#saved=') ||
      document.querySelector('main [data-system-page]')) return false;
  try {
    const raw = localStorage.getItem(workspaceKey);
    return raw === null || parseWorkspace(raw)?.calculations.length === 0;
  } catch { return false; }
}

export function getPlacementChoice(): AdChoice {
  const choice = getAdChoice();
  if (choice === 'blocked' || choice === 'unavailable') return choice;
  return eligibleDocument() ? choice : 'unavailable';
}

function changed() {
  if (getAdChoice() !== 'allow') {
    permission = undefined;
    if (loadedProvider) {
      loadedProvider = false;
      location.reload();
      return;
    }
  }
  for (const listener of listeners) listener();
}

export function subscribeAdChoice(listener: () => void) {
  if (!listeners.size) {
    try {
      updates = new BroadcastChannel(choiceEvent);
      updates.onmessage = changed;
    } catch { /* Focus also synchronizes a returning tab. */ }
    events.forEach(event => window.addEventListener(event, changed));
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size) return;
    updates?.close();
    updates = undefined;
    events.forEach(event => window.removeEventListener(event, changed));
  };
}

export function saveAdChoice(choice: 'allow' | 'decline'): boolean {
  try {
    document.cookie = `${adChoiceCookie}=${choice === 'allow' ? displayConsent : 'decline'}; Path=/; Max-Age=15552000; Secure; SameSite=Lax`;
  } catch { return false; }
  if (getAdChoice() !== choice) return false;
  permission = undefined;
  try {
    const channel = new BroadcastChannel(choiceEvent);
    channel.postMessage(choice);
    channel.close();
  } catch { /* This document still receives its own event. */ }
  window.dispatchEvent(new Event(choiceEvent));
  return true;
}

async function permitted() {
  if (getAdChoice() !== 'allow' || !eligibleDocument()) return false;
  permission ??= fetch('/api/advertising/permission', {cache: 'no-store', credentials: 'same-origin'})
    .then(r => r.status === 204).catch(() => false);
  return permission;
}

function appendTag(host: HTMLElement, format: AdFormat) {
  if (!host.isConnected || getAdChoice() !== 'allow' || !eligibleDocument()) return Promise.resolve();
  const tag = document.createElement('script');
  tag.setAttribute('data-cfasync', 'false');
  if (format === 'native') {
    const widget = document.createElement('div');
    widget.id = 'container-' + nativeKey;
    tag.async = true;
    tag.fetchPriority = 'high';
    tag.src = tagOrigin + '/21/' + nativeKey;
    host.append(widget);
    loadedProvider = true;
    host.prepend(tag);
    return Promise.resolve();
  }
  const {key, width, height} = displayUnits[format];
  const options = document.createElement('script');
  options.textContent = 'atOptions = ' + JSON.stringify({key, format: 'iframe', height, width, params: {}}) + ';';
  tag.async = false;
  tag.src = tagOrigin + '/22/' + key;
  return new Promise<void>(resolve => {
    tag.onload = tag.onerror = () => resolve();
    loadedProvider = true;
    host.append(options, tag);
  });
}

export async function loadAd(host: HTMLElement, format: AdFormat) {
  if (!await permitted() || !host.isConnected) return;
  if (format === 'native') {
    await appendTag(host, format);
    return;
  }
  // Each dashboard display tag reads the same global atOptions. Let it execute
  // before installing the next unit's options, including on slow connections.
  displayQueue = displayQueue.then(() => appendTag(host, format)).catch(() => {});
  await displayQueue;
}
