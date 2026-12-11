import {FaqPage} from '@/components/content/faq-page';
import {faqContent} from '@/lib/faq';
import {pageMetadata} from '@/lib/metadata';

export const metadata = pageMetadata(faqContent.seoTitle, faqContent.description, '/faq');
export default FaqPage;
