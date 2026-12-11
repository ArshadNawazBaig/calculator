import {information} from '@/data/information';
import {ToolPage, toolMetadata} from '@/components/content/tool-page';
import {catalog} from '@/lib/calculators/registry';

export const dynamicParams = false;

// The loan page also reads published articles at request time and has its own route.
export function generateStaticParams() {
  return [
    ...catalog.filter(tool => tool.slug !== 'loan-calculator').map(tool => ({slug: tool.slug})),
    ...Object.keys(information).map(slug => ({slug})),
  ];
}

type Props = {params: Promise<{slug: string}>};

export async function generateMetadata({params}: Props) {
  return toolMetadata((await params).slug);
}

export default async function Page({params}: Props) {
  return ToolPage({slug: (await params).slug});
}
