import {localizedPage,localizedMetadata,localizedStaticParams} from '@/lib/i18n/pages';
export const generateStaticParams=()=>localizedStaticParams('pt');
export const generateMetadata=localizedMetadata('pt');
export default localizedPage('pt');
