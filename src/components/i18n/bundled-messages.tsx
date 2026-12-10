'use client';
import {use, type ReactNode} from 'react';
import type {Dictionary, Locale} from '@/lib/i18n/config';
import {messageBundle, type MessageSection} from '@/lib/i18n/message-bundles';
import {LanguageProvider, TranslationMessages} from './provider';

export function BundledMessages({locale, section, overrides, children}: {
  locale: Locale; section: MessageSection; overrides?: Dictionary; children: ReactNode;
}) {
  if (locale === 'en') return children;
  const messages = use(messageBundle(locale, section));
  return section === 'shared'
    ? <LanguageProvider locale={locale} messages={messages}>{children}</LanguageProvider>
    : <TranslationMessages messages={messages} overrides={overrides}>{children}</TranslationMessages>;
}
