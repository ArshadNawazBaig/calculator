import faq from '@/data/faq.json';

export type FaqContent = {
  title: string;
  seoTitle: string;
  description: string;
  eyebrow: string;
  topicsLabel: string;
  homeLinkLabel: string;
  navLabel: string;
  contactTitle: string;
  contactText: string;
  contactLinkLabel: string;
  groups: {
    id: string;
    title: string;
    description: string;
    questions: {id: string; question: string; answer: string; link?: {href: string; label: string}}[];
  }[];
};

export const faqContent: FaqContent = faq;
