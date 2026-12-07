import {localizedPage,localizedMetadata,localizedStaticParams} from '@/lib/i18n/pages';
export const generateStaticParams=()=>localizedStaticParams('hi');
export const generateMetadata=localizedMetadata('hi');
export default localizedPage('hi');
