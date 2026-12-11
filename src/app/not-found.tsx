import type {Metadata} from 'next';

export const metadata: Metadata = {
  title: 'Page not found | Finflo',
  description: 'This page may have moved. Browse the directory to find a calculator.',
  robots: {index: false, follow: true},
};

export {NotFoundContent as default} from '@/components/content/not-found-content';
