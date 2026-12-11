vi.mock('@/lib/server/blog',()=>({getPublishedPostSitemapEntries:async()=>[]}));
import {describe, expect, it, vi} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {faqContent as copy} from '@/lib/faq';

import {FaqPage} from '@/components/content/faq-page';

import {metadata} from '@/app/faq/page';
import {getPublicPagePaths} from '@/lib/public-paths';
import {site} from '@/lib/site';
import sitemap from '@/app/sitemap';

describe('FAQ publishing', () => {
  it('has complete distinct answers and working internal destinations', async () => {
    for (const field of ['title', 'seoTitle', 'description', 'eyebrow', 'topicsLabel', 'contactTitle', 'contactText', 'contactLinkLabel'] as const) expect(copy[field].trim()).toBeTruthy();
    const questions = copy.groups.flatMap(group => group.questions);
    expect(questions.length).toBeGreaterThanOrEqual(24);
    for (const field of ['id', 'question', 'answer'] as const) expect(new Set(questions.map(item => item[field])).size).toBe(questions.length);
    const destinations = new Set([...getPublicPagePaths(), '/workspace', '/search']);
    questions.forEach(item => {
      expect(item.question.trim()).toBeTruthy();
      expect(item.answer.trim()).toBeTruthy();
      if (item.link) expect(destinations.has(item.link.href.split(/[?#]/)[0]), item.link.href).toBe(true);

    });
  });

  it('retains matching answers in the renderer and structured data', async () => {
    const html = renderToStaticMarkup(<FaqPage/>);
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
    const schema = schemas.find(data => data['@type'] === 'FAQPage');
    const questions = copy.groups.flatMap(group => group.questions);
    expect(schema.url).toBe(site.url + '/faq');
    expect(schema.inLanguage).toBe('en');
    expect(schema.mainEntity.map((item: {name: string; acceptedAnswer: {text: string}}) => [item.name, item.acceptedAnswer.text])).toEqual(questions.map(item => [item.question, item.answer]));
    expect((html.match(/<details\b/g) || []).length).toBe(questions.length);
    for (const item of questions) expect(html).toContain(renderToStaticMarkup(<p>{item.answer}</p>));
    expect(html).not.toMatch(/undefined|<unk>|⁇/);
  });

  it('publishes one canonical FAQ page in the sitemap', async () => {
    expect(metadata.title).toEqual({absolute: copy.seoTitle.replace(/\s*\|\s*Finflo\s*$/i, '')});
    expect(metadata.description).toBe(copy.description);
    expect(metadata.alternates).toEqual({canonical: '/faq'});
    const original = site.indexable;
    try {
      site.indexable = true;
      const entries = await sitemap();
      expect(entries.filter(entry => entry.url.endsWith('/faq'))).toEqual([{url: site.url + '/faq'}]);
    } finally {site.indexable = original;}
  });
});
