import {localizedPage,localizedMetadata,localizedStaticParams} from '@/lib/i18n/pages';
export const generateStaticParams=()=>localizedStaticParams('ar');
export const generateMetadata=localizedMetadata('ar');
export default localizedPage('ar');
